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
    tagline: '14.0 Hz Beta',
    description: 'Steady 14 Hz tone with low brown noise for reading, writing, and focus.',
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
    tagline: '18.5 Hz / 6.0 Hz Theta',
    description: 'Shifting wind and rhythmic pulses for sustained creative work.',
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
    tagline: '40.0 Hz Gamma',
    description: 'Crisp 40 Hz tone with soft brown noise for attentive tasks.',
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
    tagline: '1.8 Hz Sub-Delta',
    description: 'Sub-bass drone and sparse grain cloud for a quiet room.',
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
    tagline: '8.5 Hz Alpha',
    description: 'Gentle harmonic fifths and warm pink noise to ease into a break.',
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
    tagline: '432 Hz Harmonic',
    description: 'A 7.83 Hz pulse paired with quiet harmonic overtones.',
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
    tagline: 'Rain & Canopy',
    description: 'Rain texture blended with light wind and low resonance.',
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
    tagline: '2.5 Hz Delta',
    description: 'Slow 2.5 Hz pulse and soft low noise for quiet rest.',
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
    name: '25-minute focus block',
    workMinutes: 25,
    restMinutes: 5,
    description: '25 minutes of focus followed by a 5-minute break.',
  },
  {
    id: 'ultradian_50_10',
    label: '50 / 10',
    name: 'Longer focus block',
    workMinutes: 50,
    restMinutes: 10,
    description: '50 minutes of focus followed by a 10-minute break.',
  },
  {
    id: 'academic_45_15',
    label: '45 / 15',
    name: 'Deep Sprint & Recovery',
    workMinutes: 45,
    restMinutes: 15,
    description: '45 minutes of focus followed by a 15-minute break.',
  },
  {
    id: 'micro_20_5',
    label: '20 / 5',
    name: 'Sprint Burst',
    workMinutes: 20,
    restMinutes: 5,
    description: '20 minutes of focus followed by a 5-minute break.',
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
