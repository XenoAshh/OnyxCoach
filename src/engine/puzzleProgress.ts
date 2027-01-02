import { Chess } from 'chess.js';
import { PUZZLE_TIERS, TIER_MAP } from '../data/puzzles';
import type { PuzzleProgressState, PuzzleTierId, PuzzleTierMeta, TrainingPuzzle } from '../types/puzzles';

const STORAGE_KEY = 'onyxcoach_puzzle_progress_v1';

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

const TIER_BASE_PAYOUTS: Record<PuzzleTierId, [number, number, number]> = {
  wood: [15, 20, 25],
  iron: [16, 21, 26],
  bronze: [18, 23, 28],
  silver: [19, 25, 31],
  gold: [20, 27, 33],
  platinum: [22, 29, 35],
  diamond: [23, 30, 37],
  obsidian: [24, 30, 39]
};

const DEFAULT_PROGRESS: PuzzleProgressState = {
  completedIds: [],
  maxUnlockedIndex: 0,
  levelXp: 0,
  totalPoints: 0,
  puzzleStreak: 0,
  bestStreak: 0,
  prestige: 0,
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

export function getPuzzleGlobalIndex(tier: PuzzleTierId, stage: number): number {
  if (stage <= 0) return -1;
  const clampedStage = Math.max(1, Math.min(20, stage));
  const tierIndex = TIER_ORDER.indexOf(tier);
  return tierIndex >= 0 ? tierIndex * 20 + (clampedStage - 1) : -1;
}

export function getLevelMetaFromGlobalIndex(globalIndex: number): {
  tier: PuzzleTierId;
  level: number;
  globalIndex: number;
} {
  const clamped = Math.max(0, Math.min(159, Math.floor(globalIndex)));
  const tierIdx = Math.floor(clamped / 20);
  const level = (clamped % 20) + 1;
  return {
    tier: TIER_ORDER[tierIdx] || 'wood',
    level,
    globalIndex: clamped
  };
}

/**
 * Points required to fill the bar and complete a specific level (0..159).
 * Early Wood levels take ~3 clean solves (45..100 pts) and gradually scale
 * through Iron..Obsidian (~4-10 puzzles per level), matching Chess.com's pace.
 */
export function getLevelGoalPoints(globalIndex: number): number {
  const clamped = Math.max(0, Math.min(159, Math.floor(globalIndex)));
  const tierIdx = Math.floor(clamped / 20);
  const levelInTier = (clamped % 20) + 1; // 1..20
  return Math.round(45 + tierIdx * 24 + (levelInTier - 1) * (3 + tierIdx * 0.8));
}

export function resolveMaxUnlockedIndex(state: PuzzleProgressState): number {
  let maxIdx =
    typeof state.maxUnlockedIndex === 'number' && Number.isFinite(state.maxUnlockedIndex)
      ? state.maxUnlockedIndex
      : 0;

  // Backwards migration ONLY if legacy state had completedIds without any totalPoints tracked yet
  if ((typeof state.totalPoints !== 'number' || state.totalPoints === 0) && state.completedIds.length > 0 && maxIdx === 0) {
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
  }
  return Math.min(159, Math.max(0, Math.floor(maxIdx)));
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

    const legacyXp =
      typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? Math.max(0, Math.round(parsed.xp)) : 0;
    const totalPoints =
      typeof parsed.totalPoints === 'number' && Number.isFinite(parsed.totalPoints)
        ? Math.max(0, Math.round(parsed.totalPoints))
        : legacyXp;

    const baseState: PuzzleProgressState = {
      completedIds,
      maxUnlockedIndex:
        typeof parsed.maxUnlockedIndex === 'number' && Number.isFinite(parsed.maxUnlockedIndex)
          ? Math.max(0, Math.min(159, Math.floor(parsed.maxUnlockedIndex)))
          : 0,
      levelXp:
        typeof parsed.levelXp === 'number' && Number.isFinite(parsed.levelXp)
          ? Math.max(0, Math.round(parsed.levelXp))
          : 0,
      totalPoints,
      puzzleStreak:
        typeof parsed.puzzleStreak === 'number' && Number.isFinite(parsed.puzzleStreak)
          ? Math.max(0, Math.round(parsed.puzzleStreak))
          : 0,
      bestStreak:
        typeof parsed.bestStreak === 'number' && Number.isFinite(parsed.bestStreak)
          ? Math.max(0, Math.round(parsed.bestStreak))
          : 0,
      prestige:
        typeof parsed.prestige === 'number' && Number.isFinite(parsed.prestige)
          ? Math.max(0, Math.floor(parsed.prestige))
          : 0,
      puzzleRating:
        typeof parsed.puzzleRating === 'number' && Number.isFinite(parsed.puzzleRating)
          ? Math.max(250, Math.min(3200, Math.round(parsed.puzzleRating)))
          : DEFAULT_PROGRESS.puzzleRating,
      xp: totalPoints,
      streak:
        typeof parsed.streak === 'number' && Number.isFinite(parsed.streak)
          ? Math.max(0, Math.round(parsed.streak))
          : 0,
      lastSolvedDate: typeof parsed.lastSolvedDate === 'string' ? parsed.lastSolvedDate : null,
      selectedTier: validTier
    };

    const resolvedIdx = resolveMaxUnlockedIndex(baseState);
    const goal = getLevelGoalPoints(resolvedIdx);

    return {
      ...baseState,
      maxUnlockedIndex: resolvedIdx,
      levelXp: Math.min(goal - 1, baseState.levelXp)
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
  basePoints: number;
  speedBonus: number;
  streakBonus: number;
  cleanBonus: number;
  ratingDelta: number;
  prevLevelIndex: number;
  prevLevelXp: number;
  prevLevelGoal: number;
  newLevelIndex: number;
  newLevelXp: number;
  newLevelGoal: number;
  leveledUp: boolean;
  leveledUpCount: number;
  promotedFrom?: PuzzleTierId;
  promotedTo?: PuzzleTierId;
  firstTimeClear: boolean;
}

export function computePuzzleBasePayout(puzzle: TrainingPuzzle): number {
  const [easy, medium, hard] = TIER_BASE_PAYOUTS[puzzle.tier] || [15, 20, 25];
  if (puzzle.solution.length >= 5) return hard;
  if (puzzle.solution.length >= 3) return medium;
  return easy;
}

export function recordPuzzleSolve(
  state: PuzzleProgressState,
  puzzle: TrainingPuzzle,
  usedHints: number,
  wrongMoves: number,
  elapsedSec = 12
): SolveOutcome {
  const firstTimeClear = !state.completedIds.includes(puzzle.id);
  const cleanSolve = usedHints === 0 && wrongMoves === 0;

  const baseRaw = puzzle.id.startsWith('daily-') ? 35 : computePuzzleBasePayout(puzzle);
  const basePoints = cleanSolve
    ? baseRaw
    : Math.max(8, Math.round(baseRaw * 0.55) - usedHints * 2);

  const speedBonus = !cleanSolve
    ? 0
    : elapsedSec <= 8
      ? 5
      : elapsedSec <= 16
        ? 3
        : elapsedSec <= 28
          ? 1
          : 0;

  const nextPuzzleStreak = cleanSolve ? state.puzzleStreak + 1 : 0;
  const streakBonus = cleanSolve ? Math.min(10, Math.max(0, state.puzzleStreak) * 2) : 0;
  const cleanBonus = cleanSolve ? 2 : 0;

  const xpGained = basePoints + speedBonus + streakBonus + cleanBonus;

  // Elo adjustment
  const expected = 1 / (1 + Math.pow(10, (puzzle.elo - state.puzzleRating) / 400));
  const rawGain = Math.round(28 * (1 - expected));
  let ratingDelta = cleanSolve
    ? Math.max(8, rawGain + 4)
    : Math.max(1, Math.round(Math.max(4, rawGain) / (1 + usedHints + wrongMoves)));
  if (!firstTimeClear) {
    ratingDelta = Math.max(1, Math.round(ratingDelta / 3));
  }

  const nextRating = Math.min(3000, state.puzzleRating + ratingDelta);

  const today = todayIsoDate();
  const yest = yesterdayIsoDate();
  let nextDailyStreak = state.streak;
  if (state.lastSolvedDate === today) {
    nextDailyStreak = Math.max(1, state.streak);
  } else if (state.lastSolvedDate === yest) {
    nextDailyStreak = state.streak + 1;
  } else {
    nextDailyStreak = 1;
  }

  const prevLevelIndex = resolveMaxUnlockedIndex(state);
  const prevLevelXp = state.levelXp;
  const prevLevelGoal = getLevelGoalPoints(prevLevelIndex);

  let nextLevelIndex = prevLevelIndex;
  let nextLevelXp = prevLevelXp + xpGained;
  let nextPrestige = state.prestige;
  let leveledUpCount = 0;

  while (nextLevelXp >= getLevelGoalPoints(nextLevelIndex)) {
    nextLevelXp -= getLevelGoalPoints(nextLevelIndex);
    leveledUpCount++;
    if (nextLevelIndex < 159) {
      nextLevelIndex++;
    } else {
      nextPrestige++;
      nextLevelIndex = 0;
    }
  }

  const prevTier = getLevelMetaFromGlobalIndex(prevLevelIndex).tier;
  const nextTier = getLevelMetaFromGlobalIndex(nextLevelIndex).tier;

  const nextCompleted = firstTimeClear ? [...state.completedIds, puzzle.id] : state.completedIds;
  const nextTotalPoints = state.totalPoints + xpGained;

  const next: PuzzleProgressState = {
    completedIds: nextCompleted,
    maxUnlockedIndex: nextLevelIndex,
    levelXp: nextLevelXp,
    totalPoints: nextTotalPoints,
    puzzleStreak: nextPuzzleStreak,
    bestStreak: Math.max(state.bestStreak, nextPuzzleStreak),
    prestige: nextPrestige,
    puzzleRating: nextRating,
    xp: nextTotalPoints,
    streak: nextDailyStreak,
    lastSolvedDate: today,
    selectedTier: nextTier
  };

  savePuzzleProgress(next);

  return {
    next,
    xpGained,
    basePoints,
    speedBonus,
    streakBonus,
    cleanBonus,
    ratingDelta,
    prevLevelIndex,
    prevLevelXp,
    prevLevelGoal,
    newLevelIndex: nextLevelIndex,
    newLevelXp: nextLevelXp,
    newLevelGoal: getLevelGoalPoints(nextLevelIndex),
    leveledUp: leveledUpCount > 0,
    leveledUpCount,
    promotedFrom: prevTier !== nextTier ? prevTier : undefined,
    promotedTo: prevTier !== nextTier ? nextTier : undefined,
    firstTimeClear
  };
}

export function resetSessionStreakOnMiss(state: PuzzleProgressState): PuzzleProgressState {
  if (state.puzzleStreak === 0) return state;
  const next = { ...state, puzzleStreak: 0 };
  savePuzzleProgress(next);
  return next;
}

export function isPuzzleUnlocked(
  state: PuzzleProgressState,
  tier: PuzzleTierId,
  stage: number
): boolean {
  if (stage <= 0) return true; // Daily challenge is always unlocked
  if (state.prestige > 0) return true;
  const idx = getPuzzleGlobalIndex(tier, stage);
  if (idx < 0) return true;
  return idx <= resolveMaxUnlockedIndex(state);
}

export function pickNextPuzzleForLevel(
  allPuzzles: TrainingPuzzle[],
  state: PuzzleProgressState,
  targetTier: PuzzleTierId,
  targetStage: number,
  excludeIds: Set<string>
): TrainingPuzzle {
  const completedSet = new Set(state.completedIds);
  const tierMeta = TIER_MAP[targetTier] || TIER_MAP.wood;
  const stageFraction = (Math.max(1, Math.min(20, targetStage)) - 1) / 19;
  const targetElo = Math.round(tierMeta.minElo + (tierMeta.maxElo - tierMeta.minElo) * stageFraction);

  const tierPool = allPuzzles.filter((p) => p.tier === targetTier);

  // 1. Prefer exact stage core puzzle if unsolved & not excluded
  const exactCore = tierPool.find(
    (p) => p.stage === targetStage && !completedSet.has(p.id) && !excludeIds.has(p.id)
  );
  if (exactCore) return exactCore;

  // 2. Any unsolved puzzle in the tier not excluded, ranked by closeness to targetElo & core before variants
  const unsolvedInTier = tierPool
    .filter((p) => !completedSet.has(p.id) && !excludeIds.has(p.id))
    .sort((a, b) => {
      const scoreA = Math.abs(a.elo - targetElo) + (a.variant && a.variant !== 'core' ? 40 : 0);
      const scoreB = Math.abs(b.elo - targetElo) + (b.variant && b.variant !== 'core' ? 40 : 0);
      return scoreA - scoreB;
    });
  if (unsolvedInTier.length > 0) return unsolvedInTier[0];

  // 3. Any unsolved puzzle in adjacent tier (so player keeps getting fresh puzzles!)
  const anyUnsolved = allPuzzles
    .filter((p) => !completedSet.has(p.id) && !excludeIds.has(p.id))
    .sort((a, b) => Math.abs(a.elo - targetElo) - Math.abs(b.elo - targetElo));
  if (anyUnsolved.length > 0) return anyUnsolved[0];

  // 4. Fallback inside tier (excluding just-played IDs) if the entire 480+ puzzle bank has been beaten
  const nonRepeated = tierPool.filter((p) => !excludeIds.has(p.id));
  if (nonRepeated.length > 0) {
    return nonRepeated[Math.floor(Math.random() * nonRepeated.length)];
  }
  return tierPool[0] || allPuzzles[0];
}

export function resetPuzzleProgress(): PuzzleProgressState {
  const fresh: PuzzleProgressState = { ...DEFAULT_PROGRESS };
  savePuzzleProgress(fresh);
  return fresh;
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

const DAILY_SEEN_KEY = 'onyxcoach_daily_done_date_v1';
const SEEN_TIER_KEY = 'onyxcoach_seen_tier_unlock_v1';

export function buildOfflineDailyPuzzle(
  allPuzzles: TrainingPuzzle[],
  offset = 0
): TrainingPuzzle {
  const pool = allPuzzles.filter((p) => p.elo >= 1000);
  const source = pool.length > 0 ? pool : allPuzzles;
  const iso = todayIsoDate();
  let hash = 0;
  for (let i = 0; i < iso.length; i++) {
    hash = (hash * 31 + iso.charCodeAt(i)) >>> 0;
  }
  const idx = (hash + Math.max(0, offset) * 37) % source.length;
  const picked = source[idx] || source[0];
  return {
    ...picked,
    id: offset === 0 ? `daily-${iso}` : `daily-${iso}-alt-${offset}`,
    stage: 0,
    theme: offset === 0 ? `Daily Puzzle • ${picked.theme}` : `Bonus Daily • ${picked.theme}`
  };
}

export function isDailyCompletedToday(): boolean {
  try {
    return localStorage.getItem(DAILY_SEEN_KEY) === todayIsoDate();
  } catch {
    return false;
  }
}

export function markDailyCompletedToday(): void {
  try {
    localStorage.setItem(DAILY_SEEN_KEY, todayIsoDate());
  } catch {
    // ignore
  }
}

export function getLastSeenUnlockedTierIndex(): number {
  try {
    const raw = localStorage.getItem(SEEN_TIER_KEY);
    if (raw === null) return -1;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.max(0, Math.min(7, Math.floor(n))) : 0;
  } catch {
    return 0;
  }
}

export function setLastSeenUnlockedTierIndex(tierIndex: number): void {
  try {
    localStorage.setItem(SEEN_TIER_KEY, String(Math.max(0, Math.min(7, Math.floor(tierIndex)))));
  } catch {
    // ignore
  }
}

