import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FlipHorizontal2,
  Lightbulb,
  Palette,
  RotateCcw,
  Star
} from 'lucide-react';
import type { BoardArrow, EloBracket, GameReviewSummary, MoveClassification } from '../types/chess';
import { VALID_BOARD_THEMES, type AppSettings, type BoardTheme } from '../engine/appSettings';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { CoachAvatar } from './CoachAvatar';
import { ClassificationBadge } from './ClassificationBadge';
import { ChessBoard } from './ChessBoard';

function formatClassificationPhrase(cls: MoveClassification): string {
  switch (cls) {
    case 'brilliant':
      return 'brilliant';
    case 'great':
      return 'a great move';
    case 'best':
      return 'best';
    case 'excellent':
      return 'excellent';
    case 'good':
      return 'good';
    case 'book':
      return 'a book move';
    case 'inaccuracy':
      return 'an inaccuracy';
    case 'mistake':
      return 'a mistake';
    case 'miss':
      return 'a missed win';
    case 'blunder':
      return 'a blunder';
  }
}

export function ReviewScreen({
  summary,
  elo,
  initialPly,
  flipped,
  settings,
  onChangeBoardTheme,
  onFlipBoard,
  onChangeElo,
  onBackToSummary
}: {
  summary: GameReviewSummary;
  elo: EloBracket;
  initialPly: number;
  flipped: boolean;
  settings: AppSettings;
  onChangeBoardTheme: (theme: BoardTheme) => void;
  onFlipBoard: () => void;
  onChangeElo: (e: EloBracket) => void;
  onBackToSummary: () => void;
}) {
  const [plyIndex, setPlyIndex] = useState(() =>
    Math.max(0, Math.min(summary.moves.length - 1, initialPly - 1))
  );
  const [showExplain, setShowExplain] = useState(false);
  const [followUpIdx, setFollowUpIdx] = useState<number>(-1);
  const [showBest, setShowBest] = useState(false);

  const [retryActive, setRetryActive] = useState(false);
  const [retryStatus, setRetryStatus] = useState<'prompt' | 'success' | 'try_again'>('prompt');
  const [retryFeedback, setRetryFeedback] = useState('');
  const [sandboxFen, setSandboxFen] = useState<string | null>(null);
  const [sandboxLastMove, setSandboxLastMove] = useState<{ from: string; to: string } | null>(null);

  const stripRef = useRef<HTMLDivElement | null>(null);
  const move = summary.moves[plyIndex];

  useEffect(() => {
    const container = stripRef.current;
    if (!container) return;
    const activeChip = container.querySelector('[data-active="true"]') as HTMLElement | null;
    if (activeChip) {
      activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [plyIndex]);

  const goToPly = (idx: number) => {
    const clamped = Math.max(0, Math.min(summary.moves.length - 1, idx));
    setPlyIndex(clamped);
    setFollowUpIdx(-1);
    setShowBest(false);
    setRetryActive(false);
    setRetryStatus('prompt');
    setRetryFeedback('');
    setSandboxFen(null);
    setSandboxLastMove(null);
    const mv = summary.moves[clamped];
    if (mv) {
      const cue = mv.san.includes('#') || mv.san.includes('+') ? 'check' : mv.san.includes('x') ? 'capture' : 'move';
      playChessSound(cue, settings.soundEnabled);
    }
  };

  const jumpNextKeyMoment = () => {
    const nextKey = summary.moves.findIndex((m, idx) => idx > plyIndex && m.isKeyMoment);
    if (nextKey >= 0) {
      goToPly(nextKey);
    } else {
      goToPly(plyIndex + 1);
    }
  };

  const handleToggleRetry = () => {
    if (retryActive) {
      setRetryActive(false);
      setSandboxFen(null);
      setSandboxLastMove(null);
      return;
    }
    setShowExplain(false);
    setFollowUpIdx(-1);
    setShowBest(false);
    setRetryActive(true);
    setRetryStatus('prompt');
    setSandboxFen(move.fenBefore);
    setSandboxLastMove(null);
    const sideLabel = move.color === 'w' ? 'White' : 'Black';
    setRetryFeedback(`Your move — find a stronger reply for ${sideLabel} instead of ${move.san}!`);
  };

  const handleMoveAttempt = (from: string, to: string) => {
    if (!retryActive || !sandboxFen) return;
    const c = new Chess(sandboxFen);
    try {
      const attempted = c.move({ from, to, promotion: 'q' });
      const uci = `${attempted.from}${attempted.to}${attempted.promotion || ''}`;

      if (uci === move.bestMoveUci || attempted.san === move.bestMoveSan) {
        setSandboxFen(c.fen());
        setSandboxLastMove({ from: attempted.from, to: attempted.to });
        setRetryStatus('success');
        setRetryFeedback(`Spot on! ${attempted.san} is the winning coach move here.`);
        playChessSound('solve', settings.soundEnabled);
        triggerHaptic('success', settings.hapticsEnabled);
        return;
      }

      if (attempted.san === move.san) {
        setRetryStatus('try_again');
        setRetryFeedback(`That's ${move.san} from the game — try another move to avoid the ${move.classification}!`);
        playChessSound('wrong', settings.soundEnabled);
        triggerHaptic('error', settings.hapticsEnabled);
        return;
      }

      setSandboxFen(c.fen());
      setSandboxLastMove({ from: attempted.from, to: attempted.to });
      setRetryStatus('success');
      setRetryFeedback(`Good try (${attempted.san})! Tap Best to compare with ${move.bestMoveSan}.`);
      playChessSound(attempted.captured ? 'capture' : 'move', settings.soundEnabled);
    } catch {
      // ignore invalid
    }
  };

  const activeStep = followUpIdx >= 0 && move.followUp[followUpIdx] ? move.followUp[followUpIdx] : null;

  const displayFen = retryActive && sandboxFen
    ? sandboxFen
    : activeStep
      ? activeStep.fen
      : move.fenAfter;

  const displayLastMove = retryActive
    ? sandboxLastMove
    : activeStep
      ? { from: activeStep.from, to: activeStep.to }
      : { from: move.from, to: move.to };

  const displayBadge =
    !retryActive && !activeStep
      ? { square: move.to, classification: move.classification }
      : null;

  const arrows: BoardArrow[] = useMemo(() => {
    if (retryActive) {
      return showBest && move.bestArrow ? [move.bestArrow] : [];
    }
    if (activeStep) return [];
    const list: BoardArrow[] = [];
    if (showBest && move.bestArrow) {
      list.push(move.bestArrow);
    } else if (move.arrow) {
      list.push(move.arrow);
    }
    return list;
  }, [retryActive, showBest, activeStep, move]);

  const cycleElo = () => {
    const order: EloBracket[] = ['beginner', 'intermediate', 'club', 'advanced'];
    const idx = order.indexOf(elo);
    onChangeElo(order[(idx + 1) % order.length]);
  };

  const cycleTheme = () => {
    const order: BoardTheme[] = VALID_BOARD_THEMES;
    const idx = order.indexOf(settings.boardTheme);
    const next = order[(idx + 1) % order.length];
    onChangeBoardTheme(next);
    playChessSound('tap', settings.soundEnabled);
    triggerHaptic('light', settings.hapticsEnabled);
  };

  const canRetry = ['blunder', 'mistake', 'miss', 'inaccuracy'].includes(move.classification);

  const coachMood = retryActive
    ? retryStatus === 'success'
      ? 'excited'
      : 'calm'
    : ['blunder', 'mistake', 'miss'].includes(move.classification)
      ? 'alert'
      : ['brilliant', 'great'].includes(move.classification)
        ? 'excited'
        : 'calm';

  return (
    <div>
      {/* Unified Header */}
      <header className="topbar">
        <button type="button" className="icon-btn" onClick={onBackToSummary} aria-label="Back to summary">
          <ArrowLeft size={18} />
        </button>
        <h1 className="topbar-title">Game Review</h1>
        <div className="topbar-actions">
          <button
            type="button"
            className="pill-btn num-slashed"
            onClick={cycleElo}
            title="Switch ELO coaching level"
          >
            {elo === 'beginner' ? '<800' : elo === 'intermediate' ? '800–1300' : elo === 'club' ? '1300–1800' : '1800+'}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={cycleTheme}
            title="Cycle board theme (Green / Brown / Obsidian)"
            aria-label="Cycle board theme"
          >
            <Palette size={16} />
          </button>
          <button type="button" className="icon-btn" onClick={onFlipBoard} aria-label="Flip board">
            <FlipHorizontal2 size={16} />
          </button>
        </div>
      </header>

      <div className="review-layout">
        {/* Left Column on Desktop / Top on Mobile */}
        <div className="review-left-col">
          {/* Coach Speech Bubble */}
          <div className="coach-row group-fade">
            <div className="coach-avatar-wrap">
              <CoachAvatar size={54} mood={coachMood} />
            </div>
            <div className="coach-bubble">
              <div className="coach-bubble-top">
                <div className="coach-headline">
                  <ClassificationBadge
                    classification={
                      retryActive
                        ? retryStatus === 'success'
                          ? 'best'
                          : 'good'
                        : move.classification
                    }
                    size={20}
                  />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {retryActive ? 'Find the Stronger Move!' : move.headline}
                  </span>
                </div>
                {!retryActive && (
                  <span className={`coach-eval-pill mono ${move.evalAfter < -50 ? 'dark' : ''}`}>
                    {move.evalLabel}
                  </span>
                )}
              </div>
              <p className="coach-body-text">
                {retryActive
                  ? retryFeedback
                  : activeStep
                    ? `Step ${followUpIdx + 1}/${move.followUp.length}: ${activeStep.note}`
                    : move.coachText}
              </p>
            </div>
          </div>

          {/* Board + Eval Bar */}
          <ChessBoard
            fen={displayFen}
            flipped={flipped}
            lastMove={displayLastMove}
            badge={displayBadge}
            arrows={arrows}
            boardTheme={settings.boardTheme}
            pieceStyle={settings.pieceStyle}
            showLegalMoves={settings.showLegalMoves}
            hapticsEnabled={settings.hapticsEnabled}
            interactive={retryActive}
            evalWhitePercent={move.winProbAfter}
            evalLabel={move.evalLabel}
            onMoveAttempt={handleMoveAttempt}
          />
        </div>

        {/* Right Column on Desktop / Below Board on Mobile */}
        <div className="review-right-col">
          {/* Compact Nav Info + Next Key Jump */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span className="num-slashed" style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Move {move.moveNumber}{move.color === 'w' ? '' : '...'} · {plyIndex + 1} of {summary.moves.length}
            </span>
            {summary.moves.some((m, idx) => idx > plyIndex && m.isKeyMoment) && (
              <button
                type="button"
                className="pill-btn"
                style={{ height: 32, padding: '0 12px', fontSize: '0.78rem' }}
                onClick={jumpNextKeyMoment}
              >
                Next Key Moment
              </button>
            )}
          </div>

          {/* Horizontal Scrollable Move Strip */}
          <div className="glass-panel move-strip-shell">
            <div className="move-strip" ref={stripRef}>
              {summary.moves.map((m, idx) => (
                <div key={m.ply} style={{ display: 'inline-flex', alignItems: 'center' }}>
                  {m.color === 'w' && <span className="move-num-label mono">{m.moveNumber}.</span>}
                  <button
                    type="button"
                    data-active={idx === plyIndex}
                    className={`move-chip mono ${idx === plyIndex ? 'active' : ''}`}
                    onClick={() => goToPly(idx)}
                  >
                    {['brilliant', 'great', 'book', 'inaccuracy', 'mistake', 'miss', 'blunder'].includes(m.classification) && (
                      <ClassificationBadge classification={m.classification} size={15} />
                    )}
                    <span>{m.san}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Explain Drawer */}
          {showExplain && (
            <section className="glass-panel section-card group-fade" style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <strong style={{ fontSize: '0.92rem', color: 'var(--ice-bright)' }}>
                  Why {move.san} is {formatClassificationPhrase(move.classification)}
                </strong>
                {move.bestMoveSan && move.bestMoveSan !== move.san && (
                  <span className="mono" style={{ fontSize: '0.84rem', color: '#86efac', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    Best: {move.bestMoveSan}
                  </span>
                )}
              </div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {move.explainDetail}
              </p>

              {move.followUp.length > 0 && (
                <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    Visual follow-up
                  </span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ height: 36, minWidth: 36, padding: 0 }}
                      disabled={followUpIdx < 0}
                      onClick={() => setFollowUpIdx((i) => i - 1)}
                      aria-label="Previous follow-up step"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="pill-btn num-slashed"
                      style={{ height: 36 }}
                      onClick={() =>
                        setFollowUpIdx((i) => (i + 1 >= move.followUp.length ? -1 : i + 1))
                      }
                    >
                      {followUpIdx < 0 ? 'Show Follow-Up' : `Step ${followUpIdx + 1}/${move.followUp.length}`}
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Retry Helper */}
          {retryActive && (
            <section
              className="glass-panel group-fade"
              style={{
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12
              }}
            >
              <span style={{ fontSize: '0.86rem', color: retryStatus === 'success' ? '#86efac' : 'var(--text-secondary)', fontWeight: 500 }}>
                {retryStatus === 'success'
                  ? 'Tap Next to continue your review.'
                  : 'Tap a piece, then tap a highlighted square.'}
              </span>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <button
                  type="button"
                  className="pill-btn"
                  style={{ height: 36 }}
                  onClick={() => {
                    setSandboxFen(move.fenBefore);
                    setSandboxLastMove(null);
                    setRetryStatus('prompt');
                    setRetryFeedback(`Try again — find a better move than ${move.san}!`);
                  }}
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="pill-btn"
                  style={{ height: 36 }}
                  onClick={() => setShowBest(true)}
                >
                  Hint
                </button>
              </div>
            </section>
          )}

          {/* Bottom Action Bar */}
          <div className="review-bottom-bar">
            <div className="review-actions-grid">
              <button
                type="button"
                className="action-tab-btn"
                disabled={plyIndex <= 0}
                onClick={() => goToPly(plyIndex - 1)}
                aria-label="Previous move"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                className={`action-tab-btn ${showExplain ? 'active' : ''}`}
                onClick={() => {
                  setRetryActive(false);
                  setShowExplain((v) => !v);
                }}
              >
                <Lightbulb size={17} />
                <span>Explain</span>
              </button>

              <button
                type="button"
                className={`action-tab-btn ${showBest ? 'active' : ''}`}
                onClick={() => setShowBest((v) => !v)}
                disabled={!move.bestArrow}
              >
                <Star size={17} />
                <span>Best</span>
              </button>

              <button
                type="button"
                className={`action-tab-btn ${retryActive ? 'active' : canRetry ? 'retry-alert' : ''}`}
                onClick={handleToggleRetry}
              >
                <RotateCcw size={17} />
                <span>Retry</span>
              </button>

              <button
                type="button"
                className="next-cta-btn"
                onClick={() =>
                  plyIndex + 1 < summary.moves.length ? goToPly(plyIndex + 1) : onBackToSummary()
                }
              >
                <span>{plyIndex + 1 < summary.moves.length ? 'Next' : 'Finish'}</span>
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
