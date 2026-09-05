import { ModeConfig, SoundscapeMode, SOUNDSCAPE_MODES, SoundEngineState, SoundscapePresetBlueprint } from './types';

export const MODE_PRESETS: Record<SoundscapeMode, ModeConfig> = {
  focus: {
    id: 'focus',
    name: 'Focus',
    subtitle: 'Beta · 14.0 Hz',
    tagline: 'Steady 14 Hz tone with low brown noise for focus.',
    beatType: 'Beta / Gamma',
    carrierFreq: 180,
    beatFreq: 14.0,
    noiseType: 'brown',
    noiseVolume: 0.35,
    droneVolume: 0.45,
    binauralVolume: 0.30,
    filterCutoff: 480,
    resonance: 1.5,
    tempoBpm: 68,
    colorAccent: '#ffffff',
    chords: [
      [146.83, 220.00, 293.66, 329.63], // D3, A3, D4, E4 (Dsus2)
      [130.81, 196.00, 261.63, 329.63], // C3, G3, C4, E4 (Cmaj)
      [164.81, 246.94, 329.63, 392.00], // E3, B3, E4, G4 (Emin7)
      [146.83, 220.00, 329.63, 440.00], // D3, A3, E4, A4 (D5 add9)
    ],
  },
  relax: {
    id: 'relax',
    name: 'Relax',
    subtitle: 'Alpha · 8.5 Hz',
    tagline: 'Alpha harmonics and filtered pink noise for unwinding.',
    beatType: 'Alpha Wave',
    carrierFreq: 140,
    beatFreq: 8.5,
    noiseType: 'pink',
    noiseVolume: 0.30,
    droneVolume: 0.50,
    binauralVolume: 0.35,
    filterCutoff: 340,
    resonance: 2.0,
    tempoBpm: 56,
    colorAccent: '#e4e4e7',
    chords: [
      [110.00, 164.81, 220.00, 261.63, 329.63], // A2, E3, A3, C4, E4 (Amin)
      [98.00, 146.83, 196.00, 246.94, 293.66],  // G2, D3, G3, B3, D4 (Gmaj)
      [87.31, 130.81, 174.61, 220.00, 261.63],  // F2, C3, F3, A3, C4 (Fmaj7)
      [110.00, 164.81, 196.00, 261.63, 329.63], // A2, E3, G3, C4, E4 (Amin7)
    ],
  },
  sleep: {
    id: 'sleep',
    name: 'Sleep',
    subtitle: 'Delta · 2.5 Hz',
    tagline: 'Low-frequency delta waves for quiet rest.',
    beatType: 'Delta Wave',
    carrierFreq: 104,
    beatFreq: 2.5,
    noiseType: 'brown',
    noiseVolume: 0.40,
    droneVolume: 0.45,
    binauralVolume: 0.40,
    filterCutoff: 210,
    resonance: 1.2,
    tempoBpm: 42,
    colorAccent: '#a1a1aa',
    chords: [
      [65.41, 98.00, 130.81, 155.56],  // C2, G2, C3, Eb3 (Cmin low)
      [58.27, 87.31, 116.54, 146.83],  // Bb1, F2, Bb2, D3 (Bbmaj low)
      [43.65, 65.41, 87.31, 110.00],   // F1, C2, F2, A2 (F deep)
      [65.41, 98.00, 130.81, 196.00],  // C2, G2, C3, G3 (C5 fifths)
    ],
  },
  flow: {
    id: 'flow',
    name: 'Flow',
    subtitle: 'Theta · 6.0 Hz',
    tagline: 'Theta pulses and resonant filters for creative work.',
    beatType: 'High Beta / Theta',
    carrierFreq: 196,
    beatFreq: 18.5,
    noiseType: 'wind',
    noiseVolume: 0.28,
    droneVolume: 0.52,
    binauralVolume: 0.32,
    filterCutoff: 620,
    resonance: 2.2,
    tempoBpm: 78,
    colorAccent: '#fafafa',
    chords: [
      [174.61, 261.63, 329.63, 392.00, 523.25], // F3, C4, E4, G4, C5 (Fmaj9)
      [196.00, 293.66, 349.23, 440.00, 587.33], // G3, D4, F4, A4, D5 (G9)
      [146.83, 220.00, 293.66, 349.23, 440.00], // D3, A3, D4, F4, A4 (Dmin9)
      [130.81, 196.00, 261.63, 329.63, 392.00], // C3, G3, C4, E4, G4 (Cmaj9)
    ],
  },
  abyss: {
    id: 'abyss',
    name: 'Abyss',
    subtitle: 'Sub-Delta · 1.8 Hz',
    tagline: 'Sub-bass drone and granular noise for quiet work.',
    beatType: 'Sub-Delta / Epsilon (1.8 Hz)',
    carrierFreq: 55,
    beatFreq: 1.8,
    noiseType: 'brown',
    noiseVolume: 0.40,
    droneVolume: 0.55,
    binauralVolume: 0.35,
    filterCutoff: 180,
    resonance: 2.5,
    tempoBpm: 36,
    colorAccent: '#71717a',
    chords: [
      [43.65, 65.41, 73.42, 110.00], // F1, C2, D2, A2 (Dark F sus2)
      [38.89, 58.27, 77.78, 116.54], // Eb1, Bb1, Eb2, Bb2 (Sub Eb fifths)
      [48.99, 73.42, 98.00, 146.83], // G1, D2, G2, D3 (Heavy G fifths)
      [43.65, 65.41, 87.31, 130.81], // F1, C2, F2, C3 (Monolithic F)
    ],
  },
  rain: {
    id: 'rain',
    name: 'Rain',
    subtitle: 'Soft rain',
    tagline: 'Rain texture with a quiet low pulse.',
    beatType: 'Soft pulse',
    carrierFreq: 118,
    beatFreq: 0.8,
    noiseType: 'rain',
    noiseVolume: 0.48,
    droneVolume: 0.28,
    binauralVolume: 0.16,
    filterCutoff: 780,
    resonance: 1.0,
    tempoBpm: 48,
    colorAccent: '#d4d4d8',
    chords: [
      [98.00, 146.83, 196.00, 246.94],
      [87.31, 130.81, 174.61, 220.00],
      [110.00, 164.81, 196.00, 246.94],
      [98.00, 146.83, 174.61, 220.00],
    ],
  },
  wind: {
    id: 'wind',
    name: 'Wind',
    subtitle: 'Open air',
    tagline: 'Airy wind bed with an open filter.',
    beatType: 'Airy drift',
    carrierFreq: 156,
    beatFreq: 3.2,
    noiseType: 'wind',
    noiseVolume: 0.44,
    droneVolume: 0.30,
    binauralVolume: 0.18,
    filterCutoff: 1680,
    resonance: 0.7,
    tempoBpm: 54,
    colorAccent: '#e4e4e7',
    chords: [
      [130.81, 196.00, 261.63, 329.63],
      [146.83, 220.00, 293.66, 349.23],
      [110.00, 164.81, 246.94, 329.63],
      [123.47, 185.00, 246.94, 369.99],
    ],
  },
  forest: {
    id: 'forest',
    name: 'Forest',
    subtitle: 'Canopy',
    tagline: 'Canopy grain over a wind bed.',
    beatType: 'Canopy grain',
    carrierFreq: 132,
    beatFreq: 5.0,
    noiseType: 'wind',
    noiseVolume: 0.30,
    droneVolume: 0.36,
    binauralVolume: 0.20,
    filterCutoff: 640,
    resonance: 1.4,
    tempoBpm: 50,
    colorAccent: '#a1a1aa',
    granularTexture: 'forest_canopy',
    chords: [
      [98.00, 146.83, 196.00, 293.66],
      [87.31, 130.81, 174.61, 261.63],
      [110.00, 164.81, 220.00, 329.63],
      [82.41, 123.47, 196.00, 246.94],
    ],
  },
  tide: {
    id: 'tide',
    name: 'Tide',
    subtitle: 'Slow swell',
    tagline: 'Soft filtered swell with a slow pulse.',
    beatType: 'Slow swell',
    carrierFreq: 86,
    beatFreq: 0.22,
    noiseType: 'tide',
    noiseVolume: 0.46,
    droneVolume: 0.34,
    binauralVolume: 0.14,
    filterCutoff: 210,
    resonance: 1.6,
    tempoBpm: 38,
    colorAccent: '#71717a',
    chords: [
      [65.41, 98.00, 130.81, 164.81],
      [58.27, 87.31, 116.54, 146.83],
      [73.42, 110.00, 146.83, 174.61],
      [55.00, 82.41, 110.00, 164.81],
    ],
  },
  glass: {
    id: 'glass',
    name: 'Glass',
    subtitle: 'Crystal',
    tagline: 'Bright crystal grain over a clear bed.',
    beatType: 'Crystal shimmer',
    carrierFreq: 210,
    beatFreq: 9.0,
    noiseType: 'pink',
    noiseVolume: 0.22,
    droneVolume: 0.32,
    binauralVolume: 0.22,
    filterCutoff: 2400,
    resonance: 0.9,
    tempoBpm: 58,
    colorAccent: '#f4f4f5',
    granularTexture: 'crystal_shimmer',
    chords: [
      [164.81, 246.94, 329.63, 493.88],
      [146.83, 220.00, 293.66, 440.00],
      [174.61, 261.63, 349.23, 523.25],
      [130.81, 196.00, 311.13, 392.00],
    ],
  },
  ember: {
    id: 'ember',
    name: 'Ember',
    subtitle: 'Soft crackle',
    tagline: 'Quiet filtered crackle with a warm low pulse.',
    beatType: 'Warm crackle',
    carrierFreq: 72,
    beatFreq: 1.2,
    noiseType: 'ember',
    noiseVolume: 0.42,
    droneVolume: 0.38,
    binauralVolume: 0.16,
    filterCutoff: 320,
    resonance: 1.8,
    tempoBpm: 44,
    colorAccent: '#a1a1aa',
    chords: [
      [55.00, 82.41, 110.00, 146.83],
      [61.74, 92.50, 123.47, 164.81],
      [49.00, 73.42, 98.00, 130.81],
      [65.41, 98.00, 130.81, 164.81],
    ],
  },
};

export const TIMER_PRESETS = [
  { label: '15m', minutes: 15, tag: 'Rest' },
  { label: '25m', minutes: 25, tag: 'Pomodoro' },
  { label: '45m', minutes: 45, tag: 'Long session' },
  { label: '90m', minutes: 90, tag: 'Extended' },
  { label: '∞', minutes: 0, tag: 'Continuous' },
];

export const CURATED_ACOUSTIC_PRESETS = [
  {
    id: 'solfeggio_432',
    name: 'Zen Monastic 432 Hz',
    tagline: 'Harmonic tuning with gentle pink noise',
    mode: 'relax' as SoundscapeMode,
    binauralVolume: 0.38,
    binauralCarrierFreq: 216,
    binauralBeatFreq: 7.83, // Schumann Resonance
    noiseType: 'pink' as const,
    noiseVolume: 0.28,
    droneVolume: 0.52,
    filterCutoff: 380,
    spatialDrift: true,
  },
  {
    id: 'burmese_forest',
    name: 'Myanmar Forest Vihara',
    tagline: 'Rain texture with warm root drones',
    mode: 'flow' as SoundscapeMode,
    binauralVolume: 0.30,
    binauralCarrierFreq: 140,
    binauralBeatFreq: 10.0,
    noiseType: 'rain' as const,
    noiseVolume: 0.42,
    droneVolume: 0.48,
    filterCutoff: 520,
    spatialDrift: true,
  },
  {
    id: 'gamma_clarity_40',
    name: 'Cognitive Gamma 40 Hz',
    tagline: '40 Hz tone and soft noise for attentive tasks',
    mode: 'focus' as SoundscapeMode,
    binauralVolume: 0.40,
    binauralCarrierFreq: 240,
    binauralBeatFreq: 40.0,
    noiseType: 'brown' as const,
    noiseVolume: 0.30,
    droneVolume: 0.40,
    filterCutoff: 580,
    spatialDrift: true,
  },
  {
    id: 'epsilon_monolith',
    name: 'Deep Abyss Epsilon 0.5 Hz',
    tagline: 'Sub-bass drone with a sparse grain cloud',
    mode: 'abyss' as SoundscapeMode,
    binauralVolume: 0.35,
    binauralCarrierFreq: 43.6,
    binauralBeatFreq: 0.5,
    noiseType: 'brown' as const,
    noiseVolume: 0.45,
    droneVolume: 0.60,
    filterCutoff: 160,
    spatialDrift: true,
  },
];

/**
 * Exports current soundscape configuration as a formatted JSON blueprint.
 */
export function exportPresetAsBlueprint(
  state: SoundEngineState,
  name: string = 'Custom Soundscape Blueprint'
): SoundscapePresetBlueprint {
  return {
    version: '3.0.0',
    name,
    timestamp: new Date().toISOString(),
    mode: state.mode,
    masterVolume: state.masterVolume,
    binaural: {
      volume: state.binauralVolume,
      carrierFreq: state.binauralCarrierFreq,
      beatFreq: state.binauralBeatFreq,
    },
    noise: {
      type: state.noiseType,
      volume: state.noiseVolume,
      filterCutoff: state.filterCutoff,
    },
    drone: {
      volume: state.droneVolume,
    },
    granular: {
      volume: state.granularVolume ?? 0.55,
      grainSize: state.granularGrainSize ?? 0.22,
      density: state.granularDensity ?? 28,
      pitchJitter: state.granularPitchJitter ?? 0.15,
    },
    ambientNature: {
      enabled: state.ambientNatureEnabled ?? false,
      volume: state.ambientNatureVolume ?? 0.35,
    },
    spatialDrift: state.spatialDrift ?? true,
    spatialFieldWidth: state.spatialFieldWidth ?? 0.5,
  };
}

/**
 * Validates and extracts state from an imported JSON blueprint.
 */
export function parseBlueprintToState(
  blueprint: Partial<SoundscapePresetBlueprint>
): Partial<SoundEngineState> | null {
  try {
    if (!blueprint || typeof blueprint !== 'object') return null;

    const result: Partial<SoundEngineState> = {};

    if (blueprint.mode && SOUNDSCAPE_MODES.includes(blueprint.mode as SoundscapeMode)) {
      result.mode = blueprint.mode;
    }
    if (typeof blueprint.masterVolume === 'number') {
      result.masterVolume = Math.max(0, Math.min(1, blueprint.masterVolume));
    }
    if (blueprint.binaural) {
      if (typeof blueprint.binaural.volume === 'number') result.binauralVolume = blueprint.binaural.volume;
      if (typeof blueprint.binaural.carrierFreq === 'number') result.binauralCarrierFreq = blueprint.binaural.carrierFreq;
      if (typeof blueprint.binaural.beatFreq === 'number') result.binauralBeatFreq = blueprint.binaural.beatFreq;
    }
    if (blueprint.noise) {
      if (['brown', 'pink', 'white', 'rain', 'wind', 'tide', 'ember'].includes(blueprint.noise.type)) {
        result.noiseType = blueprint.noise.type;
      }
      if (typeof blueprint.noise.volume === 'number') result.noiseVolume = blueprint.noise.volume;
      if (typeof blueprint.noise.filterCutoff === 'number') result.filterCutoff = blueprint.noise.filterCutoff;
    }
    if (blueprint.drone && typeof blueprint.drone.volume === 'number') {
      result.droneVolume = blueprint.drone.volume;
    }
    if (blueprint.granular) {
      if (typeof blueprint.granular.volume === 'number') result.granularVolume = blueprint.granular.volume;
      if (typeof blueprint.granular.grainSize === 'number') result.granularGrainSize = blueprint.granular.grainSize;
      if (typeof blueprint.granular.density === 'number') result.granularDensity = blueprint.granular.density;
      if (typeof blueprint.granular.pitchJitter === 'number') result.granularPitchJitter = blueprint.granular.pitchJitter;
    }
    if (blueprint.ambientNature) {
      if (typeof blueprint.ambientNature.enabled === 'boolean') result.ambientNatureEnabled = blueprint.ambientNature.enabled;
      if (typeof blueprint.ambientNature.volume === 'number') result.ambientNatureVolume = blueprint.ambientNature.volume;
    }
    if (typeof blueprint.spatialDrift === 'boolean') {
      result.spatialDrift = blueprint.spatialDrift;
    }
    if (typeof blueprint.spatialFieldWidth === 'number') {
      result.spatialFieldWidth = Math.max(0, Math.min(1, blueprint.spatialFieldWidth));
    }

    return Object.keys(result).length > 0 ? result : null;
  } catch {
    return null;
  }
}

/**
 * Intelligent circadian auto-preset recommendation based on hour of day.
 */
export function getCircadianSmartPreset(hour?: number): { mode: SoundscapeMode; label: string; reason: string } {
  const h = hour !== undefined ? hour : new Date().getHours();

  if (h >= 5 && h < 9) {
    return {
      mode: 'relax',
      label: 'Dawn Awakening (Alpha 8.5 Hz)',
      reason: 'Promotes peaceful cortisol balance and mindful morning transition.',
    };
  } else if (h >= 9 && h < 14) {
    return {
      mode: 'focus',
      label: 'Zenith Peak Cognition (Beta 14.0 Hz)',
      reason: 'Synchronizes neuro-oscillations during high metabolic energy hours.',
    };
  } else if (h >= 14 && h < 18) {
    return {
      mode: 'flow',
      label: 'Afternoon Creative Immersion (Theta 6.0 Hz)',
      reason: 'Overcomes post-prandial lull with rhythmic stochastic rain & wind swell.',
    };
  } else if (h >= 18 && h < 22) {
    return {
      mode: 'relax',
      label: 'Twilight Decompression (Alpha 8.5 Hz)',
      reason: 'Dissolves cognitive residue in preparation for evening relaxation.',
    };
  } else {
    return {
      mode: 'sleep',
      label: 'Deep Nocturnal Restoration (Delta 2.5 Hz)',
      reason: 'Facilitates slow-wave delta restorative sleep cycles.',
    };
  }
}
