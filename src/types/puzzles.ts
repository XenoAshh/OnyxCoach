export type PuzzleTierId =
  | 'wood'
  | 'iron'
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'diamond'
  | 'obsidian';

export interface PuzzleTierMeta {
  id: PuzzleTierId;
  rank: number;
  name: string;
  eloRange: string;
  minElo: number;
  maxElo: number;
  accent: string;
  tileBg: string;
  tileBorder: string;
  zoneTint: string;
  subtitle: string;
  coachTip: string;
}

export interface TrainingPuzzle {
  id: string;
  tier: PuzzleTierId;
  stage: number; // 1..20 level band inside tier
  elo: number;
  title: string;
  theme: string;
  fen: string;
  setupUci?: string;
  solution: string[]; // Alternating player/opponent UCI moves; odd length
  prompt: string;
  nudge: string;
  focusSquare: string;
  lesson: string;
  stepNotes: string[];
  variant?: 'core' | 'mirror' | 'inverted' | 'rotated';
}

export interface PuzzleProgressState {
  completedIds: string[];
  maxUnlockedIndex: number; // 0..159 frontier level (Wood Lv 1 = 0 .. Obsidian Lv 20 = 159)
  levelXp: number; // Points accumulated in current active level
  totalPoints: number; // Lifetime Journey score (e.g. 4,178)
  puzzleStreak: number; // Consecutive clean solve flame counter
  bestStreak: number;
  prestige: number; // Full 160-level Prestige completions
  puzzleRating: number;
  xp: number; // Mirrors totalPoints for compatibility
  streak: number; // Daily activity streak (days)
  lastSolvedDate: string | null;
  selectedTier: PuzzleTierId;
}
