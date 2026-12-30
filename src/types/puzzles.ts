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
  stage: number; // 1..10 inside tier
  elo: number;
  title: string;
  theme: string;
  fen: string;
  setupUci?: string; // Optional last move made right before fen (for highlight context)
  solution: string[]; // Alternating player/opponent UCI moves; odd length
  prompt: string;
  nudge: string;
  focusSquare: string;
  lesson: string;
  stepNotes: string[];
}

export interface PuzzleProgressState {
  completedIds: string[];
  maxUnlockedIndex: number;
  puzzleRating: number;
  xp: number;
  streak: number;
  lastSolvedDate: string | null;
  selectedTier: PuzzleTierId;
}
