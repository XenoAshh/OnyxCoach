import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Check,
  ChevronRight,
  Crown,
  Flame,
  Lock,
  Play,
  Sparkles,
  X
} from 'lucide-react';
import type { PuzzleProgressState, PuzzleTierId, PuzzleTierMeta, TrainingPuzzle } from '../types/puzzles';
import { PUZZLE_TIERS, PUZZLES, TIER_MAP } from '../data/puzzles';
import {
  getLevelGoalPoints,
  getLevelMetaFromGlobalIndex,
  getPuzzleGlobalIndex,
  isPuzzleUnlocked,
  pickNextPuzzleForLevel,
  resolveMaxUnlockedIndex
} from '../engine/puzzleProgress';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { CoachAvatar } from './CoachAvatar';

// Zigzag horizontal offset balanced safely inside narrow mobile viewports (-20px to +22px)
const WINDING_X = [-20, -8, 10, 22, 12, -4, -18, -6, 12, 22, 8, -10, -18, -4, 10, 18, 6, -12, -20, 0];

const TIERS_ASCENDING_TOP_DOWN = [...PUZZLE_TIERS].reverse();

function RealmLandmarkSvg({ tierId, accent }: { tierId: PuzzleTierId; accent: string }) {
  switch (tierId) {
    case 'wood':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <path d="M12 36h40v4H12z" fill="rgba(0,0,0,0.28)" />
          <path d="M18 36V22l14-10 14 10v14H18z" fill="#7c5333" stroke="#3e2715" strokeWidth="1.6" />
          <path d="M14 23l18-13 18 13" fill="none" stroke="#b9895e" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="28" y="25" width="8" height="11" rx="1.5" fill="#462b16" />
          <path d="M8 36l6-14 6 14H8z" fill="#4d7c43" />
          <path d="M46 36l5-12 5 12H46z" fill="#3f6a37" />
        </svg>
      );
    case 'iron':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <path d="M16 37h32v4H16z" fill="rgba(0,0,0,0.28)" />
          <path d="M20 37V19h24v18H20z" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M17 19V11h6v4h6v-4h6v4h6v-4h6v8H17z" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.3" />
          <path d="M28 37v-9a4 4 0 0 1 8 0v9H28z" fill="#1e293b" />
        </svg>
      );
    case 'bronze':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <path d="M16 38h32l-4-16H20l-4 16z" fill="#92522d" stroke="#e29d70" strokeWidth="1.4" />
          <circle cx="32" cy="18" r="9" fill="#c07346" stroke="#fed7aa" strokeWidth="1.5" />
          <path d="M32 12v12M26 18h12" stroke="#fff7ed" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'silver':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <path d="M18 38l6-22 8-8 8 8 6 22H18z" fill="#94a3b8" stroke="#f8fafc" strokeWidth="1.5" />
          <path d="M32 8v30" stroke="#e2e8f0" strokeWidth="1.4" />
          <circle cx="32" cy="21" r="4.5" fill="#f1f5f9" />
        </svg>
      );
    case 'gold':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <path d="M20 14h24l-3 12c-2 5-16 5-18 0l-3-12z" fill="#eab308" stroke="#fef08a" strokeWidth="1.5" />
          <path d="M15 16c-3 0-4 6 2 8M49 16c3 0 4 6-2 8" fill="none" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <path d="M30 29h4v6h-4zM23 35h18v4H23z" fill="#ca8a04" stroke="#fef08a" strokeWidth="1.2" />
        </svg>
      );
    case 'platinum':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <polygon points="32,6 46,24 32,41 18,24" fill="#38bdf8" fillOpacity="0.3" stroke="#bae6fd" strokeWidth="1.8" />
          <polygon points="32,12 40,24 32,35 24,24" fill={accent} fillOpacity="0.7" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <polygon points="20,13 44,13 52,22 32,40 12,22" fill="#818cf8" fillOpacity="0.45" stroke="#e0e7ff" strokeWidth="1.7" />
          <path d="M12 22h40M20 13l6 9 6 18M44 13l-6 9-6 18" fill="none" stroke="#c7d2fe" strokeWidth="1.2" />
        </svg>
      );
    case 'obsidian':
      return (
        <svg viewBox="0 0 64 48" className="realm-landmark-svg" aria-hidden="true">
          <path d="M16 37l4-20 8 7 4-14 4 14 8-7 4 20H16z" fill="#18181b" stroke="#e4e4e7" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="32" cy="9" r="2.6" fill="#ffffff" />
          <path d="M14 37h36v3H14z" fill="#e4e4e7" />
        </svg>
      );
  }
}

export function PuzzlesHubScreen({
  progress,
  dailyLoading,
  dailyError,
  soundEnabled,
  hapticsEnabled,
  onSelectTier,
  onStartPuzzle,
  onLaunchDaily
}: {
  progress: PuzzleProgressState;
  dailyLoading: boolean;
  dailyError: string | null;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onSelectTier: (tier: PuzzleTierId) => void;
  onStartPuzzle: (puzzle: TrainingPuzzle) => void;
  onLaunchDaily: () => void;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [activeStoneVisible, setActiveStoneVisible] = useState(true);
  const [activeAboveView, setActiveAboveView] = useState(false);

  const tierRefs = useRef<Record<string, HTMLElement | null>>({});
  const activeStoneRef = useRef<HTMLButtonElement | null>(null);
  const didInitialScrollRef = useRef(false);
  const noticeTimerRef = useRef<number | null>(null);

  const completedSet = useMemo(() => new Set(progress.completedIds), [progress.completedIds]);
  const maxUnlockedIndex = useMemo(() => resolveMaxUnlockedIndex(progress), [progress]);
  const frontierLevelMeta = useMemo(
    () => getLevelMetaFromGlobalIndex(maxUnlockedIndex),
    [maxUnlockedIndex]
  );
  const frontierTierMeta: PuzzleTierMeta = TIER_MAP[frontierLevelMeta.tier] || TIER_MAP.wood;
  const activeTierMeta: PuzzleTierMeta = TIER_MAP[progress.selectedTier] || frontierTierMeta;
  const frontierGoalXp = useMemo(
    () => getLevelGoalPoints(maxUnlockedIndex),
    [maxUnlockedIndex]
  );
  const frontierPct = Math.min(100, Math.round((progress.levelXp / frontierGoalXp) * 100));
  const remainingPoints = Math.max(1, frontierGoalXp - progress.levelXp);

  // Core 20 milestone levels displayed per realm (backed by all 492 puzzles in vault)
  const puzzlesByTier = useMemo(() => {
    const grouped: Record<PuzzleTierId, TrainingPuzzle[]> = {
      wood: [],
      iron: [],
      bronze: [],
      silver: [],
      gold: [],
      platinum: [],
      diamond: [],
      obsidian: []
    };
    for (const p of PUZZLES) {
      if (!p.variant || p.variant === 'core') {
        grouped[p.tier].push(p);
      }
    }
    return grouped;
  }, []);

  const currentFrontierPuzzle = useMemo(() => {
    const list = puzzlesByTier[frontierLevelMeta.tier] || [];
    return list.find((p) => p.stage === frontierLevelMeta.level) || list[0] || PUZZLES[0];
  }, [frontierLevelMeta.level, frontierLevelMeta.tier, puzzlesByTier]);

  const totalSolvedCount = completedSet.size;
  const levelsClearedInTier = useMemo(() => {
    const tierOffset = Math.floor(maxUnlockedIndex / 20) * 20;
    const targetTierStart = puzzlesByTier[frontierTierMeta.id]
      ? getPuzzleGlobalIndex(frontierTierMeta.id, 1)
      : tierOffset;
    if (progress.prestige > 0) return 20;
    if (maxUnlockedIndex < targetTierStart) return 0;
    return Math.min(20, maxUnlockedIndex - targetTierStart);
  }, [frontierTierMeta.id, maxUnlockedIndex, progress.prestige, puzzlesByTier]);

  // Auto-scroll right to the active level diamond on mount
  useEffect(() => {
    const target = activeStoneRef.current;
    if (!target) return;
    if (!didInitialScrollRef.current) {
      didInitialScrollRef.current = true;
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'center', behavior: 'auto' });
      });
    }
  }, [currentFrontierPuzzle.id]);

  // Observe whether active level is off-screen to show sticky Jump FAB
  useEffect(() => {
    const target = activeStoneRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setActiveStoneVisible(entry.isIntersecting);
        setActiveAboveView(entry.boundingClientRect.top < window.innerHeight * 0.45);
      },
      { threshold: 0.1 }
    );
    obs.observe(target);
    return () => obs.disconnect();
  }, [currentFrontierPuzzle.id]);

  const showToastNotice = (msg: string) => {
    setLockedNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setLockedNotice(null);
    }, 2800);
  };

  const scrollToTier = (tierId: PuzzleTierId) => {
    onSelectTier(tierId);
    setDrawerOpen(false);
    playChessSound('tap', soundEnabled);
    const el = tierRefs.current[tierId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const scrollToActiveStone = () => {
    playChessSound('tap', soundEnabled);
    activeStoneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleStoneClick = (puzzle: TrainingPuzzle, unlocked: boolean) => {
    if (!unlocked) {
      playChessSound('wrong', soundEnabled);
      triggerHaptic('error', hapticsEnabled);
      showToastNotice(
        `Locked: Earn ${remainingPoints} more pts in ${frontierTierMeta.name} Lv ${frontierLevelMeta.level} to advance!`
      );
      return;
    }
    playChessSound('tap', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
    const queued = pickNextPuzzleForLevel(PUZZLES, progress, puzzle.tier, puzzle.stage, new Set());
    onStartPuzzle(queued);
  };

  return (
    <div className="puzzles-hub-shell page-enter">
      {/* Compact Sticky Top Adventure Header */}
      <header className="puzzles-topbar">
        <div className="brand-row-mini">
          <div className="brand-logo-sm brand-svg-badge" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="22" height="22">
              <path
                d="M11 28h14v2H11v-2zm2-2c.6-5.2 2.4-8.4 4.8-10.6-1.8.4-3.4 1.1-4.8 2.2-1.2.8-2.4.1-2.7-1-.3-1.1.4-2.4 1.6-3.4 2.2-1.8 4.4-3.5 6.4-6.7l1 1.7c2-.2 3.6 0 4.5.9l1.3-2.5c.6 1.4.7 2.8.2 3.9 2.3 3 3.2 8 1.5 14.5H13z"
                fill="#e2e8f0"
              />
            </svg>
          </div>
          <div className="puzzles-title-block">
            <span className="puzzles-eyebrow">OnyxCoach · {PUZZLES.length} Puzzles</span>
            <h1 className="puzzles-headline">Puzzle Journey</h1>
          </div>
        </div>

        <div className="puzzles-stat-pills">
          <button
            type="button"
            className="tier-pill-btn"
            onClick={() => {
              playChessSound('tap', soundEnabled);
              setDrawerOpen(true);
            }}
            style={{ borderColor: frontierTierMeta.tileBorder }}
            aria-label="Open rank stages drawer"
          >
            <span
              className="tier-pill-dot"
              style={{ backgroundColor: frontierTierMeta.accent }}
            />
            <span className="tier-pill-name">
              {frontierTierMeta.name} Lv {frontierLevelMeta.level}
            </span>
            <ChevronRight size={14} />
          </button>

          <div className="pill-streak num-slashed" title="Journey Points & Clean Streak">
            <Flame size={14} className="streak-flame" />
            <span>{progress.totalPoints.toLocaleString('en-US')}</span>
          </div>
        </div>
      </header>

      {/* Temporary Toast When Tapping Locked Level or Landmark */}
      {lockedNotice && (
        <div className="adventure-toast" role="status" aria-live="polite">
          <Lock size={14} />
          <span>{lockedNotice}</span>
        </div>
      )}

      {/* Daily Tactical Challenge Card */}
      <section className="bento-card daily-puzzle-card">
        <div className="daily-puzzle-head">
          <div className="daily-badge-row">
            <span className="daily-pill">
              <Calendar size={13} />
              <span>Daily Challenge</span>
            </span>
            <span className="daily-xp-pill mono">+35 Bonus Pts</span>
          </div>
          <p className="daily-copy">
            Solve puzzles cleanly and fast to fill your golden level bar and climb from Wood Level 1 to Obsidian Level 20.
          </p>
        </div>

        <div className="daily-action-row">
          <button
            type="button"
            className="btn btn-green"
            onClick={() => {
              playChessSound('tap', soundEnabled);
              onLaunchDaily();
            }}
            disabled={dailyLoading}
          >
            <Play size={15} fill="currentColor" />
            <span>{dailyLoading ? 'Fetching Puzzle...' : 'Play Daily'}</span>
          </button>
          <div className="daily-meta-inline num-slashed">
            <span>Flame: {progress.puzzleStreak}</span>
            <span>·</span>
            <span>{totalSolvedCount} Solved</span>
          </div>
        </div>

        {dailyError && <p className="daily-error-text">{dailyError}</p>}
      </section>

      {/* Coach Floating Motivation Bubble */}
      <section className="puzzle-coach-strip" aria-label="Coach note">
        <CoachAvatar mood={totalSolvedCount > 0 ? 'excited' : 'calm'} size={44} />
        <div className="puzzle-coach-bubble">
          <strong className="puzzle-coach-title">
            {frontierTierMeta.name} Level {frontierLevelMeta.level} ({progress.levelXp}/{frontierGoalXp} pts)
          </strong>
          <span className="puzzle-coach-sub">
            {remainingPoints} more pts to reach Level {frontierLevelMeta.globalIndex >= 159 ? 'Prestige' : frontierLevelMeta.level === 20 ? 1 : frontierLevelMeta.level + 1}! Fast clean solves add speed & streak bonuses.
          </span>
        </div>
      </section>

      {/* Bottom-to-Top Climbing Adventure Map (Wood at bottom -> Obsidian at peak) */}
      <div className="adventure-map-stack">
        {TIERS_ASCENDING_TOP_DOWN.map((tierMeta) => {
          const rawTierPuzzles = puzzlesByTier[tierMeta.id] || [];
          const bottomUpPuzzles = [...rawTierPuzzles].reverse();
          const tierStartIdx = getPuzzleGlobalIndex(tierMeta.id, 1);
          const tierEndIdx = tierStartIdx + rawTierPuzzles.length - 1;
          const solvedInTier =
            progress.prestige > 0
              ? rawTierPuzzles.length
              : Math.max(0, Math.min(rawTierPuzzles.length, maxUnlockedIndex - tierStartIdx));
          const anyUnlockedInTier =
            progress.prestige > 0 || maxUnlockedIndex >= tierStartIdx;
          const isFrontierTier = frontierTierMeta.id === tierMeta.id && maxUnlockedIndex <= tierEndIdx;

          return (
            <section
              key={tierMeta.id}
              ref={(el) => {
                tierRefs.current[tierMeta.id] = el;
              }}
              className={`tier-zone-card ${!anyUnlockedInTier ? 'tier-realm-locked' : ''} ${
                isFrontierTier ? 'tier-realm-active' : ''
              }`}
              data-tier={tierMeta.id}
            >
              {/* Realm Banner */}
              <div
                className="tier-realm-banner"
                style={{
                  borderColor: anyUnlockedInTier ? tierMeta.tileBorder : 'rgba(255,255,255,0.1)',
                  background: anyUnlockedInTier
                    ? `linear-gradient(145deg, ${tierMeta.tileBg}, rgba(14, 15, 20, 0.94))`
                    : 'rgba(12, 13, 18, 0.92)'
                }}
              >
                <button
                  type="button"
                  className="realm-landmark-btn"
                  onClick={() => {
                    playChessSound('tap', soundEnabled);
                    triggerHaptic('light', hapticsEnabled);
                    showToastNotice(
                      anyUnlockedInTier
                        ? `${tierMeta.name} Realm (${tierMeta.eloRange}): ${solvedInTier}/20 levels completed!`
                        : `${tierMeta.name} Realm (${tierMeta.eloRange}) unlocks as you earn points.`
                    );
                  }}
                  aria-label={`${tierMeta.name} Realm Landmark`}
                >
                  <RealmLandmarkSvg tierId={tierMeta.id} accent={tierMeta.accent} />
                </button>

                <div className="tier-realm-copy">
                  <div className="tier-name-line">
                    <h2
                      className="tier-zone-title"
                      style={{ color: anyUnlockedInTier ? tierMeta.accent : '#a1a1aa' }}
                    >
                      {tierMeta.name}
                    </h2>
                    <span className="tier-elo-chip mono">{tierMeta.eloRange}</span>
                    {!anyUnlockedInTier && (
                      <span className="tier-lock-chip">
                        <Lock size={11} />
                        <span>Locked</span>
                      </span>
                    )}
                  </div>
                  <p className="tier-zone-sub">{tierMeta.subtitle}</p>
                </div>

                <div className="tier-zone-progress">
                  <span className="tier-count-text num-slashed">
                    {solvedInTier}/{rawTierPuzzles.length}
                  </span>
                  <div className="tier-bar-track">
                    <div
                      className="tier-bar-fill"
                      style={{
                        backgroundColor: tierMeta.accent,
                        transform: `scaleX(${rawTierPuzzles.length ? solvedInTier / rawTierPuzzles.length : 0})`
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Winding Diagonal Checkered Arena */}
              <div
                className="stepping-arena"
                style={{
                  borderColor: anyUnlockedInTier ? tierMeta.tileBorder : 'rgba(255,255,255,0.08)',
                  background: anyUnlockedInTier
                    ? `linear-gradient(180deg, ${tierMeta.tileBg} 0%, rgba(10,11,15,0.92) 100%)`
                    : 'rgba(11, 12, 16, 0.94)'
                }}
              >
                <div className="stepping-checker-bg" aria-hidden="true" />

                {!anyUnlockedInTier && (
                  <div className="realm-cloud-veil" aria-hidden="true">
                    <div className="cloud-puff c1" />
                    <div className="cloud-puff c2" />
                    <div className="cloud-puff c3" />
                  </div>
                )}

                <div className="stepping-column">
                  {bottomUpPuzzles.map((puzzle) => {
                    const gIdx = getPuzzleGlobalIndex(puzzle.tier, puzzle.stage);
                    const isLevelDone = progress.prestige > 0 || gIdx < maxUnlockedIndex;
                    const unlocked = isPuzzleUnlocked(progress, puzzle.tier, puzzle.stage);
                    const isCurrent = gIdx === maxUnlockedIndex && progress.prestige === 0;
                    const levelGoal = getLevelGoalPoints(gIdx);
                    const shiftX = WINDING_X[(puzzle.stage - 1) % WINDING_X.length];

                    return (
                      <div
                        key={puzzle.id}
                        className={`stone-row ${isCurrent ? 'is-current-row' : ''} ${
                          !unlocked ? 'is-locked-row' : ''
                        }`}
                        style={{ transform: `translate3d(${shiftX}px, 0, 0)` }}
                      >
                        <button
                          ref={isCurrent ? activeStoneRef : undefined}
                          type="button"
                          className={`diamond-stone ${isLevelDone ? 'solved' : ''} ${
                            isCurrent ? 'current' : ''
                          } ${!unlocked ? 'locked' : ''}`}
                          style={{
                            borderColor: isCurrent
                              ? '#facc15'
                              : isLevelDone
                                ? '#22c55e'
                                : unlocked
                                  ? tierMeta.accent
                                  : 'rgba(255,255,255,0.14)',
                            background: isLevelDone
                              ? 'linear-gradient(145deg, #22c55e, #15803d)'
                              : isCurrent
                                ? `linear-gradient(145deg, ${tierMeta.accent}, #1e2028)`
                                : unlocked
                                  ? 'linear-gradient(145deg, #272932, #15171e)'
                                  : 'linear-gradient(145deg, #16181f, #0d0e13)'
                          }}
                          onClick={() => handleStoneClick(puzzle, unlocked)}
                          aria-label={`${tierMeta.name} Level ${puzzle.stage}: ${
                            isLevelDone ? 'Completed' : unlocked ? 'Active Level' : 'Locked'
                          }`}
                          data-stage-index={gIdx}
                        >
                          {isCurrent && <span className="diamond-pulse-ring" aria-hidden="true" />}

                          <span className="diamond-upright-content">
                            {isLevelDone ? (
                              <Check size={20} strokeWidth={3.2} color="#ffffff" />
                            ) : !unlocked ? (
                              <Lock size={15} color="#71717a" />
                            ) : (
                              <span className="stone-stage-num num-slashed">
                                {puzzle.stage}
                              </span>
                            )}
                          </span>

                          {isCurrent && (
                            <span className="stone-active-marker" aria-hidden="true">
                              <Sparkles size={11} />
                              <span>NOW</span>
                            </span>
                          )}
                        </button>

                        <button
                          type="button"
                          className={`stone-label-pill ${isCurrent ? 'active' : ''}`}
                          onClick={() => handleStoneClick(puzzle, unlocked)}
                        >
                          <span className="stone-title">
                            Level {puzzle.stage} · {puzzle.title}
                          </span>
                          <span className="stone-meta num-slashed">
                            {isCurrent
                              ? `${progress.levelXp}/${levelGoal} pts to Lv ${puzzle.stage + 1}`
                              : isLevelDone
                                ? `Completed · ${levelGoal} pts`
                                : `Needs ${levelGoal} pts · ${puzzle.elo} Elo`}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Sticky Jump Back to Current Level Arrow */}
      {!activeStoneVisible && (
        <button
          type="button"
          className="jump-current-fab"
          onClick={scrollToActiveStone}
          aria-label="Scroll back to active level"
        >
          {activeAboveView ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
          <span>Level {frontierLevelMeta.level}</span>
        </button>
      )}

      {/* Sticky Bottom Golden Journey Progress & Solve Bar */}
      <div className="puzzle-sticky-cta">
        <div className="puzzle-cta-meta">
          <span className="puzzle-cta-tier" style={{ color: '#facc15' }}>
            <Crown size={14} />
            <span>
              {frontierTierMeta.name} Lv {frontierLevelMeta.level} ({levelsClearedInTier}/20)
            </span>
          </span>
          <div className="puzzle-cta-bar-row">
            <div className="puzzle-cta-bar-track">
              <div
                className="puzzle-cta-bar-fill journey-gold-fill"
                style={{
                  transform: `scaleX(${Math.max(0.06, frontierPct / 100)})`
                }}
              />
            </div>
            <span className="puzzle-cta-counts num-slashed">
              {progress.levelXp}/{frontierGoalXp}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-green puzzle-solve-cta"
          onClick={() => {
            playChessSound('tap', soundEnabled);
            triggerHaptic('light', hapticsEnabled);
            const nextQueued = pickNextPuzzleForLevel(
              PUZZLES,
              progress,
              frontierLevelMeta.tier,
              frontierLevelMeta.level,
              new Set()
            );
            onStartPuzzle(nextQueued);
          }}
        >
          <Play size={15} fill="currentColor" />
          <span>Solve Puzzles</span>
        </button>
      </div>

      {/* Rank Realms Quick-Jump Drawer */}
      {drawerOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="All Training Realms"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="bento-card tier-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <h2 className="drawer-title">8 Training Realms</h2>
                <p className="drawer-sub">
                  20 stages per rank · Unlock step-by-step from Wood to Obsidian.
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close realms drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-tier-list">
              {PUZZLE_TIERS.map((meta) => {
                const list = puzzlesByTier[meta.id] || [];
                const tStart = getPuzzleGlobalIndex(meta.id, 1);
                const done =
                  progress.prestige > 0
                    ? list.length
                    : Math.max(0, Math.min(list.length, maxUnlockedIndex - tStart));
                const unlocked = progress.prestige > 0 || maxUnlockedIndex >= tStart;
                const isFrontier = meta.id === frontierTierMeta.id;
                return (
                  <button
                    key={meta.id}
                    type="button"
                    className={`drawer-tier-row ${isFrontier ? 'selected' : ''} ${
                      !unlocked ? 'locked' : ''
                    }`}
                    onClick={() => scrollToTier(meta.id)}
                  >
                    <div className="drawer-tier-left">
                      <span
                        className="drawer-swatch"
                        style={{
                          backgroundColor: unlocked ? meta.tileBg : 'rgba(255,255,255,0.04)',
                          borderColor: unlocked ? meta.tileBorder : 'rgba(255,255,255,0.12)',
                          color: unlocked ? meta.accent : '#71717a'
                        }}
                      >
                        {unlocked ? (
                          <RealmLandmarkSvg tierId={meta.id} accent={meta.accent} />
                        ) : (
                          <Lock size={16} />
                        )}
                      </span>
                      <div className="drawer-tier-copy">
                        <div className="drawer-tier-name-row">
                          <strong>{meta.name}</strong>
                          <span className="mono drawer-elo">{meta.eloRange}</span>
                        </div>
                        <span className="drawer-focus">{meta.subtitle}</span>
                      </div>
                    </div>

                    <span className="drawer-done num-slashed">
                      {done}/{list.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
