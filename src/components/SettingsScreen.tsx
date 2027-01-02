import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Eye,
  Palette,
  RotateCcw,
  Sparkles,
  Smartphone,
  Volume2
} from 'lucide-react';
import {
  PIECE_SET_META,
  VALID_BOARD_THEMES,
  VALID_PIECE_STYLES,
  type AppSettings,
  type BoardTheme,
  type PieceStyle
} from '../engine/appSettings';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { BOARD_THEMES } from './ChessBoard';
import { ChessPieceSvg } from './ChessPieces';

function MiniBoardPreview({
  themeId,
  pieceStyle,
  compact = false
}: {
  themeId: BoardTheme;
  pieceStyle: PieceStyle;
  compact?: boolean;
}) {
  const pal = BOARD_THEMES[themeId];
  const cells = compact
    ? [
        { sq: 'a', light: true, piece: null },
        { sq: 'b', light: false, piece: { type: 'n' as const, color: 'b' as const } },
        { sq: 'c', light: false, piece: { type: 'q' as const, color: 'w' as const } },
        { sq: 'd', light: true, piece: null }
      ]
    : [
        { sq: 'a', light: true, piece: { type: 'r' as const, color: 'b' as const } },
        { sq: 'b', light: false, piece: { type: 'n' as const, color: 'b' as const } },
        { sq: 'c', light: true, piece: null },
        { sq: 'd', light: false, piece: { type: 'q' as const, color: 'w' as const } },
        { sq: 'e', light: false, piece: null },
        { sq: 'f', light: true, piece: { type: 'k' as const, color: 'w' as const } },
        { sq: 'g', light: false, piece: { type: 'p' as const, color: 'w' as const } },
        { sq: 'h', light: true, piece: null },
        { sq: 'i', light: true, piece: { type: 'p' as const, color: 'w' as const } },
        { sq: 'j', light: false, piece: null },
        { sq: 'k', light: true, piece: null },
        { sq: 'l', light: false, piece: { type: 'p' as const, color: 'b' as const } }
      ];

  return (
    <div
      className={compact ? 'mini-board-swatch' : 'mini-board-grid'}
      aria-hidden="true"
    >
      {cells.map((cell, i) => (
        <div
          key={cell.sq}
          className="mini-board-cell"
          style={{
            backgroundColor:
              !compact && i === 3
                ? pal.highlightDark
                : !compact && i === 4
                  ? pal.highlightLight
                  : cell.light
                    ? pal.light
                    : pal.dark
          }}
        >
          {cell.piece && (
            <div className="mini-board-piece">
              <ChessPieceSvg
                type={cell.piece.type}
                color={cell.piece.color}
                pieceStyle={pieceStyle}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function SettingsScreen({
  settings,
  completedCount,
  onUpdateSettings,
  onResetProgress
}: {
  settings: AppSettings;
  completedCount: number;
  onUpdateSettings: (next: AppSettings) => void;
  onResetProgress: () => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showThemes, setShowThemes] = useState(false);

  const selectTheme = (boardTheme: BoardTheme) => {
    const next = { ...settings, boardTheme };
    onUpdateSettings(next);
    playChessSound('tap', next.soundEnabled);
    triggerHaptic('light', next.hapticsEnabled);
  };

  const selectPieceStyle = (pieceStyle: PieceStyle) => {
    const next = { ...settings, pieceStyle };
    onUpdateSettings(next);
    playChessSound('move', next.soundEnabled);
    triggerHaptic('light', next.hapticsEnabled);
  };

  const toggleSetting = (key: 'soundEnabled' | 'hapticsEnabled' | 'showLegalMoves') => {
    const next = { ...settings, [key]: !settings[key] };
    onUpdateSettings(next);
    playChessSound('tap', next.soundEnabled);
    triggerHaptic('light', next.hapticsEnabled);
  };

  if (showThemes) {
    return (
      <div className="settings-screen themes-subscreen">
        <header className="topbar">
          <button
            type="button"
            className="btn btn-ghost btn-icon-sm"
            onClick={() => {
              playChessSound('tap', settings.soundEnabled);
              setShowThemes(false);
            }}
            aria-label="Back to Settings"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="topbar-title">Themes</h1>
          <span />
        </header>

        <main className="settings-main">
          {/* 8 Board Palettes */}
          <section className="glass-panel section-card settings-card">
            <div className="settings-section-head">
              <h2 className="settings-heading">Boards</h2>
              <p className="settings-subcopy">
                Switch board colors across Review, Puzzles, and Learn.
              </p>
            </div>

            <div className="theme-gallery-grid">
              {VALID_BOARD_THEMES.map((themeId) => {
                const pal = BOARD_THEMES[themeId];
                const active = settings.boardTheme === themeId;
                return (
                  <button
                    key={themeId}
                    type="button"
                    className={`theme-gallery-card ${active ? 'active' : ''}`}
                    onClick={() => selectTheme(themeId)}
                    aria-pressed={active}
                  >
                    <MiniBoardPreview themeId={themeId} pieceStyle={settings.pieceStyle} />
                    <div className="theme-option-meta">
                      <span className="theme-option-title">{pal.name}</span>
                      <span className="theme-option-sub">{pal.subtitle}</span>
                    </div>
                    {active && (
                      <span className="theme-check-pill" aria-hidden="true">
                        <Check size={13} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 6 Piece Sets (Neo 2.5D default + 5 real open-license sets) */}
          <section className="glass-panel section-card settings-card">
            <div className="settings-section-head">
              <h2 className="settings-heading">Piece Sets</h2>
              <p className="settings-subcopy">
                Neo 2.5D is our signature default alongside classic open sets.
              </p>
            </div>

            <div className="piece-gallery-grid">
              {VALID_PIECE_STYLES.map((styleId) => {
                const meta = PIECE_SET_META[styleId];
                const active = settings.pieceStyle === styleId;
                return (
                  <button
                    key={styleId}
                    type="button"
                    className={`piece-gallery-card ${active ? 'active' : ''}`}
                    onClick={() => selectPieceStyle(styleId)}
                    aria-pressed={active}
                  >
                    <div className="piece-demo-duo">
                      <ChessPieceSvg type="n" color="w" pieceStyle={styleId} />
                      <ChessPieceSvg type="q" color="b" pieceStyle={styleId} />
                    </div>
                    <div className="piece-style-text">
                      <strong>{meta.name}</strong>
                      <span>{meta.subtitle}</span>
                    </div>
                    {active && (
                      <span className="theme-check-pill" aria-hidden="true">
                        <Check size={13} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    );
  }

  const activeBoardMeta = BOARD_THEMES[settings.boardTheme];
  const activePieceMeta = PIECE_SET_META[settings.pieceStyle];

  return (
    <div className="settings-screen">
      <header className="topbar">
        <span />
        <h1 className="topbar-title">Settings</h1>
        <span />
      </header>

      <main className="settings-main">
        {/* Chess.com-style Theme Navigation Row */}
        <section className="glass-panel section-card settings-card theme-nav-card">
          <button
            type="button"
            className="theme-nav-row"
            onClick={() => {
              playChessSound('tap', settings.soundEnabled);
              triggerHaptic('light', settings.hapticsEnabled);
              setShowThemes(true);
            }}
          >
            <div className="theme-nav-left">
              <span className="toggle-icon theme-nav-icon">
                <Palette size={19} />
              </span>
              <div className="toggle-copy">
                <strong>Theme</strong>
                <span>
                  {activeBoardMeta.name} • {activePieceMeta.name}
                </span>
              </div>
            </div>

            <div className="theme-nav-right">
              <MiniBoardPreview
                themeId={settings.boardTheme}
                pieceStyle={settings.pieceStyle}
                compact
              />
              <ChevronRight size={19} className="theme-nav-chevron" />
            </div>
          </button>
        </section>

        {/* Simple Essential Toggles */}
        <section className="glass-panel section-card settings-card">
          <div className="settings-section-head">
            <h2 className="settings-heading">Play Feel</h2>
          </div>

          <div className="toggle-list">
            <button
              type="button"
              className="toggle-row"
              onClick={() => toggleSetting('soundEnabled')}
              role="switch"
              aria-checked={settings.soundEnabled}
            >
              <div className="toggle-left">
                <span className="toggle-icon">
                  <Volume2 size={18} />
                </span>
                <div className="toggle-copy">
                  <strong>Board Sounds</strong>
                  <span>Move, capture, check & puzzle clear audio</span>
                </div>
              </div>
              <span className={`switch-pill ${settings.soundEnabled ? 'on' : ''}`}>
                <span className="switch-knob" />
              </span>
            </button>

            <button
              type="button"
              className="toggle-row"
              onClick={() => toggleSetting('hapticsEnabled')}
              role="switch"
              aria-checked={settings.hapticsEnabled}
            >
              <div className="toggle-left">
                <span className="toggle-icon">
                  <Smartphone size={18} />
                </span>
                <div className="toggle-copy">
                  <strong>Touch Vibration</strong>
                  <span>Gentle tactile snap when lifting or solving</span>
                </div>
              </div>
              <span className={`switch-pill ${settings.hapticsEnabled ? 'on' : ''}`}>
                <span className="switch-knob" />
              </span>
            </button>

            <button
              type="button"
              className="toggle-row"
              onClick={() => toggleSetting('showLegalMoves')}
              role="switch"
              aria-checked={settings.showLegalMoves}
            >
              <div className="toggle-left">
                <span className="toggle-icon">
                  <Eye size={18} />
                </span>
                <div className="toggle-copy">
                  <strong>Legal Move Dots</strong>
                  <span>Highlight valid target squares while dragging</span>
                </div>
              </div>
              <span className={`switch-pill ${settings.showLegalMoves ? 'on' : ''}`}>
                <span className="switch-knob" />
              </span>
            </button>
          </div>
        </section>

        {/* Clean Puzzle Reset Card (Preserved per user request) */}
        <section className="glass-panel section-card settings-card">
          <div className="reset-row">
            <div className="reset-copy">
              <strong>Puzzle Adventure Progress</strong>
              <span className="num-slashed">{completedCount} puzzles solved across 160-level Journey</span>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setConfirmReset(true)}
                disabled={completedCount === 0}
              >
                <RotateCcw size={15} />
                <span>Reset Path</span>
              </button>
            ) : (
              <div className="reset-confirm-actions">
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    triggerHaptic('medium', settings.hapticsEnabled);
                  }}
                >
                  Reset to Wood #1
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>

        <footer className="settings-footer-note">
          <Sparkles size={14} />
          <span>OnyxCoach • Chess Analysis</span>
        </footer>
      </main>
    </div>
  );
}
