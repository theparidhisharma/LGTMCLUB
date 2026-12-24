import * as THREE from 'three';

export interface LevelPlatformDef {
  x: number;
  z: number;
  w: number;
  d: number;
  y: number;
  /** Optional oscillation for moving skybridge decks */
  moveAxis?: 'x' | 'z';
  moveAmp?: number;
  moveSpeed?: number;
  movePhase?: number;
}

export interface LevelJumpPadDef {
  x: number;
  z: number;
  y: number;
  boost: number;
}

export interface LevelBarrierDef {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  y: number;
}

export interface LevelSweeperDef {
  x: number;
  z: number;
  y: number;
  armLength: number;
  speed: number;
  phase: number;
}

export interface LevelOrbDef {
  x: number;
  y: number;
  z: number;
}

export interface GameLevelConfig {
  id: 1 | 2 | 3;
  shortLabel: string;
  title: string;
  subtitle: string;
  bgColor: number;
  fogColor: number;
  fogDensity: number;
  gridBg: string;
  gridLine: string;
  pathColor: number;
  accentHex: string;
  accentNum: number;
  keyLightColor: number;
  rimLightColor: number;
  boundsX: number;
  boundsZMin: number;
  boundsZMax: number;
  spawn: { x: number; y: number; z: number };
  portalPos: { x: number; y: number; z: number };
  orbs: LevelOrbDef[];
  platforms: LevelPlatformDef[];
  jumpPads: LevelJumpPadDef[];
  barriers: LevelBarrierDef[];
  sweepers: LevelSweeperDef[];
  hasLandmarks?: boolean;
  hasTrophy?: boolean;
}

export const GAME_LEVELS: GameLevelConfig[] = [
  {
    id: 1,
    shortLabel: 'Lvl 1',
    title: 'LGTM Courtyard',
    subtitle: 'Collect 8 orbs & unlock the center portal.',
    bgColor: 0x09080f,
    fogColor: 0x09080f,
    fogDensity: 0.028,
    gridBg: '#0f0e16',
    gridLine: 'rgba(255,255,255,0.035)',
    pathColor: 0x1b1826,
    accentHex: '#F5C478',
    accentNum: 0xf5c478,
    keyLightColor: 0xffe8c2,
    rimLightColor: 0x93c5fd,
    boundsX: 9.0,
    boundsZMin: -4.6,
    boundsZMax: 4.8,
    spawn: { x: 0, y: 0, z: 0.6 },
    portalPos: { x: 0, y: 0, z: -0.2 },
    orbs: [
      { x: 0, y: 0, z: -2.8 },
      { x: -2.6, y: 0, z: -2.6 },
      { x: 2.6, y: 0, z: -2.6 },
      { x: -3.6, y: 0, z: 0.2 },
      { x: 3.6, y: 0, z: 0.2 },
      { x: -2.6, y: 0, z: 2.8 },
      { x: 2.6, y: 0, z: 2.8 },
      { x: 0, y: 0, z: 2.8 },
    ],
    platforms: [],
    jumpPads: [],
    barriers: [],
    sweepers: [],
    hasLandmarks: true,
  },
  {
    id: 2,
    shortLabel: 'Lvl 2',
    title: 'Hackathon Roof',
    subtitle: 'Ride skybridges & hit jump pads for 10 orbs.',
    bgColor: 0x0b0718,
    fogColor: 0x0b0718,
    fogDensity: 0.026,
    gridBg: '#110b24',
    gridLine: 'rgba(167,139,250,0.065)',
    pathColor: 0x20183a,
    accentHex: '#A78BFA',
    accentNum: 0xa78bfa,
    keyLightColor: 0xe9d5ff,
    rimLightColor: 0x7dd3fc,
    boundsX: 9.4,
    boundsZMin: -5.4,
    boundsZMax: 5.4,
    spawn: { x: 0, y: 0, z: 4.2 },
    portalPos: { x: 0, y: 1.5, z: -3.9 },
    platforms: [
      // Left elevated deck
      { x: -5.6, z: -0.2, w: 3.6, d: 3.6, y: 1.35 },
      // Right elevated deck
      { x: 5.6, z: -0.2, w: 3.6, d: 3.6, y: 1.35 },
      // North summit finish deck
      { x: 0, z: -3.9, w: 4.8, d: 2.8, y: 1.5 },
      // Moving bridge sweeping between left & center
      { x: -2.4, z: 0.2, w: 2.2, d: 1.9, y: 0.9, moveAxis: 'z', moveAmp: 1.5, moveSpeed: 1.25, movePhase: 0 },
      // Moving bridge sweeping between right & center
      { x: 2.4, z: 0.2, w: 2.2, d: 1.9, y: 0.9, moveAxis: 'z', moveAmp: 1.5, moveSpeed: 1.25, movePhase: Math.PI },
      // Central floating stepping pad
      { x: 0, z: -1.1, w: 2.6, d: 1.9, y: 1.1, moveAxis: 'x', moveAmp: 1.4, moveSpeed: 1.1, movePhase: Math.PI / 2 },
    ],
    jumpPads: [
      { x: -5.6, z: 3.4, y: 0, boost: 9.2 },
      { x: 5.6, z: 3.4, y: 0, boost: 9.2 },
    ],
    barriers: [
      { x: -2.6, z: 3.2, w: 2.4, d: 0.42, h: 0.58, y: 0 },
      { x: 2.6, z: 3.2, w: 2.4, d: 0.42, h: 0.58, y: 0 },
    ],
    orbs: [
      { x: -2.6, y: 0, z: 2.1 },
      { x: 2.6, y: 0, z: 2.1 },
      { x: -5.6, y: 1.35, z: -0.2 },
      { x: -5.6, y: 1.35, z: -1.35 },
      { x: 5.6, y: 1.35, z: -0.2 },
      { x: 5.6, y: 1.35, z: -1.35 },
      { x: -2.4, y: 1.0, z: 0.2 },
      { x: 2.4, y: 1.0, z: 0.2 },
      { x: 0, y: 1.15, z: -1.1 },
      { x: 0, y: 0, z: 1.5 },
    ],
    sweepers: [],
  },
  {
    id: 3,
    shortLabel: 'Lvl 3',
    title: 'Summit Arena',
    subtitle: 'Hop the sweepers & claim all 12 peak orbs.',
    bgColor: 0x090d16,
    fogColor: 0x090d16,
    fogDensity: 0.025,
    gridBg: '#0d1422',
    gridLine: 'rgba(125,211,252,0.065)',
    pathColor: 0x1a263b,
    accentHex: '#7DD3FC',
    accentNum: 0x7dd3fc,
    keyLightColor: 0xfef3c7,
    rimLightColor: 0x38bdf8,
    boundsX: 9.8,
    boundsZMin: -5.6,
    boundsZMax: 5.6,
    spawn: { x: 0, y: 0, z: 4.8 },
    portalPos: { x: 0, y: 2.0, z: -4.2 },
    platforms: [
      // Wide mid terrace
      { x: 0, z: 0.1, w: 7.4, d: 3.4, y: 0.9 },
      // West high wing
      { x: -6.4, z: -1.2, w: 3.2, d: 3.0, y: 1.6 },
      // East high wing
      { x: 6.4, z: -1.2, w: 3.2, d: 3.0, y: 1.6 },
      // Peak trophy deck
      { x: 0, z: -4.2, w: 5.2, d: 2.8, y: 2.0 },
      // Moving shuttle flanking peak
      { x: 0, z: -2.2, w: 2.6, d: 1.5, y: 1.55, moveAxis: 'x', moveAmp: 2.8, moveSpeed: 1.45, movePhase: 0 },
    ],
    jumpPads: [
      { x: -5.4, z: 3.4, y: 0, boost: 9.8 },
      { x: 5.4, z: 3.4, y: 0, boost: 9.8 },
      { x: -2.6, z: 0.1, y: 0.9, boost: 7.6 },
      { x: 2.6, z: 0.1, y: 0.9, boost: 7.6 },
    ],
    barriers: [
      { x: 0, z: 3.0, w: 3.6, d: 0.36, h: 0.55, y: 0 },
    ],
    sweepers: [
      // Two gentle sweepers on mid terrace
      { x: 0, z: 0.1, y: 0.9, armLength: 2.8, speed: 1.35, phase: 0 },
      { x: -6.4, z: -1.2, y: 1.6, armLength: 1.45, speed: -1.55, phase: 0.6 },
      { x: 6.4, z: -1.2, y: 1.6, armLength: 1.45, speed: 1.55, phase: 1.2 },
      { x: 0, z: 3.6, y: 0, armLength: 2.2, speed: 1.15, phase: 2.0 },
    ],
    orbs: [
      { x: -3.2, y: 0, z: 4.2 },
      { x: 3.2, y: 0, z: 4.2 },
      { x: -5.4, y: 0, z: 1.8 },
      { x: 5.4, y: 0, z: 1.8 },
      { x: 0, y: 0.9, z: 1.2 },
      { x: -1.8, y: 0.9, z: -0.9 },
      { x: 1.8, y: 0.9, z: -0.9 },
      { x: -6.4, y: 1.6, z: -1.2 },
      { x: 6.4, y: 1.6, z: -1.2 },
      { x: 0, y: 1.6, z: -2.2 },
      { x: -1.9, y: 2.0, z: -4.2 },
      { x: 1.9, y: 2.0, z: -4.2 },
    ],
    hasTrophy: true,
  },
];

export const COMMUNITY_LANDMARK_ZONES = [
  {
    id: 'stage' as const,
    label: 'Adobe Stage',
    action: 'Browse upcoming events',
    targetSection: 'programs',
    pos: new THREE.Vector3(0, 0, -6.2),
    radius: 3.1,
    accent: 0xf5c478,
  },
  {
    id: 'events' as const,
    label: 'PR Lab',
    action: 'Open PR & Idea Lab',
    targetSection: 'hack-lab',
    pos: new THREE.Vector3(-6.4, 0, 0.2),
    radius: 2.8,
    accent: 0xa78bfa,
  },
  {
    id: 'formats' as const,
    label: 'Builds Hall',
    action: 'See student builds',
    targetSection: 'builds',
    pos: new THREE.Vector3(6.4, 0, 0.2),
    radius: 2.8,
    accent: 0x7dd3fc,
  },
  {
    id: 'partner' as const,
    label: 'Club Pass',
    action: 'Claim your club pass',
    targetSection: 'partner',
    pos: new THREE.Vector3(0, 0, 5.8),
    radius: 2.8,
    accent: 0xddd6fe,
  },
];
