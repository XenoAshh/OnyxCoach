export type BoardTheme =
  | 'green'
  | 'brown'
  | 'obsidian'
  | 'blue'
  | 'coral'
  | 'emerald'
  | 'sandstone'
  | 'midnight';

export type PieceStyle = 'neo' | 'chessnut' | 'rhosgfx' | 'fantasy' | 'spatial' | 'celtic';

export const VALID_BOARD_THEMES: BoardTheme[] = [
  'green',
  'brown',
  'obsidian',
  'blue',
  'coral',
  'emerald',
  'sandstone',
  'midnight'
];

export const PIECE_SET_META: Record<
  PieceStyle,
  { name: string; subtitle: string; license: string }
> = {
  neo: { name: 'Neo 2.5D', subtitle: 'Signature default', license: 'Built-in' },
  chessnut: { name: 'Chessnut', subtitle: 'Crisp sculpted classic', license: 'Apache 2.0' },
  rhosgfx: { name: 'RhosGFX', subtitle: 'Bold modern minimal', license: 'CC0' },
  fantasy: { name: 'Fantasy', subtitle: 'Royal gothic serif', license: 'MIT' },
  spatial: { name: 'Spatial', subtitle: '3D bevelled arcade', license: 'MIT' },
  celtic: { name: 'Celtic', subtitle: 'Carved heirloom knots', license: 'MIT' }
};

export const VALID_PIECE_STYLES: PieceStyle[] = [
  'neo',
  'chessnut',
  'rhosgfx',
  'fantasy',
  'spatial',
  'celtic'
];

export interface AppSettings {
  boardTheme: BoardTheme;
  pieceStyle: PieceStyle;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  showLegalMoves: boolean;
}

const SETTINGS_KEY = 'onyxcoach_app_settings_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  boardTheme: 'green',
  pieceStyle: 'neo',
  soundEnabled: true,
  hapticsEnabled: true,
  showLegalMoves: true
};

export function loadAppSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    const validTheme: BoardTheme = VALID_BOARD_THEMES.includes(parsed.boardTheme as BoardTheme)
      ? (parsed.boardTheme as BoardTheme)
      : DEFAULT_SETTINGS.boardTheme;
    const validPiece: PieceStyle = VALID_PIECE_STYLES.includes(parsed.pieceStyle as PieceStyle)
      ? (parsed.pieceStyle as PieceStyle)
      : DEFAULT_SETTINGS.pieceStyle;
    return {
      boardTheme: validTheme,
      pieceStyle: validPiece,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : DEFAULT_SETTINGS.soundEnabled,
      hapticsEnabled: typeof parsed.hapticsEnabled === 'boolean' ? parsed.hapticsEnabled : DEFAULT_SETTINGS.hapticsEnabled,
      showLegalMoves: typeof parsed.showLegalMoves === 'boolean' ? parsed.showLegalMoves : DEFAULT_SETTINGS.showLegalMoves
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveAppSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}
