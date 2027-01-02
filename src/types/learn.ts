import type { BoardArrow } from './chess';

export type LearnSectionId =
  | 'learn_to_play'
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'advanced_strategy'
  | 'tactical_mastery'
  | 'endgame_mastery';

export type LearnPieceIcon = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';

export type LearnPartMode =
  | 'targets'      // Lichess Learn star collection (apples) on any board (even kingless!)
  | 'capture_all'  // Capture all undefended black pieces cleanly (capture.ts / combat.ts)
  | 'capture_best' // Capture the single highest-value undefended piece (value.ts)
  | 'make_check'   // Deliver a legal check in 1 move (check1.ts)
  | 'castle'       // Perform legal kingside or queenside castling (castling.ts)
  | 'puzzle';      // Full chess.js validated solution line (single or multi-move UCI!)

export interface LearnPart {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  fen: string;
  mode: LearnPartMode;
  targetSquares?: string[]; // stars/apples for 'targets'
  bestMove?: string;        // UCI for 'capture_best' or fallback hint
  solution?: string[];      // UCI line for 'puzzle' (alternating player / opponent replies)
  arrows?: BoardArrow[];
  flipped?: boolean;
  setupMove?: string;       // Optional opponent move played automatically at start (e.g. en passant!)
}

export interface LearnLesson {
  id: string;
  sectionId: LearnSectionId;
  orderInSection: number;
  globalOrder: number;
  title: string;
  subtitle: string;
  coachIntro: string;
  icon: LearnPieceIcon;
  parts: LearnPart[];
}

export interface LearnSection {
  id: LearnSectionId;
  title: string;
  subtitle: string;
  accent: string;
  tileBgA: string;
  tileBgB: string;
  glow: string;
  nodeTop: string;
  nodeTopHi: string;
  nodeRim: string;
  nodeBorder: string;
  lessons: LearnLesson[];
}

export interface LearnProgressState {
  completedPartIds: string[];
  completedLessonIds: string[];
  activeLessonId: string;
}
