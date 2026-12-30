import { Chess } from 'chess.js';
import { PUZZLE_TIERS, TIER_MAP } from '../data/puzzles';
import type { PuzzleProgressState, PuzzleTierId, PuzzleTierMeta, TrainingPuzzle } from '../types/puzzles';

const STORAGE_KEY = 'onyxcoach_puzzle_progress_v1';

const DEFAULT_PROGRESS: PuzzleProgressState = {
  completedIds: [],
  maxUnlockedIndex: 0,
  puzzleRating: 480,
  xp: 0,
  streak: 0,
  lastSolvedDate: null,
  selectedTier: 'wood'
};

export function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function yesterdayIsoDate(): string {
  const dt = new Date(Date.now() - 86400000);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadPuzzleProgress(): PuzzleProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<PuzzleProgressState>;
    const validTier: PuzzleTierId =
      parsed.selectedTier && TIER_MAP[parsed.selectedTier] ? parsed.selectedTier : 'wood';
    const completedIds = Array.isArray(parsed.completedIds)
      ? parsed.completedIds.filter((x) => typeof x === 'string')
      : [];
    const baseState: PuzzleProgressState = {
      completedIds,
      maxUnlockedIndex:
        typeof parsed.maxUnlockedIndex === 'number' && Number.isFinite(parsed.maxUnlockedIndex)
          ? Math.max(0, Math.floor(parsed.maxUnlockedIndex))
          : 0,
      puzzleRating: typeof parsed.puzzleRating === 'number' && Number.isFinite(parsed.puzzleRating)
        ? Math.max(250, Math.min(3200, Math.round(parsed.puzzleRating)))
        : DEFAULT_PROGRESS.puzzleRating,
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? Math.max(0, Math.round(parsed.xp)) : 0,
      streak: typeof parsed.streak === 'number' && Number.isFinite(parsed.streak) ? Math.max(0, Math.round(parsed.streak)) : 0,
      lastSolvedDate: typeof parsed.lastSolvedDate === 'string' ? parsed.lastSolvedDate : null,
      selectedTier: validTier
    };
    return {
      ...baseState,
      maxUnlockedIndex: resolveMaxUnlockedIndex(baseState)
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function savePuzzleProgress(state: PuzzleProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getRankTierForRating(rating: number): PuzzleTierMeta {
  for (let i = PUZZLE_TIERS.length - 1; i >= 0; i--) {
    if (rating >= PUZZLE_TIERS[i].minElo) {
      return PUZZLE_TIERS[i];
    }
  }
  return PUZZLE_TIERS[0];
}

export interface SolveOutcome {
  next: PuzzleProgressState;
  xpGained: number;
  ratingDelta: number;
  promotedFrom?: PuzzleTierId;
  promotedTo?: PuzzleTierId;
  firstTimeClear: boolean;
}

export function recordPuzzleSolve(
  state: PuzzleProgressState,
  puzzle: TrainingPuzzle,
  usedHints: number,
  wrongMoves: number
): SolveOutcome {
  const firstTimeClear = !state.completedIds.includes(puzzle.id);
  const cleanSolve = usedHints === 0 && wrongMoves === 0;
  const baseXp = cleanSolve ? 20 : Math.max(6, 16 - usedHints * 3 - wrongMoves * 2);
  const xpGained = firstTimeClear ? baseXp : Math.max(4, Math.round(baseXp / 2));

  // Elo adjustment scaled gently so clean solves reward real rating progress
  const expected = 1 / (1 + Math.pow(10, (puzzle.elo - state.puzzleRating) / 400));
  const rawGain = Math.round(32 * (1 - expected));
  let ratingDelta = cleanSolve
    ? Math.max(10, rawGain + 4)
    : Math.max(2, Math.round(Math.max(4, rawGain) / (1 + usedHints + wrongMoves)));

  if (!firstTimeClear) {
    ratingDelta = Math.max(1, Math.round(ratingDelta / 3));
  }

  const prevTier = getRankTierForRating(state.puzzleRating);
  const nextRating = Math.min(3000, state.puzzleRating + ratingDelta);
  const nextTier = getRankTierForRating(nextRating);

  const today = todayIsoDate();
  const yest = yesterdayIsoDate();
  let nextStreak = state.streak;
  if (state.lastSolvedDate === today) {
    nextStreak = Math.max(1, state.streak);
  } else if (state.lastSolvedDate === yest) {
    nextStreak = state.streak + 1;
  } else {
    nextStreak = 1;
  }

  const nextCompleted = firstTimeClear ? [...state.completedIds, puzzle.id] : state.completedIds;
  const currentUnlocked = resolveMaxUnlockedIndex(state);
  const solvedIdx = getPuzzleGlobalIndex(puzzle.tier, puzzle.stage);
  const nextUnlocked =
    solvedIdx >= 0 ? Math.min(159, Math.max(currentUnlocked, solvedIdx + 1)) : currentUnlocked;

  const next: PuzzleProgressState = {
    completedIds: nextCompleted,
    maxUnlockedIndex: nextUnlocked,
    puzzleRating: nextRating,
    xp: state.xp + xpGained,
    streak: nextStreak,
    lastSolvedDate: today,
    selectedTier: puzzle.tier !== 'wood' || state.selectedTier === 'wood' ? puzzle.tier : state.selectedTier
  };

  savePuzzleProgress(next);

  return {
    next,
    xpGained,
    ratingDelta,
    promotedFrom: prevTier.id !== nextTier.id ? prevTier.id : undefined,
    promotedTo: prevTier.id !== nextTier.id ? nextTier.id : undefined,
    firstTimeClear
  };
}

export function buildDailyTrainingPuzzle(raw: {
  title?: string;
  fen: string;
  pgn: string;
  url?: string;
}): TrainingPuzzle | null {
  try {
    const startChess = new Chess(raw.fen);
    const parser = new Chess();
    parser.loadPgn(raw.pgn);
    const verboseMoves = parser.history({ verbose: true });
    if (verboseMoves.length === 0) return null;

    // Ensure odd number of plies so puzzle ends on player's decisive move
    const clipped = verboseMoves.length % 2 === 1 ? verboseMoves : verboseMoves.slice(0, -1);
    if (clipped.length === 0) return null;

    const solution = clipped.map((m) => `${m.from}${m.to}${m.promotion || ''}`);
    const stepNotes = clipped.map((m, idx) =>
      idx % 2 === 0
        ? `Play ${m.san} to maintain the winning initiative!`
        : `Best defense: ${m.san}. Calculate the crisp continuation.`
    );

    const tier: PuzzleTierId =
      solution.length >= 7 ? 'diamond' : solution.length >= 5 ? 'platinum' : solution.length >= 3 ? 'gold' : 'silver';
    const elo =
      tier === 'diamond' ? 2020 : tier === 'platinum' ? 1760 : tier === 'gold' ? 1520 : 1280;

    const turnLabel = startChess.turn() === 'w' ? 'White' : 'Black';

    return {
      id: `daily-${todayIsoDate()}`,
      tier,
      stage: 0,
      elo,
      title: raw.title || 'Daily Tactical Challenge',
      theme: 'Daily Master Puzzle',
      fen: raw.fen,
      solution,
      prompt: `${turnLabel} to move — find the complete ${Math.ceil(solution.length / 2)}-move Daily Challenge winning line!`,
      nudge: `Start by inspecting forcing checks, captures, and threats from ${solution[0].slice(0, 2).toUpperCase()}.`,
      focusSquare: solution[0].slice(0, 2),
      lesson: `Daily Challenge Complete ("${raw.title || 'Daily Puzzle'}"). Always follow tactical combinations all the way to a stabilized or mating finish!`,
      stepNotes
    };
  } catch {
    return null;
  }
}

export const TIER_ORDER: PuzzleTierId[] = [
  'wood',
  'iron',
  'bronze',
  'silver',
  'gold',
  'platinum',
  'diamond',
  'obsidian'
];

export function getPuzzleGlobalIndex(tier: PuzzleTierId, stage: number): number {
  if (stage <= 0) return -1;
  const tierIndex = TIER_ORDER.indexOf(tier);
  return tierIndex >= 0 ? tierIndex * 20 + (stage - 1) : -1;
}

export function resolveMaxUnlockedIndex(state: PuzzleProgressState): number {
  let maxIdx = typeof state.maxUnlockedIndex === 'number' ? state.maxUnlockedIndex : 0;
  for (const id of state.completedIds) {
    const dash = id.lastIndexOf('-');
    if (dash > 0) {
      const tier = id.slice(0, dash) as PuzzleTierId;
      const stage = Number(id.slice(dash + 1));
      const idx = getPuzzleGlobalIndex(tier, stage);
      if (idx >= maxIdx) {
        maxIdx = idx + 1;
      }
    }
  }
  return Math.min(159, Math.max(0, maxIdx));
}

export function isPuzzleUnlocked(
  state: PuzzleProgressState,
  tier: PuzzleTierId,
  stage: number
): boolean {
  if (stage <= 0) return true; // Daily challenge is always unlocked
  const idx = getPuzzleGlobalIndex(tier, stage);
  if (idx < 0) return true;
  return idx <= resolveMaxUnlockedIndex(state);
}

export function resetPuzzleProgress(): PuzzleProgressState {
  const fresh: PuzzleProgressState = { ...DEFAULT_PROGRESS };
  savePuzzleProgress(fresh);
  return fresh;
}

