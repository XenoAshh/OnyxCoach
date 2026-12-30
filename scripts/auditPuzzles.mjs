import fs from 'node:fs';
import { Chess } from 'chess.js';
import { NodeStockfish } from './verifyPuzzles.mjs';

// Parse src/data/puzzles.ts by compiling/evaluating or importing via tsx/regex?
// Even simpler: export puzzles cleanly or strip TS types via simple esbuild transform from vite's esbuild!
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

const tsCode = fs.readFileSync('src/data/puzzles.ts', 'utf8');
const jsOut = esbuild.transformSync(tsCode, { loader: 'ts', format: 'esm' }).code;
const modUrl = 'data:text/javascript;base64,' + Buffer.from(jsOut).toString('base64');
const { PUZZLES } = await import(modUrl);

const sf = new NodeStockfish();
await sf.init();

let failures = 0;

for (const p of PUZZLES) {
  const c = new Chess();
  try {
    c.load(p.fen);
  } catch (e) {
    console.log(`[FAIL-FEN] ${p.id}: ${e.message}`);
    failures++;
    continue;
  }

  if (p.solution.length % 2 === 0 || p.solution.length === 0) {
    console.log(`[FAIL-LEN] ${p.id}: solution length ${p.solution.length} must be odd`);
    failures++;
    continue;
  }

  const side = c.turn(); // 'w' or 'b'
  const sign = side === 'w' ? 1 : -1;
  let ok = true;

  for (let i = 0; i < p.solution.length; i++) {
    const uci = p.solution[i];
    const isPlayerTurn = i % 2 === 0;
    const evalRes = await sf.evalFen(c.fen(), 13);
    const l1 = evalRes.lines[0];
    const l2 = evalRes.lines[1];

    const mvObj = {
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci.length > 4 ? uci[4] : undefined
    };

    try {
      c.move(mvObj);
    } catch {
      console.log(`[FAIL-ILLEGAL] ${p.id} ply ${i}: ${uci} illegal in ${c.fen()} | SF best: ${evalRes.bestMove}`);
      ok = false;
      break;
    }

    if (isPlayerTurn) {
      const playerCp1 = (l1?.cp ?? 0) * sign;
      const playerCp2 = l2 ? l2.cp * sign : -9999;
      const isMateImmediate = c.isCheckmate();
      const matchesBest = evalRes.bestMove === uci;
      const clearGap = playerCp1 - playerCp2 >= 140 || (l1?.mate && l1.mate * sign > 0 && (!l2?.mate || l2.mate * sign <= 0));

      if (!isMateImmediate && !matchesBest) {
        const afterEval = await sf.evalFen(c.fen(), 13);
        const afterL1 = afterEval.lines[0];
        const actualCp = afterL1 ? afterL1.cp * sign : 0;
        const actualMate = afterL1?.mate ? afterL1.mate * sign : null;
        const bothMate = Boolean(actualMate && actualMate > 0);
        const clearWinningAlt = actualCp >= 450 && (playerCp1 - actualCp <= 450 || i > 0);
        const tightTie = actualCp >= 180 && playerCp1 - actualCp <= 55;

        if (!bothMate && !clearWinningAlt && !tightTie) {
          console.log(`[FAIL-BEST] ${p.id} ply ${i}: expected ${uci} (cp=${actualCp}), SF wants ${evalRes.bestMove} (pv: ${l1?.pv.slice(0, 5).join(' ')}) | cp1=${playerCp1}`);
          ok = false;
          break;
        }
      }
      if (!isMateImmediate && playerCp1 < 180) {
        console.log(`[FAIL-NOT-WINNING] ${p.id} ply ${i}: ${uci} only scores cp=${playerCp1}`);
        ok = false;
        break;
      }
      if (!isMateImmediate && !clearGap && p.solution.length === 1) {
        console.log(`[WARN-DUAL] ${p.id} ply ${i}: ${uci} cp1=${playerCp1} vs 2nd ${l2?.pv[0]} cp2=${playerCp2}`);
      }
    } else {
      // Opponent turn: verify opponent reply isn't a blunder if SF prefers a different defense
      if (evalRes.bestMove && evalRes.bestMove !== uci) {
        console.log(`[WARN-OPP] ${p.id} ply ${i}: opp reply ${uci}, SF prefers ${evalRes.bestMove} (pv: ${l1?.pv.slice(0, 4).join(' ')})`);
      }
    }
  }

  if (ok) {
    console.log(`[PASS] ${p.id} (${p.title})`);
  } else {
    failures++;
  }
}

console.log(`\nSummary: ${PUZZLES.length - failures}/${PUZZLES.length} passed.`);
sf.close();
process.exit(failures > 0 ? 1 : 0);
