import { NoiseType, SoundscapeMode } from './types';

export type FocusIntervalPhase = 'work' | 'rest';

export interface FocusIntervalPreset {
  id: string;
  name: string;
  category: 'focus' | 'rest';
  mode: SoundscapeMode;
  tagline: string;
  description: string;
  entrainmentLabel: string;
  carrierFreq: number;
  beatFreq: number;
  noiseType: NoiseType;
  filterCutoff: number;
  spatialDrift: boolean;
  ambientNatureEnabled?: boolean;
  ambientNatureVolume?: number;
  granularVolume?: number;
}

export interface FocusIntervalRatioPreset {
  id: string;
  label: string;
  name: string;
  workMinutes: number;
  restMinutes: number;
  description: string;
}

export interface FocusIntervalConfig {
  workMinutes: number;
  restMinutes: number;
  focusPresetId: string;
  restPresetId: string;
  targetCycles: number; // 0 = continuous infinite, or 2, 4, 6, etc.
  autoAdvance: boolean;
  chimeOnTransition: boolean;
  chimeStyle: 'zen_rin' | 'burmese_kyeezee' | 'temple_bell';
}

export interface FocusIntervalState {
  isActive: boolean;
  currentPhase: FocusIntervalPhase;
  secondsRemaining: number;
  totalPhaseSeconds: number;
  completedCycles: number;
  isRunning: boolean;
  isPaused: boolean;
}

export const FOCUS_BINAURAL_PRESETS: FocusIntervalPreset[] = [
  {
    id: 'focus_beta',
    name: 'Beta Clarity',
    category: 'focus',
    mode: 'focus',
    tagline: '14.0 Hz Beta Entrainment',
    description: 'Calculated neuro-entrainment for deep analytical tasks, logic, and problem solving.',
    entrainmentLabel: 'Beta 14.0 Hz · 180 Hz Carrier',
    carrierFreq: 180,
    beatFreq: 14.0,
    noiseType: 'brown',
    filterCutoff: 480,
    spatialDrift: true,
  },
  {
    id: 'flow_theta',
    name: 'Flow Immersion',
    category: 'focus',
    mode: 'flow',
    tagline: '18.5 Hz / 6.0 Hz Theta Rhythms',
    description: 'Dynamic stochastic wind and rhythmic chord progression for writing and creative synthesis.',
    entrainmentLabel: 'High Beta / Theta · 196 Hz Carrier',
    carrierFreq: 196,
    beatFreq: 18.5,
    noiseType: 'wind',
    filterCutoff: 620,
    spatialDrift: true,
  },
  {
    id: 'gamma_clarity',
    name: 'Cognitive Gamma',
    category: 'focus',
    mode: 'focus',
    tagline: '40.0 Hz Gamma Peak Entrainment',
    description: 'High-frequency neuro-synchrony designed for intense coding, math, and deep concentration.',
    entrainmentLabel: 'Gamma 40.0 Hz · 240 Hz Carrier',
    carrierFreq: 240,
    beatFreq: 40.0,
    noiseType: 'brown',
    filterCutoff: 580,
    spatialDrift: true,
  },
  {
    id: 'abyss_subdelta',
    name: 'Abyss Monolith',
    category: 'focus',
    mode: 'abyss',
    tagline: '1.8 Hz Sub-Delta Grounding',
    description: 'Heavy sub-bass fundamental and granular sound cloud to block out sensory distraction.',
    entrainmentLabel: 'Sub-Delta 1.8 Hz · 55 Hz Carrier',
    carrierFreq: 55,
    beatFreq: 1.8,
    noiseType: 'brown',
    filterCutoff: 180,
    spatialDrift: true,
    granularVolume: 0.55,
  },
];

export const REST_AMBIENT_PRESETS: FocusIntervalPreset[] = [
  {
    id: 'relax_alpha',
    name: 'Alpha Calm',
    category: 'rest',
    mode: 'relax',
    tagline: '8.5 Hz Alpha Waves',
    description: 'Gentle harmonic fifths and warm pink noise to dissipate mental friction and relax eyes.',
    entrainmentLabel: 'Alpha 8.5 Hz · 140 Hz Carrier',
    carrierFreq: 140,
    beatFreq: 8.5,
    noiseType: 'pink',
    filterCutoff: 340,
    spatialDrift: true,
  },
  {
    id: 'solfeggio_432',
    name: 'Zen Monastic 432 Hz',
    category: 'rest',
    mode: 'relax',
    tagline: 'Golden Ratio 432 Hz Tuning',
    description: 'Schumann resonance (7.83 Hz) with contemplative Pythagorean harmonic intervals.',
    entrainmentLabel: 'Schumann 7.83 Hz · 216 Hz Harmonic',
    carrierFreq: 216,
    beatFreq: 7.83,
    noiseType: 'pink',
    filterCutoff: 380,
    spatialDrift: true,
  },
  {
    id: 'forest_rain',
    name: 'Myanmar Forest Vihara',
    category: 'rest',
    mode: 'flow',
    tagline: 'Stochastic Rain & Canopy',
    description: 'Cooling rain texture blended with subtle organic forest canopy wind and warm bass roots.',
    entrainmentLabel: 'Alpha 10.0 Hz · 140 Hz Carrier',
    carrierFreq: 140,
    beatFreq: 10.0,
    noiseType: 'rain',
    filterCutoff: 520,
    spatialDrift: true,
    ambientNatureEnabled: true,
    ambientNatureVolume: 0.40,
  },
  {
    id: 'sleep_delta',
    name: 'Delta Restoration',
    category: 'rest',
    mode: 'sleep',
    tagline: '2.5 Hz Delta Waves',
    description: 'Slow-wave grounding to trigger parasympathetic recovery and lower nervous system arousal.',
    entrainmentLabel: 'Delta 2.5 Hz · 104 Hz Carrier',
    carrierFreq: 104,
    beatFreq: 2.5,
    noiseType: 'brown',
    filterCutoff: 210,
    spatialDrift: true,
  },
];

export const INTERVAL_RATIO_PRESETS: FocusIntervalRatioPreset[] = [
  {
    id: 'pomodoro_25_5',
    label: '25 / 5',
    name: 'Classic Pomodoro',
    workMinutes: 25,
    restMinutes: 5,
    description: 'Optimal balance for sustained work without cognitive fatigue.',
  },
  {
    id: 'ultradian_50_10',
    label: '50 / 10',
    name: 'Ultradian Deep Work',
    workMinutes: 50,
    restMinutes: 10,
    description: 'Extended cognitive immersion aligning with human ultradian rhythm.',
  },
  {
    id: 'academic_45_15',
    label: '45 / 15',
    name: 'Deep Sprint & Recovery',
    workMinutes: 45,
    restMinutes: 15,
    description: 'Demanding problem-solving sprint paired with genuine rest.',
  },
  {
    id: 'micro_20_5',
    label: '20 / 5',
    name: 'Sprint Burst',
    workMinutes: 20,
    restMinutes: 5,
    description: 'Quick high-tempo sessions ideal for finishing urgent tasks.',
  },
];

export const DEFAULT_INTERVAL_CONFIG: FocusIntervalConfig = {
  workMinutes: 25,
  restMinutes: 5,
  focusPresetId: 'focus_beta',
  restPresetId: 'relax_alpha',
  targetCycles: 4,
  autoAdvance: true,
  chimeOnTransition: true,
  chimeStyle: 'zen_rin',
};
