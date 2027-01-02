import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Lightbulb,
  RotateCcw,
  Settings,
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
import {
  getLevelGoalPoints,
  getLevelMetaFromGlobalIndex,
  recordPuzzleSolve,
  resetSessionStreakOnMiss,
  resolveMaxUnlockedIndex,
  type SolveOutcome
} from '../engine/puzzleProgress';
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

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function formatPoints(pts: number): string {
  return Math.max(0, Math.round(pts)).toLocaleString('en-US');
}

export function PuzzleSolveScreen({
  puzzle,
  progress,
  settings,
  analyzer,
  hasNextPuzzle,
  onProgressUpdated,
  onNextPuzzle,
  onBackToPath,
  onOpenSettings
}: {
  puzzle: TrainingPuzzle;
  progress: PuzzleProgressState;
  settings: AppSettings;
  analyzer: StockfishAnalyzer;
  hasNextPuzzle: boolean;
  onProgressUpdated: (next: PuzzleProgressState) => void;
  onNextPuzzle: () => void;
  onBackToPath: () => void;
  onOpenSettings: () => void;
}) {
  const tier = TIER_MAP[puzzle.tier];
  const solverColor = useMemo<'w' | 'b'>(() => new Chess(puzzle.fen).turn(), [puzzle.fen]);
  const flipped = solverColor === 'b';

  const [stepIndex, setStepIndex] = useState(0);
  const [currentFen, setCurrentFen] = useState(puzzle.fen);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(
    puzzle.setupUci
      ? { from: puzzle.setupUci.slice(0, 2), to: puzzle.setupUci.slice(2, 4) }
      : null
  );

  // Elapsed timer per puzzle (drives speed bonus like Chess.com 0:11)
  const [elapsedSec, setElapsedSec] = useState(0);
  const solveStartRef = useRef<number>(Date.now());

  // Coaching & Socratic feedback state
  const [hintTier, setHintTier] = useState<0 | 1 | 2 | 3>(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongState, setWrongState] = useState<{
    playedSan: string;
    square: string;
    headline: string;
    explanation: string;
    refuteArrow: BoardArrow | null;
  } | null>(null);
  const [evaluatingWrong, setEvaluatingWrong] = useState(false);

  const [pendingPromo, setPendingPromo] = useState<{ from: string; to: string } | null>(null);

  // Solved & animated Journey Points Bar state
  const [solved, setSolved] = useState(false);
  const [solveOutcome, setSolveOutcome] = useState<SolveOutcome | null>(null);
  const [replayIndex, setReplayIndex] = useState(0);

  // Animated progress bar visual state (supports two-stage fill -> 100% -> level up overflow -> new%)
  const activeGlobalIdx = resolveMaxUnlockedIndex(progress);
  const [barState, setBarState] = useState<{
    displayLevelIdx: number;
    fillPct: number;
    displayLevelXp: number;
    goalXp: number;
    celebrating: boolean;
    gaining: boolean;
  }>(() => {
    const goal = getLevelGoalPoints(activeGlobalIdx);
    return {
      displayLevelIdx: activeGlobalIdx,
      fillPct: Math.min(100, Math.round((progress.levelXp / goal) * 100)),
      displayLevelXp: progress.levelXp,
      goalXp: goal,
      celebrating: false,
      gaining: false
    };
  });

  // Animated rolling score counter (like 4,178 ticking smoothly up)
  const [displayedTotalPoints, setDisplayedTotalPoints] = useState(progress.totalPoints);
  const pointsAnimRef = useRef<number | null>(null);

  const oppTimerRef = useRef<number | null>(null);
  const levelTimersRef = useRef<number[]>([]);
  const replayFens = useMemo(() => buildReplayFens(puzzle.fen, puzzle.solution), [puzzle.fen, puzzle.solution]);

  // Reset puzzle state whenever puzzle changes
  useEffect(() => {
    if (oppTimerRef.current) window.clearTimeout(oppTimerRef.current);
    levelTimersRef.current.forEach((t) => window.clearTimeout(t));
    levelTimersRef.current = [];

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
    setElapsedSec(0);
    solveStartRef.current = Date.now();

    const gIdx = resolveMaxUnlockedIndex(progress);
    const goal = getLevelGoalPoints(gIdx);
    setBarState({
      displayLevelIdx: gIdx,
      fillPct: Math.min(100, Math.round((progress.levelXp / goal) * 100)),
      displayLevelXp: progress.levelXp,
      goalXp: goal,
      celebrating: false,
      gaining: false
    });
    setDisplayedTotalPoints(progress.totalPoints);

    return () => {
      if (oppTimerRef.current) window.clearTimeout(oppTimerRef.current);
      levelTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
    // Intentionally reset on puzzle.id only so mid-solve bar animation is undisturbed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [puzzle.id]);

  // Live 1-second timer while solving
  useEffect(() => {
    if (solved) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - solveStartRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [solved, puzzle.id]);

  // Smooth integer count-up animation when totalPoints rises
  useEffect(() => {
    const target = progress.totalPoints;
    const startVal = displayedTotalPoints;
    if (startVal === target) return;

    if (pointsAnimRef.current) cancelAnimationFrame(pointsAnimRef.current);
    const startTime = performance.now();
    const duration = 680;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayedTotalPoints(Math.round(startVal + (target - startVal) * eased));
      if (t < 1) {
        pointsAnimRef.current = requestAnimationFrame(tick);
      }
    };
    pointsAnimRef.current = requestAnimationFrame(tick);
    return () => {
      if (pointsAnimRef.current) cancelAnimationFrame(pointsAnimRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress.totalPoints]);

  const currentExpectedUci = puzzle.solution[stepIndex] || '';
  const isWaitingOpponent = stepIndex % 2 === 1 && !solved;
  const currentFocusSquare = hintTier >= 2 && currentExpectedUci ? currentExpectedUci.slice(0, 2) : null;

  const triggerBarFillAnimation = useCallback((outcome: SolveOutcome) => {
    levelTimersRef.current.forEach((t) => window.clearTimeout(t));
    levelTimersRef.current = [];

    if (!outcome.leveledUp) {
      const newPct = Math.min(100, Math.round((outcome.newLevelXp / outcome.newLevelGoal) * 100));
      setBarState({
        displayLevelIdx: outcome.newLevelIndex,
        fillPct: newPct,
        displayLevelXp: outcome.newLevelXp,
        goalXp: outcome.newLevelGoal,
        celebrating: false,
        gaining: true
      });
      const t = window.setTimeout(() => {
        setBarState((s) => ({ ...s, gaining: false }));
      }, 900);
      levelTimersRef.current.push(t);
      return;
    }

    // Two-phase Level Up animation: Phase 1 fills current bar smoothly to 100% + celebrates
    setBarState({
      displayLevelIdx: outcome.prevLevelIndex,
      fillPct: 100,
      displayLevelXp: outcome.prevLevelGoal,
      goalXp: outcome.prevLevelGoal,
      celebrating: true,
      gaining: true
    });

    // Phase 2 fills overflow into the newly unlocked next level
    const t2 = window.setTimeout(() => {
      const overflowPct = Math.min(100, Math.round((outcome.newLevelXp / outcome.newLevelGoal) * 100));
      setBarState({
        displayLevelIdx: outcome.newLevelIndex,
        fillPct: 0,
        displayLevelXp: 0,
        goalXp: outcome.newLevelGoal,
        celebrating: true,
        gaining: false
      });

      const t3 = window.setTimeout(() => {
        setBarState({
          displayLevelIdx: outcome.newLevelIndex,
          fillPct: overflowPct,
          displayLevelXp: outcome.newLevelXp,
          goalXp: outcome.newLevelGoal,
          celebrating: true,
          gaining: true
        });
      }, 60);
      levelTimersRef.current.push(t3);
    }, 560);

    const tEnd = window.setTimeout(() => {
      setBarState((s) => ({ ...s, celebrating: false, gaining: false }));
    }, 2400);

    levelTimersRef.current.push(t2, tEnd);
  }, []);

  const finishSolve = useCallback(
    (_finalFen: string, forcedHints?: number) => {
      const solveSeconds = Math.max(1, Math.floor((Date.now() - solveStartRef.current) / 1000));
      setElapsedSec(solveSeconds);
      setSolved(true);
      setReplayIndex(puzzle.solution.length);

      const outcome = recordPuzzleSolve(
        progress,
        puzzle,
        forcedHints ?? hintTier,
        wrongCount,
        solveSeconds
      );
      setSolveOutcome(outcome);
      onProgressUpdated(outcome.next);
      triggerBarFillAnimation(outcome);

      playChessSound('solve', settings.soundEnabled);
      triggerHaptic('success', settings.hapticsEnabled);
    },
    [
      hintTier,
      onProgressUpdated,
      progress,
      puzzle,
      settings.hapticsEnabled,
      settings.soundEnabled,
      triggerBarFillAnimation,
      wrongCount
    ]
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
      const matchesSolution = candidateUci === currentExpectedUci;
      const immediateAltMate = boardBefore.isCheckmate() && stepIndex === puzzle.solution.length - 1;

      if (matchesSolution || immediateAltMate) {
        setCurrentFen(afterFen);
        setLastMove({ from, to });
        setHintTier((h) => (h === 2 ? 1 : h));

        const afterChess = new Chess(afterFen);
        const nextIdx = stepIndex + 1;
        if (nextIdx >= puzzle.solution.length || afterChess.isCheckmate()) {
          finishSolve(afterFen);
          return;
        }

        playChessSound(
          afterChess.inCheck() ? 'check' : moved.captured ? 'capture' : 'move',
          settings.soundEnabled
        );
        triggerHaptic('medium', settings.hapticsEnabled);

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
        }, 380);
        return;
      }

      // Wrong move! Verify via Stockfish whether player found an alternate mate or crushing win
      setWrongCount((c) => c + 1);
      setCurrentFen(afterFen);
      setLastMove({ from, to });
      setEvaluatingWrong(true);

      const expectedSan = uciToSan(currentFen, currentExpectedUci);
      let explanation = `Not quite — ${moved.san} lets your opponent slip free. Compare forcing checks and captures first!`;
      let headline = `${moved.san} misses the win`;
      let refuteArrow: BoardArrow | null = null;

      try {
        const res = await analyzer.evaluateFen(afterFen, 9, 1);
        const line = res.lines[0];
        if (line) {
          const sign = solverColor === 'w' ? 1 : -1;
          const isAltMateWin =
            line.scoreMate !== null && line.scoreMate * sign > 0 && Math.abs(line.scoreMate) <= 3;
          const isAltCrushingConsolidation = stepIndex >= 2 && line.scoreCp * sign >= 650;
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
            evalLabel: '0.0',
            pvSan: []
          });

          headline = oppReplySan ? `${moved.san} allows ${oppReplySan}` : `${moved.san} loses momentum`;
          explanation = copy.coachText;
        }
      } catch {
        // Fallback explanation already set
      } finally {
        setEvaluatingWrong(false);
      }

      // Reset live streak flame on mistake just like Chess.com
      const broken = resetSessionStreakOnMiss(progress);
      if (broken !== progress) {
        onProgressUpdated(broken);
      }

      playChessSound('wrong', settings.soundEnabled);
      triggerHaptic('error', settings.hapticsEnabled);

      setWrongState({
        playedSan: moved.san,
        square: to,
        headline,
        explanation,
        refuteArrow
      });
    },
    [
      analyzer,
      currentExpectedUci,
      currentFen,
      evaluatingWrong,
      finishSolve,
      isWaitingOpponent,
      onProgressUpdated,
      progress,
      puzzle.elo,
      puzzle.solution,
      settings.hapticsEnabled,
      settings.soundEnabled,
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
      const legalMatches = c
        .moves({ square: from as Square, verbose: true })
        .filter((m) => m.to === to);

      if (legalMatches.length === 0) return;
      if (legalMatches.some((m) => Boolean(m.promotion))) {
        setPendingPromo({ from, to });
        return;
      }
      void commitMove(from, to);
    },
    [commitMove, currentFen, evaluatingWrong, isWaitingOpponent, solved, wrongState]
  );

  const handleUndoWrong = () => {
    setWrongState(null);
    setLastMove(
      stepIndex > 0
        ? {
            from: puzzle.solution[stepIndex - 1].slice(0, 2),
            to: puzzle.solution[stepIndex - 1].slice(2, 4)
          }
        : puzzle.setupUci
          ? { from: puzzle.setupUci.slice(0, 2), to: puzzle.setupUci.slice(2, 4) }
          : null
    );
    const rebuilt = new Chess(puzzle.fen);
    for (let i = 0; i < stepIndex; i++) {
      const mv = uciToMoveObj(puzzle.solution[i]);
      if (mv) {
        try {
          rebuilt.move(mv);
        } catch {
          break;
        }
      }
    }
    setCurrentFen(rebuilt.fen());
  };

  const handleHintClick = () => {
    if (solved || isWaitingOpponent || evaluatingWrong) return;
    playChessSound('tap', settings.soundEnabled);
    if (wrongState) {
      handleUndoWrong();
      setHintTier(1);
      return;
    }
    if (hintTier === 0) {
      setHintTier(1);
    } else if (hintTier === 1) {
      setHintTier(2);
    } else if (hintTier === 2) {
      setHintTier(3);
      const lastFen = replayFens[replayFens.length - 1] || puzzle.fen;
      finishSolve(lastFen, 3);
      setCurrentFen(lastFen);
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
    playChessSound('move', settings.soundEnabled);
    if (clamped === 0) {
      setLastMove(
        puzzle.setupUci ? { from: puzzle.setupUci.slice(0, 2), to: puzzle.setupUci.slice(2, 4) } : null
      );
    } else {
      const mvUci = puzzle.solution[clamped - 1];
      setLastMove({ from: mvUci.slice(0, 2), to: mvUci.slice(2, 4) });
    }
  };

  const displayArrows = useMemo<BoardArrow[]>(() => {
    if (wrongState?.refuteArrow) return [wrongState.refuteArrow];
    if (solved && replayIndex > 0) {
      const mv = puzzle.solution[replayIndex - 1];
      if (mv) return [{ from: mv.slice(0, 2), to: mv.slice(2, 4), variant: 'best' }];
    }
    if (solved && replayIndex === 0 && puzzle.solution[0]) {
      return [{ from: puzzle.solution[0].slice(0, 2), to: puzzle.solution[0].slice(2, 4), variant: 'best' }];
    }
    return [];
  }, [puzzle.solution, replayIndex, solved, wrongState]);

  const displayBadge = useMemo(() => {
    if (wrongState) return { square: wrongState.square, classification: 'blunder' as const };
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

  // Display current level + target next level diamond
  const barLevelInfo = getLevelMetaFromGlobalIndex(barState.displayLevelIdx);
  const barTierMeta = TIER_MAP[barLevelInfo.tier] || tier;
  const targetGlobalIdx = Math.min(159, barState.displayLevelIdx + 1);
  const nextLevelMeta = getLevelMetaFromGlobalIndex(targetGlobalIdx);

  const avatarMood = wrongState ? 'alert' : solved ? 'excited' : 'calm';

  // Coach speech headline + body right above the board (matching Chess.com layout!)
  const bubbleTitle = wrongState
    ? wrongState.headline
    : solved
      ? solveOutcome?.leveledUp
        ? `Level ${nextLevelMeta.level} Unlocked!`
        : hintTier >= 3
          ? 'Solution Shown'
          : 'Great Find!'
      : solverColor === 'w'
        ? 'White to Move'
        : 'Black to Move';

  const bubbleCopy = wrongState
    ? wrongState.explanation
    : solved
      ? replayIndex > 0 && replayIndex <= puzzle.stepNotes.length
        ? puzzle.stepNotes[replayIndex - 1]
        : puzzle.lesson
      : hintTier === 1
        ? puzzle.nudge
        : hintTier >= 2
          ? `Look closely at the highlighted piece on ${currentExpectedUci.slice(0, 2).toUpperCase()}.`
          : puzzle.prompt;

  return (
    <div className="journey-solve-shell page-enter">
      {/* Compact Chess.com-style Top Header */}
      <header className="journey-topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={onBackToPath}
          aria-label="Back to Puzzles Path"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="journey-topbar-center">
          <span
            className="mini-level-diamond"
            style={{
              borderColor: barTierMeta.accent,
              color: barTierMeta.accent
            }}
          >
            <span>{barLevelInfo.level}</span>
          </span>
          <div className="journey-topbar-titles">
            <h1 className="journey-title">Puzzles</h1>
            <span className="journey-sub mono">
              {barTierMeta.name} Lv {barLevelInfo.level} · {puzzle.elo}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onOpenSettings}
          aria-label="Open Settings"
        >
          <Settings size={18} />
        </button>
      </header>

      <main className="journey-solve-main">
        {/* Chess.com-style Coach Speech Bubble directly above the board */}
        <div className={`journey-coach-row ${wrongState ? 'wrong' : solved ? 'solved' : ''}`}>
          <div className="journey-coach-avatar">
            <CoachAvatar mood={avatarMood} size={50} />
          </div>
          <div className="journey-speech-bubble">
            <div className="journey-speech-head">
              <span
                className={`journey-turn-square ${solverColor === 'w' ? 'white' : 'black'}`}
                aria-hidden="true"
              />
              <strong className="journey-speech-title">{bubbleTitle}</strong>
              {solved && solveOutcome && (
                <span className="journey-points-pill mono">+{solveOutcome.xpGained} pts</span>
              )}
              {!solved && !wrongState && (
                <span className="journey-theme-tag">{puzzle.theme}</span>
              )}
            </div>
            <p className="journey-speech-copy">{bubbleCopy}</p>
            {wrongState && (
              <button
                type="button"
                className="journey-inline-undo"
                onClick={handleUndoWrong}
              >
                <RotateCcw size={13} />
                <span>Try Again</span>
              </button>
            )}
          </div>
        </div>

        {/* Full-Width Interactive Board */}
        <div className="board-wrap-rel journey-board-box">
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
            evalWhitePercent={50}
            evalLabel=""
            evalHidden={true}
            hintSquare={currentFocusSquare}
            onMoveAttempt={handleBoardAttempt}
          />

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
                      aria-label={`Promote to ${piece}`}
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

        {/* Signature Chess.com Points, Streak, Timer & Animated Golden Progress Bar */}
        <section className="journey-progress-dock" aria-label="Level Points Progress">
          <div className="journey-metrics-row">
            <div className="journey-score-group">
              <span className="journey-score-big num-slashed">
                {formatPoints(displayedTotalPoints)}
              </span>
              <span className="journey-flame-badge num-slashed" title="Clean Solve Streak">
                <Flame size={15} className="flame-glyph" />
                <span>{progress.puzzleStreak}</span>
              </span>

              {solved && solveOutcome && (
                <span className="floating-gain-pop mono">
                  +{solveOutcome.xpGained}
                  {solveOutcome.speedBonus > 0 ? ` ⚡` : ''}
                </span>
              )}
            </div>

            <div className="journey-clock-wrap num-slashed">
              {evaluatingWrong ? (
                <span className="evaluating-dot">Checking...</span>
              ) : isWaitingOpponent ? (
                <span className="evaluating-dot">Defending...</span>
              ) : (
                <>
                  <Clock size={14} />
                  <span>{formatClock(elapsedSec)}</span>
                </>
              )}
            </div>
          </div>

          <div className="journey-bar-shell">
            <div className="journey-bar-track" role="progressbar" aria-valuenow={barState.fillPct} aria-valuemin={0} aria-valuemax={100}>
              <div
                className={`journey-bar-fill ${barState.gaining ? 'is-gaining' : ''}`}
                style={{ width: `${Math.max(3, barState.fillPct)}%` }}
              />
            </div>

            <div
              className={`journey-target-diamond ${barState.celebrating ? 'is-celebrating' : ''}`}
              title={`Next: ${TIER_MAP[nextLevelMeta.tier].name} Level ${nextLevelMeta.level}`}
            >
              <span className="journey-target-num">
                {barState.displayLevelIdx >= 159 ? '★' : nextLevelMeta.level}
              </span>
              {barState.celebrating && (
                <span className="levelup-burst" aria-hidden="true">
                  <Sparkles size={14} />
                </span>
              )}
            </div>
          </div>

          <div className="journey-bar-caption num-slashed">
            <span>
              {barState.displayLevelXp} / {barState.goalXp} pts · {barTierMeta.name} Level {barLevelInfo.level}
            </span>
            {solved && solveOutcome?.promotedTo && (
              <strong className="rankup-chip">
                Rank Up → {TIER_MAP[solveOutcome.promotedTo].name}!
              </strong>
            )}
          </div>
        </section>
      </main>

      {/* Bottom Clean 3-Button Controls (Hint · Back · Next/Forward) */}
      <footer className="journey-bottom-actions">
        <button
          type="button"
          className="journey-action-btn"
          onClick={handleHintClick}
          disabled={solved || isWaitingOpponent || evaluatingWrong}
        >
          <Lightbulb size={18} />
          <span>{hintTier === 0 ? 'Hint' : hintTier === 1 ? 'Piece' : 'Solve'}</span>
        </button>

        <button
          type="button"
          className="journey-action-btn"
          onClick={() => {
            if (wrongState) {
              handleUndoWrong();
            } else {
              handleReplayStep(replayIndex - 1);
            }
          }}
          disabled={!wrongState && (!solved || replayIndex <= 0)}
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>

        {solved ? (
          hasNextPuzzle ? (
            <button
              type="button"
              className="journey-action-btn journey-action-next"
              onClick={() => {
                playChessSound('tap', settings.soundEnabled);
                onNextPuzzle();
              }}
            >
              <span>Next Puzzle</span>
              <ChevronRight size={20} />
            </button>
          ) : (
            <button
              type="button"
              className="journey-action-btn journey-action-next"
              onClick={onBackToPath}
            >
              <span>Map</span>
              <ChevronRight size={20} />
            </button>
          )
        ) : (
          <button
            type="button"
            className="journey-action-btn"
            onClick={() => handleReplayStep(replayIndex + 1)}
            disabled={!solved || replayIndex >= replayFens.length - 1}
          >
            <ChevronRight size={20} />
            <span>Forward</span>
          </button>
        )}
      </footer>
    </div>
  );
}
