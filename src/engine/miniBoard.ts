import { Chess } from 'chess.js';

export type MiniColor = 'w' | 'b';
export type MiniPieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';

export interface MiniPiece {
  type: MiniPieceType;
  color: MiniColor;
}

export type MiniBoardMap = Record<string, MiniPiece>;

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export function sqToFR(sq: string): [number, number] {
  return [FILES.indexOf(sq[0]), Number(sq[1]) - 1];
}

export function frToSq(f: number, r: number): string | null {
  if (f < 0 || f > 7 || r < 0 || r > 7) return null;
  return `${FILES[f]}${r + 1}`;
}

export function parseFenPlacement(fen: string): {
  board: MiniBoardMap;
  turn: MiniColor;
} {
  const parts = fen.trim().split(/\s+/);
  const placement = parts[0] || '8/8/8/8/8/8/8/8';
  const turn: MiniColor = parts[1] === 'b' ? 'b' : 'w';
  const board: MiniBoardMap = {};
  const rows = placement.split('/');
  for (let rowIdx = 0; rowIdx < 8; rowIdx++) {
    const rank = 7 - rowIdx;
    const row = rows[rowIdx] || '';
    let file = 0;
    for (const ch of row) {
      if (ch >= '1' && ch <= '8') {
        file += Number(ch);
      } else {
        const color: MiniColor = ch === ch.toUpperCase() ? 'w' : 'b';
        const type = ch.toLowerCase() as MiniPieceType;
        const sq = frToSq(file, rank);
        if (sq) board[sq] = { type, color };
        file += 1;
      }
    }
  }
  return { board, turn };
}

export function boardMapToFen(board: MiniBoardMap, turn: MiniColor = 'w'): string {
  const rows: string[] = [];
  for (let rank = 7; rank >= 0; rank--) {
    let empty = 0;
    let rowStr = '';
    for (let file = 0; file < 8; file++) {
      const p = board[frToSq(file, rank)!];
      if (!p) {
        empty++;
      } else {
        if (empty > 0) {
          rowStr += String(empty);
          empty = 0;
        }
        rowStr += p.color === 'w' ? p.type.toUpperCase() : p.type;
      }
    }
    if (empty > 0) rowStr += String(empty);
    rows.push(rowStr);
  }
  return `${rows.join('/')} ${turn} - - 0 1`;
}

export function getMiniLegalTargets(board: MiniBoardMap, fromSq: string, allowCaptureEnemy = true): string[] {
  const piece = board[fromSq];
  if (!piece) return [];
  const [f, r] = sqToFR(fromSq);
  const out: string[] = [];

  const pushIfValid = (nf: number, nr: number) => {
    const sq = frToSq(nf, nr);
    if (!sq) return false;
    const occ = board[sq];
    if (!occ) {
      out.push(sq);
      return true;
    }
    if (allowCaptureEnemy && occ.color !== piece.color) {
      out.push(sq);
    }
    return false;
  };

  if (piece.type === 'r' || piece.type === 'q') {
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [df, dr] of dirs) {
      for (let s = 1; s < 8; s++) {
        if (!pushIfValid(f + df * s, r + dr * s)) break;
      }
    }
  }
  if (piece.type === 'b' || piece.type === 'q') {
    const dirs = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (const [df, dr] of dirs) {
      for (let s = 1; s < 8; s++) {
        if (!pushIfValid(f + df * s, r + dr * s)) break;
      }
    }
  }
  if (piece.type === 'n') {
    const jumps = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
    for (const [df, dr] of jumps) {
      pushIfValid(f + df, r + dr);
    }
  }
  if (piece.type === 'k') {
    for (let df = -1; df <= 1; df++) {
      for (let dr = -1; dr <= 1; dr++) {
        if (df === 0 && dr === 0) continue;
        pushIfValid(f + df, r + dr);
      }
    }
  }
  if (piece.type === 'p') {
    const dir = piece.color === 'w' ? 1 : -1;
    const startRank = piece.color === 'w' ? 1 : 6;
    const fwd1 = frToSq(f, r + dir);
    if (fwd1 && !board[fwd1]) {
      out.push(fwd1);
      const fwd2 = frToSq(f, r + dir * 2);
      if (r === startRank && fwd2 && !board[fwd2]) {
        out.push(fwd2);
      }
    }
    for (const df of [-1, 1]) {
      const capSq = frToSq(f + df, r + dir);
      if (!capSq) continue;
      const occ = board[capSq];
      if (allowCaptureEnemy && occ && occ.color !== piece.color) {
        out.push(capSq);
      }
    }
  }
  return out;
}

export function applyMiniMove(board: MiniBoardMap, fromSq: string, toSq: string): {
  next: MiniBoardMap;
  captured: MiniPiece | null;
  promoted: boolean;
} {
  const next: MiniBoardMap = { ...board };
  const piece = next[fromSq];
  if (!piece) return { next, captured: null, promoted: false };
  const captured = next[toSq] ?? null;
  delete next[fromSq];
  let promoted = false;
  const [, toRank] = sqToFR(toSq);
  if (piece.type === 'p' && (toRank === 7 || toRank === 0)) {
    next[toSq] = { type: 'q', color: piece.color };
    promoted = true;
  } else {
    next[toSq] = piece;
  }
  return { next, captured, promoted };
}

export function isSquareAttackedBy(board: MiniBoardMap, targetSq: string, attackerColor: MiniColor): boolean {
  for (const [sq, piece] of Object.entries(board)) {
    if (piece.color !== attackerColor) continue;
    if (piece.type === 'p') {
      const [f, r] = sqToFR(sq);
      const dir = attackerColor === 'w' ? 1 : -1;
      if (frToSq(f - 1, r + dir) === targetSq || frToSq(f + 1, r + dir) === targetSq) {
        return true;
      }
    } else {
      const moves = getMiniLegalTargets(board, sq, true);
      if (moves.includes(targetSq)) return true;
    }
  }
  return false;
}

export function isKingInCheckOnMiniBoard(board: MiniBoardMap, kingColor: MiniColor): boolean {
  const kingSq = Object.keys(board).find(
    (sq) => board[sq].type === 'k' && board[sq].color === kingColor
  );
  if (!kingSq) return false;
  return isSquareAttackedBy(board, kingSq, kingColor === 'w' ? 'b' : 'w');
}

export function hasBothKings(fen: string): boolean {
  const placement = fen.split(/\s+/)[0] || '';
  return placement.includes('K') && placement.includes('k');
}

export function safeTryChessMove(fen: string, from: string, to: string, promotion = 'q') {
  try {
    const chess = new Chess(fen);
    const mv = chess.move({ from, to, promotion });
    if (!mv) return null;
    return { chess, mv };
  } catch {
    return null;
  }
}
