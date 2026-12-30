export type BoardTheme = 'green' | 'brown' | 'obsidian';
export type PieceStyle = 'neo' | 'flat';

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
    const validTheme: BoardTheme =
      parsed.boardTheme === 'green' || parsed.boardTheme === 'brown' || parsed.boardTheme === 'obsidian'
        ? parsed.boardTheme
        : DEFAULT_SETTINGS.boardTheme;
    const validPiece: PieceStyle =
      parsed.pieceStyle === 'neo' || parsed.pieceStyle === 'flat' ? parsed.pieceStyle : DEFAULT_SETTINGS.pieceStyle;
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
