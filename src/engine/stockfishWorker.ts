export interface EngineLine {
  multipv: number;
  depth: number;
  scoreCp: number; // White perspective
  scoreMate: number | null; // White perspective
  pv: string[];
}

export interface EngineEvalResult {
  bestMove: string;
  lines: EngineLine[];
}

export class StockfishAnalyzer {
  private worker: Worker | null = null;
  private readyPromise: Promise<void> | null = null;
  private terminated = false;

  private spawnWorkerAttempt(scriptPath: string): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      try {
        const w = new Worker(scriptPath);
        this.worker = w;
        let settled = false;

        const initTimer = setTimeout(() => {
          if (!settled) {
            settled = true;
            w.terminate();
            this.worker = null;
            reject(new Error(`Stockfish worker timed out (${scriptPath})`));
          }
        }, 12000);

        const onInitMessage = (ev: MessageEvent) => {
          const line = String(ev.data || '');
          if (line === 'uciok') {
            w.postMessage('setoption name MultiPV value 2');
            w.postMessage('isready');
          } else if (line === 'readyok') {
            if (settled) return;
            settled = true;
            clearTimeout(initTimer);
            w.removeEventListener('message', onInitMessage);
            resolve();
          }
        };

        w.addEventListener('message', onInitMessage);
        w.addEventListener('error', (err) => {
          if (settled) return;
          settled = true;
          clearTimeout(initTimer);
          try {
            w.terminate();
          } catch {
            // ignore
          }
          this.worker = null;
          reject(new Error(err.message || `Stockfish worker failed to start (${scriptPath})`));
        });
        w.postMessage('uci');
      } catch (err) {
        reject(err);
      }
    });
  }

  private ensureWorker(): Promise<void> {
    if (this.terminated) {
      return Promise.reject(new Error('Engine terminated'));
    }
    if (this.readyPromise) return this.readyPromise;

    const candidates = [
      '/engine/stockfish-19-lite-single.js',
      '/engine/stockfish-19-lite-single.js',
      '/engine/stockfish-19-asm.js'
    ];

    this.readyPromise = (async () => {
      let lastErr: unknown;
      for (let i = 0; i < candidates.length; i++) {
        try {
          await this.spawnWorkerAttempt(candidates[i]);
          return;
        } catch (err) {
          lastErr = err;
          if (this.terminated) throw err;
          await new Promise((r) => setTimeout(r, 250));
        }
      }
      throw lastErr instanceof Error ? lastErr : new Error('Stockfish worker failed to start');
    })().catch((err) => {
      this.readyPromise = null;
      throw err;
    });

    return this.readyPromise;
  }

  public async evaluateFen(
    fen: string,
    depth = 10,
    multiPv = 2
  ): Promise<EngineEvalResult> {
    await this.ensureWorker();
    const w = this.worker;
    if (!w || this.terminated) {
      throw new Error('Engine stopped');
    }

    const turn = fen.split(' ')[1] || 'w';
    const flip = turn === 'b' ? -1 : 1;

    return new Promise<EngineEvalResult>((resolve, reject) => {
      const lineMap = new Map<number, EngineLine>();
      let settled = false;

      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          w.removeEventListener('message', onMsg);
          w.postMessage('stop');
          const lines = Array.from(lineMap.values()).sort((a, b) => a.multipv - b.multipv);
          resolve({
            bestMove: lines[0]?.pv[0] || '',
            lines
          });
        }
      }, 12000);

      const onMsg = (ev: MessageEvent) => {
        const raw = String(ev.data || '').trim();
        if (!raw) return;

        if (raw.startsWith('info ') && raw.includes(' score ') && raw.includes(' pv ')) {
          const depthMatch = raw.match(/\bdepth (\d+)/);
          const multipvMatch = raw.match(/\bmultipv (\d+)/);
          const cpMatch = raw.match(/\bscore cp (-?\d+)/);
          const mateMatch = raw.match(/\bscore mate (-?\d+)/);
          const pvMatch = raw.match(/\bpv (.+)$/);

          const pvNum = multipvMatch ? Number(multipvMatch[1]) : 1;
          const d = depthMatch ? Number(depthMatch[1]) : 0;
          const pv = pvMatch ? pvMatch[1].trim().split(/\s+/) : [];

          let scoreCp = 0;
          let scoreMate: number | null = null;
          if (mateMatch) {
            const m = Number(mateMatch[1]) * flip;
            scoreMate = m;
            scoreCp = m > 0 ? 10000 - Math.abs(m) * 10 : -10000 + Math.abs(m) * 10;
          } else if (cpMatch) {
            scoreCp = Number(cpMatch[1]) * flip;
          }

          const existing = lineMap.get(pvNum);
          if (!existing || d >= existing.depth) {
            lineMap.set(pvNum, {
              multipv: pvNum,
              depth: d,
              scoreCp,
              scoreMate,
              pv
            });
          }
        } else if (raw.startsWith('bestmove ')) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          w.removeEventListener('message', onMsg);
          const bm = raw.split(/\s+/)[1] || '';
          const lines = Array.from(lineMap.values()).sort((a, b) => a.multipv - b.multipv);
          resolve({
            bestMove: bm === '(none)' ? '' : bm,
            lines
          });
        }
      };

      w.addEventListener('message', onMsg);
      w.postMessage(`setoption name MultiPV value ${multiPv}`);
      w.postMessage(`position fen ${fen}`);
      w.postMessage(`go depth ${depth}`);
    });
  }

  public terminate() {
    this.terminated = true;
    if (this.worker) {
      try {
        this.worker.postMessage('quit');
        this.worker.terminate();
      } catch {
        // ignore
      }
      this.worker = null;
    }
  }
}
