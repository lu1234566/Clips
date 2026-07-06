export interface GameEvent {
  id: string;
  timestamp: number; // in seconds
  type:
    | 'Kill'
    | 'Headshot'
    | 'Wallbang'
    | 'Double Kill'
    | 'Triple Kill'
    | 'Quad Kill'
    | 'Ace'
    | 'Clutch'
    | 'Plant'
    | 'Defuse'
    | 'Spawn Peek'
    | 'Nitro Kill'
    | 'Grenade Kill'
    | 'Melee Kill'
    | 'Runout'
    | 'C4 Throw'
    | 'Impact Kill';
  importance: 'low' | 'medium' | 'high' | 'legendary';
  probability: number; // 0 to 100
  operator: string;
  description: string;
  duration: number; // clip duration around this event (seconds)
}

export interface Operator {
  name: string;
  role: 'Attacker' | 'Defender';
  kd: number;
  pickRate: number;
  totalKills: number;
  headshotsCount: number;
  clutchesCount: number;
  mostUsedGun: string;
  description: string;
}

export interface MatchScenario {
  id: string;
  title: string;
  map: string;
  date: string;
  duration: string;
  size: string;
  operatorUsed: string;
  roundsPlayed: number;
  totalKills: number;
  headshotRate: number;
  avgReactionTimeMs: number;
  aggressivenessIndex: number; // 1-100
  events: GameEvent[];
  audioWaveData: number[]; // numbers for canvas audio representation
}

export interface Subtitle {
  id: string;
  timeStart: number; // seconds
  timeEnd: number; // seconds
  text: string;
  style: 'tiktok' | 'shorts' | 'beast' | 'minimal';
  animation: 'scale' | 'fade' | 'bounce';
  color: string;
}

export interface ThumbnailConfig {
  background: 'oregon_sunset' | 'clubhouse_bar' | 'border_valley' | 'neon_accent' | 'consulate_garage';
  operatorId: string;
  showExplosions: boolean;
  glowColor: string;
  titleText: string;
  subtitleText: string;
  playerCutoutUrl: string;
  textSize: number;
  textX: number;
  textY: number;
  operatorX: number;
  operatorY: number;
  operatorScale: number;
}

export interface OverlayConfig {
  id: string;
  name: string;
  enabled: boolean;
  type: 'killCounter' | 'aceAlert' | 'clutchAlert' | 'mvpBadge';
  text: string;
  color: string;
  scale: number;
  position: 'top-left' | 'top-right' | 'bottom-center' | 'center';
}

export interface CoachReport {
  overallScore: number; // 1-100
  aimAccuracyScore: number; // 1-100
  positioningScore: number; // 1-100
  reactionTimeMs: number;
  errorsDetected: string[];
  suggestions: string[];
  aggressivenessAnalysis: string;
  tacticalSummary: string;
}

export type EditMode = 'tiktok' | 'shorts' | 'reels' | 'youtube' | 'montage' | 'competitive' | 'funny';
