import type {
  ClassificationCounts,
  MoveClassification,
  PhaseGrade,
  PhaseStats,
  AnalyzedMove
} from '../types/chess';

/**
 * Calibrated win probability (0..100 from White's perspective)
 * based on expected points logistic curve.
 */
export function evalToWinProb(cp: number, mate: number | null): number {
  if (mate !== null) {
    if (mate > 0) return 100;
    if (mate < 0) return 0;
    return 50;
  }
  const clamped = Math.max(-2500, Math.min(2500, cp));
  const raw = 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * clamped)) - 1);
  return Math.max(0, Math.min(100, raw));
}

export function formatEvalLabel(cp: number, mate: number | null): string {
  if (mate !== null) {
    if (mate === 0) return '0.0';
    return mate > 0 ? `+M${mate}` : `-M${Math.abs(mate)}`;
  }
  const pawns = cp / 100;
  if (Math.abs(pawns) < 0.05) return '0.00';
  return `${pawns > 0 ? '+' : ''}${pawns.toFixed(2)}`;
}

export function classifyMove(params: {
  isBook: boolean;
  playedUci: string;
  bestUci: string;
  moverWinBefore: number;
  moverWinAfter: number;
  secondBestWin: number | null;
  materialSacrificed: number;
  isCheckmate: boolean;
}): MoveClassification {
  const {
    isBook,
    playedUci,
    bestUci,
    moverWinBefore,
    moverWinAfter,
    secondBestWin,
    materialSacrificed,
    isCheckmate
  } = params;

  if (isBook) return 'book';

  const winDrop = Math.max(0, moverWinBefore - moverWinAfter);
  const isTopMove = playedUci === bestUci || winDrop <= 0.4;

  if (isCheckmate) {
    return materialSacrificed >= 2 ? 'brilliant' : 'best';
  }

  // Brilliant: intentional sacrifice (>= 2 pawns net material drop) that stays strong and near-best
  if (
    materialSacrificed >= 2 &&
    winDrop <= 3.0 &&
    moverWinAfter >= 45 &&
    moverWinBefore < 92
  ) {
    return 'brilliant';
  }

  // Great: found the only move in a sharp position or swung a tough spot
  if (
    isTopMove &&
    secondBestWin !== null &&
    moverWinAfter - secondBestWin >= 14 &&
    moverWinAfter >= 40
  ) {
    return 'great';
  }

  if (isTopMove) return 'best';
  if (winDrop <= 2.4) return 'excellent';
  if (winDrop <= 5.4) return 'good';

  // Miss: had a strong winning position / missed tactic, still roughly equal or playable instead of winning cleanly
  if (moverWinBefore >= 60 && winDrop >= 13 && moverWinAfter >= 42) {
    return 'miss';
  }

  if (winDrop <= 10.5) return 'inaccuracy';
  if (winDrop <= 20) return 'mistake';
  return 'blunder';
}

export function computeAccuracy(moves: AnalyzedMove[], color: 'w' | 'b'): number {
  const sideMoves = moves.filter((m) => m.color === color);
  if (sideMoves.length === 0) return 100;

  let totalScore = 0;
  for (const m of sideMoves) {
    if (m.classification === 'book' || m.classification === 'best' || m.classification === 'brilliant' || m.classification === 'great') {
      totalScore += 100;
    } else {
      const moveAcc = 103.1668 * Math.exp(-0.056 * m.winDrop) - 3.1669;
      totalScore += Math.max(0, Math.min(100, moveAcc));
    }
  }

  const avg = totalScore / sideMoves.length;
  return Math.round(avg * 10) / 10;
}

export function estimateGameRating(
  accuracy: number,
  ownRating: number,
  oppRating: number
): number {
  const baseline = Math.round((ownRating + oppRating) / 2) || 800;
  const expectedAcc = Math.min(93, Math.max(66, 65 + baseline * 0.011));
  const delta = (accuracy - expectedAcc) * 16;
  const raw = Math.round((baseline + delta) / 50) * 50;
  return Math.max(100, Math.min(2800, raw));
}

export function emptyCounts(): ClassificationCounts {
  return {
    brilliant: 0,
    great: 0,
    best: 0,
    excellent: 0,
    good: 0,
    book: 0,
    inaccuracy: 0,
    mistake: 0,
    miss: 0,
    blunder: 0
  };
}

export function countClassifications(
  moves: AnalyzedMove[],
  color: 'w' | 'b'
): ClassificationCounts {
  const counts = emptyCounts();
  for (const m of moves) {
    if (m.color === color) {
      counts[m.classification] += 1;
    }
  }
  return counts;
}

function gradeFromDrops(drops: number[]): PhaseGrade {
  if (drops.length === 0) return 'good';
  const avg = drops.reduce((a, b) => a + b, 0) / drops.length;
  const hasBlunder = drops.some((d) => d >= 20);
  if (!hasBlunder && avg <= 2.8) return 'great';
  if (!hasBlunder && avg <= 6.2) return 'good';
  if (avg <= 12) return 'inaccuracy';
  return 'mistake';
}

export function computePhaseStats(
  moves: AnalyzedMove[],
  color: 'w' | 'b'
): PhaseStats {
  const sideMoves = moves.filter((m) => m.color === color);
  const openingDrops: number[] = [];
  const tacticalDrops: number[] = [];
  const strategyDrops: number[] = [];
  const endDrops: number[] = [];

  const tacticalMotifs = new Set([
    'hanging_piece',
    'missed_capture',
    'free_capture',
    'fork',
    'missed_fork',
    'walked_into_fork',
    'pin_or_skewer',
    'bad_trade',
    'blundered_mate',
    'missed_mate',
    'mate_delivered',
    'brilliant_sacrifice',
    'only_move',
    'check_pressure'
  ]);

  for (const m of sideMoves) {
    const pieceCount = countNonPawnPieces(m.fenBefore);
    const hasTactic = m.motifs.some((t) => tacticalMotifs.has(t.type)) || m.san.includes('x') || m.san.includes('+');

    if (m.moveNumber <= 10) {
      openingDrops.push(m.winDrop);
    }
    if (hasTactic) {
      tacticalDrops.push(m.winDrop);
    } else if (m.moveNumber > 6) {
      strategyDrops.push(m.winDrop);
    }
    if (pieceCount <= 6) {
      endDrops.push(m.winDrop);
    }
  }

  return {
    opening: gradeFromDrops(openingDrops),
    tactics: gradeFromDrops(tacticalDrops),
    strategy: gradeFromDrops(strategyDrops),
    endgame: gradeFromDrops(endDrops)
  };
}

function countNonPawnPieces(fen: string): number {
  const boardPart = fen.split(' ')[0] || '';
  let count = 0;
  for (const ch of boardPart) {
    if ('nbrqNBRQ'.includes(ch)) count += 1;
  }
  return count;
}
