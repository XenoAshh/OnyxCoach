import type { PuzzleTierId } from '../types/puzzles';

export interface BiomeConfig {
  id: PuzzleTierId;
  title: string;
  tileA: string;
  tileB: string;
  seamColor: string;
  stoneTop: string;
  stoneTopHi: string;
  stoneRim: string;
  stoneBorder: string;
  stoneDoneTop: string;
  stoneDoneRim: string;
  stoneLockedTop: string;
  stoneLockedRim: string;
  textColor: string;
  doneCheckColor: string;
  accent: string;
  badgeColor: string;
}

export const BIOME_THEMES: Record<PuzzleTierId, BiomeConfig> = {
  wood: {
    id: 'wood',
    title: 'Wood',
    tileA: '#55963c',
    tileB: '#468230',
    seamColor: 'rgba(28, 58, 16, 0.25)',
    stoneTop: '#ba6c2d',
    stoneTopHi: '#cf8241',
    stoneRim: '#7b4114',
    stoneBorder: '#e2a36b',
    stoneDoneTop: '#9c5a24',
    stoneDoneRim: '#62330f',
    stoneLockedTop: 'rgba(130, 108, 88, 0.56)',
    stoneLockedRim: 'rgba(72, 58, 46, 0.62)',
    textColor: '#fff5e4',
    doneCheckColor: '#ffffff',
    accent: '#8ee05e',
    badgeColor: '#ba6c2d'
  },
  iron: {
    id: 'iron',
    title: 'Iron',
    tileA: '#6b7785',
    tileB: '#5c6774',
    seamColor: 'rgba(25, 32, 42, 0.34)',
    stoneTop: '#7f8c99',
    stoneTopHi: '#97a5b3',
    stoneRim: '#48525e',
    stoneBorder: '#bcc9d6',
    stoneDoneTop: '#647280',
    stoneDoneRim: '#3a434d',
    stoneLockedTop: 'rgba(132, 145, 160, 0.5)',
    stoneLockedRim: 'rgba(74, 84, 96, 0.56)',
    textColor: '#f3f7fb',
    doneCheckColor: '#ffffff',
    accent: '#cbd5e1',
    badgeColor: '#7f8c99'
  },
  bronze: {
    id: 'bronze',
    title: 'Bronze',
    tileA: '#945633',
    tileB: '#7d4628',
    seamColor: 'rgba(42, 18, 6, 0.34)',
    stoneTop: '#c47542',
    stoneTopHi: '#da8d58',
    stoneRim: '#7a411d',
    stoneBorder: '#f0b689',
    stoneDoneTop: '#a45d31',
    stoneDoneRim: '#623214',
    stoneLockedTop: 'rgba(155, 114, 88, 0.5)',
    stoneLockedRim: 'rgba(84, 58, 42, 0.58)',
    textColor: '#fff3e8',
    doneCheckColor: '#ffffff',
    accent: '#f5a86e',
    badgeColor: '#c47542'
  },
  silver: {
    id: 'silver',
    title: 'Silver',
    tileA: '#70869c',
    tileB: '#5f7489',
    seamColor: 'rgba(24, 38, 56, 0.3)',
    stoneTop: '#a3b8cc',
    stoneTopHi: '#c0d2e3',
    stoneRim: '#5a7085',
    stoneBorder: '#e2eef8',
    stoneDoneTop: '#8398ad',
    stoneDoneRim: '#4a5c6e',
    stoneLockedTop: 'rgba(158, 178, 198, 0.48)',
    stoneLockedRim: 'rgba(92, 108, 124, 0.56)',
    textColor: '#ffffff',
    doneCheckColor: '#ffffff',
    accent: '#e2e8f0',
    badgeColor: '#a3b8cc'
  },
  gold: {
    id: 'gold',
    title: 'Gold',
    tileA: '#ad7d23',
    tileB: '#946819',
    seamColor: 'rgba(54, 34, 4, 0.3)',
    stoneTop: '#eab32c',
    stoneTopHi: '#ffd052',
    stoneRim: '#996c0b',
    stoneBorder: '#ffe896',
    stoneDoneTop: '#c9931b',
    stoneDoneRim: '#7f5807',
    stoneLockedTop: 'rgba(182, 152, 92, 0.48)',
    stoneLockedRim: 'rgba(110, 88, 44, 0.56)',
    textColor: '#2d1c02',
    doneCheckColor: '#ffffff',
    accent: '#fde047',
    badgeColor: '#eab32c'
  },
  platinum: {
    id: 'platinum',
    title: 'Platinum',
    tileA: '#227e85',
    tileB: '#1b686e',
    seamColor: 'rgba(6, 36, 40, 0.34)',
    stoneTop: '#4ec6cf',
    stoneTopHi: '#74dde5',
    stoneRim: '#19747d',
    stoneBorder: '#b2f4f8',
    stoneDoneTop: '#33a3ac',
    stoneDoneRim: '#135b62',
    stoneLockedTop: 'rgba(96, 172, 180, 0.48)',
    stoneLockedRim: 'rgba(42, 94, 100, 0.56)',
    textColor: '#062b30',
    doneCheckColor: '#ffffff',
    accent: '#67e8f9',
    badgeColor: '#4ec6cf'
  },
  diamond: {
    id: 'diamond',
    title: 'Diamond',
    tileA: '#245294',
    tileB: '#1d437a',
    seamColor: 'rgba(8, 22, 54, 0.38)',
    stoneTop: '#5b96f5',
    stoneTopHi: '#85b5ff',
    stoneRim: '#214d9c',
    stoneBorder: '#bdd8ff',
    stoneDoneTop: '#4277cf',
    stoneDoneRim: '#193b7a',
    stoneLockedTop: 'rgba(105, 146, 212, 0.48)',
    stoneLockedRim: 'rgba(48, 76, 126, 0.56)',
    textColor: '#ffffff',
    doneCheckColor: '#ffffff',
    accent: '#93c5fd',
    badgeColor: '#5b96f5'
  },
  obsidian: {
    id: 'obsidian',
    title: 'Obsidian',
    tileA: '#23202c',
    tileB: '#191721',
    seamColor: 'rgba(220, 82, 34, 0.16)',
    stoneTop: '#3c364c',
    stoneTopHi: '#564e6b',
    stoneRim: '#15121d',
    stoneBorder: '#ff8a4c',
    stoneDoneTop: '#2e293b',
    stoneDoneRim: '#110e17',
    stoneLockedTop: 'rgba(66, 62, 82, 0.56)',
    stoneLockedRim: 'rgba(28, 26, 36, 0.64)',
    textColor: '#fff0e6',
    doneCheckColor: '#ff9c5e',
    accent: '#fb923c',
    badgeColor: '#4f46e5'
  }
};

export interface SceneryPropPlacement {
  slotIndex: number; // near stage 1..20 (bottom-to-top)
  side: 'left' | 'right';
  variant: 0 | 1 | 2 | 3;
}

export const TIER_SCENERY_SLOTS: SceneryPropPlacement[] = [
  { slotIndex: 2, side: 'left', variant: 0 },
  { slotIndex: 7, side: 'right', variant: 1 },
  { slotIndex: 12, side: 'left', variant: 2 },
  { slotIndex: 17, side: 'right', variant: 3 }
];

export function BiomeLandmarkArt({
  tier,
  variant
}: {
  tier: PuzzleTierId;
  variant: 0 | 1 | 2 | 3;
}) {
  if (tier === 'wood') {
    if (variant === 0) {
      // Log cabin with yellow lit window & peeking cat (Chess.com Wood starter cabin!)
      return (
        <svg viewBox="0 0 120 110" className="biome-prop-svg" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="48" ry="11" fill="rgba(18, 42, 12, 0.34)" />
          {/* Woodpile left */}
          <circle cx="20" cy="86" r="5" fill="#9a6434" stroke="#4f2f13" strokeWidth="1.4" />
          <circle cx="28" cy="86" r="5" fill="#b47942" stroke="#4f2f13" strokeWidth="1.4" />
          <circle cx="24" cy="79" r="5" fill="#a86d39" stroke="#4f2f13" strokeWidth="1.4" />
          {/* Chimney */}
          <rect x="76" y="18" width="14" height="24" rx="2" fill="#8b4d2b" stroke="#3c2112" strokeWidth="1.8" />
          {/* Cabin walls */}
          <rect x="28" y="48" width="66" height="44" rx="3" fill="#7c4724" stroke="#3b1f0d" strokeWidth="2" />
          <line x1="28" y1="60" x2="94" y2="60" stroke="#5b3216" strokeWidth="2" />
          <line x1="28" y1="72" x2="94" y2="72" stroke="#5b3216" strokeWidth="2" />
          <line x1="28" y1="84" x2="94" y2="84" stroke="#5b3216" strokeWidth="2" />
          {/* Steep roof */}
          <polygon points="18,52 61,20 104,52" fill="#a26334" stroke="#3b1f0d" strokeWidth="2.4" strokeLinejoin="round" />
          <polyline points="22,52 61,23 100,52" fill="none" stroke="#cf8d56" strokeWidth="2.4" />
          {/* Door */}
          <rect x="37" y="61" width="19" height="31" rx="2" fill="#4f2b14" stroke="#2c1608" strokeWidth="1.6" />
          <circle cx="52" cy="77" r="2" fill="#f7c85c" />
          {/* Lit window with cat ears */}
          <rect x="64" y="60" width="22" height="20" rx="2" fill="#f8d264" stroke="#3b1f0d" strokeWidth="1.8" />
          <path d="M68 79v-6l2.5-4 2.5 2 2.5-2 2.5 4v6z" fill="#2d1a0e" />
          <line x1="75" y1="60" x2="75" y2="80" stroke="#4f2b14" strokeWidth="1.5" />
          {/* Lush front shrubs */}
          <circle cx="94" cy="88" r="10" fill="#3a6e28" />
          <circle cx="101" cy="91" r="7" fill="#4f8b37" />
        </svg>
      );
    }
    if (variant === 1) {
      // Park chess bench & checkerboard tabletop
      return (
        <svg viewBox="0 0 120 105" className="biome-prop-svg" aria-hidden="true">
          <ellipse cx="60" cy="88" rx="46" ry="12" fill="rgba(18, 42, 12, 0.34)" />
          {/* Oak sapling behind bench */}
          <rect x="82" y="42" width="10" height="38" rx="3" fill="#6b3e1f" />
          <circle cx="87" cy="30" r="22" fill="#387324" />
          <circle cx="77" cy="24" r="14" fill="#4f9436" />
          {/* Park bench */}
          <rect x="20" y="54" width="52" height="14" rx="3" fill="#a26334" stroke="#42240f" strokeWidth="1.8" />
          <rect x="18" y="68" width="56" height="9" rx="2.5" fill="#be7a44" stroke="#42240f" strokeWidth="1.8" />
          <line x1="25" y1="77" x2="25" y2="90" stroke="#2c241d" strokeWidth="4" strokeLinecap="round" />
          <line x1="67" y1="77" x2="67" y2="90" stroke="#2c241d" strokeWidth="4" strokeLinecap="round" />
          {/* Tiny chess board beside bench */}
          <polygon points="36,88 64,88 70,96 30,96" fill="#e6cfa8" stroke="#4f2d14" strokeWidth="1.5" />
          <polygon points="44,88 52,88 53,92 43,92" fill="#6b3e1f" />
          <polygon points="56,92 64,92 66,96 55,96" fill="#6b3e1f" />
        </svg>
      );
    }
    if (variant === 2) {
      // Forest Pond with Lilypads & Cat-tail Reeds
      return (
        <svg viewBox="0 0 120 100" className="biome-prop-svg" aria-hidden="true">
          <ellipse cx="60" cy="60" rx="50" ry="30" fill="#2c6642" opacity="0.55" />
          <ellipse cx="60" cy="58" rx="46" ry="26" fill="#2e8bb8" stroke="#76c5e8" strokeWidth="2.4" />
          <ellipse cx="52" cy="52" rx="30" ry="15" fill="#46a5d1" opacity="0.7" />
          {/* Lily pads */}
          <path d="M40 54a9 6 0 1 1 5-5l-5 5z" fill="#5da642" stroke="#2c5c1c" strokeWidth="1.4" />
          <path d="M76 64a10 6.5 0 1 1 6-5l-6 5z" fill="#6ab54c" stroke="#2c5c1c" strokeWidth="1.4" />
          <circle cx="77" cy="60" r="3" fill="#f9a8d4" />
          {/* Stones & Reeds */}
          <ellipse cx="22" cy="40" rx="9" ry="6" fill="#8b949e" stroke="#475059" strokeWidth="1.5" />
          <line x1="25" y1="42" x2="22" y2="18" stroke="#487c2d" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="20" y="16" width="4" height="10" rx="2" fill="#5e3a20" />
          <line x1="31" y1="44" x2="34" y2="23" stroke="#487c2d" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    }
    // Tall Evergreen Pine & Wildflowers
    return (
      <svg viewBox="0 0 120 110" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="62" cy="96" rx="38" ry="10" fill="rgba(18, 42, 12, 0.34)" />
        <rect x="55" y="72" width="14" height="24" rx="2" fill="#66391b" />
        <polygon points="24,78 62,38 100,78" fill="#2c6322" stroke="#1b4214" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="30,58 62,22 94,58" fill="#3a7b2c" stroke="#1b4214" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="39,38 62,8 85,38" fill="#4c963a" stroke="#1b4214" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="34" cy="92" r="3" fill="#fde047" />
        <circle cx="44" cy="96" r="2.5" fill="#ffffff" />
      </svg>
    );
  }

  if (tier === 'iron') {
    if (variant === 0) {
      // Ivy Rook Castle Tower with Golden Flag (right from screenshot 4!)
      return (
        <svg viewBox="0 0 120 115" className="biome-prop-svg" aria-hidden="true">
          <ellipse cx="60" cy="100" rx="44" ry="10" fill="rgba(15, 22, 30, 0.38)" />
          {/* Flagpole & yellow flag */}
          <line x1="60" y1="10" x2="60" y2="34" stroke="#cbd5e1" strokeWidth="2.4" />
          <polygon points="61,11 90,17 61,23" fill="#f5b841" stroke="#854d0e" strokeWidth="1.2" />
          {/* Battlements */}
          <path d="M32 34h10v6h10v-6h16v6h10v-6h10v14H32z" fill="#7c8a98" stroke="#2d3742" strokeWidth="2" />
          {/* Tower shaft */}
          <rect x="36" y="48" width="48" height="52" fill="#63707d" stroke="#2d3742" strokeWidth="2" />
          {/* Brick stones */}
          <line x1="36" y1="64" x2="84" y2="64" stroke="#444e59" strokeWidth="1.6" />
          <line x1="36" y1="82" x2="84" y2="82" stroke="#444e59" strokeWidth="1.6" />
          {/* Arch gate */}
          <path d="M51 100V78a9 9 0 0 1 18 0v22z" fill="#232b34" stroke="#94a3b8" strokeWidth="1.4" />
          {/* Climbing green ivy */}
          <path d="M35 88c6-10 2-18 10-28 4-5 3-12 7-16" fill="none" stroke="#3f7d32" strokeWidth="4" strokeLinecap="round" />
          <circle cx="42" cy="70" r="4.5" fill="#529a41" />
          <circle cx="49" cy="54" r="4" fill="#529a41" />
        </svg>
      );
    }
    if (variant === 1) {
      // Mountain Cliff & Goat Silhouette (from screenshot 4!)
      return (
        <svg viewBox="0 0 120 110" className="biome-prop-svg" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="48" ry="10" fill="rgba(15, 22, 30, 0.36)" />
          <polygon points="16,95 46,32 76,56 106,95" fill="#515d6b" stroke="#232a33" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="46,32 62,56 32,95 16,95" fill="#6f7d8c" />
          <polygon points="36,52 46,32 58,50 48,46" fill="#cbd5e1" opacity="0.7" />
          {/* Tiny mountain goat */}
          <rect x="44" y="24" width="10" height="6" rx="2" fill="#e2e8f0" />
          <circle cx="55" cy="24" r="3" fill="#e2e8f0" />
          <path d="M55 21c-2-4-5-4-6-1" fill="none" stroke="#475569" strokeWidth="1.5" />
          <line x1="46" y1="30" x2="46" y2="35" stroke="#cbd5e1" strokeWidth="1.6" />
          <line x1="52" y1="30" x2="52" y2="35" stroke="#cbd5e1" strokeWidth="1.6" />
        </svg>
      );
    }
    if (variant === 2) {
      // Giant Stone Knight Sculpture + Iron Anvil Hammer
      return (
        <svg viewBox="0 0 120 115" className="biome-prop-svg" aria-hidden="true">
          <ellipse cx="62" cy="100" rx="44" ry="10" fill="rgba(15, 22, 30, 0.4)" />
          <rect x="30" y="84" width="64" height="16" rx="3" fill="#4f5b67" stroke="#232a33" strokeWidth="2" />
          {/* Carved Iron Knight Head */}
          <path d="M44 84c3-14 8-22 14-26-8 1-14-3-16-9 2-9 10-20 22-24l5-6 4 7c12 5 15 24 11 58H44z" fill="#8291a0" stroke="#232a33" strokeWidth="2" />
          <circle cx="57" cy="40" r="2.6" fill="#1e293b" />
          {/* Miniature pawns on plinth */}
          <circle cx="38" cy="76" r="3.5" fill="#94a3b8" />
          <path d="M35 84l3-6 3 6z" fill="#64748b" />
          <circle cx="86" cy="76" r="3.5" fill="#94a3b8" />
          <path d="M83 84l3-6 3 6z" fill="#64748b" />
        </svg>
      );
    }
    // Iron Forge Anvil & Crossed Sword Shield
    return (
      <svg viewBox="0 0 120 105" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="88" rx="42" ry="10" fill="rgba(15, 22, 30, 0.36)" />
        <path d="M24 58h58l14-8H36z" fill="#8996a4" stroke="#232a33" strokeWidth="2" />
        <path d="M42 58h24v18l10 10H32l10-10z" fill="#475569" stroke="#232a33" strokeWidth="2" />
        {/* Warm forge spark */}
        <circle cx="56" cy="42" r="5" fill="#f97316" opacity="0.85" />
        <circle cx="56" cy="42" r="2.4" fill="#fde047" />
      </svg>
    );
  }

  if (tier === 'bronze') {
    return variant % 2 === 0 ? (
      <svg viewBox="0 0 120 110" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="96" rx="48" ry="10" fill="rgba(36, 16, 6, 0.4)" />
        <rect x="20" y="76" width="80" height="18" rx="2" fill="#9e532b" stroke="#3d1e0d" strokeWidth="2" />
        <rect x="30" y="56" width="60" height="20" rx="2" fill="#b86637" stroke="#3d1e0d" strokeWidth="2" />
        <rect x="42" y="34" width="36" height="22" rx="2" fill="#d17d47" stroke="#3d1e0d" strokeWidth="2" />
        <polygon points="48,34 60,18 72,34" fill="#f5b841" stroke="#5c2d10" strokeWidth="1.6" />
        <rect x="53" y="64" width="14" height="30" fill="#2c1408" />
      </svg>
    ) : (
      <svg viewBox="0 0 120 105" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="88" rx="42" ry="10" fill="rgba(36, 16, 6, 0.36)" />
        <path d="M40 84h40l-4-32c8-8 6-26-16-26S36 44 44 52l-4 32z" fill="#c97442" stroke="#47200b" strokeWidth="2" />
        <circle cx="60" cy="40" r="10" fill="#f4b17e" stroke="#47200b" strokeWidth="1.8" />
      </svg>
    );
  }

  if (tier === 'silver') {
    return variant % 2 === 0 ? (
      <svg viewBox="0 0 120 115" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="100" rx="42" ry="10" fill="rgba(16, 28, 42, 0.38)" />
        <polygon points="36,96 48,30 60,12 72,30 84,96" fill="#9fb4c8" stroke="#334558" strokeWidth="2" />
        <polygon points="60,12 72,30 84,96 60,96" fill="#7a92aa" />
        <circle cx="60" cy="52" r="10" fill="#e2eef8" stroke="#334558" strokeWidth="1.8" />
      </svg>
    ) : (
      <svg viewBox="0 0 120 105" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="88" rx="42" ry="10" fill="rgba(16, 28, 42, 0.36)" />
        <ellipse cx="60" cy="76" rx="34" ry="12" fill="#89a1b8" stroke="#2c3e50" strokeWidth="2" />
        <path d="M52 72V44l8-14 8 14v28z" fill="#cbd5e1" stroke="#334558" strokeWidth="1.8" />
        <ellipse cx="60" cy="74" rx="22" ry="7" fill="#7dd3fc" opacity="0.65" />
      </svg>
    );
  }

  if (tier === 'gold') {
    return variant % 2 === 0 ? (
      <svg viewBox="0 0 120 115" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="98" rx="46" ry="10" fill="rgba(54, 34, 4, 0.4)" />
        <path d="M26 94V52h68v42H26z" fill="#d49c24" stroke="#4f3305" strokeWidth="2" />
        <path d="M20 52c0-22 80-22 80 0z" fill="#ffd24d" stroke="#4f3305" strokeWidth="2" />
        <circle cx="60" cy="24" r="6" fill="#fef08a" stroke="#664207" strokeWidth="1.6" />
        <rect x="48" y="64" width="24" height="30" rx="12" fill="#4f3305" />
      </svg>
    ) : (
      <svg viewBox="0 0 120 105" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="88" rx="40" ry="10" fill="rgba(54, 34, 4, 0.38)" />
        <path d="M36 28h48l-6 28c-3 11-33 11-36 0l-6-28z" fill="#facc15" stroke="#5c3b06" strokeWidth="2" />
        <rect x="53" y="64" width="14" height="16" fill="#ca8a04" stroke="#5c3b06" strokeWidth="1.8" />
        <rect x="38" y="78" width="44" height="10" rx="3" fill="#eab308" stroke="#5c3b06" strokeWidth="2" />
      </svg>
    );
  }

  if (tier === 'platinum') {
    return (
      <svg viewBox="0 0 120 110" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="94" rx="40" ry="10" fill="rgba(8, 42, 46, 0.42)" />
        <polygon points="60,12 88,52 60,90 32,52" fill="#5ce1e6" stroke="#0d3b42" strokeWidth="2" />
        <polygon points="60,12 88,52 60,90" fill="#2cb1bc" opacity="0.82" />
        <polygon points="60,26 74,52 60,74 46,52" fill="#ccf9fc" opacity="0.7" />
      </svg>
    );
  }

  if (tier === 'diamond') {
    return (
      <svg viewBox="0 0 120 110" className="biome-prop-svg" aria-hidden="true">
        <ellipse cx="60" cy="94" rx="44" ry="10" fill="rgba(10, 24, 58, 0.46)" />
        <polygon points="34,26 86,26 102,48 60,90 18,48" fill="#60a5fa" stroke="#eff6ff" strokeWidth="2.2" />
        <polygon points="60,90 18,48 102,48" fill="#2563eb" opacity="0.65" />
        <line x1="34" y1="26" x2="60" y2="90" stroke="#dbeafe" strokeWidth="1.6" />
        <line x1="86" y1="26" x2="60" y2="90" stroke="#dbeafe" strokeWidth="1.6" />
      </svg>
    );
  }

  // Obsidian volcanic spires & glowing magma crown
  return (
    <svg viewBox="0 0 120 110" className="biome-prop-svg" aria-hidden="true">
      <ellipse cx="60" cy="94" rx="44" ry="10" fill="rgba(0, 0, 0, 0.65)" />
      <polygon points="22,92 44,30 56,52 66,18 82,48 98,92" fill="#181524" stroke="#fb923c" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="50,92 60,54 70,92" fill="#f97316" opacity="0.88" />
      <circle cx="66" cy="14" r="4.5" fill="#fde047" />
    </svg>
  );
}
