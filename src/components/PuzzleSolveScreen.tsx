import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Lightbulb,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { Chess, type Square } from 'chess.js';
import type { BoardArrow } from '../types/chess';
import type { PuzzleProgressState, TrainingPuzzle } from '../types/puzzles';
import type { AppSettings } from '../engine/appSettings';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { TIER_MAP } from '../data/puzzles';
import { StockfishAnalyzer } from '../engine/stockfishWorker';
import { extractMotifs, uciToMoveObj, uciToSan } from '../engine/motifAnalyzer';
import { generateCoachCopy } from '../engine/coachTemplates';
import { evalToWinProb, formatEvalLabel } from '../engine/winProb';
import { recordPuzzleSolve, type SolveOutcome } from '../engine/puzzleProgress';
import { ChessBoard } from './ChessBoard';
import { ChessPieceSvg } from './ChessPieces';
import { CoachAvatar } from './CoachAvatar';

function buildReplayFens(startFen: string, solution: string[]): string[] {
  const fens = [startFen];
  const c = new Chess(startFen);
  for (const uci of solution) {
    const mv = uciToMoveObj(uci);
    if (!mv) break;
    try {
      c.move(mv);
      fens.push(c.fen());
    } catch {
      break;
    }
  }
  return fens;
}

export function PuzzleSolveScreen({
  puzzle,
  progress,
  settings,
  analyzer,
  hasNextPuzzle,
  onProgressUpdated,
  onNextPuzzle,
  onBackToPath
}: {
  puzzle: TrainingPuzzle;
  progress: PuzzleProgressState;
  settings: AppSettings;
  analyzer: StockfishAnalyzer;
  hasNextPuzzle: boolean;
  onProgressUpdated: (next: PuzzleProgressState) => void;
  onNextPuzzle: () => void;
  onBackToPath: () => void;
}) {
  const tier = TIER_MAP[puzzle.tier];
  const solverColor = useMemo<'w' | 'b'>(() => new Chess(puzzle.fen).turn(), [puzzle.fen]);
  const flipped = solverColor === 'b';

  const [stepIndex, setStepIndex] = useState(0); // Current ply index inside puzzle.solution (player moves on even indices)
  const [currentFen, setCurrentFen] = useState(puzzle.fen);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(
    puzzle.setupUci
      ? { from: puzzle.setupUci.slice(0, 2), to: puzzle.setupUci.slice(2, 4) }
      : null
  );

  // Coaching & Socratic feedback state
  const [hintTier, setHintTier] = useState<0 | 1 | 2 | 3>(0); // 0=none, 1=nudge, 2=focusSquare, 3=revealed
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongState, setWrongState] = useState<{
    playedSan: string;
    square: string;
    headline: string;
    explanation: string;
    refuteArrow: BoardArrow | null;
    evalPercent: number;
    evalLabel: string;
  } | null>(null);
  const [evaluatingWrong, setEvaluatingWrong] = useState(false);

  // Promotion chooser when moving pawn to last rank
  const [pendingPromo, setPendingPromo] = useState<{ from: string; to: string } | null>(null);

  // Solved & post-solve walkthrough
  const [solved, setSolved] = useState(false);
  const [solveOutcome, setSolveOutcome] = useState<SolveOutcome | null>(null);
  const [replayIndex, setReplayIndex] = useState(0);
  const [liveEval, setLiveEval] = useState<{ percent: number; label: string }>({
    percent: solverColor === 'w' ? 78 : 22,
    label: solverColor === 'w' ? '+3.2' : '-3.2'
  });

  const oppTimerRef = useRef<number | null>(null);
  const replayFens = useMemo(() => buildReplayFens(puzzle.fen, puzzle.solution), [puzzle.fen, puzzle.solution]);

  // Reset full state whenever puzzle changes
  useEffect(() => {
    if (oppTimerRef.current) window.clearTimeout(oppTimerRef.current);
    setStepIndex(0);
    setCurrentFen(puzzle.fen);
    setLastMove(
      puzzle.setupUci
        ? { from: puzzle.setupUci.slice(0, 2), to: puzzle.setupUci.slice(2, 4) }
        : null
    );
    setHintTier(0);
    setWrongCount(0);
    setWrongState(null);
    setEvaluatingWrong(false);
    setPendingPromo(null);
    setSolved(false);
    setSolveOutcome(null);
    setReplayIndex(0);
    setLiveEval({
      percent: solverColor === 'w' ? 78 : 22,
      label: solverColor === 'w' ? '+3.2' : '-3.2'
    });
  }, [puzzle, solverColor]);

  useEffect(() => {
    return () => {
      if (oppTimerRef.current) window.clearTimeout(oppTimerRef.current);
    };
  }, []);

  const totalPlayerMoves = Math.ceil(puzzle.solution.length / 2);
  const completedPlayerMoves = solved ? totalPlayerMoves : Math.floor(stepIndex / 2);
  const isWaitingOpponent = !solved && !wrongState && stepIndex % 2 === 1;

  const currentExpectedUci = puzzle.solution[stepIndex] || '';
  const currentFocusSquare =
    !solved && !wrongState && hintTier === 2 && currentExpectedUci
      ? currentExpectedUci.slice(0, 2)
      : null;

  const finishSolve = useCallback(
    (finalFen: string, forcedHints?: number) => {
      setSolved(true);
      setReplayIndex(puzzle.solution.length);
      const outcome = recordPuzzleSolve(
        progress,
        puzzle,
        forcedHints ?? hintTier,
        wrongCount
      );
      setSolveOutcome(outcome);
      onProgressUpdated(outcome.next);
      playChessSound('solve', settings.soundEnabled);
      triggerHaptic('success', settings.hapticsEnabled);

      // Update final eval cleanly
      const c = new Chess(finalFen);
      if (c.isCheckmate()) {
        setLiveEval({
          percent: solverColor === 'w' ? 99 : 1,
          label: 'M0'
        });
      } else {
        setLiveEval({
          percent: solverColor === 'w' ? 88 : 12,
          label: solverColor === 'w' ? '+5.4' : '-5.4'
        });
      }
    },
    [hintTier, onProgressUpdated, progress, puzzle, settings.hapticsEnabled, settings.soundEnabled, solverColor, wrongCount]
  );

  const commitMove = useCallback(
    async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
      if (solved || isWaitingOpponent || wrongState || evaluatingWrong) return;

      const boardBefore = new Chess(currentFen);
      const candidateUci = `${from}${to}${promotion || ''}`;
      let moved;
      try {
        moved = boardBefore.move({ from, to, promotion });
      } catch {
        return;
      }

      const afterFen = boardBefore.fen();

      // Accept immediate checkmate even if puzzle had another mate variation
      const matchesSolution = candidateUci === currentExpectedUci;
      const immediateAltMate = boardBefore.isCheckmate() && stepIndex === puzzle.solution.length - 1;

      if (matchesSolution || immediateAltMate) {
        setCurrentFen(afterFen);
        setLastMove({ from, to });
        setHintTier((h) => (h === 2 ? 1 : h)); // clear focus ring cleanly after playing that piece

        const nextIdx = stepIndex + 1;
        if (nextIdx >= puzzle.solution.length || boardBefore.isCheckmate()) {
          finishSolve(afterFen);
          return;
        }

        playChessSound(
          boardBefore.inCheck() ? 'check' : moved.captured ? 'capture' : 'move',
          settings.soundEnabled
        );
        triggerHaptic('medium', settings.hapticsEnabled);

        // Play opponent response after crisp 420ms beat
        setStepIndex(nextIdx);
        const oppUci = puzzle.solution[nextIdx];
        const oppObj = uciToMoveObj(oppUci);
        if (!oppObj) {
          finishSolve(afterFen);
          return;
        }

        oppTimerRef.current = window.setTimeout(() => {
          const oppChess = new Chess(afterFen);
          try {
            const oppMv = oppChess.move(oppObj);
            setCurrentFen(oppChess.fen());
            setLastMove({ from: oppObj.from, to: oppObj.to });
            setStepIndex(nextIdx + 1);
            playChessSound(
              oppChess.inCheck() ? 'check' : oppMv.captured ? 'capture' : 'move',
              settings.soundEnabled
            );
          } catch {
            finishSolve(afterFen);
          }
        }, 420);
        return;
      }

      // Wrong move! First verify via local Stockfish whether the player actually found a mate-in-1 / mate-in-k alt win, OR compute the real tactical refutation!
      setWrongCount((c) => c + 1);
      setCurrentFen(afterFen);
      setLastMove({ from, to });
      setEvaluatingWrong(true);

      const expectedSan = uciToSan(currentFen, currentExpectedUci);
      let explanation = `Not quite — ${moved.san} lets your opponent off the hook! Compare candidate forcing checks and captures, then try again.`;
      let headline = `${moved.san} misses the tactic`;
      let refuteArrow: BoardArrow | null = null;
      let evalPercent = 50;
      let evalLabel = '0.0';

      try {
        const res = await analyzer.evaluateFen(afterFen, 9, 1);
        const line = res.lines[0];
        if (line) {
          const wp = evalToWinProb(line.scoreCp, line.scoreMate);
          evalPercent = wp;
          evalLabel = formatEvalLabel(line.scoreCp, line.scoreMate);

          // Check if player unexpectedly found an equally winning forced mate or crushing +6.5 consolidation on later ply!
          const sign = solverColor === 'w' ? 1 : -1;
          const isAltMateWin =
            line.scoreMate !== null && line.scoreMate * sign > 0 && Math.abs(line.scoreMate) <= 3;
          const isAltCrushingConsolidation =
            stepIndex >= 2 && line.scoreCp * sign >= 650;
          if (isAltMateWin || isAltCrushingConsolidation) {
            setEvaluatingWrong(false);
            setWrongCount((c) => Math.max(0, c - 1));
            finishSolve(afterFen);
            return;
          }

          const oppReplyUci = res.bestMove || line.pv[0] || '';
          const oppReplySan = oppReplyUci ? uciToSan(afterFen, oppReplyUci) : '';
          if (oppReplyUci.length >= 4) {
            refuteArrow = {
              from: oppReplyUci.slice(0, 2),
              to: oppReplyUci.slice(2, 4),
              variant: 'punishment'
            };
          }

          const motifs = extractMotifs({
            fenBefore: currentFen,
            fenAfter: afterFen,
            playedUci: candidateUci,
            playedSan: moved.san,
            bestMoveUci: currentExpectedUci,
            pvAfterPlayed: line.pv,
            pvFromBest: puzzle.solution.slice(stepIndex),
            mateBefore: null,
            mateAfter: line.scoreMate,
            winDrop: 25,
            isBook: false,
            isGreat: false,
            isBrilliant: false,
            moveNumber: 1,
            color: solverColor
          });

          const copy = generateCoachCopy({
            san: moved.san,
            bestMoveSan: expectedSan,
            classification: 'blunder',
            motifs,
            elo: puzzle.elo < 900 ? 'beginner' : puzzle.elo < 1400 ? 'intermediate' : 'club',
            evalLabel,
            pvSan: []
          });

          headline = `${moved.san} can be refuted`;
          if (oppReplySan) {
            explanation = `After ${moved.san}, opponent answers ${oppReplySan}! ${copy.coachText}`;
          } else {
            explanation = copy.coachText;
          }
        }
      } catch {
        // Fallback explanation already set cleanly
      } finally {
        setEvaluatingWrong(false);
      }

      playChessSound('wrong', settings.soundEnabled);
      triggerHaptic('error', settings.hapticsEnabled);

      setWrongState({
        playedSan: moved.san,
        square: to,
        headline,
        explanation,
        refuteArrow,
        evalPercent,
        evalLabel
      });
      setLiveEval({ percent: evalPercent, label: evalLabel });
    },
    [
      analyzer,
      currentExpectedUci,
      currentFen,
      evaluatingWrong,
      finishSolve,
      isWaitingOpponent,
      puzzle.elo,
      puzzle.solution,
      solved,
      solverColor,
      stepIndex,
      wrongState
    ]
  );

  const handleBoardAttempt = useCallback(
    (from: string, to: string) => {
      if (solved || isWaitingOpponent || wrongState || evaluatingWrong) return;
      const c = new Chess(currentFen);
      const piece = c.get(from as Square);
      const destRank = to[1];
      if (piece?.type === 'p' && ((piece.color === 'w' && destRank === '8') || (piece.color === 'b' && destRank === '1'))) {
        // Prompt user for promotion piece so underpromotions like e8=N+ and c8=R! are solvable
        setPendingPromo({ from, to });
        return;
      }
      void commitMove(from, to);
    },
    [commitMove, currentFen, evaluatingWrong, isWaitingOpponent, solved, wrongState]
  );

  const handleRetryAfterWrong = () => {
    // Revert cleanly back to the position right before the wrong move
    setCurrentFen(replayFens[stepIndex] || puzzle.fen);
    if (stepIndex > 0) {
      const prevUci = puzzle.solution[stepIndex - 1];
      setLastMove({ from: prevUci.slice(0, 2), to: prevUci.slice(2, 4) });
    } else {
      setLastMove(
        puzzle.setupUci ? { from: puzzle.setupUci.slice(0, 2), to: puzzle.setupUci.slice(2, 4) } : null
      );
    }
    setWrongState(null);
  };

  const handleGuideClick = () => {
    if (solved) return;
    if (wrongState) {
      handleRetryAfterWrong();
    }
    if (hintTier === 0) {
      setHintTier(1);
    } else if (hintTier === 1) {
      setHintTier(2);
    } else if (hintTier === 2) {
      setHintTier(3);
      // Reveal solution walkthrough cleanly without forcing penalty loop
      finishSolve(replayFens[replayFens.length - 1] || puzzle.fen, 3);
      setCurrentFen(replayFens[replayFens.length - 1] || puzzle.fen);
      setStepIndex(puzzle.solution.length);
      const finalUci = puzzle.solution[puzzle.solution.length - 1];
      if (finalUci) {
        setLastMove({ from: finalUci.slice(0, 2), to: finalUci.slice(2, 4) });
      }
    }
  };

  const handleReplayStep = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(replayFens.length - 1, targetIdx));
    setReplayIndex(clamped);
    setCurrentFen(replayFens[clamped]);
    if (clamped === 0) {
      setLastMove(
        puzzle.setupUci ? { from: puzzle.setupUci.slice(0, 2), to: puzzle.setupUci.slice(2, 4) } : null
      );
    } else {
      const mvUci = puzzle.solution[clamped - 1];
      setLastMove({ from: mvUci.slice(0, 2), to: mvUci.slice(2, 4) });
    }
  };

  // Board arrows & badge
  const displayArrows = useMemo<BoardArrow[]>(() => {
    if (wrongState?.refuteArrow) return [wrongState.refuteArrow];
    if (solved && replayIndex > 0) {
      const mv = puzzle.solution[replayIndex - 1];
      if (mv) {
        return [{ from: mv.slice(0, 2), to: mv.slice(2, 4), variant: 'best' }];
      }
    }
    if (solved && replayIndex === 0 && puzzle.solution[0]) {
      return [
        { from: puzzle.solution[0].slice(0, 2), to: puzzle.solution[0].slice(2, 4), variant: 'best' }
      ];
    }
    return [];
  }, [puzzle.solution, replayIndex, solved, wrongState]);

  const displayBadge = useMemo(() => {
    if (wrongState) {
      return { square: wrongState.square, classification: 'blunder' as const };
    }
    if (solved && replayIndex > 0 && (replayIndex - 1) % 2 === 0) {
      const mv = puzzle.solution[replayIndex - 1];
      if (mv) {
        return {
          square: mv.slice(2, 4),
          classification: (hintTier >= 3 ? 'best' : 'brilliant') as 'best' | 'brilliant'
        };
      }
    }
    return null;
  }, [hintTier, puzzle.solution, replayIndex, solved, wrongState]);

  const activeReplayNote = useMemo(() => {
    if (!solved) return '';
    if (replayIndex === 0) return puzzle.prompt;
    return puzzle.stepNotes[replayIndex - 1] || puzzle.lesson;
  }, [puzzle.lesson, puzzle.prompt, puzzle.stepNotes, replayIndex, solved]);

  const avatarMood = wrongState ? 'alert' : solved ? 'excited' : 'calm';

  const guideLabel =
    hintTier === 0
      ? 'Think Clue'
      : hintTier === 1
      ? 'Focus Piece'
      : 'Show Solution';

  return (
    <div className="puzzle-solve-shell">
      {/* Compact Sticky Top Bar */}
      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onBackToPath}
            aria-label="Back to Puzzles Path"
          >
            <ArrowLeft size={16} />
            <span>Puzzles</span>
          </button>
          <span
            className="tier-pill-badge mono"
            style={{
              borderColor: tier.tileBorder,
              backgroundColor: tier.tileBg,
              color: tier.accent
            }}
          >
            {tier.name} · {puzzle.elo}
          </span>
        </div>

        <div className="topbar-right">
          <div className="puzzle-step-dots" aria-label={`Move ${completedPlayerMoves} of ${totalPlayerMoves}`}>
            {Array.from({ length: totalPlayerMoves }, (_, i) => {
              const done = i < completedPlayerMoves;
              const active = !solved && i === completedPlayerMoves;
              return (
                <span
                  key={i}
                  className={`step-dot ${done ? 'done' : active ? 'active' : ''}`}
                  style={done ? { backgroundColor: tier.accent, borderColor: tier.accent } : undefined}
                />
              );
            })}
          </div>
          <span className="pill-streak mono" title="Puzzle Rating">
            <Flame size={14} />
            {progress.puzzleRating}
          </span>
        </div>
      </header>

      {/* Main Centered Solve Grid */}
      <main className="review-main">
        <div className="review-board-column">
          <div className="puzzle-board-banner glass-card-subtle">
            <span className={`turn-dot ${solverColor === 'w' ? 'white' : 'black'}`} />
            <span className="puzzle-turn-copy">
              {solverColor === 'w' ? 'White to Play' : 'Black to Play'}
            </span>
            <span className="puzzle-theme-chip">{puzzle.theme}</span>
          </div>

          <div className="board-wrap-rel">
            <ChessBoard
              fen={currentFen}
              flipped={flipped}
              lastMove={lastMove}
              badge={displayBadge}
              arrows={displayArrows}
              boardTheme={settings.boardTheme}
              pieceStyle={settings.pieceStyle}
              showLegalMoves={settings.showLegalMoves}
              hapticsEnabled={settings.hapticsEnabled}
              interactive={!solved && !isWaitingOpponent && !wrongState && !evaluatingWrong}
              evalWhitePercent={liveEval.percent}
              evalLabel={liveEval.label}
              evalHidden={!solved && !wrongState}
              hintSquare={currentFocusSquare}
              onMoveAttempt={handleBoardAttempt}
            />

            {/* Promotion Picker Overlay for Underpromotion Studies */}
            {pendingPromo && (
              <div className="promo-modal-backdrop" role="dialog" aria-label="Choose promotion piece">
                <div className="promo-modal glass-panel">
                  <span className="promo-title">Promote Pawn To:</span>
                  <div className="promo-choices">
                    {(['q', 'r', 'b', 'n'] as const).map((piece) => (
                      <button
                        key={piece}
                        type="button"
                        className="promo-btn"
                        aria-label={`Promote to ${piece === 'q' ? 'Queen' : piece === 'r' ? 'Rook' : piece === 'b' ? 'Bishop' : 'Knight'}`}
                        onClick={() => {
                          const { from, to } = pendingPromo;
                          setPendingPromo(null);
                          void commitMove(from, to, piece);
                        }}
                      >
                        <ChessPieceSvg type={piece} color={solverColor} pieceStyle={settings.pieceStyle} />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPendingPromo(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Socratic Coach Panel */}
        <section className="review-coach-column">
          <article className="bento-card puzzle-coach-card">
            <div className="puzzle-coach-head">
              <CoachAvatar mood={avatarMood} size={52} />
              <div className="puzzle-head-text">
                <span className="eyebrow">
                  {puzzle.stage > 0 ? `${tier.name} Stage ${puzzle.stage}` : 'Daily Challenge'}
                </span>
                <h1 className="puzzle-title">{puzzle.title}</h1>
              </div>
            </div>

            {wrongState ? (
              <div className="puzzle-feedback-box wrong">
                <div className="feedback-head">
                  <span className="feedback-tag wrong">{wrongState.headline}</span>
                  <span className="mono feedback-eval">{wrongState.evalLabel}</span>
                </div>
                <p className="feedback-body">{wrongState.explanation}</p>
                <div className="feedback-actions">
                  <button type="button" className="btn btn-primary" onClick={handleRetryAfterWrong}>
                    <RotateCcw size={16} />
                    <span>Undo & Retry</span>
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={handleGuideClick}>
                    <Lightbulb size={16} />
                    <span>{guideLabel}</span>
                  </button>
                </div>
              </div>
            ) : solved ? (
              <div className="puzzle-feedback-box solved">
                <div className="feedback-head">
                  <span className="feedback-tag solved">
                    <CheckCircle2 size={15} />
                    {hintTier >= 3 ? 'Solution Walkthrough' : 'Puzzle Solved!'}
                  </span>
                  {solveOutcome && (
                    <span className="solve-rewards mono">
                      +{solveOutcome.xpGained} XP · +{solveOutcome.ratingDelta} ELO
                    </span>
                  )}
                </div>

                {solveOutcome?.promotedTo && (
                  <div className="promotion-banner">
                    <Sparkles size={15} />
                    <span>
                      Rank Up! Promoted to {TIER_MAP[solveOutcome.promotedTo].name} Tier!
                    </span>
                  </div>
                )}

                <div className="pattern-learned-box">
                  <span className="pattern-label">Pattern Learned</span>
                  <p className="pattern-copy">{puzzle.lesson}</p>
                </div>

                {/* Walkthrough Stepper */}
                <div className="puzzle-replay-panel">
                  <div className="replay-step-caption">{activeReplayNote}</div>
                  <div className="replay-controls">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      disabled={replayIndex <= 0}
                      onClick={() => handleReplayStep(replayIndex - 1)}
                    >
                      <ChevronLeft size={16} />
                      <span>Prev</span>
                    </button>
                    <span className="mono replay-counter">
                      {replayIndex} / {puzzle.solution.length}
                    </span>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      disabled={replayIndex >= replayFens.length - 1}
                      onClick={() => handleReplayStep(replayIndex + 1)}
                    >
                      <span>Next</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                <div className="feedback-actions">
                  {hasNextPuzzle ? (
                    <button type="button" className="btn btn-primary" onClick={onNextPuzzle}>
                      <span>Next Puzzle</span>
                      <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button type="button" className="btn btn-primary" onClick={onBackToPath}>
                      <span>Return to Path</span>
                      <ArrowRight size={16} />
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => handleReplayStep(0)}
                  >
                    <RotateCcw size={15} />
                    <span>Replay</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="puzzle-feedback-box solving">
                <p className="coach-prompt-copy">{puzzle.prompt}</p>

                {hintTier >= 1 && (
                  <div className="coach-hint-reveal">
                    <Lightbulb size={15} />
                    <span>{puzzle.nudge}</span>
                  </div>
                )}

                {hintTier >= 2 && (
                  <div className="coach-hint-reveal focus">
                    <Sparkles size={15} />
                    <span>
                      Look closely at the highlighted piece on{' '}
                      <strong className="mono">{currentExpectedUci.slice(0, 2).toUpperCase()}</strong>.
                    </span>
                  </div>
                )}

                {evaluatingWrong && (
                  <p className="evaluating-note">Checking refutation line...</p>
                )}

                {isWaitingOpponent && (
                  <p className="evaluating-note">Opponent defends...</p>
                )}

                <div className="puzzle-guide-row">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={handleGuideClick}
                    disabled={isWaitingOpponent || evaluatingWrong}
                  >
                    <Lightbulb size={16} />
                    <span>{guideLabel}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={onBackToPath}
                  >
                    <span>Map</span>
                  </button>
                </div>
              </div>
            )}
          </article>
        </section>
      </main>
    </div>
  );
}
