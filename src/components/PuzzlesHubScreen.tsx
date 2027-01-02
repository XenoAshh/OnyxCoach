import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Crown,
  Flame,
  Layers,
  Lock,
  Play,
  Sparkles,
  X
} from 'lucide-react';
import type { PuzzleProgressState, PuzzleTierId, TrainingPuzzle } from '../types/puzzles';
import { PUZZLE_TIERS, PUZZLES, TIER_MAP } from '../data/puzzles';
import {
  getLastSeenUnlockedTierIndex,
  getLevelGoalPoints,
  getLevelMetaFromGlobalIndex,
  getPuzzleGlobalIndex,
  isPuzzleUnlocked,
  pickNextPuzzleForLevel,
  resolveMaxUnlockedIndex,
  setLastSeenUnlockedTierIndex,
  TIER_ORDER
} from '../engine/puzzleProgress';
import { playChessSound, triggerHaptic } from '../engine/soundHaptics';
import { BIOME_THEMES, BiomeLandmarkArt, TIER_SCENERY_SLOTS } from './BiomeScenery';
import { CoachAvatar } from './CoachAvatar';

// Horizontal percentage offsets (-22% to +22%) for organic winding trail inside phone & tablet screens
const WINDING_X_PCT = [
  -16, -5, 10, 21, 12, -4, -18, -8, 10, 22, 11, -7, -20, -6, 11, 20, 7, -11, -18, 0
];

// Render Obsidian at top -> Wood at bottom (Chess.com climb direction)
const TIERS_TOP_DOWN = [...PUZZLE_TIERS].reverse();

function CloudClusterSvg({ side, tint }: { side: 'left' | 'right'; tint?: string }) {
  const mirror = side === 'right' ? 'scale(-1, 1)' : undefined;
  return (
    <svg
      viewBox="0 0 260 164"
      className={`cloud-cluster-svg cloud-${side}`}
      style={mirror ? { transform: mirror } : undefined}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M-10,144 L-10,22 C18,6 52,14 68,38 C86,20 124,22 140,46 C164,34 198,48 206,74 C232,76 248,96 244,120 C248,142 222,158 192,148 C164,162 126,162 98,148 C68,162 28,160 -10,144 Z"
        fill={tint || '#bdd0e4'}
        opacity="0.72"
      />
      <path
        d="M-10,136 L-10,32 C16,18 46,24 62,46 C82,28 116,32 132,54 C156,42 188,54 194,80 C220,82 232,102 224,122 C226,142 204,154 176,144 C150,156 116,156 90,142 C60,156 24,152 -10,136 Z"
        fill="#dce9f6"
      />
      <path
        d="M-10,128 L-10,44 C14,32 42,36 56,56 C76,40 108,44 122,64 C144,54 174,66 178,90 C200,92 212,108 204,126 C204,142 184,150 158,140 C134,150 104,150 80,136 C54,148 20,144 -10,128 Z"
        fill="#eef5fc"
      />
    </svg>
  );
}

export function PuzzlesHubScreen({
  progress,
  soundEnabled,
  hapticsEnabled,
  onSelectTier,
  onStartPuzzle
}: {
  progress: PuzzleProgressState;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onSelectTier: (tier: PuzzleTierId) => void;
  onStartPuzzle: (puzzle: TrainingPuzzle) => void;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [jumpDir, setJumpDir] = useState<'up' | 'down' | null>(null);
  const [unveilingTierIdx, setUnveilingTierIdx] = useState<number | null>(null);
  const [unlockToast, setUnlockToast] = useState<string | null>(null);

  const currentNodeRef = useRef<HTMLButtonElement | null>(null);
  const tierRefs = useRef<Record<string, HTMLElement | null>>({});

  const completedSet = useMemo(() => new Set(progress.completedIds), [progress.completedIds]);
  const maxUnlockedIdx = useMemo(() => resolveMaxUnlockedIndex(progress), [progress]);
  const activeMeta = useMemo(() => getLevelMetaFromGlobalIndex(maxUnlockedIdx), [maxUnlockedIdx]);
  const currentUnlockedTierIdx = Math.floor(maxUnlockedIdx / 20);
  const activeTierMeta = TIER_MAP[activeMeta.tier] || PUZZLE_TIERS[0];
  const activeBiome = BIOME_THEMES[activeTierMeta.id];

  const levelGoal = useMemo(() => getLevelGoalPoints(maxUnlockedIdx), [maxUnlockedIdx]);
  const levelProgressRatio = Math.max(0.05, Math.min(1, progress.levelXp / Math.max(1, levelGoal)));

  const tierStageMap = useMemo(() => {
    const map = new Map<PuzzleTierId, Map<number, TrainingPuzzle>>();
    for (const tier of PUZZLE_TIERS) {
      map.set(tier.id, new Map<number, TrainingPuzzle>());
    }
    for (const puzzle of PUZZLES) {
      if (puzzle.variant && puzzle.variant !== 'core') continue;
      const stageMap = map.get(puzzle.tier);
      if (stageMap && !stageMap.has(puzzle.stage)) {
        stageMap.set(puzzle.stage, puzzle);
      }
    }
    return map;
  }, []);

  // Trigger dramatic Chess.com cloud-parting reveal when crossing into a new tier!
  useEffect(() => {
    const lastSeen = getLastSeenUnlockedTierIndex();
    if (lastSeen < 0) {
      setLastSeenUnlockedTierIndex(currentUnlockedTierIdx);
      return;
    }
    if (currentUnlockedTierIdx > lastSeen) {
      setUnveilingTierIdx(currentUnlockedTierIdx);
      const tierName = PUZZLE_TIERS[currentUnlockedTierIdx]?.name || 'New Realm';
      setUnlockToast(`${tierName} Unlocked! Clouds clearing...`);
      const timer = window.setTimeout(() => {
        setLastSeenUnlockedTierIndex(currentUnlockedTierIdx);
        setUnveilingTierIdx(null);
        setUnlockToast(null);
      }, 2400);
      return () => window.clearTimeout(timer);
    }
  }, [currentUnlockedTierIdx]);

  // Smooth scroll directly to current frontier level on mount
  useEffect(() => {
    const id = window.setTimeout(() => {
      currentNodeRef.current?.scrollIntoView({ behavior: 'auto', block: 'center' });
    }, 60);
    return () => window.clearTimeout(id);
  }, []);

  // Track if user scrolled away from current active stone so jump arrow updates direction
  useEffect(() => {
    const checkViewport = () => {
      const el = currentNodeRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top < 84) {
        setJumpDir('up');
      } else if (rect.bottom > vh - 190) {
        setJumpDir('down');
      } else {
        setJumpDir(null);
      }
    };
    window.addEventListener('scroll', checkViewport, { passive: true });
    const id = window.setTimeout(checkViewport, 220);
    return () => {
      window.removeEventListener('scroll', checkViewport);
      window.clearTimeout(id);
    };
  }, [activeMeta.tier, activeMeta.level]);

  const scrollToCurrent = () => {
    triggerHaptic('light', hapticsEnabled);
    currentNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSolveCurrent = () => {
    triggerHaptic('medium', hapticsEnabled);
    playChessSound('move', soundEnabled);
    const nextPuzzle = pickNextPuzzleForLevel(
      PUZZLES,
      progress,
      activeMeta.tier,
      activeMeta.level,
      new Set()
    );
    onStartPuzzle(nextPuzzle);
  };

  const handleOpenStage = (tierId: PuzzleTierId, stage: number, unlocked: boolean) => {
    if (!unlocked) {
      triggerHaptic('error', hapticsEnabled);
      const idx = getPuzzleGlobalIndex(tierId, stage);
      const remaining = Math.max(1, idx - maxUnlockedIdx);
      setLockedNotice(
        `Complete ${remaining} more level${remaining === 1 ? '' : 's'} to unlock ${BIOME_THEMES[tierId].title} ${stage}`
      );
      window.setTimeout(() => setLockedNotice(null), 2600);
      return;
    }
    triggerHaptic('light', hapticsEnabled);
    playChessSound('move', soundEnabled);
    const target =
      tierStageMap.get(tierId)?.get(stage) ||
      pickNextPuzzleForLevel(PUZZLES, progress, tierId, stage, new Set());
    onStartPuzzle(target);
  };

  return (
    <div className="journey-viewport">
      {/* Minimal Chess.com Top Floating Pills (Transparent over live biome map) */}
      <header className="journey-top-overlay">
        <button
          type="button"
          className="journey-tier-chip"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open puzzle realms drawer"
        >
          <span
            className="journey-chip-dot"
            style={{ background: activeBiome.stoneTop, boxShadow: `0 0 8px ${activeBiome.accent}` }}
          />
          <span className="journey-chip-title">{activeTierMeta.name}</span>
          <span className="journey-chip-sep">·</span>
          <span className="journey-chip-lvl">Lv {activeMeta.level}</span>
        </button>

        <div className="journey-score-chip" title="Tactical puzzle rating">
          <Crown size={14} color="#f5b841" />
          <span>{progress.puzzleRating}</span>
        </div>
      </header>

      {/* Celebration or Locked feedback toast */}
      {(unlockToast || lockedNotice) && (
        <div
          role="status"
          className={`journey-toast ${unlockToast ? 'celebrate' : 'locked'}`}
        >
          {unlockToast ? <Sparkles size={16} color="#fde047" /> : <Lock size={15} color="#fca5a5" />}
          <span>{unlockToast || lockedNotice}</span>
        </div>
      )}

      {/* Continuous Edge-to-Edge Biome Winding Map (Obsidian top -> Wood bottom) */}
      <main className="journey-map-canvas" aria-label="Puzzle realms adventure trail">
        {TIERS_TOP_DOWN.map((tier, renderIdx) => {
          const tierIndex = TIER_ORDER.indexOf(tier.id);
          const biome = BIOME_THEMES[tier.id];
          const isTierUnlocked = progress.prestige > 0 || tierIndex <= currentUnlockedTierIdx;
          const isUnveiling = unveilingTierIdx === tierIndex;
          const stages = Array.from({ length: 20 }, (_, i) => 20 - i); // 20 down to 1

          const sceneryBySlot = new Map<number, (typeof TIER_SCENERY_SLOTS)[number]>();
          for (const slot of TIER_SCENERY_SLOTS) {
            sceneryBySlot.set(slot.slotIndex, slot);
          }

          return (
            <section
              key={tier.id}
              ref={(el) => {
                tierRefs.current[tier.id] = el;
              }}
              className={`biome-zone biome-${tier.id} ${!isTierUnlocked ? 'is-locked' : ''} ${
                isUnveiling ? 'is-unveiling' : ''
              }`}
              style={
                {
                  ['--biome-a' as string]: biome.tileA,
                  ['--biome-b' as string]: biome.tileB,
                  ['--biome-seam' as string]: biome.seamColor,
                  ['--biome-accent' as string]: biome.accent
                } as React.CSSProperties
              }
              aria-label={`${tier.name} Tier (${tier.eloRange})`}
            >
              {/* Crisp 45-degree diagonal diamond checkerboard ground texture */}
              <svg className="biome-checkerboard-svg" aria-hidden="true">
                <defs>
                  <pattern id={`diag-${tier.id}`} width="84" height="84" patternUnits="userSpaceOnUse">
                    <rect width="84" height="84" fill={biome.tileA} />
                    <polygon points="42,0 84,42 42,84 0,42" fill={biome.tileB} />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#diag-${tier.id})`} />
              </svg>

              {/* Slanted border seam between adjacent realms */}
              {renderIdx > 0 && <div className="biome-diagonal-divider" aria-hidden="true" />}

              {/* Embedded ground realm emblem sign at the top corner of the biome */}
              <div className="biome-ground-sign">
                <span className="biome-sign-name">{biome.title}</span>
                <span className="biome-sign-elo">{tier.eloRange}</span>
              </div>

              {/* Fluffy multi-layered Chess.com clouds covering locked realms (or parting on unlock!) */}
              {(!isTierUnlocked || isUnveiling) && (
                <div
                  className={`biome-clouds-overlay ${isUnveiling ? 'clouds-parting' : ''}`}
                  aria-hidden="true"
                >
                  <div className="clouds-veil-mist" />
                  <div className="cloud-rows-wrap">
                    {[0, 1, 2, 3, 4].map((row) => (
                      <div key={row} className="cloud-curtain-row">
                        <div className="cloud-bank-left">
                          <CloudClusterSvg side="left" />
                        </div>
                        <div className="cloud-bank-right">
                          <CloudClusterSvg side="right" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Serpentine 20-level diamond trail & large flanking Biome Landmarks */}
              <div className="biome-trail-stack">
                {stages.map((stage) => {
                  const globalIdx = getPuzzleGlobalIndex(tier.id, stage);
                  const unlocked = isPuzzleUnlocked(progress, tier.id, stage);
                  const puzzleObj = tierStageMap.get(tier.id)?.get(stage);
                  const done =
                    globalIdx < maxUnlockedIdx ||
                    (puzzleObj ? completedSet.has(puzzleObj.id) : false);
                  const isCurrent =
                    progress.prestige === 0 && globalIdx === maxUnlockedIdx;

                  const offsetX = WINDING_X_PCT[(stage - 1) % WINDING_X_PCT.length];
                  const propSlot = sceneryBySlot.get(stage);

                  return (
                    <div key={`${tier.id}-${stage}`} className="biome-stage-band">
                      {/* Large bespoke Chess.com-style scenery prop flanking opposite the curve */}
                      {propSlot && (
                        <div
                          className={`biome-prop-anchor prop-${propSlot.side}`}
                          onClick={() => setDrawerOpen(true)}
                          aria-hidden="true"
                        >
                          <BiomeLandmarkArt tier={tier.id} variant={propSlot.variant} />
                        </div>
                      )}

                      {/* 3D-Beveled Tactile Diamond Paver */}
                      <div
                        className="biome-diamond-lane"
                        style={{
                          transform: `translate3d(${offsetX * 1.45}px, 0, 0)`
                        }}
                      >
                        {isCurrent && (
                          <div className="frontier-coach-pin" aria-hidden="true">
                            <CoachAvatar size={36} mood="calm" />
                            <span className="frontier-pin-tip" />
                          </div>
                        )}

                        <button
                          ref={isCurrent ? currentNodeRef : undefined}
                          type="button"
                          onClick={() => handleOpenStage(tier.id, stage, unlocked)}
                          className={`biome-diamond-btn ${
                            done ? 'is-done' : isCurrent ? 'is-current' : unlocked ? 'is-open' : 'is-locked'
                          }`}
                          aria-label={`${biome.title} Level ${stage} — ${
                            done ? 'Completed' : unlocked ? 'Play' : 'Locked'
                          }`}
                        >
                          {/* Drop shadow */}
                          <span className="diamond-shadow" aria-hidden="true" />
                          {/* Lower 3D extruded bevel rim */}
                          <span
                            className="diamond-extrude"
                            style={{
                              background: !unlocked
                                ? biome.stoneLockedRim
                                : done
                                ? biome.stoneDoneRim
                                : biome.stoneRim
                            }}
                            aria-hidden="true"
                          />
                          {/* Top diamond paver face */}
                          <span
                            className="diamond-topface"
                            style={{
                              background: !unlocked
                                ? biome.stoneLockedTop
                                : done
                                ? biome.stoneDoneTop
                                : `linear-gradient(145deg, ${biome.stoneTopHi}, ${biome.stoneTop})`,
                              borderColor: unlocked ? biome.stoneBorder : 'rgba(255,255,255,0.2)'
                            }}
                            aria-hidden="true"
                          />
                          {/* Centered Checkmark (done) or Bold Numeral */}
                          <span
                            className="diamond-face-content"
                            style={{
                              color: !unlocked
                                ? 'rgba(255,255,255,0.45)'
                                : done
                                ? biome.doneCheckColor
                                : biome.textColor
                            }}
                          >
                            {done ? (
                              <Check size={24} strokeWidth={3.6} />
                            ) : (
                              <span className="diamond-stage-digit">{stage}</span>
                            )}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      {/* Chess.com-style quick jump back to active level arrow */}
      {jumpDir && (
        <button
          type="button"
          className="journey-jump-fab"
          onClick={scrollToCurrent}
          aria-label={jumpDir === 'down' ? 'Jump down to active level' : 'Jump up to active level'}
        >
          {jumpDir === 'down' ? <ArrowDown size={22} strokeWidth={2.8} /> : <ArrowUp size={22} strokeWidth={2.8} />}
        </button>
      )}

      {/* Dark scrim masking scrolled stones beneath bottom docks */}
      <div className="journey-bottom-scrim" aria-hidden="true" />

      {/* Chess.com Bottom Bar floating cleanly above Floating BottomNav */}
      <div className="journey-bottom-dock">
        <div className="journey-xp-strip">
          <div className="journey-xp-left">
            <strong className="journey-total-pts">{progress.totalPoints.toLocaleString()}</strong>
            <span className="journey-streak-pill" title="Clean solve streak">
              <Flame size={15} color="#fb923c" fill="#fb923c" />
              <span>{progress.puzzleStreak}</span>
            </span>
          </div>

          <div className="hub-bar-shell" aria-label={`Level progress ${progress.levelXp} of ${levelGoal}`}>
            <div
              className="hub-bar-fill"
              style={{ width: `${Math.round(levelProgressRatio * 100)}%` }}
            />
          </div>

          <div className="hub-target-shield" style={{ borderColor: activeBiome.stoneBorder }}>
            <span className="hub-target-num">{activeMeta.level}</span>
          </div>
        </div>

        <div className="journey-cta-row">
          <button
            type="button"
            className="journey-drawer-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Realms list"
          >
            <Layers size={20} />
          </button>

          <button
            type="button"
            className="emerald-3d-btn journey-solve-btn"
            onClick={handleSolveCurrent}
          >
            <Play size={18} fill="currentColor" />
            <span>Solve Puzzles</span>
          </button>
        </div>
      </div>

      {/* Tier Drawer Modal */}
      {drawerOpen && (
        <div
          className="drawer-backdrop group-fade"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Select Puzzle Realm"
        >
          <div className="tier-drawer bento-card" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <h2 className="drawer-title">Puzzle Realms</h2>
                <p className="drawer-sub">160 progressive levels from Wood to Obsidian</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-tier-list">
              {PUZZLE_TIERS.map((tier) => {
                const tIdx = TIER_ORDER.indexOf(tier.id);
                const unlocked = progress.prestige > 0 || tIdx <= currentUnlockedTierIdx;
                const biome = BIOME_THEMES[tier.id];
                let doneCount = 0;
                for (let s = 1; s <= 20; s++) {
                  const g = getPuzzleGlobalIndex(tier.id, s);
                  const pz = tierStageMap.get(tier.id)?.get(s);
                  if (g < maxUnlockedIdx || (pz && completedSet.has(pz.id))) doneCount++;
                }

                return (
                  <button
                    key={tier.id}
                    type="button"
                    className={`drawer-tier-row ${tier.id === activeTierMeta.id ? 'selected' : ''} ${
                      !unlocked ? 'locked' : ''
                    }`}
                    onClick={() => {
                      onSelectTier(tier.id);
                      setDrawerOpen(false);
                      window.setTimeout(() => {
                        tierRefs.current[tier.id]?.scrollIntoView({ behavior: 'smooth', block: 'end' });
                      }, 40);
                    }}
                  >
                    <div className="drawer-tier-left">
                      <span
                        className="drawer-swatch"
                        style={{
                          background: `linear-gradient(145deg, ${biome.tileA}, ${biome.tileB})`,
                          borderColor: biome.stoneBorder
                        }}
                      >
                        {unlocked ? (
                          <span style={{ color: '#fff', fontWeight: 900, fontSize: '0.78rem' }}>
                            {doneCount}
                          </span>
                        ) : (
                          <Lock size={14} color="rgba(255,255,255,0.75)" />
                        )}
                      </span>
                      <div className="drawer-tier-copy">
                        <div className="drawer-tier-name-row">
                          <strong>{tier.name}</strong>
                          <span className="drawer-elo">{tier.eloRange}</span>
                        </div>
                        <span className="drawer-focus">{tier.subtitle}</span>
                      </div>
                    </div>
                    <span className="drawer-done" style={{ color: unlocked ? biome.accent : '#64748b' }}>
                      {doneCount}/20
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
