import { useEffect, useMemo, useRef, useState } from 'react';
import type { EloBracket, GameReviewSummary, ImportedGameMeta } from './types/chess';
import type { PuzzleProgressState, PuzzleTierId, TrainingPuzzle } from './types/puzzles';
import { PUZZLES } from './data/puzzles';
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
  getLevelMetaFromGlobalIndex,
  loadPuzzleProgress,
  pickNextPuzzleForLevel,
  resetPuzzleProgress,
  resolveMaxUnlockedIndex,
  savePuzzleProgress
} from './engine/puzzleProgress';
import { HomeScreen } from './components/HomeScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { ReviewScreen } from './components/ReviewScreen';
import { BottomNav, type AppTab } from './components/BottomNav';
import { PuzzlesHubScreen } from './components/PuzzlesHubScreen';
import { PuzzleSolveScreen } from './components/PuzzleSolveScreen';
import { SettingsScreen } from './components/SettingsScreen';

type Screen = 'home' | 'summary' | 'review';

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

  const engineRef = useRef<StockfishAnalyzer | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const puzzleEngineRef = useRef<StockfishAnalyzer | null>(null);

  useEffect(() => {
    return () => {
      puzzleEngineRef.current?.terminate();
      puzzleEngineRef.current = null;
    };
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

  const handleCancelAnalysis = () => {
    abortRef.current?.abort();
    engineRef.current?.terminate();
    engineRef.current = null;
    setAnalyzing(false);
    setProgress(null);
  };

  const handleStartGameReview = async (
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
  };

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

  const handleSelectTier = (tier: PuzzleTierId) => {
    const next = { ...puzzleProgress, selectedTier: tier };
    setPuzzleProgress(next);
    savePuzzleProgress(next);
  };

  const handleLaunchDaily = async () => {
    if (dailyLoading) return;
    setDailyLoading(true);
    setDailyError(null);
    try {
      const res = await fetch(apiUrl('/api/chesscom/daily-puzzle'));
      if (!res.ok) {
        throw new Error('Could not reach Daily Challenge right now.');
      }
      const data = await res.json();
      const built = buildDailyTrainingPuzzle(data);
      if (!built) {
        throw new Error('Daily Challenge position could not be loaded.');
      }
      setActivePuzzle(built);
    } catch (err) {
      setDailyError((err as Error)?.message || 'Could not load Daily Challenge.');
    } finally {
      setDailyLoading(false);
    }
  };

  const latestProgressRef = useRef(puzzleProgress);
  latestProgressRef.current = puzzleProgress;
  const sessionPlayedRef = useRef<Set<string>>(new Set());

  const showFloatingNav =
    (activeTab === 'review' && screen === 'home') ||
    (activeTab === 'puzzles' && !activePuzzle) ||
    activeTab === 'settings';

  const isWideBoardMode =
    (activeTab === 'review' && screen === 'review') ||
    (activeTab === 'puzzles' && Boolean(activePuzzle));

  return (
    <div className={`app-shell ${isWideBoardMode ? 'review-mode' : ''}`}>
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

      {activeTab === 'review' ? (
        <>
          {screen === 'home' && (
            <HomeScreen
              elo={elo}
              onChangeElo={setElo}
              analyzing={analyzing}
              progress={progress}
              onCancelAnalysis={handleCancelAnalysis}
              onStartGameReview={handleStartGameReview}
            />
          )}

          {screen === 'summary' && calibratedSummary && (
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

          {screen === 'review' && calibratedSummary && (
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
        </>
      ) : activeTab === 'settings' ? (
        <SettingsScreen
          settings={appSettings}
          completedCount={puzzleProgress.completedIds.length}
          onUpdateSettings={(next) => {
            setAppSettings(next);
            saveAppSettings(next);
          }}
          onResetProgress={() => {
            sessionPlayedRef.current.clear();
            const fresh = resetPuzzleProgress();
            latestProgressRef.current = fresh;
            setPuzzleProgress(fresh);
            setActivePuzzle(null);
          }}
        />
      ) : activePuzzle ? (
        <PuzzleSolveScreen
          puzzle={activePuzzle}
          progress={puzzleProgress}
          settings={appSettings}
          analyzer={puzzleAnalyzer}
          hasNextPuzzle={true}
          onProgressUpdated={(next) => {
            latestProgressRef.current = next;
            setPuzzleProgress(next);
          }}
          onNextPuzzle={() => {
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
          onBackToPath={() => setActivePuzzle(null)}
          onOpenSettings={() => {
            setActivePuzzle(null);
            setActiveTab('settings');
          }}
        />
      ) : (
        <PuzzlesHubScreen
          progress={puzzleProgress}
          dailyLoading={dailyLoading}
          dailyError={dailyError}
          soundEnabled={appSettings.soundEnabled}
          hapticsEnabled={appSettings.hapticsEnabled}
          onSelectTier={handleSelectTier}
          onStartPuzzle={(p) => {
            sessionPlayedRef.current.add(p.id);
            setActivePuzzle(p);
          }}
          onLaunchDaily={handleLaunchDaily}
        />
      )}

      {showFloatingNav && (
        <BottomNav
          activeTab={activeTab}
          hasActiveReview={Boolean(calibratedSummary)}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'puzzles') setActivePuzzle(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
