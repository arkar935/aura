import { AudioDiagnosticData, EntrainmentType, GranularTextureType, NoiseType, SoundscapeMode } from './types';
import { MODE_PRESETS } from './presets';
import { GranularEngine } from './GranularEngine';
import {
  createBrownNoiseBuffer,
  createPinkNoiseBuffer,
  createRainNoiseBuffer,
  createWhiteNoiseBuffer,
  createWindNoiseBuffer,
  createTideNoiseBuffer,
  createEmberNoiseBuffer,
  createAmbientNatureBuffer,
} from './noise-generator';
import { needsMediaElementOutput } from './iosDetect';

interface DroneVoice {
  osc1: OscillatorNode;
  osc2: OscillatorNode;
  gain: GainNode;
  filter: BiquadFilterNode;
  panner?: StereoPannerNode;
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private masterDuckingGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;

  // Recording Export Subsystem (+ iOS MediaElement stream speakers)
  private mediaDest: MediaStreamAudioDestinationNode | null = null;
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private isRecordingActive = false;
  /** When true, speakers are HTMLAudioElement(srcObject=mediaDest.stream), not ctx.destination. */
  private mediaElementOutput = false;

  // Entrainment Configuration
  private entrainmentMode: EntrainmentType = 'binaural';

  // Binaural Beat Nodes
  private leftOsc: OscillatorNode | null = null;
  private rightOsc: OscillatorNode | null = null;
  private leftPan: StereoPannerNode | null = null;
  private rightPan: StereoPannerNode | null = null;
  private binauralGain: GainNode | null = null;

  // Isochronic Pulse Nodes (Speaker compatible AM modulation)
  private isochronicOsc: OscillatorNode | null = null;
  private isochronicModGain: GainNode | null = null;
  private isochronicLFO: OscillatorNode | null = null;
  private isochronicLfoGain: GainNode | null = null;
  private isochronicGain: GainNode | null = null;

  // Noise Generator Nodes & Spatial Panner
  private noiseSource: AudioBufferSourceNode | null = null;
  private noiseGain: GainNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private noisePanner: StereoPannerNode | null = null;
  private noiseBuffers: Map<NoiseType, AudioBuffer> = new Map();

  // Harmonic Drone & Pad
  private droneMasterGain: GainNode | null = null;
  private activeVoices: DroneVoice[] = [];
  private chordTimer: NodeJS.Timeout | null = null;
  private chordIndex = 0;

  // Spatial Panning LFO Subsystem
  private spatialDriftEnabled = true;
  /** 0–1 field width; maps to pan depth (~0.15–0.70). */
  private spatialFieldWidth = 0.5;
  private spatialLfoTimer: NodeJS.Timeout | null = null;
  private spatialPhase = 0;

  // Granular Synthesis Subsystem
  private granularEngine: GranularEngine | null = null;
  private granularTexture: GranularTextureType = 'sub_abyss';

  // Ambient Nature Layer (Insect & Wind blend) Subsystem
  private ambientNatureSource: AudioBufferSourceNode | null = null;
  private ambientNatureGain: GainNode | null = null;
  private ambientNatureFilter: BiquadFilterNode | null = null;
  private ambientNaturePanner: StereoPannerNode | null = null;
  private ambientNatureBuffer: AudioBuffer | null = null;
  private ambientNatureEnabled = false;
  private ambientNatureVolume = 0.35;

  // State
  private isRunning = false;
  private currentMode: SoundscapeMode = 'focus';
  private currentNoiseType: NoiseType = 'brown';
  private masterVolumeValue = 0.8;
  private isMutedState = false;
  private isMasterDucked = false;

  // Levels
  private binauralLevel = 0.35;
  private noiseLevel = 0.35;
  private droneLevel = 0.45;
  private carrierFrequency = 180;
  private beatOffsetFrequency = 14.0;
  private filterCutoffHz = 480;

  constructor() {
    // Granular engine instance created
    this.granularEngine = new GranularEngine();
  }

  /**
   * Synchronously create AudioContext + graph (safe inside a user gesture).
   * Does not await resume — call init()/play() for that.
   */
  public ensureGraph(): void {
    if (this.ctx) return;

    const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtxClass();
    this.mediaElementOutput = needsMediaElementOutput();

    // Master output pipeline: MasterGain -> MasterDuckingGain -> Compressor -> Analyser -> Destination & MediaDest
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
    this.compressor.knee.setValueAtTime(12, this.ctx.currentTime);
    this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
    this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
    this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 512;
    this.analyser.smoothingTimeConstant = 0.85;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    this.masterDuckingGain = this.ctx.createGain();
    this.masterDuckingGain.gain.setValueAtTime(1.0, this.ctx.currentTime);

    // MediaStreamDestination: recording always; on iOS also the speakers path
    if (this.ctx.createMediaStreamDestination) {
      this.mediaDest = this.ctx.createMediaStreamDestination();
    }

    this.masterGain.connect(this.masterDuckingGain);
    this.masterDuckingGain.connect(this.compressor);
    this.compressor.connect(this.analyser);

    if (this.mediaElementOutput && this.mediaDest) {
      // iOS: do NOT feed ctx.destination — speakers via HTMLAudioElement(srcObject)
      this.analyser.connect(this.mediaDest);
    } else {
      this.analyser.connect(this.ctx.destination);
      if (this.mediaDest) {
        this.analyser.connect(this.mediaDest);
      }
    }

    // Precompute noise buffers
    this.noiseBuffers.set('white', createWhiteNoiseBuffer(this.ctx, 5));
    this.noiseBuffers.set('pink', createPinkNoiseBuffer(this.ctx, 6));
    this.noiseBuffers.set('brown', createBrownNoiseBuffer(this.ctx, 6));
    this.noiseBuffers.set('rain', createRainNoiseBuffer(this.ctx, 6));
    this.noiseBuffers.set('wind', createWindNoiseBuffer(this.ctx, 8));
    this.noiseBuffers.set('tide', createTideNoiseBuffer(this.ctx, 8));
    this.noiseBuffers.set('ember', createEmberNoiseBuffer(this.ctx, 8));

    // Setup Subsystems
    this.setupBinauralSubsystem();
    this.setupIsochronicSubsystem();
    this.setupNoiseSubsystem();
    this.setupDroneSubsystem();
    this.setupAmbientNatureSubsystem();

    // Setup Granular Synthesis Subsystem (connected directly to masterGain)
    if (this.granularEngine) {
      this.granularEngine.init(this.ctx, this.masterGain);
    }
  }

  /**
   * Initializes the AudioContext and graph on explicit user interaction.
   */
  public async init(): Promise<void> {
    this.ensureGraph();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  /** True when speakers are routed via MediaElement srcObject (iOS). */
  public usesMediaElementOutput(): boolean {
    return this.mediaElementOutput;
  }

  /** Live stream for iOS HTMLAudioElement.srcObject (null until ensureGraph). */
  public getOutputStream(): MediaStream | null {
    return this.mediaDest?.stream ?? null;
  }

  private setupBinauralSubsystem(): void {
    if (!this.ctx || !this.masterGain) return;

    this.binauralGain = this.ctx.createGain();
    const initialLevel = this.entrainmentMode === 'binaural' ? this.binauralLevel : 0.0001;
    this.binauralGain.gain.setValueAtTime(initialLevel, this.ctx.currentTime);

    this.leftOsc = this.ctx.createOscillator();
    this.leftOsc.type = 'sine';
    this.leftOsc.frequency.setValueAtTime(this.carrierFrequency, this.ctx.currentTime);

    this.rightOsc = this.ctx.createOscillator();
    this.rightOsc.type = 'sine';
    this.rightOsc.frequency.setValueAtTime(this.carrierFrequency + this.beatOffsetFrequency, this.ctx.currentTime);

    this.leftPan = this.ctx.createStereoPanner();
    this.leftPan.pan.setValueAtTime(-1, this.ctx.currentTime);

    this.rightPan = this.ctx.createStereoPanner();
    this.rightPan.pan.setValueAtTime(1, this.ctx.currentTime);

    this.leftOsc.connect(this.leftPan);
    this.rightOsc.connect(this.rightPan);

    this.leftPan.connect(this.binauralGain);
    this.rightPan.connect(this.binauralGain);

    this.binauralGain.connect(this.masterGain);

    this.leftOsc.start();
    this.rightOsc.start();
  }

  /**
   * Procedural Isochronic Pulse Synthesizer:
   * Uses Amplitude Modulation (AM) with sinusoidal or trapezoidal LFO curve.
   * Creates rhythmic acoustic pulses that entrain brainwaves over standard stereo speakers without headphones.
   */
  private setupIsochronicSubsystem(): void {
    if (!this.ctx || !this.masterGain) return;

    this.isochronicGain = this.ctx.createGain();
    const initialLevel = this.entrainmentMode === 'isochronic' ? this.binauralLevel : 0.0001;
    this.isochronicGain.gain.setValueAtTime(initialLevel, this.ctx.currentTime);

    // Single carrier oscillator
    this.isochronicOsc = this.ctx.createOscillator();
    this.isochronicOsc.type = 'sine';
    this.isochronicOsc.frequency.setValueAtTime(this.carrierFrequency, this.ctx.currentTime);

    // AM Modulator Gain
    this.isochronicModGain = this.ctx.createGain();
    this.isochronicModGain.gain.setValueAtTime(0.5, this.ctx.currentTime);

    // LFO Oscillator pulsing at the target entrainment beat frequency (e.g., 7.83Hz, 10Hz, 40Hz)
    this.isochronicLFO = this.ctx.createOscillator();
    this.isochronicLFO.type = 'sine';
    this.isochronicLFO.frequency.setValueAtTime(this.beatOffsetFrequency, this.ctx.currentTime);

    this.isochronicLfoGain = this.ctx.createGain();
    this.isochronicLfoGain.gain.setValueAtTime(0.48, this.ctx.currentTime);

    // Route LFO to Modulator gain audio-rate parameter
    this.isochronicLFO.connect(this.isochronicLfoGain);
    this.isochronicLfoGain.connect(this.isochronicModGain.gain);

    this.isochronicOsc.connect(this.isochronicModGain);
    this.isochronicModGain.connect(this.isochronicGain);
    this.isochronicGain.connect(this.masterGain);

    this.isochronicOsc.start();
    this.isochronicLFO.start();
  }

  private setupNoiseSubsystem(): void {
    if (!this.ctx || !this.masterGain) return;

    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.setValueAtTime(this.noiseLevel, this.ctx.currentTime);

    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseFilter.type = 'lowpass';
    this.noiseFilter.frequency.setValueAtTime(this.filterCutoffHz, this.ctx.currentTime);
    this.noiseFilter.Q.setValueAtTime(1.2, this.ctx.currentTime);

    // Spatial Stereo Panner for noise field
    this.noisePanner = this.ctx.createStereoPanner();
    this.noisePanner.pan.setValueAtTime(0, this.ctx.currentTime);

    this.noiseFilter.connect(this.noiseGain);
    this.noiseGain.connect(this.noisePanner);
    this.noisePanner.connect(this.masterGain);

    this.startNoisePlayback(this.currentNoiseType);
  }

  private startSpatialLfo(): void {
    if (this.spatialLfoTimer) clearInterval(this.spatialLfoTimer);
    if (!this.spatialDriftEnabled) return;

    // Subtle LFO for spatial immersion; depth from field-width dial
    this.spatialLfoTimer = setInterval(() => {
      if (!this.ctx || !this.isRunning) return;
      this.spatialPhase += 0.04;
      const depth = 0.15 + Math.max(0, Math.min(1, this.spatialFieldWidth)) * 0.55;
      const panValue = Math.sin(this.spatialPhase) * depth;
      if (this.noisePanner) {
        this.noisePanner.pan.setTargetAtTime(panValue, this.ctx.currentTime, 0.4);
      }
    }, 150);
  }

  private stopSpatialLfo(): void {
    if (this.spatialLfoTimer) {
      clearInterval(this.spatialLfoTimer);
      this.spatialLfoTimer = null;
    }
    if (this.noisePanner && this.ctx) {
      this.noisePanner.pan.setTargetAtTime(0, this.ctx.currentTime, 0.5);
    }
  }

  public setSpatialDrift(enabled: boolean): void {
    this.spatialDriftEnabled = enabled;
    if (enabled && this.isRunning) {
      this.startSpatialLfo();
    } else {
      this.stopSpatialLfo();
    }
  }

  public getSpatialDrift(): boolean {
    return this.spatialDriftEnabled;
  }

  public setSpatialFieldWidth(width: number): void {
    this.spatialFieldWidth = Math.max(0, Math.min(1, width));
  }

  public getSpatialFieldWidth(): number {
    return this.spatialFieldWidth;
  }

  private startNoisePlayback(type: NoiseType): void {
    if (!this.ctx || !this.noiseFilter) return;

    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch {
        // Source might already be stopped
      }
      this.noiseSource = null;
    }

    const buffer = this.noiseBuffers.get(type) || createBrownNoiseBuffer(this.ctx);
    this.noiseSource = this.ctx.createBufferSource();
    this.noiseSource.buffer = buffer;
    this.noiseSource.loop = true;
    this.noiseSource.connect(this.noiseFilter);
    this.noiseSource.start();
    this.currentNoiseType = type;
  }

  private setupDroneSubsystem(): void {
    if (!this.ctx || !this.masterGain) return;

    this.droneMasterGain = this.ctx.createGain();
    this.droneMasterGain.gain.setValueAtTime(this.droneLevel, this.ctx.currentTime);
    this.droneMasterGain.connect(this.masterGain);
  }

  /**
   * Ambient Nature Layer (Blended Subtle Insects & Organic Wind) Subsystem
   */
  private setupAmbientNatureSubsystem(): void {
    if (!this.ctx || !this.masterGain) return;

    this.ambientNatureGain = this.ctx.createGain();
    const initialLevel = this.ambientNatureEnabled && !this.isMutedState ? this.ambientNatureVolume : 0.0001;
    this.ambientNatureGain.gain.setValueAtTime(initialLevel, this.ctx.currentTime);

    this.ambientNatureFilter = this.ctx.createBiquadFilter();
    this.ambientNatureFilter.type = 'lowpass';
    this.ambientNatureFilter.frequency.setValueAtTime(9200, this.ctx.currentTime);
    this.ambientNatureFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);

    this.ambientNaturePanner = this.ctx.createStereoPanner();
    this.ambientNaturePanner.pan.setValueAtTime(0, this.ctx.currentTime);

    this.ambientNatureFilter.connect(this.ambientNatureGain);
    this.ambientNatureGain.connect(this.ambientNaturePanner);
    this.ambientNaturePanner.connect(this.masterGain);

    this.ambientNatureBuffer = createAmbientNatureBuffer(this.ctx, 8);
    this.startAmbientNaturePlayback();
  }

  private startAmbientNaturePlayback(): void {
    if (!this.ctx || !this.ambientNatureFilter) return;

    if (this.ambientNatureSource) {
      try {
        this.ambientNatureSource.stop();
        this.ambientNatureSource.disconnect();
      } catch {
        // Source might already be stopped
      }
      this.ambientNatureSource = null;
    }

    if (!this.ambientNatureBuffer) {
      this.ambientNatureBuffer = createAmbientNatureBuffer(this.ctx, 8);
    }

    this.ambientNatureSource = this.ctx.createBufferSource();
    this.ambientNatureSource.buffer = this.ambientNatureBuffer;
    this.ambientNatureSource.loop = true;
    this.ambientNatureSource.connect(this.ambientNatureFilter);
    this.ambientNatureSource.start();
  }

  private scheduleNextDroneChord(): void {
    if (!this.ctx || !this.droneMasterGain || !this.isRunning) return;

    const preset = MODE_PRESETS[this.currentMode];
    const chords = preset.chords;
    const currentChordFreqs = chords[this.chordIndex % chords.length];
    this.chordIndex = (this.chordIndex + 1) % chords.length;

    const now = this.ctx.currentTime;
    const fadeTime = this.currentMode === 'sleep' || this.currentMode === 'abyss' ? 7.0 : 4.5;
    const chordDuration = this.currentMode === 'sleep' || this.currentMode === 'abyss' ? 12000 : 8000;

    // Fade out and cleanup existing voices
    const oldVoices = [...this.activeVoices];
    this.activeVoices = [];

    oldVoices.forEach(voice => {
      voice.gain.gain.cancelScheduledValues(now);
      voice.gain.gain.setValueAtTime(voice.gain.gain.value, now);
      voice.gain.gain.linearRampToValueAtTime(0.0001, now + fadeTime);
      setTimeout(() => {
        try {
          voice.osc1.stop();
          voice.osc2.stop();
          voice.osc1.disconnect();
          voice.osc2.disconnect();
          voice.gain.disconnect();
          voice.filter.disconnect();
        } catch {
          // Ignore if already disconnected
        }
      }, fadeTime * 1000 + 200);
    });

    // Create new chord voices with micro-detune and warm filtering
    currentChordFreqs.forEach((freq, i) => {
      if (!this.ctx || !this.droneMasterGain) return;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const voiceGain = this.ctx.createGain();
      const voiceFilter = this.ctx.createBiquadFilter();

      osc1.type = i === 0 ? 'triangle' : 'sine';
      osc2.type = 'sine';

      // Slight detune for celestial / dark sub shimmer (±3 to 6 cents)
      const detuneAmount = (i % 2 === 0 ? 1 : -1) * (4 + (i * 1.5));
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq, now);
      osc2.detune.setValueAtTime(detuneAmount, now);

      voiceFilter.type = 'lowpass';
      voiceFilter.frequency.setValueAtTime(preset.filterCutoff + (i * 40), now);
      voiceFilter.Q.setValueAtTime(1.0, now);

      // Volume scaling by frequency to keep mix balanced
      const targetGain = (0.28 / Math.sqrt(currentChordFreqs.length)) * (1 - i * 0.1);

      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.linearRampToValueAtTime(targetGain, now + fadeTime);

      osc1.connect(voiceFilter);
      osc2.connect(voiceFilter);
      voiceFilter.connect(voiceGain);
      voiceGain.connect(this.droneMasterGain);

      osc1.start(now);
      osc2.start(now);

      this.activeVoices.push({ osc1, osc2, gain: voiceGain, filter: voiceFilter });
    });

    // Schedule next chord cycle
    if (this.chordTimer) clearTimeout(this.chordTimer);
    this.chordTimer = setTimeout(() => {
      this.scheduleNextDroneChord();
    }, chordDuration - 1500);
  }

  /**
   * Starts or resumes playback with smooth 1.5s fade-in.
   */
  public async play(): Promise<void> {
    await this.init();
    if (!this.ctx || !this.masterGain) return;

    this.isRunning = true;
    const now = this.ctx.currentTime;
    const targetMaster = this.isMutedState ? 0.0001 : this.masterVolumeValue;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(targetMaster, now + 1.5);

    this.scheduleNextDroneChord();
    this.startSpatialLfo();

    // Granular layer for abyss (sub) and forest (canopy)
    if ((this.currentMode === 'abyss' || this.currentMode === 'forest') && this.granularEngine) {
      this.granularEngine.start();
    }
  }

  /**
   * Pauses playback with smooth fade-out.
   */
  public pause(fadeDuration: number = 1.2): void {
    if (!this.ctx || !this.masterGain) return;

    this.isRunning = false;
    this.stopSpatialLfo();

    if (this.chordTimer) {
      clearTimeout(this.chordTimer);
      this.chordTimer = null;
    }

    if (this.granularEngine) {
      this.granularEngine.stop(fadeDuration);
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);
  }

  /**
   * Smoothly changes soundscape mode.
   */
  public setMode(mode: SoundscapeMode): void {
    this.currentMode = mode;
    const preset = MODE_PRESETS[mode];
    const modeTexture = preset.granularTexture
      ?? (mode === 'abyss' ? 'sub_abyss' : mode === 'forest' ? 'forest_canopy' : mode === 'glass' ? 'crystal_shimmer' : undefined);
    if (modeTexture) {
      this.setGranularTexture(modeTexture);
    }

    this.carrierFrequency = preset.carrierFreq;
    this.beatOffsetFrequency = preset.beatFreq;
    this.filterCutoffHz = preset.filterCutoff;

    if (this.ctx) {
      const now = this.ctx.currentTime;

      // Update Binaural frequencies
      if (this.leftOsc && this.rightOsc) {
        this.leftOsc.frequency.cancelScheduledValues(now);
        this.rightOsc.frequency.cancelScheduledValues(now);
        this.leftOsc.frequency.exponentialRampToValueAtTime(Math.max(20, preset.carrierFreq), now + 2.0);
        this.rightOsc.frequency.exponentialRampToValueAtTime(Math.max(20, preset.carrierFreq + preset.beatFreq), now + 2.0);
      }

      // Update Filter
      if (this.noiseFilter) {
        this.noiseFilter.frequency.cancelScheduledValues(now);
        this.noiseFilter.frequency.exponentialRampToValueAtTime(preset.filterCutoff, now + 2.0);
      }

      // Update Noise type if different
      if (this.currentNoiseType !== preset.noiseType) {
        this.startNoisePlayback(preset.noiseType);
      }

      // Handle Granular Subsystem based on mode (abyss + forest canopy)
      if (this.granularEngine) {
        const texture = preset.granularTexture
          ?? (mode === 'abyss' ? 'sub_abyss' : mode === 'forest' ? 'forest_canopy' : mode === 'glass' ? 'crystal_shimmer' : undefined);
        if (texture) {
          this.setGranularTexture(texture);
          if (texture === 'forest_canopy') {
            this.granularEngine.setFilterCutoff(980);
          } else if (texture === 'crystal_shimmer') {
            this.granularEngine.setFilterCutoff(3200);
          } else {
            this.granularEngine.setFilterCutoff(240);
          }
          if (this.isRunning) {
            this.granularEngine.start();
          }
        } else {
          this.granularEngine.stop(1.5);
        }
      }

      // If playing, immediately trigger new chord sequence in new key
      if (this.isRunning) {
        this.chordIndex = 0;
        this.scheduleNextDroneChord();
      }
    }
  }

  /**
   * Dynamic real-time parameter controls
   */
  public setMasterVolume(vol: number): void {
    this.masterVolumeValue = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.masterGain && this.isRunning && !this.isMutedState) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(this.masterVolumeValue, now + 0.1);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMutedState = muted;
    if (this.ctx && this.masterGain && this.isRunning) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      const target = muted ? 0.0001 : this.masterVolumeValue;
      this.masterGain.gain.linearRampToValueAtTime(target, now + 0.15);
    }
  }

  public setBinauralLevel(vol: number): void {
    this.binauralLevel = vol;
    const targetGain = this.isMutedState ? 0.0001 : vol;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.binauralGain) {
        this.binauralGain.gain.cancelScheduledValues(now);
        this.binauralGain.gain.linearRampToValueAtTime(this.entrainmentMode === 'binaural' ? targetGain : 0.0001, now + 0.1);
      }
      if (this.isochronicGain) {
        this.isochronicGain.gain.cancelScheduledValues(now);
        this.isochronicGain.gain.linearRampToValueAtTime(this.entrainmentMode === 'isochronic' ? targetGain : 0.0001, now + 0.1);
      }
    }
  }

  public setEntrainmentType(type: EntrainmentType): void {
    this.entrainmentMode = type;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.binauralGain) {
        this.binauralGain.gain.cancelScheduledValues(now);
        this.binauralGain.gain.linearRampToValueAtTime(type === 'binaural' ? this.binauralLevel : 0.0001, now + 0.25);
      }
      if (this.isochronicGain) {
        this.isochronicGain.gain.cancelScheduledValues(now);
        this.isochronicGain.gain.linearRampToValueAtTime(type === 'isochronic' ? this.binauralLevel : 0.0001, now + 0.25);
      }
    }
  }

  public getEntrainmentType(): EntrainmentType {
    return this.entrainmentMode;
  }

  public setBinauralBeatFreq(beatFreq: number): void {
    this.beatOffsetFrequency = beatFreq;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.rightOsc) {
        this.rightOsc.frequency.cancelScheduledValues(now);
        this.rightOsc.frequency.linearRampToValueAtTime(this.carrierFrequency + beatFreq, now + 0.3);
      }
      if (this.isochronicLFO) {
        this.isochronicLFO.frequency.cancelScheduledValues(now);
        this.isochronicLFO.frequency.linearRampToValueAtTime(beatFreq, now + 0.3);
      }
    }
  }

  public setBinauralCarrierFreq(carrierFreq: number): void {
    this.carrierFrequency = carrierFreq;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.leftOsc && this.rightOsc) {
        this.leftOsc.frequency.cancelScheduledValues(now);
        this.rightOsc.frequency.cancelScheduledValues(now);
        this.leftOsc.frequency.linearRampToValueAtTime(carrierFreq, now + 0.3);
        this.rightOsc.frequency.linearRampToValueAtTime(carrierFreq + this.beatOffsetFrequency, now + 0.3);
      }
      if (this.isochronicOsc) {
        this.isochronicOsc.frequency.cancelScheduledValues(now);
        this.isochronicOsc.frequency.linearRampToValueAtTime(carrierFreq, now + 0.3);
      }
    }
  }

  public setGranularTexture(texture: GranularTextureType): void {
    this.granularTexture = texture;
    this.granularEngine?.setTexture(texture);
  }

  public getGranularTexture(): GranularTextureType {
    return this.granularTexture;
  }

  /**
   * Web Audio Recording & Lossless Export Engine
   */
  public startRecording(): boolean {
    if (!this.ctx || !this.mediaDest) return false;
    if (this.isRecordingActive) return true;

    try {
      this.recordedChunks = [];
      const options: MediaRecorderOptions = {
        mimeType: MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : 'audio/mp4',
      };

      this.mediaRecorder = new MediaRecorder(this.mediaDest.stream, options);

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          this.recordedChunks.push(event.data);
        }
      };

      this.mediaRecorder.start(250); // Slice data every 250ms
      this.isRecordingActive = true;
      return true;
    } catch (e) {
      console.error('Failed to initiate MediaRecorder:', e);
      return false;
    }
  }

  public stopRecording(): Promise<Blob | null> {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || !this.isRecordingActive) {
        this.isRecordingActive = false;
        resolve(null);
        return;
      }

      this.mediaRecorder.onstop = () => {
        const mimeType = this.mediaRecorder?.mimeType || 'audio/webm';
        const blob = new Blob(this.recordedChunks, { type: mimeType });
        this.isRecordingActive = false;
        resolve(blob);
      };

      this.mediaRecorder.stop();
    });
  }

  public isCurrentlyRecording(): boolean {
    return this.isRecordingActive;
  }

  /**
   * Helper utility to download recorded soundscape mix
   */
  public downloadMix(blob: Blob, filename?: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = filename || `Aura_Ambient_Mix_${this.currentMode}_${new Date().toISOString().slice(0, 10)}.webm`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);
  }

  public setNoiseLevel(vol: number): void {
    this.noiseLevel = vol;
    if (this.ctx && this.noiseGain) {
      const now = this.ctx.currentTime;
      this.noiseGain.gain.cancelScheduledValues(now);
      this.noiseGain.gain.linearRampToValueAtTime(vol, now + 0.1);
    }
  }

  public setNoiseType(type: NoiseType): void {
    if (this.currentNoiseType !== type) {
      this.startNoisePlayback(type);
    }
  }

  public setDroneLevel(vol: number): void {
    this.droneLevel = vol;
    if (this.ctx && this.droneMasterGain) {
      const now = this.ctx.currentTime;
      this.droneMasterGain.gain.cancelScheduledValues(now);
      this.droneMasterGain.gain.linearRampToValueAtTime(vol, now + 0.1);
    }
  }

  /**
   * Ambient Nature Layer Controls (Subtle Insects & Wind Blend)
   */
  public setAmbientNature(enabled: boolean): void {
    this.ambientNatureEnabled = enabled;
    if (this.ctx && this.ambientNatureGain) {
      const now = this.ctx.currentTime;
      const targetGain = enabled && !this.isMutedState ? this.ambientNatureVolume : 0.0001;
      this.ambientNatureGain.gain.cancelScheduledValues(now);
      this.ambientNatureGain.gain.linearRampToValueAtTime(targetGain, now + 0.25);
    }
  }

  public toggleAmbientNature(): boolean {
    const next = !this.ambientNatureEnabled;
    this.setAmbientNature(next);
    return next;
  }

  public setAmbientNatureVolume(vol: number): void {
    this.ambientNatureVolume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.ambientNatureGain && this.ambientNatureEnabled && !this.isMutedState) {
      const now = this.ctx.currentTime;
      this.ambientNatureGain.gain.cancelScheduledValues(now);
      this.ambientNatureGain.gain.linearRampToValueAtTime(this.ambientNatureVolume, now + 0.1);
    }
  }

  public getAmbientNatureEnabled(): boolean {
    return this.ambientNatureEnabled;
  }

  public getAmbientNatureVolume(): number {
    return this.ambientNatureVolume;
  }

  /**
   * Granular Synthesis Setters
   */
  public setGranularVolume(vol: number): void {
    this.granularEngine?.setVolume(vol);
  }

  public setGranularGrainSize(seconds: number): void {
    this.granularEngine?.setGrainSize(seconds);
  }

  public setGranularDensity(densityHz: number): void {
    this.granularEngine?.setDensity(densityHz);
  }

  public setGranularPitchJitter(jitter: number): void {
    this.granularEngine?.setPitchJitter(jitter);
  }

  public getGranularEngine(): GranularEngine | null {
    return this.granularEngine;
  }

  /**
   * Master dynamic ducking (e.g. 40% volume reduction with 1s smooth transition during Vocal Guide).
   */
  public setMasterDucked(isDucked: boolean, factor: number = 0.60, duration: number = 1.0): void {
    this.isMasterDucked = isDucked;
    if (!this.ctx || !this.masterDuckingGain) return;
    const now = this.ctx.currentTime;
    const target = isDucked ? factor : 1.0;
    this.masterDuckingGain.gain.cancelScheduledValues(now);
    this.masterDuckingGain.gain.linearRampToValueAtTime(target, now + duration);
  }

  /**
   * Ducks the ambient drone by 30% during reading / active study to prioritize cognitive clarity.
   */
  public setDroneDucked(isDucked: boolean, factor: number = 0.70): void {
    if (!this.ctx || !this.droneMasterGain) return;
    const now = this.ctx.currentTime;
    const target = isDucked ? this.droneLevel * factor : this.droneLevel;
    this.droneMasterGain.gain.cancelScheduledValues(now);
    this.droneMasterGain.gain.linearRampToValueAtTime(Math.max(0.0001, target), now + 0.8);
  }

  public setFilterCutoff(hz: number): void {
    this.filterCutoffHz = hz;
    if (this.ctx && this.noiseFilter) {
      const now = this.ctx.currentTime;
      this.noiseFilter.frequency.cancelScheduledValues(now);
      this.noiseFilter.frequency.linearRampToValueAtTime(hz, now + 0.2);
    }
  }

  /**
   * Procedural harmonic bell chime for meditation step transitions.
   * Features authentic Zen Rin singing bowl and Burmese triangular brass Kyeezee acoustics.
   */
  public playStepTransitionChime(style: 'zen_rin' | 'burmese_kyeezee' | 'temple_bell' = 'zen_rin'): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    if (style === 'burmese_kyeezee') {
      // Myanmar Kyeezee: Spinning triangular brass gong with characteristic acoustic rotary beating
      const fundamental = 576; // D5 brass resonance
      const partials = [
        { ratio: 1.0, gain: 0.26, decay: 4.2 },
        { ratio: 1.003, gain: 0.24, decay: 4.0 }, // Micro-detune for authentic acoustic spin beating
        { ratio: 2.14, gain: 0.12, decay: 2.8 },
        { ratio: 3.42, gain: 0.07, decay: 1.8 },
        { ratio: 5.12, gain: 0.03, decay: 1.1 },
      ];

      partials.forEach(p => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(fundamental * p.ratio, now);

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(fundamental * p.ratio, now);
        filter.Q.setValueAtTime(4.0, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(p.gain, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + p.decay + 0.2);
      });
    } else {
      // Zen Rin / Singing Bowl: Pure crystalline inharmonic strike with long warm sustain
      const fundamental = 432; // A4 healing frequency
      const partials = [
        { ratio: 1.0, gain: 0.25, decay: 5.0 },
        { ratio: 2.76, gain: 0.14, decay: 3.6 },
        { ratio: 5.40, gain: 0.07, decay: 2.2 },
        { ratio: 8.93, gain: 0.03, decay: 1.2 },
      ];

      partials.forEach(p => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(fundamental * p.ratio, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(fundamental * p.ratio * 1.5, now);
        filter.Q.setValueAtTime(2.0, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(p.gain, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + p.decay + 0.2);
      });
    }
  }

  /**
   * Procedural Tibetan Singing Bowl modal synthesis with inharmonic partials and organic beat decay.
   * Fundamental frequency defaults to 432 Hz Solfeggio or custom root.
   */
  public playSingingBowl(fundamental: number = 432, duration: number = 6.0): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const partials = [
      { ratio: 1.0, gain: 0.28, decay: duration },
      { ratio: 2.76, gain: 0.16, decay: duration * 0.75 },
      { ratio: 5.40, gain: 0.09, decay: duration * 0.5 },
      { ratio: 8.93, gain: 0.04, decay: duration * 0.3 },
      { ratio: 13.34, gain: 0.02, decay: duration * 0.2 },
    ];

    partials.forEach(p => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(fundamental * p.ratio, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(fundamental * p.ratio * 1.8, now);
      filter.Q.setValueAtTime(3.0, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(p.gain, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + p.decay + 0.2);
    });
  }

  /**
   * Solfeggio Miraculous 528 Hz or 432 Hz crystal chime.
   */
  public playTibetanChime(fundamental: number = 528, duration: number = 4.5): void {
    this.playSingingBowl(fundamental, duration);
  }

  /**
   * Subtle low-frequency acoustic tactile cue on breathing cycle transitions.
   */
  public playBreathingCue(phase: 'inhale' | 'exhale'): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    const freq = phase === 'inhale' ? 120 : 80;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(phase === 'inhale' ? 160 : 60, now + 0.6);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.8);
  }

  /**
   * Real-time audio telemetry and hardware DSP diagnostic data.
   */
  public getDiagnostics(): AudioDiagnosticData {
    let rmsDb = -100;
    if (this.analyser) {
      const data = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const val = (data[i] - 128) / 128;
        sum += val * val;
      }
      const rms = Math.sqrt(sum / data.length);
      rmsDb = rms > 0.0001 ? Math.round(20 * Math.log10(rms)) : -96;
    }

    return {
      state: this.ctx ? this.ctx.state : 'uninitialized',
      sampleRate: this.ctx ? this.ctx.sampleRate : 44100,
      baseLatencyMs: this.ctx && 'baseLatency' in this.ctx ? Math.round((this.ctx.baseLatency as number) * 1000) : 12,
      outputLatencyMs: this.ctx && 'outputLatency' in this.ctx ? Math.round((this.ctx.outputLatency as number) * 1000) : 25,
      activeVoicesCount: (this.activeVoices.length * 2) + (this.noiseSource ? 1 : 0) + 2,
      isDucked: this.isMasterDucked,
      spatialDriftActive: this.spatialDriftEnabled && this.isRunning,
      isRecording: this.isRecordingActive,
      entrainmentMode: this.entrainmentMode,
      rmsLevelDb: rmsDb,
    };
  }

  /**
   * Procedural Tibetan Sing / Crystal Bell Chime on session completion.
   */
  public playCompletionChime(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const baseFreq = 432; // A=432 Hz healing harmonic
    const ratios = [1, 2.76, 5.4, 8.93];
    const gains = [0.22, 0.12, 0.06, 0.03];
    const decayTimes = [5.5, 3.8, 2.2, 1.2];

    ratios.forEach((ratio, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * ratio, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gains[idx], now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decayTimes[idx]);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + decayTimes[idx] + 0.2);
    });
  }

  /**
   * Real-time audio spectrum & waveform getters for the Generative Visualizer.
   */
  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public getAudioContext(): AudioContext | null {
    return this.ctx;
  }

  public getSampleRate(): number {
    return this.ctx?.sampleRate || 44100;
  }

  public getAudioData(freqArray: Uint8Array<ArrayBuffer>, timeArray: Uint8Array<ArrayBuffer>): void {
    if (this.analyser) {
      this.analyser.getByteFrequencyData(freqArray);
      this.analyser.getByteTimeDomainData(timeArray);
    } else {
      freqArray.fill(0);
      timeArray.fill(128);
    }
  }

  public getIsPlaying(): boolean {
    return this.isRunning;
  }

  public getIsMasterDucked(): boolean {
    return this.isMasterDucked;
  }

  public getMasterDuckingGain(): GainNode | null {
    return this.masterDuckingGain;
  }

  public destroy(): void {
    this.pause(0.2);
    this.granularEngine?.destroy();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.mediaDest = null;
    this.mediaElementOutput = false;
  }
}
