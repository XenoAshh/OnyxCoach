import type { PuzzleTierId } from '../types/puzzles';

import woodCabinImg from '../assets/biomes/wood_cabin.png';
import woodBenchImg from '../assets/biomes/wood_bench.png';
import woodPondImg from '../assets/biomes/wood_pond.png';
import woodOrchardImg from '../assets/biomes/wood_orchard.png';
import ironRookTowerImg from '../assets/biomes/iron_rook_tower.png';
import ironGoatCliffImg from '../assets/biomes/iron_goat_cliff.png';
import ironKnightAltarImg from '../assets/biomes/iron_knight_altar.png';
import bronzePyramidImg from '../assets/biomes/bronze_pyramid.png';
import bronzeForgeImg from '../assets/biomes/bronze_forge.png';
import bronzeSundialImg from '../assets/biomes/bronze_sundial.png';
import silverBelfryImg from '../assets/biomes/silver_belfry.png';
import silverFountainImg from '../assets/biomes/silver_fountain.png';
import silverObservatoryImg from '../assets/biomes/silver_observatory.png';
import goldPavilionImg from '../assets/biomes/gold_pavilion.png';
import goldTrophyImg from '../assets/biomes/gold_trophy.png';
import goldCitadelImg from '../assets/biomes/gold_citadel.png';
import platinumObservatoryImg from '../assets/biomes/platinum_observatory.png';
import platinumObeliskImg from '../assets/biomes/platinum_obelisk.png';
import platinumSpringImg from '../assets/biomes/platinum_spring.png';
import diamondCitadelImg from '../assets/biomes/diamond_citadel.png';
import diamondPrismImg from '../assets/biomes/diamond_prism.png';
import diamondArchImg from '../assets/biomes/diamond_arch.png';
import obsidianVolcanoImg from '../assets/biomes/obsidian_volcano.png';
import obsidianCitadelImg from '../assets/biomes/obsidian_citadel.png';
import obsidianAltarImg from '../assets/biomes/obsidian_altar.png';

export interface BiomeConfig {
  id: PuzzleTierId;
  title: string;
  tileA: string;
  tileB: string;
  stoneTop: string;
  stoneTopHi: string;
  stoneRim: string;
  stoneBorder: string;
  stoneAltTop?: string;
  stoneAltTopHi?: string;
  stoneAltRim?: string;
  stoneAltBorder?: string;
  stoneDoneTop: string;
  stoneDoneTopHi: string;
  stoneDoneRim: string;
  stoneDoneBorder: string;
  stoneLockedTop: string;
  stoneLockedRim: string;
  textColor: string;
  altTextColor?: string;
  doneCheckColor: string;
  accent: string;
  badgeColor: string;
  cornerGrass?: boolean;
  woodRings?: boolean;
}

export const BIOME_THEMES: Record<PuzzleTierId, BiomeConfig> = {
  wood: {
    id: 'wood',
    title: 'Wood',
    tileA: '#3f722d',
    tileB: '#336123',
    stoneTop: '#7ab849',
    stoneTopHi: '#93cf61',
    stoneRim: '#3a6e22',
    stoneBorder: '#b2e87f',
    stoneDoneTop: '#6cb33f',
    stoneDoneTopHi: '#88cb57',
    stoneDoneRim: '#36651c',
    stoneDoneBorder: '#9ddf69',
    stoneLockedTop: '#887259',
    stoneLockedRim: '#4f3e2b',
    textColor: '#ffffff',
    doneCheckColor: '#ffffff',
    accent: '#8ee05e',
    badgeColor: '#6cb33f',
    cornerGrass: true,
    woodRings: true
  },
  iron: {
    id: 'iron',
    title: 'Iron',
    tileA: '#a4abb2',
    tileB: '#90979e',
    stoneTop: '#e3e8ee',
    stoneTopHi: '#f4f7fa',
    stoneRim: '#9ba4ae',
    stoneBorder: '#c8d1db',
    stoneAltTop: '#68737f',
    stoneAltTopHi: '#7e8b98',
    stoneAltRim: '#3f4750',
    stoneAltBorder: '#9aa5b2',
    stoneDoneTop: '#7a8794',
    stoneDoneTopHi: '#929fae',
    stoneDoneRim: '#49535e',
    stoneDoneBorder: '#bac5d1',
    stoneLockedTop: '#8c96a2',
    stoneLockedRim: '#55606b',
    textColor: '#2d353e',
    altTextColor: '#ffffff',
    doneCheckColor: '#ffffff',
    accent: '#cbd5e1',
    badgeColor: '#7f8c99',
    cornerGrass: true
  },
  bronze: {
    id: 'bronze',
    title: 'Bronze',
    tileA: '#945633',
    tileB: '#7d4628',
    stoneTop: '#cc7b47',
    stoneTopHi: '#e39660',
    stoneRim: '#7a411d',
    stoneBorder: '#f4be94',
    stoneAltTop: '#a65e34',
    stoneAltTopHi: '#bf7344',
    stoneAltRim: '#643417',
    stoneAltBorder: '#da986c',
    stoneDoneTop: '#9c592f',
    stoneDoneTopHi: '#b36b3e',
    stoneDoneRim: '#5c3014',
    stoneDoneBorder: '#d69063',
    stoneLockedTop: '#936e56',
    stoneLockedRim: '#573d2d',
    textColor: '#fff5eb',
    altTextColor: '#fff5eb',
    doneCheckColor: '#ffffff',
    accent: '#f5a86e',
    badgeColor: '#c47542'
  },
  silver: {
    id: 'silver',
    title: 'Silver',
    tileA: '#6c8298',
    tileB: '#5a6f85',
    stoneTop: '#d7e2ec',
    stoneTopHi: '#eff5fa',
    stoneRim: '#8397ab',
    stoneBorder: '#ffffff',
    stoneAltTop: '#879cb2',
    stoneAltTopHi: '#9fb4ca',
    stoneAltRim: '#516375',
    stoneAltBorder: '#c5d4e3',
    stoneDoneTop: '#7c92a8',
    stoneDoneTopHi: '#96acc2',
    stoneDoneRim: '#4a5c6e',
    stoneDoneBorder: '#bdd0e3',
    stoneLockedTop: '#8ea3b8',
    stoneLockedRim: '#56697d',
    textColor: '#253342',
    altTextColor: '#ffffff',
    doneCheckColor: '#ffffff',
    accent: '#e2e8f0',
    badgeColor: '#a3b8cc'
  },
  gold: {
    id: 'gold',
    title: 'Gold',
    tileA: '#ad7d23',
    tileB: '#946819',
    stoneTop: '#f5c038',
    stoneTopHi: '#ffda66',
    stoneRim: '#a3710d',
    stoneBorder: '#ffefa8',
    stoneAltTop: '#d49a1e',
    stoneAltTopHi: '#ebae2f',
    stoneAltRim: '#875b09',
    stoneAltBorder: '#ffd97a',
    stoneDoneTop: '#c48f1a',
    stoneDoneTopHi: '#db9f24',
    stoneDoneRim: '#785207',
    stoneDoneBorder: '#f2ca66',
    stoneLockedTop: '#a38950',
    stoneLockedRim: '#635128',
    textColor: '#362103',
    altTextColor: '#fff9e6',
    doneCheckColor: '#ffffff',
    accent: '#fde047',
    badgeColor: '#eab32c'
  },
  platinum: {
    id: 'platinum',
    title: 'Platinum',
    tileA: '#227e85',
    tileB: '#1b686e',
    stoneTop: '#6ce2eb',
    stoneTopHi: '#9af1f7',
    stoneRim: '#197b85',
    stoneBorder: '#cef9fc',
    stoneAltTop: '#31a8b2',
    stoneAltTopHi: '#4bc1cb',
    stoneAltRim: '#155c63',
    stoneAltBorder: '#8ee5ec',
    stoneDoneTop: '#2e97a1',
    stoneDoneTopHi: '#43b2bc',
    stoneDoneRim: '#12545b',
    stoneDoneBorder: '#7ad7df',
    stoneLockedTop: '#569ea4',
    stoneLockedRim: '#295b61',
    textColor: '#052b30',
    altTextColor: '#ffffff',
    doneCheckColor: '#ffffff',
    accent: '#67e8f9',
    badgeColor: '#4ec6cf'
  },
  diamond: {
    id: 'diamond',
    title: 'Diamond',
    tileA: '#245294',
    tileB: '#1d437a',
    stoneTop: '#7cb5ff',
    stoneTopHi: '#a6cfff',
    stoneRim: '#255bb5',
    stoneBorder: '#e0efff',
    stoneAltTop: '#3f7be0',
    stoneAltTopHi: '#5a94f2',
    stoneAltRim: '#1a428f',
    stoneAltBorder: '#9ec4ff',
    stoneDoneTop: '#386cc4',
    stoneDoneTopHi: '#4f85de',
    stoneDoneRim: '#183875',
    stoneDoneBorder: '#8ab4f8',
    stoneLockedTop: '#587eba',
    stoneLockedRim: '#2c4673',
    textColor: '#09234a',
    altTextColor: '#ffffff',
    doneCheckColor: '#ffffff',
    accent: '#93c5fd',
    badgeColor: '#5b96f5'
  },
  obsidian: {
    id: 'obsidian',
    title: 'Obsidian',
    tileA: '#23202c',
    tileB: '#191721',
    stoneTop: '#4c435f',
    stoneTopHi: '#675d80',
    stoneRim: '#1b1726',
    stoneBorder: '#ff8a4c',
    stoneAltTop: '#322c40',
    stoneAltTopHi: '#463e59',
    stoneAltRim: '#120f1a',
    stoneAltBorder: '#fb713c',
    stoneDoneTop: '#2f293d',
    stoneDoneTopHi: '#413954',
    stoneDoneRim: '#100d17',
    stoneDoneBorder: '#f97316',
    stoneLockedTop: '#3c384a',
    stoneLockedRim: '#191721',
    textColor: '#fff2e8',
    altTextColor: '#fff2e8',
    doneCheckColor: '#ff9c5e',
    accent: '#fb923c',
    badgeColor: '#4f46e5'
  }
};

export interface BiomeModelPlacement {
  slotIndex: number; // stage number inside biome (1..20)
  side: 'left' | 'right';
  src: string;
  alt: string;
  scale?: number;
}

export const TIER_BIOME_MODELS: Record<PuzzleTierId, BiomeModelPlacement[]> = {
  wood: [
    { slotIndex: 2, side: 'right', src: woodCabinImg, alt: '', scale: 1.04 },
    { slotIndex: 7, side: 'left', src: woodBenchImg, alt: '', scale: 1.04 },
    { slotIndex: 13, side: 'right', src: woodPondImg, alt: '', scale: 1.02 },
    { slotIndex: 19, side: 'left', src: woodOrchardImg, alt: '', scale: 1.04 }
  ],
  iron: [
    { slotIndex: 3, side: 'right', src: ironRookTowerImg, alt: '', scale: 1.04 },
    { slotIndex: 9, side: 'left', src: ironGoatCliffImg, alt: '', scale: 1.02 },
    { slotIndex: 16, side: 'right', src: ironKnightAltarImg, alt: '', scale: 1.04 }
  ],
  bronze: [
    { slotIndex: 3, side: 'right', src: bronzePyramidImg, alt: '', scale: 1.04 },
    { slotIndex: 10, side: 'left', src: bronzeForgeImg, alt: '', scale: 1.04 },
    { slotIndex: 17, side: 'right', src: bronzeSundialImg, alt: '', scale: 1.02 }
  ],
  silver: [
    { slotIndex: 3, side: 'right', src: silverBelfryImg, alt: '', scale: 1.04 },
    { slotIndex: 10, side: 'left', src: silverFountainImg, alt: '', scale: 1.02 },
    { slotIndex: 17, side: 'right', src: silverObservatoryImg, alt: '', scale: 1.02 }
  ],
  gold: [
    { slotIndex: 3, side: 'right', src: goldPavilionImg, alt: '', scale: 1.02 },
    { slotIndex: 10, side: 'left', src: goldTrophyImg, alt: '', scale: 1.02 },
    { slotIndex: 17, side: 'right', src: goldCitadelImg, alt: '', scale: 1.02 }
  ],
  platinum: [
    { slotIndex: 3, side: 'right', src: platinumObservatoryImg, alt: '', scale: 1.02 },
    { slotIndex: 10, side: 'left', src: platinumObeliskImg, alt: '', scale: 1.02 },
    { slotIndex: 17, side: 'right', src: platinumSpringImg, alt: '', scale: 1.02 }
  ],
  diamond: [
    { slotIndex: 3, side: 'right', src: diamondCitadelImg, alt: '', scale: 1.02 },
    { slotIndex: 10, side: 'left', src: diamondPrismImg, alt: '', scale: 1.02 },
    { slotIndex: 17, side: 'right', src: diamondArchImg, alt: '', scale: 1.02 }
  ],
  obsidian: [
    { slotIndex: 3, side: 'right', src: obsidianVolcanoImg, alt: '', scale: 1.02 },
    { slotIndex: 10, side: 'left', src: obsidianCitadelImg, alt: '', scale: 1.02 },
    { slotIndex: 17, side: 'right', src: obsidianAltarImg, alt: '', scale: 1.02 }
  ]
};
