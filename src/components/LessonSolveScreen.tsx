import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy
} from 'lucide-react';
import { Chess } from 'chess.js';
import type { BoardArrow } from '../types/chess';
import type { LearnLesson, LearnPart, LearnSection } from '../types/learn';
import type { AppSettings } from '../engine/appSettings';
import {
  applyMiniMove,
  boardMapToFen,
  hasBothKings,
  isKingInCheckOnMiniBoard,
  isSquareAttackedBy,
  parseFenPlacement
} from '../engine/miniBoard';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { ChessBoard } from './ChessBoard';
import { CoachAvatar } from './CoachAvatar';

function renderStepArrows(
  part: LearnPart,
  showHint: boolean,
  hasMoved: boolean
): BoardArrow[] {
  if (showHint) {
    if (part.arrows && part.arrows.length > 0) return part.arrows;
    if (part.bestMove) {
      return [{ from: part.bestMove.slice(0, 2), to: part.bestMove.slice(2, 4), variant: 'best' }];
    }
    if (part.solution && part.solution[0]) {
      return [{ from: part.solution[0].slice(0, 2), to: part.solution[0].slice(2, 4), variant: 'best' }];
    }
  }
  // Hide opening guide arrows once the player makes a move so they never point at empty squares!
  if (!hasMoved && part.arrows && part.arrows.length > 0) {
    return part.arrows;
  }
  return [];
}

export function LessonSolveScreen({
  lesson,
  section = null,
  initialPartIndex = 0,
  settings,
  onPartComplete,
  onNextLesson,
  onBack
}: {
  lesson: LearnLesson;
  section?: LearnSection | null;
  initialPartIndex?: number;
  settings: AppSettings;
  onPartComplete: (lesson: LearnLesson, part: LearnPart) => boolean;
  onNextLesson: () => void;
  onBack: () => void;
}) {
  const [partIdx, setPartIdx] = useState(
    Math.max(0, Math.min(lesson.parts.length - 1, initialPartIndex))
  );
  const part = lesson.parts[partIdx];
  const isMini = useMemo(
    () =>
      part.mode === 'targets' ||
      part.mode === 'capture_all' ||
      part.mode === 'capture_best' ||
      part.mode === 'make_check' ||
      !hasBothKings(part.fen),
    [part]
  );

  const [fen, setFen] = useState(part.fen);
  const [remainingStars, setRemainingStars] = useState<string[]>(part.targetSquares ?? []);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [solIdx, setSolIdx] = useState(0);
  const [status, setStatus] = useState<'playing' | 'solved' | 'wrong' | 'lesson_done'>('playing');
  const [coachText, setCoachText] = useState(part.prompt);
  const [showHint, setShowHint] = useState(false);

  const advanceTimerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearTimer();
    setFen(part.fen);
    setRemainingStars(part.targetSquares ? [...part.targetSquares] : []);
    setLastMove(null);
    setSolIdx(0);
    setStatus('playing');
    setCoachText(part.prompt);
    setShowHint(false);
    return clearTimer;
  }, [part]);

  // Reset partIdx when lesson itself changes (e.g. tapping Next Lesson)
  useEffect(() => {
    setPartIdx(Math.max(0, Math.min(lesson.parts.length - 1, initialPartIndex)));
  }, [lesson.id, initialPartIndex, lesson.parts.length]);

  const finishPart = (customMsg?: string) => {
    setStatus('solved');
    setCoachText(customMsg || 'Clean move! Nice work!');
    playChessSound('solve', settings.soundEnabled);
    triggerHaptic('success', settings.hapticsEnabled);
    onPartComplete(lesson, part);

    clearTimer();
    advanceTimerRef.current = window.setTimeout(() => {
      if (partIdx + 1 < lesson.parts.length) {
        setPartIdx((i) => i + 1);
      } else {
        setStatus('lesson_done');
      }
    }, 900);
  };

  const resetCurrentPart = () => {
    clearTimer();
    setFen(part.fen);
    setRemainingStars(part.targetSquares ? [...part.targetSquares] : []);
    setLastMove(null);
    setSolIdx(0);
    setStatus('playing');
    setCoachText(part.prompt);
    setShowHint(false);
    playChessSound('tap', settings.soundEnabled);
  };

  const handleMoveAttempt = (from: string, to: string) => {
    if (status === 'solved' || status === 'lesson_done') return;

    // MODE A: Lichess Learn Star Collection ('targets')
    if (part.mode === 'targets') {
      const parsed = parseFenPlacement(fen);
      const { next, promoted } = applyMiniMove(parsed.board, from, to);
      const nextFen = boardMapToFen(next, 'w');
      setFen(nextFen);
      setLastMove({ from, to });
      const nextStars = remainingStars.filter((sq) => sq !== to);
      setRemainingStars(nextStars);

      if (nextStars.length === 0) {
        finishPart(promoted ? 'Promoted & cleared every star!' : 'Every star collected!');
      } else {
        setStatus('playing');
        setCoachText(
          promoted
            ? `Promoted to a Queen! ${nextStars.length} star${nextStars.length === 1 ? '' : 's'} left.`
            : `${nextStars.length} star${nextStars.length === 1 ? '' : 's'} remaining — keep going!`
        );
        playChessSound('move', settings.soundEnabled);
        triggerHaptic('light', settings.hapticsEnabled);
      }
      return;
    }

    // MODE B: Capture All Undefended Black Pieces ('capture_all')
    if (part.mode === 'capture_all') {
      const parsed = parseFenPlacement(fen);
      const { next, captured } = applyMiniMove(parsed.board, from, to);
      const landedAttacked = isSquareAttackedBy(next, to, 'b');

      if (landedAttacked) {
        setStatus('wrong');
        setCoachText('Careful — that square is guarded! Pick an unguarded target first.');
        playChessSound('wrong', settings.soundEnabled);
        triggerHaptic('error', settings.hapticsEnabled);
        return;
      }

      const nextFen = boardMapToFen(next, 'w');
      setFen(nextFen);
      setLastMove({ from, to });
      const blacksLeft = Object.values(next).filter((p) => p.color === 'b').length;

      playChessSound(captured ? 'capture' : 'move', settings.soundEnabled);

      if (blacksLeft === 0) {
        finishPart('Every black piece captured safely!');
      } else {
        setStatus('playing');
        setCoachText(`${blacksLeft} enemy piece${blacksLeft === 1 ? '' : 's'} left — stay safe!`);
        triggerHaptic('light', settings.hapticsEnabled);
      }
      return;
    }

    // MODE C: Capture Highest-Value Piece ('capture_best')
    if (part.mode === 'capture_best') {
      const moveUci = `${from}${to}`;
      if (part.bestMove && moveUci === part.bestMove.slice(0, 4)) {
        const parsed = parseFenPlacement(fen);
        const { next } = applyMiniMove(parsed.board, from, to);
        setFen(boardMapToFen(next, 'w'));
        setLastMove({ from, to });
        finishPart('Spot on! That captures the highest-value safe piece.');
      } else {
        setStatus('wrong');
        setCoachText(`Check piece values (Q=9, R=5, B/N=3, P=1). ${part.hint}`);
        playChessSound('wrong', settings.soundEnabled);
        triggerHaptic('error', settings.hapticsEnabled);
      }
      return;
    }

    // MODE D: Give Check in One ('make_check')
    if (part.mode === 'make_check') {
      const parsed = parseFenPlacement(fen);
      const { next } = applyMiniMove(parsed.board, from, to);
      if (isKingInCheckOnMiniBoard(next, 'b')) {
        setFen(boardMapToFen(next, 'b'));
        setLastMove({ from, to });
        finishPart('Check! You forced the enemy king to respond.');
      } else {
        setStatus('wrong');
        setCoachText('That move does not check the black king. Aim right at the king!');
        playChessSound('wrong', settings.soundEnabled);
        triggerHaptic('error', settings.hapticsEnabled);
      }
      return;
    }

    // MODE E: Castling ('castle')
    if (part.mode === 'castle') {
      try {
        const chess = new Chess(fen);
        const mv = chess.move({ from, to, promotion: 'q' });
        if (!mv) return;
        if (mv.san === 'O-O' || mv.san === 'O-O-O') {
          setFen(chess.fen());
          setLastMove({ from, to });
          finishPart(`Castled (${mv.san})! King tucked safely away and rook activated.`);
        } else {
          setStatus('wrong');
          setCoachText('Slide your king two squares toward the rook to castle!');
          playChessSound('wrong', settings.soundEnabled);
          triggerHaptic('error', settings.hapticsEnabled);
        }
      } catch {
        // ignore
      }
      return;
    }

    // MODE F: Full Chess.js Verified Multi-Move Puzzle ('puzzle')
    const expectedUci = part.solution?.[solIdx];
    if (!expectedUci) return;

    try {
      const chess = new Chess(fen);
      const mv = chess.move({ from, to, promotion: expectedUci[4] || 'q' });
      if (!mv) return;
      const playedUci = `${mv.from}${mv.to}`;
      if (playedUci !== expectedUci.slice(0, 4)) {
        setStatus('wrong');
        setCoachText(`Not quite — try another forcing move! Hint: ${part.hint}`);
        playChessSound('wrong', settings.soundEnabled);
        triggerHaptic('error', settings.hapticsEnabled);
        return;
      }

      setFen(chess.fen());
      setLastMove({ from: mv.from, to: mv.to });
      playChessSound(chess.inCheck() ? 'check' : mv.captured ? 'capture' : 'move', settings.soundEnabled);

      const nextIdx = solIdx + 1;
      const solutionLen = part.solution?.length ?? 1;
      if (nextIdx >= solutionLen || chess.isCheckmate()) {
        finishPart('Brilliant! Line solved cleanly.');
        return;
      }

      setSolIdx(nextIdx);
      setStatus('playing');
      const replyUci = part.solution![nextIdx];
      clearTimer();
      advanceTimerRef.current = window.setTimeout(() => {
        try {
          const oppChess = new Chess(chess.fen());
          const reply = oppChess.move({
            from: replyUci.slice(0, 2),
            to: replyUci.slice(2, 4),
            promotion: replyUci[4] || 'q'
          });
          if (reply) {
            setFen(oppChess.fen());
            setLastMove({ from: reply.from, to: reply.to });
            setSolIdx(nextIdx + 1);
            playChessSound(oppChess.inCheck() ? 'check' : reply.captured ? 'capture' : 'move', settings.soundEnabled);
            setCoachText('Your turn — find the finishing move!');
          }
        } catch {
          finishPart();
        }
      }, 360);
    } catch {
      // ignore
    }
  };

  const hintSquare = useMemo(() => {
    if (!showHint) return null;
    if (part.mode === 'targets' && remainingStars[0]) return remainingStars[0];
    if (part.bestMove) return part.bestMove.slice(0, 2);
    if (part.solution && part.solution[solIdx]) return part.solution[solIdx].slice(0, 2);
    return null;
  }, [showHint, part, remainingStars, solIdx]);

  const arrows = useMemo(
    () => renderStepArrows(part, showHint, lastMove !== null),
    [part, showHint, lastMove]
  );

  const blackPiecesLeft = useMemo(() => {
    if (part.mode !== 'capture_all') return 0;
    return Object.values(parseFenPlacement(fen).board).filter((p) => p.color === 'b').length;
  }, [part.mode, fen]);

  const accent = section?.accent ?? '#2dd4bf';
  const glow = section?.glow ?? 'rgba(29, 181, 155, 0.22)';

  const objectiveLabel =
    part.mode === 'targets'
      ? `${remainingStars.length} star${remainingStars.length === 1 ? '' : 's'} left`
      : part.mode === 'capture_all'
        ? `${blackPiecesLeft} left`
        : part.mode === 'capture_best'
          ? 'Best capture'
          : part.mode === 'make_check'
            ? 'Give check'
            : part.mode === 'castle'
              ? 'Castle king'
              : part.flipped
                ? 'Black to move'
                : 'White to move';

  return (
    <div
      className="lesson-solve-screen"
      style={
        {
          ['--ls-accent' as string]: accent,
          ['--ls-glow' as string]: glow
        } as React.CSSProperties
      }
    >
      {/* Top Bar */}
      <header className="topbar lesson-topbar">
        <button
          type="button"
          className="btn btn-ghost btn-icon-sm"
          onClick={() => {
            clearTimer();
            onBack();
          }}
          aria-label="Back to Learn path"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="lesson-top-center">
          <strong className="lesson-top-title">{lesson.title}</strong>
          <span
            className="lesson-part-pill num-slashed"
            style={{ color: accent, borderColor: `${accent}55`, background: `${accent}1f` }}
          >
            {partIdx + 1}/{lesson.parts.length}
          </span>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-icon-sm"
          onClick={resetCurrentPart}
          aria-label="Restart this part"
        >
          <RotateCcw size={18} />
        </button>
      </header>

      {/* Cozy Clickable Step Progress Bars */}
      <div className="lesson-parts-progress" aria-label={`Part ${partIdx + 1} of ${lesson.parts.length}`}>
        {lesson.parts.map((pt, i) => (
          <button
            key={pt.id}
            type="button"
            className={`lesson-step-bar ${
              i < partIdx || (i === partIdx && (status === 'solved' || status === 'lesson_done'))
                ? 'is-done'
                : i === partIdx
                  ? 'is-active'
                  : ''
            }`}
            aria-label={`Jump to part ${i + 1}: ${pt.title}`}
            onClick={() => {
              clearTimer();
              playChessSound('tap', settings.soundEnabled);
              setPartIdx(i);
            }}
          />
        ))}
      </div>

      {/* Main Play Area */}
      <main className="lesson-solve-main">
        {/* Cozy Section + Live Objective Strip */}
        <div className="lesson-meta-strip">
          <span className="lesson-section-chip" style={{ color: accent }}>
            {section?.title ?? 'Lesson'}
          </span>
          <span className="lesson-objective-chip">
            {part.mode === 'targets' ? (
              <Star size={13} fill="#facc15" color="#facc15" />
            ) : part.mode === 'castle' ? (
              <ShieldCheck size={13} color={accent} />
            ) : (
              <Target size={13} color={accent} />
            )}
            <span>{objectiveLabel}</span>
          </span>
        </div>

        {/* Plush Coach Instruction Card */}
        <div
          className={`lesson-coach-card ${
            status === 'solved' ? 'is-good' : status === 'wrong' ? 'is-bad' : ''
          }`}
        >
          <div className="lesson-coach-avatar">
            <CoachAvatar
              size={44}
              mood={status === 'solved' ? 'excited' : status === 'wrong' ? 'alert' : 'calm'}
            />
          </div>
          <div className="lesson-coach-copy">
            <strong>{part.title}</strong>
            <p>{coachText}</p>
          </div>
        </div>

        {/* Full Chessboard with Grounded Soft Shadow & Gold Star Targets */}
        <div className="lesson-board-wrap">
          <ChessBoard
            fen={fen}
            flipped={Boolean(part.flipped)}
            lastMove={lastMove}
            arrows={arrows}
            boardTheme={settings.boardTheme}
            pieceStyle={settings.pieceStyle}
            showLegalMoves={settings.showLegalMoves}
            hapticsEnabled={settings.hapticsEnabled}
            interactive={status !== 'solved' && status !== 'lesson_done'}
            evalHidden
            hideEvalBar
            miniMode={isMini}
            starSquares={part.mode === 'targets' ? remainingStars : []}
            hintSquare={hintSquare}
            onMoveAttempt={handleMoveAttempt}
          />
        </div>

        {/* Lesson Complete Celebration Card OR Cozy Controls */}
        {status === 'lesson_done' ? (
          <div className="lesson-complete-banner">
            <div className="lesson-complete-icon">
              <Trophy size={28} color="#facc15" />
            </div>
            <strong>{lesson.title} Mastered!</strong>
            <span className="num-slashed">
              All {lesson.parts.length}/{lesson.parts.length} parts completed cleanly.
            </span>
            <div className="lesson-complete-actions">
              <button
                type="button"
                className="lesson-ctrl-btn"
                onClick={() => setPartIdx(0)}
              >
                <RotateCcw size={16} />
                <span>Replay</span>
              </button>
              <button
                type="button"
                className="emerald-3d-btn"
                onClick={onNextLesson}
              >
                <span>Next Lesson</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        ) : (
          <div className="lesson-bottom-controls">
            <button
              type="button"
              className="lesson-ctrl-btn"
              onClick={() => {
                setShowHint(true);
                setCoachText(part.hint);
                playChessSound('tap', settings.soundEnabled);
                triggerHaptic('light', settings.hapticsEnabled);
              }}
            >
              <Lightbulb size={17} color="#facc15" />
              <span>Hint</span>
            </button>

            <button
              type="button"
              className="lesson-ctrl-btn"
              onClick={resetCurrentPart}
            >
              <RotateCcw size={16} />
              <span>Retry</span>
            </button>

            {partIdx + 1 < lesson.parts.length && status === 'solved' && (
              <button
                type="button"
                className="emerald-3d-btn lesson-quick-next"
                onClick={() => {
                  clearTimer();
                  setPartIdx((i) => i + 1);
                }}
              >
                <Sparkles size={16} />
                <span>Next</span>
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
