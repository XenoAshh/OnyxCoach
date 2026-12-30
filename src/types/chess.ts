export type EloBracket = 'beginner' | 'intermediate' | 'club' | 'advanced';

export type MoveClassification =
  | 'brilliant'
  | 'great'
  | 'best'
  | 'excellent'
  | 'good'
  | 'book'
  | 'inaccuracy'
  | 'mistake'
  | 'miss'
  | 'blunder';

export type MotifType =
  | 'book'
  | 'mate_delivered'
  | 'missed_mate'
  | 'blundered_mate'
  | 'hanging_piece'
  | 'missed_capture'
  | 'free_capture'
  | 'fork'
  | 'missed_fork'
  | 'walked_into_fork'
  | 'pin_or_skewer'
  | 'bad_trade'
  | 'good_trade'
  | 'castle'
  | 'development'
  | 'center_control'
  | 'passed_pawn'
  | 'rook_open_file'
  | 'promotion'
  | 'check_pressure'
  | 'only_move'
  | 'brilliant_sacrifice'
  | 'king_exposure'
  | 'positional_drift'
  | 'solid';

export interface BoardArrow {
  from: string;
  to: string;
  variant: 'punishment' | 'best' | 'retry';
}

export interface FollowUpStep {
  san: string;
  from: string;
  to: string;
  fen: string;
  note: string;
}

export interface MotifFact {
  type: MotifType;
  targetPiece?: string;
  targetSquare?: string;
  attackerPiece?: string;
  attackerSquare?: string;
  forkTargets?: string[];
  mateIn?: number;
  materialGain?: number;
}

export interface AnalyzedMove {
  ply: number; // 1-indexed half-move
  moveNumber: number;
  color: 'w' | 'b';
  san: string;
  uci: string;
  from: string;
  to: string;
  fenBefore: string;
  fenAfter: string;
  evalBefore: number; // centipawns, White perspective
  evalAfter: number; // centipawns, White perspective
  mateBefore: number | null; // White perspective (+ = white mates, - = black mates)
  mateAfter: number | null;
  winProbBefore: number; // 0..100 White perspective
  winProbAfter: number; // 0..100 White perspective
  winDrop: number; // 0..100 drop for the moving side
  bestMoveUci: string;
  bestMoveSan: string;
  pvUci: string[];
  pvSan: string[];
  classification: MoveClassification;
  openingName?: string;
  motifs: MotifFact[];
  headline: string;
  coachText: string;
  explainDetail: string;
  evalLabel: string;
  arrow: BoardArrow | null;
  bestArrow: BoardArrow | null;
  followUp: FollowUpStep[];
  isKeyMoment: boolean;
}

export type PhaseGrade = 'great' | 'good' | 'inaccuracy' | 'mistake';

export interface PhaseStats {
  opening: PhaseGrade;
  tactics: PhaseGrade;
  strategy: PhaseGrade;
  endgame: PhaseGrade;
}

export type ClassificationCounts = Record<MoveClassification, number>;

export interface PatternInsight {
  label: string;
  count: number;
  tip: string;
  severity: 'warn' | 'good';
}

export interface GameReviewSummary {
  id: string;
  whiteName: string;
  blackName: string;
  whiteAvatar?: string | null;
  blackAvatar?: string | null;
  whiteRating: number;
  blackRating: number;
  result: string;
  timeClass: string;
  openingName: string;
  whiteAccuracy: number;
  blackAccuracy: number;
  whiteGameRating: number;
  blackGameRating: number;
  whiteCounts: ClassificationCounts;
  blackCounts: ClassificationCounts;
  whitePhases: PhaseStats;
  blackPhases: PhaseStats;
  headlineQuote: string;
  topPatterns: PatternInsight[];
  moves: AnalyzedMove[];
  userSide: 'w' | 'b';
}

export interface ImportedGameMeta {
  id: string;
  url?: string;
  endTime?: number;
  timeClass: string;
  timeControl?: string;
  rated?: boolean;
  pgn: string;
  white: {
    username: string;
    rating: number;
    result: string;
    avatar?: string | null;
  };
  black: {
    username: string;
    rating: number;
    result: string;
    avatar?: string | null;
  };
}

export interface ChessComProfile {
  username: string;
  avatar: string | null;
  title: string | null;
  ratings: {
    rapid: number | null;
    blitz: number | null;
    bullet: number | null;
  };
}
