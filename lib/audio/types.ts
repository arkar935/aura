export type SoundscapeMode =
  | 'focus'
  | 'relax'
  | 'sleep'
  | 'flow'
  | 'abyss'
  | 'rain'
  | 'wind'
  | 'forest'
  | 'tide'
  | 'glass'
  | 'ember';

export const SOUNDSCAPE_MODES: readonly SoundscapeMode[] = [
  'focus',
  'relax',
  'sleep',
  'flow',
  'abyss',
  'rain',
  'wind',
  'forest',
  'tide',
  'glass',
  'ember',
] as const;

export type NoiseType = 'brown' | 'pink' | 'white' | 'rain' | 'wind' | 'tide' | 'ember';

export type EntrainmentType = 'binaural' | 'isochronic';

export type GranularTextureType = 'sub_abyss' | 'bamboo_water' | 'crystal_shimmer' | 'forest_canopy';

export type VisualizerMode = 'bodhi_tree' | 'lissajous' | 'harmonic_rings' | 'particle_flow' | 'nebula_pulse';

export type WeatherTextureType = 'none' | 'rain' | 'thunder';

export interface ModeConfig {
  id: SoundscapeMode;
  name: string;
  subtitle: string;
  tagline: string;
  beatType: string;
  carrierFreq: number;
  beatFreq: number; // Offset in Hz for binaural beat
  noiseType: NoiseType;
  noiseVolume: number;
  droneVolume: number;
  binauralVolume: number;
  filterCutoff: number; // Hz
  resonance: number;
  granularTexture?: GranularTextureType;
  tempoBpm: number;
  colorAccent: string; // monochrome hue nuance or subtle glow
  chords: number[][]; // MIDI note numbers or frequencies
}

export interface GranularEngineParams {
  grainSize: number; // in seconds, e.g. 0.05 to 0.5 (50ms - 500ms)
  density: number; // grains per second, e.g. 5 to 60 Hz
  pitchJitter: number; // randomized detune deviation, e.g. 0 to 0.4
  volume: number; // 0 to 1
}

export interface SoundEngineState {
  isPlaying: boolean;
  isMuted: boolean;
  masterVolume: number;
  mode: SoundscapeMode;
  entrainmentType?: EntrainmentType;
  binauralVolume: number;
  binauralCarrierFreq: number;
  binauralBeatFreq: number;
  noiseVolume: number;
  noiseType: NoiseType;
  droneVolume: number;
  harmonicResonance: number;
  filterCutoff: number;
  granularTexture?: GranularTextureType;
  granularVolume: number;
  granularGrainSize: number;
  granularDensity: number;
  granularPitchJitter: number;
  spatialDrift?: boolean;
  /** Headphones field width / binaural space (0–1). */
  spatialFieldWidth?: number;
  ambientNatureEnabled?: boolean;
  ambientNatureVolume?: number;
  isRecording?: boolean;
  recordingSeconds?: number;
  breathingGuide: boolean;
  breathingPhase: 'inhale' | 'hold' | 'exhale' | 'rest';
  breathingAudioCue?: boolean;
  isDucked?: boolean;
  effectiveMasterVolume?: number;
}

export interface AudioDiagnosticData {
  state: AudioContextState | 'uninitialized';
  sampleRate: number;
  baseLatencyMs: number;
  outputLatencyMs: number;
  activeVoicesCount: number;
  isDucked: boolean;
  spatialDriftActive: boolean;
  isRecording?: boolean;
  entrainmentMode?: EntrainmentType;
  rmsLevelDb: number;
}

export interface SoundscapePresetBlueprint {
  version: string;
  name: string;
  timestamp: string;
  mode: SoundscapeMode;
  masterVolume: number;
  binaural: {
    volume: number;
    carrierFreq: number;
    beatFreq: number;
  };
  noise: {
    type: NoiseType;
    volume: number;
    filterCutoff: number;
  };
  drone: {
    volume: number;
  };
  granular?: {
    volume: number;
    grainSize: number;
    density: number;
    pitchJitter: number;
  };
  spatialDrift?: boolean;
  spatialFieldWidth?: number;
  ambientNature?: {
    enabled: boolean;
    volume: number;
  };
}

export interface ContemplativeJournalEntry {
  id: string;
  createdAt: string; // ISO 8601
  timestampFormatted: string;
  technique: string;
  durationMinutes: number;
  mode: SoundscapeMode;
  rating?: number; // 1-5 focus depth
  notes: string;
  tags: string[];
}

export interface TimerState {
  durationMinutes: number; // 0 = continuous
  secondsRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  totalSeconds: number;
}

export interface CircadianData {
  timeString: string;
  phaseName: string;
  phaseDescription: string;
  recommendedMode: SoundscapeMode;
  energyLevel: 'Rising' | 'Peak' | 'Winding Down' | 'Restorative';
}

export interface BioSchedule {
  wakeTime: string; // "HH:MM" e.g., "07:00"
  bedTime: string;  // "HH:MM" e.g., "23:00"
}
