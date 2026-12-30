import { Chess, type Square, type PieceSymbol, type Color } from 'chess.js';
import type { FollowUpStep, MotifFact } from '../types/chess';

const PIECE_VALUES: Record<PieceSymbol, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 100
};

export const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king'
};

export function uciToMoveObj(uci: string): { from: string; to: string; promotion?: string } | null {
  if (!uci || uci.length < 4) return null;
  const from = uci.slice(0, 2);
  const to = uci.slice(2, 4);
  const promotion = uci.length >= 5 ? uci.slice(4, 5) : undefined;
  return { from, to, promotion };
}

export function uciToSan(fen: string, uci: string): string {
  const moveObj = uciToMoveObj(uci);
  if (!moveObj) return '';
  try {
    const c = new Chess(fen);
    const res = c.move(moveObj);
    return res.san;
  } catch {
    return uci;
  }
}

export function pvToSanList(fen: string, pvUci: string[], maxMoves = 5): string[] {
  const out: string[] = [];
  const c = new Chess(fen);
  for (let i = 0; i < Math.min(pvUci.length, maxMoves); i++) {
    const obj = uciToMoveObj(pvUci[i]);
    if (!obj) break;
    try {
      const m = c.move(obj);
      out.push(m.san);
    } catch {
      break;
    }
  }
  return out;
}

/**
 * Static Exchange Evaluation (SEE) approximation on `square` after an initial capture `uci`
 * from `fen`. Returns net material gain (>= 1 means capture wins material!).
 */
export function evaluateCaptureGain(fen: string, uci: string): number {
  const obj = uciToMoveObj(uci);
  if (!obj) return 0;

  const c = new Chess(fen);
  const victim = c.get(obj.to as Square);
  const attacker = c.get(obj.from as Square);
  if (!attacker) return 0;

  let initialGain = victim ? PIECE_VALUES[victim.type] : 0;
  // En passant case
  if (!victim && attacker.type === 'p' && obj.from[0] !== obj.to[0]) {
    initialGain = 1;
  }
  if (initialGain === 0) return 0;

  try {
    c.move(obj);
  } catch {
    return 0;
  }

  // Simulate captures on `obj.to` alternating sides using lowest-value legal capture
  const gains: number[] = [initialGain];
  let currentPieceOnSquare: PieceSymbol = (obj.promotion as PieceSymbol) || attacker.type;

  for (let depth = 0; depth < 6; depth++) {
    const legalRecaptures = c
      .moves({ verbose: true })
      .filter((m) => m.to === obj.to)
      .sort((a, b) => PIECE_VALUES[a.piece] - PIECE_VALUES[b.piece]);

    if (legalRecaptures.length === 0) break;

    const cheapest = legalRecaptures[0];
    gains.push(PIECE_VALUES[currentPieceOnSquare]);
    currentPieceOnSquare = cheapest.promotion || cheapest.piece;

    try {
      c.move(cheapest);
    } catch {
      break;
    }
  }

  // Minimax backwards along capture sequence
  let score = gains[gains.length - 1];
  for (let i = gains.length - 2; i >= 1; i--) {
    score = Math.max(0, gains[i] - score);
  }
  return gains[0] - score;
}

/**
 * Checks if `fen` move `uci` lands on a square that forks 2+ valuable enemy targets
 * (King or pieces worth >= 3, or undefended pieces).
 */
function detectForkTargets(fen: string, uci: string): string[] {
  const obj = uciToMoveObj(uci);
  if (!obj) return [];

  const c = new Chess(fen);
  let moved;
  try {
    moved = c.move(obj);
  } catch {
    return [];
  }

  const moverColor = moved.color;
  const oppColor: Color = moverColor === 'w' ? 'b' : 'w';
  const movedPieceValue = PIECE_VALUES[moved.piece];

  // Temporarily flip turn back to moverColor to see squares attacked from `obj.to`
  const parts = c.fen().split(' ');
  parts[1] = moverColor;
  parts[3] = '-';
  let probe: Chess;
  try {
    probe = new Chess(parts.join(' '));
  } catch {
    return [];
  }

  const targets: string[] = [];
  const board = probe.board();
  for (const row of board) {
    for (const sq of row) {
      if (!sq || sq.color !== oppColor) continue;
      const attackers = probe.attackers(sq.square, moverColor);
      if (attackers.includes(obj.to as Square)) {
        const targetVal = PIECE_VALUES[sq.type];
        const isDefended = probe.isAttacked(sq.square, oppColor);
        if (sq.type === 'k' || targetVal > movedPieceValue || !isDefended) {
          targets.push(`${PIECE_NAMES[sq.type]} on ${sq.square}`);
        }
      }
    }
  }

  return targets.length >= 2 ? targets.slice(0, 2) : [];
}

function detectPinOrSkewer(fenAfter: string, moverColor: Color, movedTo: string): {
  kind: 'pin' | 'skewer';
  target: string;
} | null {
  const c = new Chess(fenAfter);
  const piece = c.get(movedTo as Square);
  if (!piece || !['b', 'r', 'q'].includes(piece.type)) return null;

  const oppColor: Color = moverColor === 'w' ? 'b' : 'w';
  const dirs: Array<[number, number]> = [];
  if (piece.type === 'b' || piece.type === 'q') {
    dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
  }
  if (piece.type === 'r' || piece.type === 'q') {
    dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);
  }

  const fileIdx = movedTo.charCodeAt(0) - 97;
  const rankIdx = Number(movedTo[1]) - 1;

  for (const [df, dr] of dirs) {
    let f = fileIdx + df;
    let r = rankIdx + dr;
    let firstPiece: { type: PieceSymbol; color: Color; square: string } | null = null;
    while (f >= 0 && f < 8 && r >= 0 && r < 8) {
      const sq = `${String.fromCharCode(97 + f)}${r + 1}` as Square;
      const p = c.get(sq);
      if (p) {
        if (!firstPiece) {
          if (p.color !== oppColor) break;
          firstPiece = { type: p.type, color: p.color, square: sq };
        } else {
          if (p.color === oppColor && (p.type === 'k' || PIECE_VALUES[p.type] > PIECE_VALUES[firstPiece.type])) {
            return {
              kind: PIECE_VALUES[firstPiece.type] < PIECE_VALUES[p.type] ? 'pin' : 'skewer',
              target: `${PIECE_NAMES[firstPiece.type]} on ${firstPiece.square}`
            };
          }
          break;
        }
      }
      f += df;
      r += dr;
    }
  }
  return null;
}

/**
 * Inspects material balance (White - Black in pawns) from a FEN.
 */
export function materialBalance(fen: string): number {
  const c = new Chess(fen);
  let bal = 0;
  for (const row of c.board()) {
    for (const sq of row) {
      if (!sq || sq.type === 'k') continue;
      bal += sq.color === 'w' ? PIECE_VALUES[sq.type] : -PIECE_VALUES[sq.type];
    }
  }
  return bal;
}

export function computeSacrificedMaterial(
  fenBefore: string,
  fenAfter: string,
  moverColor: 'w' | 'b',
  oppReplyUci: string
): number {
  const balBefore = materialBalance(fenBefore);
  const cAfter = new Chess(fenAfter);
  const balAfterMove = materialBalance(fenAfter);

  // Also check if opponent's immediate reply captures the moved piece for free
  let balAfterReply = balAfterMove;
  const replyObj = uciToMoveObj(oppReplyUci);
  if (replyObj) {
    try {
      const r = cAfter.move(replyObj);
      if (r.isCapture()) {
        balAfterReply = materialBalance(cAfter.fen());
      }
    } catch {
      // ignore
    }
  }

  const diffMover = moverColor === 'w' ? balBefore - balAfterReply : balAfterReply - balBefore;
  return Math.max(0, diffMover);
}

export function extractMotifs(params: {
  fenBefore: string;
  fenAfter: string;
  playedUci: string;
  playedSan: string;
  bestMoveUci: string;
  pvAfterPlayed: string[]; // Opponent's top PV after played move
  pvFromBest: string[]; // Mover's top PV if bestMove had been played
  mateBefore: number | null;
  mateAfter: number | null;
  winDrop: number;
  isBook: boolean;
  isGreat: boolean;
  isBrilliant: boolean;
  moveNumber: number;
  color: 'w' | 'b';
}): MotifFact[] {
  const {
    fenBefore,
    fenAfter,
    playedUci,
    playedSan,
    bestMoveUci,
    pvAfterPlayed,
    pvFromBest,
    mateBefore,
    mateAfter,
    winDrop,
    isBook,
    isGreat,
    isBrilliant,
    moveNumber,
    color
  } = params;

  const motifs: MotifFact[] = [];
  const chessBefore = new Chess(fenBefore);
  const chessAfter = new Chess(fenAfter);
  const playedObj = uciToMoveObj(playedUci);

  if (isBook) {
    motifs.push({ type: 'book' });
    return motifs;
  }

  if (chessAfter.isCheckmate()) {
    motifs.push({ type: 'mate_delivered' });
    return motifs;
  }

  const moverMateSign = color === 'w' ? 1 : -1;

  // Did player walk into a forced mate?
  if (mateAfter !== null && mateAfter * moverMateSign < 0 && (mateBefore === null || mateBefore * moverMateSign >= 0)) {
    motifs.push({ type: 'blundered_mate', mateIn: Math.abs(mateAfter) });
  }

  // Did player miss a forced mate?
  if (mateBefore !== null && mateBefore * moverMateSign > 0 && (mateAfter === null || mateAfter * moverMateSign <= 0)) {
    motifs.push({ type: 'missed_mate', mateIn: Math.abs(mateBefore) });
  }

  // If blunder/mistake/inaccuracy/miss: check what opponent's reply wins OR what bestMove missed
  if (winDrop >= 5.5) {
    const oppFirstReply = pvAfterPlayed[0] || '';
    const oppCaptureGain = oppFirstReply ? evaluateCaptureGain(fenAfter, oppFirstReply) : 0;

    if (oppCaptureGain >= 1 && oppFirstReply) {
      const oppMoveObj = uciToMoveObj(oppFirstReply);
      const victim = oppMoveObj ? chessAfter.get(oppMoveObj.to as Square) : undefined;
      const attacker = oppMoveObj ? chessAfter.get(oppMoveObj.from as Square) : undefined;
      const playedPieceAfter = playedObj ? chessAfter.get(playedObj.to as Square) : undefined;
      const wasCapturedBefore = playedObj ? Boolean(chessBefore.get(playedObj.to as Square)) : false;

      // Did player make an unfavorable trade on the target square?
      if (wasCapturedBefore && oppMoveObj && oppMoveObj.to === playedObj?.to && oppCaptureGain >= 2) {
        motifs.push({
          type: 'bad_trade',
          targetPiece: playedPieceAfter ? PIECE_NAMES[playedPieceAfter.type] : 'piece',
          targetSquare: oppMoveObj.to,
          materialGain: oppCaptureGain
        });
      } else if (victim) {
        motifs.push({
          type: 'hanging_piece',
          targetPiece: PIECE_NAMES[victim.type],
          targetSquare: oppMoveObj?.to,
          attackerPiece: attacker ? PIECE_NAMES[attacker.type] : undefined,
          attackerSquare: oppMoveObj?.from,
          materialGain: oppCaptureGain
        });
      }
    }

    // Did opponent's reply create a fork?
    if (oppFirstReply) {
      const oppFork = detectForkTargets(fenAfter, oppFirstReply);
      if (oppFork.length >= 2) {
        const oppObj = uciToMoveObj(oppFirstReply);
        const oppPiece = oppObj ? chessAfter.get(oppObj.from as Square) : undefined;
        motifs.push({
          type: 'walked_into_fork',
          attackerPiece: oppPiece ? PIECE_NAMES[oppPiece.type] : 'piece',
          targetSquare: oppObj?.to,
          forkTargets: oppFork
        });
      }
    }

    // Did player miss a winning capture or fork with bestMove?
    if (bestMoveUci && bestMoveUci !== playedUci) {
      const bestGain = evaluateCaptureGain(fenBefore, bestMoveUci);
      if (bestGain >= 1) {
        const bmObj = uciToMoveObj(bestMoveUci);
        const missedTarget = bmObj ? chessBefore.get(bmObj.to as Square) : undefined;
        if (missedTarget) {
          motifs.push({
            type: 'missed_capture',
            targetPiece: PIECE_NAMES[missedTarget.type],
            targetSquare: bmObj?.to,
            materialGain: bestGain
          });
        }
      }
      const bestFork = detectForkTargets(fenBefore, bestMoveUci);
      if (bestFork.length >= 2) {
        motifs.push({
          type: 'missed_fork',
          forkTargets: bestFork,
          targetSquare: bestMoveUci.slice(2, 4)
        });
      }
    }

    if (motifs.length === 0) {
      // Check if king is exposed / checks
      const oppReplyCheck = pvAfterPlayed[0] && uciToSan(fenAfter, pvAfterPlayed[0]).includes('+');
      if (oppReplyCheck) {
        motifs.push({ type: 'king_exposure' });
      } else {
        motifs.push({ type: 'positional_drift' });
      }
    }

    return motifs;
  }

  // Good / Best / Great / Brilliant moves: identify concrete positive idea!
  if (isBrilliant) {
    motifs.push({ type: 'brilliant_sacrifice' });
  }
  if (isGreat) {
    motifs.push({ type: 'only_move' });
  }

  // Check if player captured a free/hanging piece cleanly
  if (playedSan.includes('x')) {
    const gain = evaluateCaptureGain(fenBefore, playedUci);
    if (gain >= 1 && playedObj) {
      const captured = chessBefore.get(playedObj.to as Square);
      if (captured) {
        motifs.push({
          type: 'free_capture',
          targetPiece: PIECE_NAMES[captured.type],
          targetSquare: playedObj.to,
          materialGain: gain
        });
      }
    } else if (gain === 0) {
      motifs.push({ type: 'good_trade' });
    }
  }

  // Did player create a fork?
  const forkTargets = detectForkTargets(fenBefore, playedUci);
  if (forkTargets.length >= 2) {
    motifs.push({
      type: 'fork',
      forkTargets,
      targetSquare: playedObj?.to
    });
  }

  // Did player create a pin or skewer?
  if (playedObj) {
    const pinOrSkewer = detectPinOrSkewer(fenAfter, color, playedObj.to);
    if (pinOrSkewer) {
      motifs.push({
        type: 'pin_or_skewer',
        targetPiece: pinOrSkewer.target
      });
    }
  }

  if (playedSan === 'O-O' || playedSan === 'O-O-O') {
    motifs.push({ type: 'castle' });
  }
  if (playedSan.includes('=')) {
    motifs.push({ type: 'promotion' });
  }
  if (chessAfter.isCheck()) {
    motifs.push({ type: 'check_pressure' });
  }

  if (playedObj) {
    const movedPiece = chessAfter.get(playedObj.to as Square);
    if (movedPiece && (movedPiece.type === 'n' || movedPiece.type === 'b') && moveNumber <= 12) {
      const backRank = color === 'w' ? '1' : '8';
      if (playedObj.from[1] === backRank) {
        motifs.push({
          type: 'development',
          attackerPiece: PIECE_NAMES[movedPiece.type],
          targetSquare: playedObj.to
        });
      }
    }
    if (movedPiece?.type === 'p') {
      if (['d4', 'e4', 'c4', 'd5', 'e5', 'c5'].includes(playedObj.to) && moveNumber <= 14) {
        motifs.push({ type: 'center_control', targetSquare: playedObj.to });
      } else if ((color === 'w' && Number(playedObj.to[1]) >= 6) || (color === 'b' && Number(playedObj.to[1]) <= 3)) {
        motifs.push({ type: 'passed_pawn', targetSquare: playedObj.to });
      }
    }
    if (movedPiece?.type === 'r' && ['c', 'd', 'e', 'f'].includes(playedObj.to[0])) {
      motifs.push({ type: 'rook_open_file', targetSquare: playedObj.to });
    }
  }

  if (motifs.length === 0) {
    motifs.push({ type: 'solid' });
  }

  // Keep pvFromBest referenced cleanly if needed for follow-ups
  void pvFromBest;

  return motifs;
}

export function buildFollowUpSteps(
  startFen: string,
  pvUci: string[],
  maxSteps = 4
): FollowUpStep[] {
  const steps: FollowUpStep[] = [];
  const c = new Chess(startFen);

  for (let i = 0; i < Math.min(pvUci.length, maxSteps); i++) {
    const obj = uciToMoveObj(pvUci[i]);
    if (!obj) break;
    const targetBefore = c.get(obj.to as Square);
    try {
      const moved = c.move(obj);
      const pieceName = PIECE_NAMES[moved.piece];
      let note = `${pieceName[0].toUpperCase() + pieceName.slice(1)} moves to ${moved.to}.`;
      if (c.isCheckmate()) {
        note = `${moved.san} delivers checkmate!`;
      } else if (moved.isCapture() && targetBefore) {
        note = `Takes the ${PIECE_NAMES[targetBefore.type]} on ${moved.to}.`;
      } else if (c.isCheck()) {
        note = `Checks the king on ${moved.to}.`;
      }
      steps.push({
        san: moved.san,
        from: moved.from,
        to: moved.to,
        fen: c.fen(),
        note
      });
    } catch {
      break;
    }
  }

  return steps;
}
