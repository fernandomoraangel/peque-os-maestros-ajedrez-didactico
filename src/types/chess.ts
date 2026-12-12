export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type PieceColor = 'w' | 'b';

export type PieceSetId =
  | 'animals'
  | 'forest'
  | 'mario'
  | 'cars'
  | 'monster'
  | 'pawpatrol'
  | 'grinch'
  | 'navidad'
  | 'staunton'
  | 'modern';
export type BoardThemeId = 'oak' | 'emerald' | 'sky';
export type ViewMode = '2d' | '3d';
export type PieceStyleMode = 'illustrated' | 'realistic';

export type AppSection = 'play' | 'academy' | 'notation' | 'sets';

export type PlayOpponent = 'parent' | 'bot';
export type BotLevel = 1 | 2 | 3;

export type PhoneticGroupId = 1 | 2 | 3;

export type ChallengeCategory =
  | 'syllables'
  | 'numbers_1_50'
  | 'english_numbers'
  | 'math_ops'
  | 'spanish_words'
  | 'english_words';

export interface ParentWordEntry {
  id: string;
  word: string;
  clue: string;
  lang: 'es' | 'en';
  phoneticGroup: PhoneticGroupId;
  syllables?: string[];
}

export interface UndoChallengeConfig {
  enabled: boolean;
  phoneticGroup: PhoneticGroupId;
  enabledCategories: ChallengeCategory[];
  selectedSyllables: string[];
  customWords: ParentWordEntry[];
}

export interface PieceInfo {
  type: PieceType;
  color: PieceColor;
  square: string;
}

export interface MoveRecord {
  san: string;
  spanishSan: string;
  from: string;
  to: string;
  piece: PieceType;
  color: PieceColor;
  captured?: PieceType;
  friendlyText: string;
  moveNumber: number;
}

export type LessonStage = 1 | 2 | 3 | 4;

export interface LessonStep {
  id: string;
  instruction: string;
  tip: string;
  /** Standard FEN or custom piece map for sandbox piece movement */
  fen?: string;
  customBoard?: Record<string, { type: PieceType; color: PieceColor }>;
  /** Target stars to collect or exact destination squares */
  targetSquares?: string[];
  /** Specific required move(s) for tactical/opening lessons */
  expectedMoves?: Array<{ from: string; to: string }>;
  /** Opponent auto-reply after player's move in opening/guided lessons */
  opponentReply?: { from: string; to: string; comment: string };
  allowedPieceSquare?: string;
  freeMoveMode?: 'sandbox-piece' | 'chess-rules';
  successMessage: string;
}

export interface Lesson {
  id: string;
  stage: LessonStage;
  stageName: string;
  title: string;
  subtitle: string;
  pieceIcon: PieceType;
  minutes: number;
  virtueTag: string;
  steps: LessonStep[];
}

export type VirtueBadgeId =
  | 'first-move'
  | 'piece-explorer'
  | 'good-sport'
  | 'brave-learner'
  | 'opening-student'
  | 'notation-reader'
  | 'castle-builder';

export interface VirtueBadge {
  id: VirtueBadgeId;
  title: string;
  description: string;
  virtue: string;
}

export interface UserProgress {
  completedLessonIds: string[];
  gamesPlayed: number;
  handshakesGiven: number;
  notationScore: number;
  notationUnlockedPromptShown: boolean;
  unlockedBadges: VirtueBadgeId[];
  selectedPieceSet: PieceSetId;
  selectedPieceStyle: PieceStyleMode;
  selectedBoardTheme: BoardThemeId;
  showCoordinates: boolean;
  showAlgebraicHints: boolean;
  soundEnabled: boolean;
  undoChallengeConfig?: UndoChallengeConfig;
  /** Rincón del Entrenador visible (hidden by default). */
  showCoach: boolean;
  /** Captured-pieces window visible. */
  showCaptured: boolean;
}
