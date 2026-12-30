import fs from 'node:fs';
import { createRequire } from 'node:module';
import { Chess } from 'chess.js';
import { checkFenIntegrity } from './verifyPuzzles.mjs';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

const tsCode = fs.readFileSync('src/data/puzzles.ts', 'utf8');
const jsOut = esbuild.transformSync(tsCode, { loader: 'ts', format: 'esm' }).code;
const modUrl = 'data:text/javascript;base64,' + Buffer.from(jsOut).toString('base64');
const { PUZZLES: RAW_PUZZLES } = await import(modUrl);

// Keep strictly the 160 canonical core stages (1..20 x 8 tiers) as seeds
const SEEDS = RAW_PUZZLES.filter((p) => !p.variant || p.variant === 'core').slice(0, 160);

const FILE_MIRROR = { a: 'h', b: 'g', c: 'f', d: 'e', e: 'd', f: 'c', g: 'b', h: 'a' };
const RANK_FLIP = { '1': '8', '2': '7', '3': '6', '4': '5', '5': '4', '6': '3', '7': '2', '8': '1' };

function swapCase(ch) {
  if (ch >= 'a' && ch <= 'z') return ch.toUpperCase();
  if (ch >= 'A' && ch <= 'Z') return ch.toLowerCase();
  return ch;
}

function expandFenRow(row) {
  let out = '';
  for (const ch of row) {
    if (ch >= '1' && ch <= '8') {
      out += '.'.repeat(Number(ch));
    } else {
      out += ch;
    }
  }
  return out;
}

function compressFenRow(chars) {
  let out = '';
  let empty = 0;
  for (const ch of chars) {
    if (ch === '.') {
      empty++;
    } else {
      if (empty > 0) {
        out += String(empty);
        empty = 0;
      }
      out += ch;
    }
  }
  if (empty > 0) out += String(empty);
  return out;
}

function transformFen(fen, mirrorH, invertColor) {
  const parts = fen.split(' ');
  const rows = parts[0].split('/').map((r) => expandFenRow(r).split(''));

  const nextRows = rows.map((row) => (mirrorH ? [...row].reverse() : [...row]));
  if (invertColor) {
    nextRows.reverse();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        nextRows[r][f] = swapCase(nextRows[r][f]);
      }
    }
  }

  const board = nextRows.map((row) => compressFenRow(row)).join('/');
  const turn = invertColor ? (parts[1] === 'w' ? 'b' : 'w') : parts[1];
  return `${board} ${turn} - - ${parts[4] || '0'} ${parts[5] || '1'}`;
}

function transformSq(sq, mirrorH, invertColor) {
  if (!sq || sq.length < 2) return sq;
  const f = mirrorH ? FILE_MIRROR[sq[0]] || sq[0] : sq[0];
  const r = invertColor ? RANK_FLIP[sq[1]] || sq[1] : sq[1];
  return `${f}${r}`;
}

function transformUci(uci, mirrorH, invertColor) {
  if (!uci || uci.length < 4) return uci;
  return `${transformSq(uci.slice(0, 2), mirrorH, invertColor)}${transformSq(uci.slice(2, 4), mirrorH, invertColor)}${uci.slice(4)}`;
}

function transformCopy(text, mirrorH, invertColor, newTurn) {
  let out = text;

  // Map square mentions cleanly (e.g., e1 -> d1 or h7 -> a2)
  out = out.replace(/\b([a-h])([1-8])\b/g, (_m, f, r) =>
    transformSq(`${f}${r}`, mirrorH, invertColor)
  );

  // Map file references cleanly when horizontally mirrored
  if (mirrorH) {
    out = out.replace(/\b([a-h])(-file|-pawn)\b/gi, (_m, f, suf) => {
      const mapped = FILE_MIRROR[f.toLowerCase()] || f;
      return `${f === f.toUpperCase() ? mapped.toUpperCase() : mapped}${suf}`;
    });
  }

  // Flip rank ordinals + White/Black copy when color-inverted
  if (invertColor) {
    const rankOrd = { '1st': '8th', '2nd': '7th', '7th': '2nd', '8th': '1st' };
    out = out.replace(/\b(1st|2nd|7th|8th)\b/gi, (m) => rankOrd[m.toLowerCase()] || m);
    out = out
      .replace(/\bWhite\b/g, '__W__')
      .replace(/\bBlack\b/g, '__B__')
      .replace(/__W__/g, 'Black')
      .replace(/__B__/g, 'White');
    if (newTurn === 'b' && !/^Black to move/i.test(out) && !/^White to move/i.test(out)) {
      out = `Black to move — ${out[0].toLowerCase()}${out.slice(1)}`;
    }
  }

  return out;
}

function formatStepNote(san, isPlayer, isMate, theme) {
  if (isMate) return `${san}# delivers checkmate! (${theme})`;
  if (isPlayer) return `${san} strikes accurately to keep total control (${theme}).`;
  return `Best defense: ${san}. Find the precise follow-up!`;
}

function buildVariant(seed, variant) {
  const parts = seed.fen.split(' ');
  // Only apply geometric symmetry if no castling or en-passant rules complicate legality
  if (parts[2] !== '-' || parts[3] !== '-') return null;

  const mirrorH = variant === 'mirror' || variant === 'rotated';
  const invertColor = variant === 'inverted' || variant === 'rotated';

  const newFen = transformFen(seed.fen, mirrorH, invertColor);
  if (checkFenIntegrity(newFen)) return null;

  const newSolution = seed.solution.map((u) => transformUci(u, mirrorH, invertColor));
  const c = new Chess(newFen);
  const newTurn = c.turn();
  const stepNotes = [];

  for (let i = 0; i < newSolution.length; i++) {
    const uci = newSolution[i];
    try {
      const mv = c.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci.length > 4 ? uci[4] : undefined
      });
      stepNotes.push(formatStepNote(mv.san, i % 2 === 0, c.isCheckmate(), seed.theme));
    } catch {
      return null;
    }
  }

  const suffix = variant === 'mirror' ? 'm' : variant === 'inverted' ? 'i' : 'r';
  const sideTag = newTurn === 'b' ? 'Black Side' : 'Mirrored Study';
  const cleanTitle = seed.title.replace(/\s*\((Black|White|Mirrored|Study)\)\s*/gi, '').trim();

  return {
    id: `${seed.id}-${suffix}`,
    tier: seed.tier,
    stage: seed.stage,
    elo: seed.elo,
    title: `${cleanTitle} (${sideTag})`,
    theme: seed.theme,
    fen: newFen,
    ...(seed.setupUci ? { setupUci: transformUci(seed.setupUci, mirrorH, invertColor) } : {}),
    solution: newSolution,
    prompt: transformCopy(seed.prompt, mirrorH, invertColor, newTurn),
    nudge: transformCopy(seed.nudge, mirrorH, invertColor, newTurn),
    focusSquare: newSolution[0].slice(0, 2),
    lesson: transformCopy(seed.lesson, mirrorH, invertColor, newTurn),
    stepNotes,
    variant
  };
}

const seenFens = new Set();
const allPuzzles = [];

for (const seed of SEEDS) {
  const coreKey = seed.fen.split(' ').slice(0, 4).join(' ');
  seenFens.add(coreKey);
  allPuzzles.push({ ...seed, variant: 'core' });
}

const SKIP_IDS = new Set(['gold-1-i', 'obsidian-10-i', 'obsidian-10-r']);
const VARIANTS = ['mirror', 'inverted', 'rotated'];
for (const seed of SEEDS) {
  for (const variant of VARIANTS) {
    const built = buildVariant(seed, variant);
    if (!built || SKIP_IDS.has(built.id)) continue;
    const key = built.fen.split(' ').slice(0, 4).join(' ');
    if (seenFens.has(key)) continue;
    seenFens.add(key);
    allPuzzles.push(built);
  }
}

// Sort neatly by tier -> variant (core stages 1..20 first) -> stage
const tierOrder = ['wood', 'iron', 'bronze', 'silver', 'gold', 'platinum', 'diamond', 'obsidian'];
const varOrder = ['core', 'mirror', 'inverted', 'rotated'];
allPuzzles.sort((a, b) => {
  const ti = tierOrder.indexOf(a.tier) - tierOrder.indexOf(b.tier);
  if (ti !== 0) return ti;
  const vi = varOrder.indexOf(a.variant || 'core') - varOrder.indexOf(b.variant || 'core');
  if (vi !== 0) return vi;
  return a.stage - b.stage;
});

const perTierCounts = {};
for (const t of tierOrder) {
  perTierCounts[t] = allPuzzles.filter((p) => p.tier === t).length;
}

const headerPart = tsCode.slice(0, tsCode.indexOf('export const PUZZLES: TrainingPuzzle[] ='));
const out = `${headerPart}export const PUZZLES: TrainingPuzzle[] = ${JSON.stringify(allPuzzles, null, 2)};\n`;
fs.writeFileSync('src/data/puzzles.ts', out, 'utf8');

console.log(`Expanded vault cleanly -> ${allPuzzles.length} total puzzles!`);
console.log('Per-tier counts:', perTierCounts);
