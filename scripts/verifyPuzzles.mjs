import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { Chess } from 'chess.js';

const require = createRequire(import.meta.url);
const enginePath = require('stockfish').findEngine('lite-single');

export function checkFenIntegrity(fen) {
  const c = new Chess();
  c.load(fen);
  // Also verify the non-moving side is NOT currently in check!
  const parts = fen.split(' ');
  const flippedTurn = parts[1] === 'w' ? 'b' : 'w';
  const oppFen = [parts[0], flippedTurn, '-', '-', '0', '1'].join(' ');
  const opp = new Chess();
  try {
    opp.load(oppFen);
    if (opp.isCheck()) {
      return `Opponent king is already in check on ${flippedTurn} while ${parts[1]} is to move`;
    }
  } catch (e) {
    return `Opponent FEN check failed: ${e.message}`;
  }
  return null;
}

export class NodeStockfish {
  constructor() {
    this.proc = null;
    this.buffer = '';
    this.waiters = [];
  }

  _spawn() {
    this.buffer = '';
    this.waiters = [];
    this.proc = spawn(process.execPath, [enginePath], { stdio: ['pipe', 'pipe', 'pipe'] });
    this.proc.stdout.on('data', (chunk) => {
      this.buffer += chunk.toString();
      const lines = this.buffer.split('\n');
      this.buffer = lines.pop() || '';
      for (const raw of lines) {
        const line = raw.trim();
        if (!line) continue;
        for (const w of [...this.waiters]) w(line);
      }
    });
    this.proc.on('exit', () => {
      this.proc = null;
    });
  }

  async init() {
    if (!this.proc) this._spawn();
    await this.sendAndWait('uci', (l) => l === 'uciok', 8000);
    this.proc.stdin.write('setoption name MultiPV value 2\n');
    await this.sendAndWait('isready', (l) => l === 'readyok', 8000);
  }

  sendAndWait(cmd, pred, timeoutMs = 15000) {
    return new Promise((resolve) => {
      if (!this.proc) return resolve([]);
      const lines = [];
      let done = false;
      const timer = setTimeout(() => {
        if (!done) {
          done = true;
          this.waiters = this.waiters.filter((w) => w !== handler);
          try {
            this.proc?.stdin.write('stop\n');
          } catch {}
          resolve(lines);
        }
      }, timeoutMs);
      const handler = (line) => {
        lines.push(line);
        if (pred(line) && !done) {
          done = true;
          clearTimeout(timer);
          this.waiters = this.waiters.filter((w) => w !== handler);
          resolve(lines);
        }
      };
      this.waiters.push(handler);
      this.proc.stdin.write(cmd + '\n');
    });
  }

  async evalFen(fen, depth = 11) {
    const err = checkFenIntegrity(fen);
    if (err) {
      throw new Error(`Invalid FEN (${fen}): ${err}`);
    }
    if (!this.proc) {
      await this.init();
    }
    const turn = fen.split(' ')[1];
    const flip = turn === 'b' ? -1 : 1;
    this.proc.stdin.write('setoption name Clear Hash\n');
    await this.sendAndWait('isready', (l) => l === 'readyok', 5000);
    this.proc.stdin.write(`position fen ${fen}\n`);
    const lines = await this.sendAndWait(`go depth ${depth}`, (l) => l.startsWith('bestmove '), 15000);
    if (!this.proc) {
      await this.init();
    }
    const map = new Map();
    let bestMove = '';
    for (const l of lines) {
      if (l.startsWith('info ') && l.includes(' score ') && l.includes(' pv ')) {
        const d = Number(l.match(/\bdepth (\d+)/)?.[1] || 0);
        const mpv = Number(l.match(/\bmultipv (\d+)/)?.[1] || 1);
        const cpM = l.match(/\bscore cp (-?\d+)/);
        const mateM = l.match(/\bscore mate (-?\d+)/);
        const pv = (l.match(/\bpv (.+)$/)?.[1] || '').trim().split(/\s+/);
        let cp = 0;
        let mate = null;
        if (mateM) {
          mate = Number(mateM[1]) * flip;
          cp = mate > 0 ? 10000 - Math.abs(mate) * 10 : -10000 + Math.abs(mate) * 10;
        } else if (cpM) {
          cp = Number(cpM[1]) * flip;
        }
        const ex = map.get(mpv);
        if (!ex || d >= ex.depth) map.set(mpv, { mpv, depth: d, cp, mate, pv });
      } else if (l.startsWith('bestmove ')) {
        bestMove = l.split(/\s+/)[1] || '';
      }
    }
    return {
      bestMove,
      lines: [...map.values()].sort((a, b) => a.mpv - b.mpv)
    };
  }

  close() {
    try {
      this.proc?.stdin.write('quit\n');
      this.proc?.kill();
      this.proc = null;
    } catch {}
  }
}
