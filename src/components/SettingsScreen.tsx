import { useState } from 'react';
import { Check, Eye, RotateCcw, Sparkles, Smartphone, Volume2 } from 'lucide-react';
import type { AppSettings, BoardTheme, PieceStyle } from '../engine/appSettings';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { BOARD_THEMES } from './ChessBoard';
import { ChessPieceSvg } from './ChessPieces';

const THEME_ORDER: BoardTheme[] = ['green', 'brown', 'obsidian'];

function MiniBoardPreview({
  themeId,
  pieceStyle
}: {
  themeId: BoardTheme;
  pieceStyle: PieceStyle;
}) {
  const pal = BOARD_THEMES[themeId];
  const cells = [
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
    <div className="mini-board-grid" aria-hidden="true">
      {cells.map((cell, i) => (
        <div
          key={cell.sq}
          className="mini-board-cell"
          style={{
            backgroundColor:
              i === 3
                ? pal.highlightDark
                : i === 4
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

  return (
    <div className="settings-screen page-enter">
      <header className="topbar">
        <span />
        <h1 className="topbar-title">Appearance & Preferences</h1>
        <span />
      </header>

      <main className="settings-main">
        {/* Board Theme Picker */}
        <section className="glass-panel section-card settings-card">
          <div className="settings-section-head">
            <h2 className="settings-heading">Board Style</h2>
            <p className="settings-subcopy">
              Applied across both Game Review and Puzzles.
            </p>
          </div>

          <div className="theme-picker-grid">
            {THEME_ORDER.map((themeId) => {
              const pal = BOARD_THEMES[themeId];
              const active = settings.boardTheme === themeId;
              return (
                <button
                  key={themeId}
                  type="button"
                  className={`theme-option-card ${active ? 'active' : ''}`}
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
                      <Check size={14} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Piece Design Picker */}
        <section className="glass-panel section-card settings-card">
          <div className="settings-section-head">
            <h2 className="settings-heading">Piece Design</h2>
            <p className="settings-subcopy">
              Crisp 2.5D bevel shading or flat minimalist shapes.
            </p>
          </div>

          <div className="piece-style-row">
            <button
              type="button"
              className={`piece-style-card ${settings.pieceStyle === 'neo' ? 'active' : ''}`}
              onClick={() => selectPieceStyle('neo')}
              aria-pressed={settings.pieceStyle === 'neo'}
            >
              <div className="piece-demo-duo">
                <ChessPieceSvg type="n" color="w" pieceStyle="neo" />
                <ChessPieceSvg type="q" color="b" pieceStyle="neo" />
              </div>
              <div className="piece-style-text">
                <strong>Neo 2.5D</strong>
                <span>Sculpted depth & highlights</span>
              </div>
              {settings.pieceStyle === 'neo' && (
                <span className="theme-check-pill" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
            </button>

            <button
              type="button"
              className={`piece-style-card ${settings.pieceStyle === 'flat' ? 'active' : ''}`}
              onClick={() => selectPieceStyle('flat')}
              aria-pressed={settings.pieceStyle === 'flat'}
            >
              <div className="piece-demo-duo">
                <ChessPieceSvg type="n" color="w" pieceStyle="flat" />
                <ChessPieceSvg type="q" color="b" pieceStyle="flat" />
              </div>
              <div className="piece-style-text">
                <strong>Minimal Flat</strong>
                <span>Clean two-tone silhouettes</span>
              </div>
              {settings.pieceStyle === 'flat' && (
                <span className="theme-check-pill" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
            </button>
          </div>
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

        {/* Clean Puzzle Reset Card */}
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
          <span>OnyxCoach · Offline Analysis & 492-Puzzle Journey Ready</span>
        </footer>
      </main>
    </div>
  );
}
