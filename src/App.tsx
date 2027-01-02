import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { EloBracket, GameReviewSummary, ImportedGameMeta } from './types/chess';
import type { PuzzleProgressState, PuzzleTierId, TrainingPuzzle } from './types/puzzles';
import type { LearnLesson, LearnPart, LearnProgressState } from './types/learn';
import { PUZZLES } from './data/puzzles';
import { ALL_LEARN_LESSONS, LEARN_SECTIONS } from './data/learnCurriculum';
import { StockfishAnalyzer } from './engine/stockfishWorker';
import { analyzeGame, inferEloBracket, type AnalysisProgress } from './engine/gameAnalyzer';
import { generateCoachCopy } from './engine/coachTemplates';
import { isBookLineUpTo } from './engine/openings';
import {
  loadAppSettings,
  saveAppSettings,
  type AppSettings,
  type BoardTheme
} from './engine/appSettings';
import { apiUrl } from './engine/apiConfig';
import {
  buildDailyTrainingPuzzle,
  buildOfflineDailyPuzzle,
  getLevelMetaFromGlobalIndex,
  isDailyCompletedToday,
  loadPuzzleProgress,
  markDailyCompletedToday,
  pickNextPuzzleForLevel,
  resetPuzzleProgress,
  resolveMaxUnlockedIndex,
  savePuzzleProgress
} from './engine/puzzleProgress';
import {
  loadLearnProgress,
  recordLearnPartComplete
} from './engine/learnProgress';
import { HomeScreen } from './components/HomeScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { ReviewScreen } from './components/ReviewScreen';
import { BottomNav, type AppTab } from './components/BottomNav';
import { PuzzlesHubScreen } from './components/PuzzlesHubScreen';
import { PuzzleSolveScreen } from './components/PuzzleSolveScreen';
import { LearnHubScreen } from './components/LearnHubScreen';
import { LessonSolveScreen } from './components/LessonSolveScreen';
import { SettingsScreen } from './components/SettingsScreen';

type Screen = 'home' | 'summary' | 'review';

const MemoHomeScreen = memo(HomeScreen);
const MemoPuzzlesHubScreen = memo(PuzzlesHubScreen);
const MemoLearnHubScreen = memo(LearnHubScreen);
const MemoSettingsScreen = memo(SettingsScreen);

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('review');
  const [screen, setScreen] = useState<Screen>('home');
  const [elo, setElo] = useState<EloBracket>('beginner');
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState<AnalysisProgress | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [rawSummary, setRawSummary] = useState<GameReviewSummary | null>(null);
  const [startReviewPly, setStartReviewPly] = useState(1);
  const [flipped, setFlipped] = useState(false);

  const [appSettings, setAppSettings] = useState<AppSettings>(() => loadAppSettings());

  // Puzzles progression & solver state
  const [puzzleProgress, setPuzzleProgress] = useState<PuzzleProgressState>(() => loadPuzzleProgress());
  const [activePuzzle, setActivePuzzle] = useState<TrainingPuzzle | null>(null);
  const [dailyLoading, setDailyLoading] = useState(false);
  const [dailyError, setDailyError] = useState<string | null>(null);
  const [dailyDoneToday, setDailyDoneToday] = useState(() => isDailyCompletedToday());

  // Learn progression & active lesson state
  const [learnProgress, setLearnProgress] = useState<LearnProgressState>(() => loadLearnProgress());
  const [activeLesson, setActiveLesson] = useState<LearnLesson | null>(null);

  const engineRef = useRef<StockfishAnalyzer | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const puzzleEngineRef = useRef<StockfishAnalyzer | null>(null);
  const dailyOffsetRef = useRef(0);
  const dailyReturnToReviewRef = useRef(false);

  useEffect(() => {
    return () => {
      puzzleEngineRef.current?.terminate();
      puzzleEngineRef.current = null;
    };
  }, []);

  // Pre-decode hidden tab images during browser idle time so first switch is zero-jank
  useEffect(() => {
    const warm = () => {
      const imgs = document.querySelectorAll<HTMLImageElement>('.tab-pane img');
      imgs.forEach((img) => {
        if (img.complete && typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warm, { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const tid = window.setTimeout(warm, 350);
    return () => window.clearTimeout(tid);
  }, []);

  const puzzleAnalyzer = useMemo(
    () =>
      ({
        evaluateFen: (fen: string, depth = 9, multiPv = 1) => {
          if (!puzzleEngineRef.current) {
            puzzleEngineRef.current = new StockfishAnalyzer();
          }
          return puzzleEngineRef.current.evaluateFen(fen, depth, multiPv);
        }
      }) as StockfishAnalyzer,
    []
  );

  const handleCancelAnalysis = useCallback(() => {
    abortRef.current?.abort();
    engineRef.current?.terminate();
    engineRef.current = null;
    setAnalyzing(false);
    setProgress(null);
  }, []);

  const handleStartGameReview = useCallback(async (
    pgn: string,
    meta?: ImportedGameMeta,
    username?: string
  ) => {
    handleCancelAnalysis();
    setErrorBanner(null);
    setAnalyzing(true);
    setProgress({ completed: 0, total: 1, stage: 'sweeping' });

    const ac = new AbortController();
    abortRef.current = ac;
    const engine = new StockfishAnalyzer();
    engineRef.current = engine;

    try {
      const targetElo = meta
        ? inferEloBracket(
            username && meta.black.username.toLowerCase() === username.toLowerCase()
              ? meta.black.rating
              : meta.white.rating
          )
        : elo;

      const summary = await analyzeGame({
        pgn,
        elo: targetElo,
        meta,
        preferredUsername: username,
        engine,
        signal: ac.signal,
        onProgress: setProgress
      });

      setElo(targetElo);
      setRawSummary(summary);
      setFlipped(summary.userSide === 'b');
      setScreen('summary');
    } catch (err) {
      if ((err as Error)?.message !== 'Analysis cancelled') {
        setErrorBanner((err as Error)?.message || 'Could not analyze that PGN.');
      }
    } finally {
      engine.terminate();
      engineRef.current = null;
      setAnalyzing(false);
      setProgress(null);
    }
  }, [elo, handleCancelAnalysis]);

  // Re-calibrate coach copy instantly if the user switches ELO level mid-review
  const calibratedSummary = useMemo(() => {
    if (!rawSummary) return null;
    const sansPrefix: string[] = [];
    const moves = rawSummary.moves.map((m) => {
      sansPrefix.push(m.san);
      const bookEntry = isBookLineUpTo(sansPrefix);
      const copy = generateCoachCopy({
        san: m.san,
        bestMoveSan: m.bestMoveSan,
        classification: m.classification,
        motifs: m.motifs,
        elo,
        openingName: m.openingName || rawSummary.openingName,
        openingIdea: bookEntry?.idea,
        evalLabel: m.evalLabel,
        pvSan: m.pvSan
      });
      return { ...m, ...copy };
    });
    return { ...rawSummary, moves };
  }, [rawSummary, elo]);

  const latestProgressRef = useRef(puzzleProgress);
  latestProgressRef.current = puzzleProgress;
  const sessionPlayedRef = useRef<Set<string>>(new Set());

  const handleSelectTier = useCallback((tier: PuzzleTierId) => {
    const next = { ...latestProgressRef.current, selectedTier: tier };
    latestProgressRef.current = next;
    setPuzzleProgress(next);
    savePuzzleProgress(next);
  }, []);

  const handleStartPuzzle = useCallback((p: TrainingPuzzle) => {
    dailyReturnToReviewRef.current = false;
    sessionPlayedRef.current.add(p.id);
    setActivePuzzle(p);
  }, []);

  const handleLaunchDaily = useCallback(async (mode: 'today' | 'shuffle' = 'today') => {
    if (dailyLoading) return;
    setDailyLoading(true);
    setDailyError(null);
    dailyReturnToReviewRef.current = true;
    try {
      const endpoint =
        mode === 'shuffle'
          ? 'https://api.chess.com/pub/puzzle/random'
          : apiUrl('/api/chesscom/daily-puzzle');
      const res = await fetch(endpoint);
      if (res.ok) {
        const data = await res.json();
        const built = buildDailyTrainingPuzzle(data);
        if (built) {
          setActiveTab('puzzles');
          setActivePuzzle(built);
          return;
        }
      }
    } catch {
      // Offline or unreachable: seamlessly serve date-seeded / shuffled verified puzzle
    } finally {
      setDailyLoading(false);
    }

    if (mode === 'shuffle') {
      dailyOffsetRef.current += 1;
    }
    const offlineDaily = buildOfflineDailyPuzzle(
      PUZZLES,
      mode === 'shuffle' ? dailyOffsetRef.current : 0
    );
    setActiveTab('puzzles');
    setActivePuzzle(offlineDaily);
  }, [dailyLoading]);

  const latestLearnRef = useRef(learnProgress);
  latestLearnRef.current = learnProgress;

  const handleLearnPartComplete = useCallback((lesson: LearnLesson, part: LearnPart): boolean => {
    const idx = ALL_LEARN_LESSONS.findIndex((l) => l.id === lesson.id);
    const nextLesson = idx >= 0 && idx + 1 < ALL_LEARN_LESSONS.length ? ALL_LEARN_LESSONS[idx + 1] : null;
    const { nextState, lessonCompleted } = recordLearnPartComplete(
      latestLearnRef.current,
      lesson.id,
      part.id,
      lesson.parts.length,
      lesson.parts.map((pt) => pt.id),
      nextLesson?.id ?? null
    );
    latestLearnRef.current = nextState;
    setLearnProgress(nextState);
    return lessonCompleted;
  }, []);

  const handleStartLesson = useCallback((lesson: LearnLesson) => {
    setActiveLesson(lesson);
  }, []);

  const handleUpdateSettings = useCallback((next: AppSettings) => {
    setAppSettings(next);
    saveAppSettings(next);
  }, []);

  const handleResetProgress = useCallback(() => {
    sessionPlayedRef.current.clear();
    const fresh = resetPuzzleProgress();
    latestProgressRef.current = fresh;
    setPuzzleProgress(fresh);
    setActivePuzzle(null);
  }, []);

  const handleSelectTab = useCallback((tab: AppTab) => {
    dailyReturnToReviewRef.current = false;
    setActiveTab(tab);
    if (tab === 'puzzles') setActivePuzzle(null);
    if (tab === 'learn') setActiveLesson(null);
  }, []);

  const activeLessonSection = useMemo(
    () => (activeLesson ? LEARN_SECTIONS.find((s) => s.id === activeLesson.sectionId) ?? null : null),
    [activeLesson]
  );

  const activeLessonStartIdx = useMemo(() => {
    if (!activeLesson) return 0;
    const doneSet = new Set(learnProgress.completedPartIds);
    const firstUnsolved = activeLesson.parts.findIndex((pt) => !doneSet.has(pt.id));
    return firstUnsolved >= 0 ? firstUnsolved : 0;
  }, [activeLesson, learnProgress.completedPartIds]);

  const showFloatingNav =
    (activeTab === 'review' && screen === 'home') ||
    (activeTab === 'puzzles' && !activePuzzle) ||
    (activeTab === 'learn' && !activeLesson) ||
    activeTab === 'settings';

  const isWideBoardMode =
    (activeTab === 'review' && screen === 'review') ||
    (activeTab === 'puzzles' && Boolean(activePuzzle)) ||
    (activeTab === 'learn' && Boolean(activeLesson));

  const reviewHomeVisible = activeTab === 'review' && screen === 'home';
  const puzzlesHubVisible = activeTab === 'puzzles' && !activePuzzle;
  const learnHubVisible = activeTab === 'learn' && !activeLesson;
  const settingsVisible = activeTab === 'settings';

  return (
    <div className={`app-shell ${isWideBoardMode ? 'review-mode' : ''}`}>
      {/* GPU-Cached Isolated Tab Panes — zero layout/reflow/scroll thrashing on instant switch */}
      <div
        className={`tab-pane tab-pane-review ${reviewHomeVisible ? 'is-active' : 'is-inactive'}`}
        aria-hidden={!reviewHomeVisible}
      >
        {errorBanner && activeTab === 'review' && (
          <div
            role="alert"
            className="group-fade"
            style={{
              margin: '14px var(--page-x) 0',
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(239, 68, 68, 0.16)',
              border: '1px solid rgba(248, 113, 113, 0.42)',
              boxShadow: 'var(--shadow-ice-sm)',
              color: '#fecaca',
              fontSize: '0.88rem',
              fontWeight: 500
            }}
          >
            {errorBanner}
          </div>
        )}
        <MemoHomeScreen
          elo={elo}
          onChangeElo={setElo}
          analyzing={analyzing}
          progress={progress}
          onCancelAnalysis={handleCancelAnalysis}
          onStartGameReview={handleStartGameReview}
          dailyLoading={dailyLoading}
          dailyError={dailyError}
          dailyCompletedToday={dailyDoneToday}
          onLaunchDaily={handleLaunchDaily}
        />
      </div>

      {activeTab === 'review' && screen === 'summary' && calibratedSummary && (
        <SummaryScreen
          summary={calibratedSummary}
          elo={elo}
          onChangeElo={setElo}
          onBackHome={() => setScreen('home')}
          onFlipBoard={() => setFlipped((f) => !f)}
          onStartReview={(ply = 1) => {
            setStartReviewPly(ply);
            setScreen('review');
          }}
        />
      )}

      {activeTab === 'review' && screen === 'review' && calibratedSummary && (
        <ReviewScreen
          summary={calibratedSummary}
          elo={elo}
          initialPly={startReviewPly}
          flipped={flipped}
          settings={appSettings}
          onChangeBoardTheme={(boardTheme: BoardTheme) => {
            const next = { ...appSettings, boardTheme };
            setAppSettings(next);
            saveAppSettings(next);
          }}
          onFlipBoard={() => setFlipped((f) => !f)}
          onChangeElo={setElo}
          onBackToSummary={() => setScreen('summary')}
        />
      )}

      <div
        className={`tab-pane tab-pane-puzzles ${puzzlesHubVisible ? 'is-active' : 'is-inactive'}`}
        aria-hidden={!puzzlesHubVisible}
      >
        <MemoPuzzlesHubScreen
          progress={puzzleProgress}
          isVisible={puzzlesHubVisible}
          soundEnabled={appSettings.soundEnabled}
          hapticsEnabled={appSettings.hapticsEnabled}
          onSelectTier={handleSelectTier}
          onStartPuzzle={handleStartPuzzle}
        />
      </div>

      {activeTab === 'puzzles' && activePuzzle && (
        <PuzzleSolveScreen
          puzzle={activePuzzle}
          progress={puzzleProgress}
          settings={appSettings}
          analyzer={puzzleAnalyzer}
          hasNextPuzzle={true}
          onProgressUpdated={(next) => {
            latestProgressRef.current = next;
            setPuzzleProgress(next);
            if (activePuzzle.stage === 0) {
              markDailyCompletedToday();
              setDailyDoneToday(true);
            }
          }}
          onNextPuzzle={() => {
            if (activePuzzle.stage === 0 && dailyReturnToReviewRef.current) {
              void handleLaunchDaily('shuffle');
              return;
            }
            const curState = latestProgressRef.current;
            sessionPlayedRef.current.add(activePuzzle.id);
            const idx = resolveMaxUnlockedIndex(curState);
            const meta = getLevelMetaFromGlobalIndex(idx);
            const nextP = pickNextPuzzleForLevel(
              PUZZLES,
              curState,
              meta.tier,
              meta.level,
              sessionPlayedRef.current
            );
            setActivePuzzle(nextP);
          }}
          onBackToPath={() => {
            const goReview = dailyReturnToReviewRef.current;
            dailyReturnToReviewRef.current = false;
            setActivePuzzle(null);
            if (goReview) {
              setActiveTab('review');
            }
          }}
          onOpenSettings={() => {
            dailyReturnToReviewRef.current = false;
            setActivePuzzle(null);
            setActiveTab('settings');
          }}
        />
      )}

      <div
        className={`tab-pane tab-pane-learn ${learnHubVisible ? 'is-active' : 'is-inactive'}`}
        aria-hidden={!learnHubVisible}
      >
        <MemoLearnHubScreen
          progress={learnProgress}
          isVisible={learnHubVisible}
          soundEnabled={appSettings.soundEnabled}
          hapticsEnabled={appSettings.hapticsEnabled}
          onStartLesson={handleStartLesson}
        />
      </div>

      {activeTab === 'learn' && activeLesson && (
        <LessonSolveScreen
          lesson={activeLesson}
          section={activeLessonSection}
          initialPartIndex={activeLessonStartIdx}
          settings={appSettings}
          onPartComplete={handleLearnPartComplete}
          onNextLesson={() => {
            const idx = ALL_LEARN_LESSONS.findIndex((l) => l.id === activeLesson.id);
            const next = idx >= 0 && idx + 1 < ALL_LEARN_LESSONS.length ? ALL_LEARN_LESSONS[idx + 1] : null;
            setActiveLesson(next);
          }}
          onBack={() => setActiveLesson(null)}
        />
      )}

      <div
        className={`tab-pane tab-pane-settings ${settingsVisible ? 'is-active' : 'is-inactive'}`}
        aria-hidden={!settingsVisible}
      >
        <MemoSettingsScreen
          settings={appSettings}
          completedCount={puzzleProgress.completedIds.length}
          onUpdateSettings={handleUpdateSettings}
          onResetProgress={handleResetProgress}
        />
      </div>

      {showFloatingNav && (
        <BottomNav
          activeTab={activeTab}
          hasActiveReview={Boolean(calibratedSummary)}
          onSelectTab={handleSelectTab}
        />
      )}
    </div>
  );
}

export default App;
