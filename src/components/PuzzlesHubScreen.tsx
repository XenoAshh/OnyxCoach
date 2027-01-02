import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Flame, Lock, Play, Sparkles } from 'lucide-react';
import type { PuzzleProgressState, PuzzleTierId, PuzzleTierMeta, TrainingPuzzle } from '../types/puzzles';
import { PUZZLE_TIERS, PUZZLES } from '../data/puzzles';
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
import { BIOME_THEMES, TIER_BIOME_MODELS, type BiomeConfig } from './BiomeScenery';
import { CoachAvatar } from './CoachAvatar';

// Serpentine horizontal trail offsets in px — cleanly swings opposite side props at stages 2,3,7,9,10,13,16,17,19!
const WINDING_X_PX = [
  -44, -68, -72, -48, -12, 34, 68, 72, 74, 68, 38, -14, -68, -52, -32, -68, -72, -34, 52, 12
];

// Obsidian at top -> Wood at bottom (climb upward like Chess.com)
const TIERS_TOP_DOWN = [...PUZZLE_TIERS].reverse();

function CloudCurtainSvg({ side }: { side: 'left' | 'right' }) {
  const mirror = side === 'right' ? 'scale(-1, 1)' : undefined;
  return (
    <svg
      viewBox="0 0 260 180"
      className={`cloud-cluster-svg cloud-${side}`}
      style={mirror ? { transform: mirror } : undefined}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M-14,154 L-14,22 C18,6 54,14 72,40 C92,20 130,22 146,48 C172,34 206,50 214,78 C240,80 256,104 250,130 C252,154 226,170 194,158 C166,172 128,172 100,158 C68,172 26,170 -14,154 Z"
        fill="#bdd0e4"
        opacity="0.82"
      />
      <path
        d="M-14,144 L-14,34 C16,18 48,24 64,48 C86,28 120,32 136,56 C162,42 194,56 200,84 C226,86 238,108 230,130 C230,150 206,164 178,152 C152,166 116,166 90,150 C60,164 22,160 -14,144 Z"
        fill="#dbe8f6"
      />
      <path
        d="M-14,136 L-14,46 C14,32 42,36 58,58 C78,40 112,44 126,66 C148,54 178,68 182,94 C204,96 216,114 208,134 C208,150 186,158 160,148 C134,158 102,158 78,144 C52,156 18,152 -14,136 Z"
        fill="#eff6fd"
      />
    </svg>
  );
}

interface BiomeZoneProps {
  tier: PuzzleTierMeta;
  biome: BiomeConfig;
  isTopmost: boolean;
  isTierUnlocked: boolean;
  isUnveiling: boolean;
  maxUnlockedIdx: number;
  completedSet: Set<string>;
  prestige: number;
  tierStageMap: Map<number, TrainingPuzzle>;
  currentNodeRef: React.MutableRefObject<HTMLButtonElement | null>;
  onStagePress: (tierId: PuzzleTierId, stage: number, unlocked: boolean, done: boolean) => void;
}

const BiomeZoneSection = memo(function BiomeZoneSection({
  tier,
  biome,
  isTopmost,
  isTierUnlocked,
  isUnveiling,
  maxUnlockedIdx,
  prestige,
  currentNodeRef,
  onStagePress
}: BiomeZoneProps) {
  const stages = useMemo(() => Array.from({ length: 20 }, (_, i) => 20 - i), []);
  const modelMap = useMemo(() => {
    const map = new Map<number, (typeof TIER_BIOME_MODELS.wood)[number]>();
    for (const item of TIER_BIOME_MODELS[tier.id] || []) {
      map.set(item.slotIndex, item);
    }
    return map;
  }, [tier.id]);

  return (
    <section
      className={`biome-zone biome-${tier.id} ${!isTopmost ? 'has-diagonal-join' : ''} ${
        !isTierUnlocked ? 'is-locked' : ''
      } ${isUnveiling ? 'is-unveiling' : ''}`}
      style={
        {
          ['--biome-a' as string]: biome.tileA,
          ['--biome-b' as string]: biome.tileB,
          ['--biome-accent' as string]: biome.accent
        } as React.CSSProperties
      }
      aria-label={`${tier.name} Tier`}
    >
      {/* Seamless 45-degree rotated diagonal checkerboard ground */}
      <svg className="biome-checkerboard-svg" aria-hidden="true">
        <defs>
          <pattern id={`diag-${tier.id}`} width="84" height="84" patternUnits="userSpaceOnUse">
            <rect width="84" height="84" fill={biome.tileA} />
            <polygon points="42,0 84,42 42,84 0,42" fill={biome.tileB} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#diag-${tier.id})`} />
      </svg>

      {/* Subtle carved Realm Name sign ONLY (no Elo range!) */}
      <div className="biome-ground-sign">
        <span className="biome-sign-name">{biome.title}</span>
      </div>

      {/* Multi-layered cloud curtains across locked realms (part cleanly on unlock!) */}
      {(!isTierUnlocked || isUnveiling) && (
        <div
          className={`biome-clouds-overlay ${isUnveiling ? 'clouds-parting' : ''}`}
          aria-hidden="true"
        >
          <div className="clouds-veil-mist" />
          <div className="cloud-rows-wrap">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="cloud-curtain-row">
                <div className="cloud-bank-left">
                  <CloudCurtainSvg side="left" />
                </div>
                <div className="cloud-bank-right">
                  <CloudCurtainSvg side="right" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Winding 20-level diamond trail & large 2.5D/3D painted biome models */}
      <div className="biome-trail-stack">
        {stages.map((stage) => {
          const globalIdx = getPuzzleGlobalIndex(tier.id, stage);
          const unlocked = prestige > 0 || globalIdx <= maxUnlockedIdx;
          const done = prestige === 0 && globalIdx < maxUnlockedIdx;
          const isCurrent = prestige === 0 && globalIdx === maxUnlockedIdx;

          const offsetX = WINDING_X_PX[(stage - 1) % WINDING_X_PX.length];
          const modelProp = modelMap.get(stage);

          // Alternate light/dark carved stone materials on Iron, Silver, Bronze, Gold, etc.
          const useAltStone = stage % 2 === 0 && Boolean(biome.stoneAltTop);
          const faceTop = !unlocked
            ? biome.stoneLockedTop
            : done
            ? `linear-gradient(145deg, ${biome.stoneDoneTopHi}, ${biome.stoneDoneTop})`
            : useAltStone
            ? `linear-gradient(145deg, ${biome.stoneAltTopHi}, ${biome.stoneAltTop})`
            : `linear-gradient(145deg, ${biome.stoneTopHi}, ${biome.stoneTop})`;
          const rimBg = !unlocked
            ? biome.stoneLockedRim
            : done
            ? biome.stoneDoneRim
            : useAltStone && biome.stoneAltRim
            ? biome.stoneAltRim
            : biome.stoneRim;
          const borderCol = !unlocked
            ? 'rgba(255, 255, 255, 0.22)'
            : done
            ? biome.stoneDoneBorder
            : useAltStone && biome.stoneAltBorder
            ? biome.stoneAltBorder
            : biome.stoneBorder;
          const labelColor = !unlocked
            ? 'rgba(255, 255, 255, 0.45)'
            : done
            ? biome.doneCheckColor
            : useAltStone && biome.altTextColor
            ? biome.altTextColor
            : biome.textColor;

          return (
            <div key={`${tier.id}-${stage}`} className="biome-stage-band">
              {modelProp && (
                <div
                  className={`biome-prop-anchor prop-${modelProp.side}`}
                  aria-hidden="true"
                >
                  <img
                    src={modelProp.src}
                    alt={modelProp.alt}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="biome-prop-img"
                    style={
                      modelProp.scale
                        ? { transform: `scale(${modelProp.scale})` }
                        : undefined
                    }
                  />
                </div>
              )}

              <div
                className="biome-diamond-lane"
                style={{ transform: `translate3d(${offsetX}px, 0, 0)` }}
              >
                {isCurrent && (
                  <div className="frontier-coach-pin" aria-hidden="true">
                    <CoachAvatar size={36} mood="calm" />
                    <span className="frontier-pin-tip" />
                  </div>
                )}

                <button
                  ref={
                    isCurrent
                      ? (el) => {
                          currentNodeRef.current = el;
                        }
                      : undefined
                  }
                  type="button"
                  disabled={done}
                  aria-disabled={done}
                  onClick={() => onStagePress(tier.id, stage, unlocked, done)}
                  className={`biome-diamond-btn ${
                    done ? 'is-done' : isCurrent ? 'is-current' : unlocked ? 'is-open' : 'is-locked'
                  } ${biome.woodRings ? 'style-wood-ring' : ''}`}
                  aria-label={`${biome.title} Level ${stage} — ${
                    done ? 'Completed (locked)' : unlocked ? 'Play' : 'Locked'
                  }`}
                >
                  <span className="diamond-shadow-soft" aria-hidden="true" />
                  {biome.cornerGrass && unlocked && (
                    <span className="diamond-corner-tufts" aria-hidden="true" />
                  )}
                  <span
                    className="diamond-extrude"
                    style={{ background: rimBg }}
                    aria-hidden="true"
                  />
                  <span
                    className="diamond-topface"
                    style={{ background: faceTop, borderColor: borderCol }}
                    aria-hidden="true"
                  />
                  <span className="diamond-face-content" style={{ color: labelColor }}>
                    {done ? (
                      <Check size={25} strokeWidth={3.8} />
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
});

export function PuzzlesHubScreen({
  progress,
  isVisible = true,
  soundEnabled,
  hapticsEnabled,
  onStartPuzzle
}: {
  progress: PuzzleProgressState;
  isVisible?: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onSelectTier?: (tier: PuzzleTierId) => void;
  onStartPuzzle: (puzzle: TrainingPuzzle) => void;
}) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [jumpDir, setJumpDir] = useState<'up' | 'down' | null>(null);
  const [unveilingTierIdx, setUnveilingTierIdx] = useState<number | null>(null);
  const [unlockToast, setUnlockToast] = useState<string | null>(null);

  const currentNodeRef = useRef<HTMLButtonElement | null>(null);
  const hasAutoScrolledRef = useRef(false);

  const completedSet = useMemo(() => new Set(progress.completedIds), [progress.completedIds]);
  const maxUnlockedIdx = useMemo(() => resolveMaxUnlockedIndex(progress), [progress]);
  const activeMeta = useMemo(() => getLevelMetaFromGlobalIndex(maxUnlockedIdx), [maxUnlockedIdx]);
  const currentUnlockedTierIdx = Math.floor(maxUnlockedIdx / 20);
  const activeBiome = BIOME_THEMES[activeMeta.tier];

  const levelGoal = useMemo(() => getLevelGoalPoints(maxUnlockedIdx), [maxUnlockedIdx]);
  const levelProgressRatio = Math.max(0.05, Math.min(1, progress.levelXp / Math.max(1, levelGoal)));

  const tierStageMaps = useMemo(() => {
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

  // Cloud-parting animation when unlocking a new biome
  useEffect(() => {
    const lastSeen = getLastSeenUnlockedTierIndex();
    if (lastSeen < 0) {
      setLastSeenUnlockedTierIndex(currentUnlockedTierIdx);
      return;
    }
    if (currentUnlockedTierIdx > lastSeen) {
      setUnveilingTierIdx(currentUnlockedTierIdx);
      const tierName = PUZZLE_TIERS[currentUnlockedTierIdx]?.name || 'New Realm';
      setUnlockToast(`${tierName} Unlocked!`);
      const timer = window.setTimeout(() => {
        setLastSeenUnlockedTierIndex(currentUnlockedTierIdx);
        setUnveilingTierIdx(null);
        setUnlockToast(null);
      }, 2400);
      return () => window.clearTimeout(timer);
    }
  }, [currentUnlockedTierIdx]);

  // Snap to active level once when tab is first shown (preserves scroll across instant tab switches!)
  useEffect(() => {
    if (!isVisible || hasAutoScrolledRef.current) return;
    hasAutoScrolledRef.current = true;
    const id = window.setTimeout(() => {
      currentNodeRef.current?.scrollIntoView({ behavior: 'auto', block: 'center' });
    }, 30);
    return () => window.clearTimeout(id);
  }, [isVisible]);

  // High-FPS IntersectionObserver (zero scroll event reflow!) tracks whether active level is above or below viewport
  useEffect(() => {
    const el = currentNodeRef.current;
    if (!el || !isVisible || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setJumpDir(null);
        } else {
          const top = entry.boundingClientRect.top;
          setJumpDir(top < 120 ? 'up' : 'down');
        }
      },
      { root: null, rootMargin: '-84px 0px -195px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [activeMeta.tier, activeMeta.level, isVisible]);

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

  const handleOpenStage = (tierId: PuzzleTierId, stage: number, unlocked: boolean, done: boolean) => {
    if (done) {
      return;
    }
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
      tierStageMaps.get(tierId)?.get(stage) ||
      pickNextPuzzleForLevel(PUZZLES, progress, tierId, stage, new Set());
    onStartPuzzle(target);
  };

  return (
    <div className="journey-viewport">
      {/* Sleek Chess.com Centered Top Overlay Header (No Elo, No Modal Button) */}
      <header className="journey-top-chesscom">
        <button
          type="button"
          className="journey-header-badge-btn"
          onClick={scrollToCurrent}
          aria-label="Center on active puzzle level"
        >
          <span
            className="journey-header-gem"
            style={{ background: activeBiome.badgeColor }}
          >
            <span>{activeMeta.level}</span>
          </span>
          <span className="journey-header-title">Puzzles</span>
        </button>
      </header>

      {(unlockToast || lockedNotice) && (
        <div
          role="status"
          className={`journey-toast ${unlockToast ? 'celebrate' : 'locked'}`}
        >
          {unlockToast ? <Sparkles size={16} color="#fde047" /> : <Lock size={15} color="#fca5a5" />}
          <span>{unlockToast || lockedNotice}</span>
        </div>
      )}

      {/* Continuous Edge-to-Edge High-FPS Biome Trail (Obsidian top -> Wood bottom) */}
      <main className="journey-map-canvas" aria-label="Puzzle realms adventure trail">
        {TIERS_TOP_DOWN.map((tier, renderIdx) => {
          const tierIndex = TIER_ORDER.indexOf(tier.id);
          const biome = BIOME_THEMES[tier.id];
          const isTierUnlocked = progress.prestige > 0 || tierIndex <= currentUnlockedTierIdx;
          const isUnveiling = unveilingTierIdx === tierIndex;

          return (
            <BiomeZoneSection
              key={tier.id}
              tier={tier}
              biome={biome}
              isTopmost={renderIdx === 0}
              isTierUnlocked={isTierUnlocked}
              isUnveiling={isUnveiling}
              maxUnlockedIdx={maxUnlockedIdx}
              completedSet={completedSet}
              prestige={progress.prestige}
              tierStageMap={tierStageMaps.get(tier.id) || new Map()}
              currentNodeRef={currentNodeRef}
              onStagePress={handleOpenStage}
            />
          );
        })}
      </main>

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

      <div className="journey-bottom-scrim" aria-hidden="true" />

      {/* Chess.com Clean Bottom Bar hovering above Floating Nav (No Puzzle Realms Popup!) */}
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

        <button
          type="button"
          className="emerald-3d-btn journey-solve-btn"
          style={{ width: '100%' }}
          onClick={handleSolveCurrent}
        >
          <Play size={18} fill="currentColor" />
          <span>Solve Puzzles</span>
        </button>
      </div>
    </div>
  );
}
