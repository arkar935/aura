import { GranularEngineParams, GranularTextureType } from './types';

/**
 * High-Precision Procedural Granular Synthesis Engine.
 * Self-contained (no external AudioWorklet file required).
 *
 * Designed for extreme sub-bass drone modeling, deep work flow entrainment,
 * bamboo water streams, and celestial crystal shimmer dispersion.
 */
export class GranularEngine {
  private ctx: AudioContext | null = null;
  private outputNode: GainNode | null = null;
  private subFilter: BiquadFilterNode | null = null;
  private granularMasterGain: GainNode | null = null;

  // Sound source buffers map
  private sourceBuffers: Map<GranularTextureType, AudioBuffer> = new Map();
  private currentTexture: GranularTextureType = 'sub_abyss';
  private sourceBuffer: AudioBuffer | null = null;

  // Granular synthesis parameters
  private grainSize = 0.22; // 220ms per grain
  private density = 28; // 28 grains per second (interval ~35ms)
  private pitchJitter = 0.15; // ±15% randomized detuning
  private volume = 0.55;

  // Lookahead scheduler
  private isRunning = false;
  private nextGrainTime = 0;
  private schedulerTimer: NodeJS.Timeout | null = null;
  private readonly lookaheadMs = 25;
  private readonly scheduleAheadTime = 0.12; // 120ms lookahead

  // Precomputed Hanning Window table for zero-click grain envelopes
  private hanningCurve: Float32Array;

  constructor() {
    // Generate 512-point smooth Hanning Window curve
    const tableSize = 512;
    this.hanningCurve = new Float32Array(tableSize);
    for (let i = 0; i < tableSize; i++) {
      // Hanning window function: w(n) = 0.5 * (1 - cos(2*PI*n / (N-1)))
      this.hanningCurve[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (tableSize - 1)));
    }
  }

  /**
   * Initializes granular nodes and creates the procedural sub-bass harmonic buffer.
   */
  public init(ctx: AudioContext, destinationNode: AudioNode): void {
    this.ctx = ctx;

    // Granular Master Gain
    this.granularMasterGain = this.ctx.createGain();
    this.granularMasterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

    // Resonant Sub-Bass Low-Pass Filter
    this.subFilter = this.ctx.createBiquadFilter();
    this.subFilter.type = 'lowpass';
    this.subFilter.frequency.setValueAtTime(240, this.ctx.currentTime);
    this.subFilter.Q.setValueAtTime(1.8, this.ctx.currentTime);

    this.subFilter.connect(this.granularMasterGain);
    this.granularMasterGain.connect(destinationNode);
    this.outputNode = this.granularMasterGain;

    // Generate and cache texture source buffers
    this.sourceBuffers.set('sub_abyss', this.generateSubBassSourceBuffer(this.ctx));
    this.sourceBuffers.set('bamboo_water', this.generateBambooWaterBuffer(this.ctx));
    this.sourceBuffers.set('crystal_shimmer', this.generateCrystalShimmerBuffer(this.ctx));
    this.sourceBuffers.set('forest_canopy', this.generateForestCanopyBuffer(this.ctx));

    this.sourceBuffer = this.sourceBuffers.get(this.currentTexture) || this.generateSubBassSourceBuffer(this.ctx);
  }

  /**
   * Switch active granular texture
   */
  public setTexture(texture: GranularTextureType): void {
    this.currentTexture = texture;
    if (this.sourceBuffers.has(texture)) {
      this.sourceBuffer = this.sourceBuffers.get(texture) || null;
    }
  }

  public getTexture(): GranularTextureType {
    return this.currentTexture;
  }

  /**
   * Procedurally generates an 8-second multi-oscillator sub-bass drone buffer
   * with analog warmth, sub-sine layering, and subtle thermal noise saturation.
   */
  private generateSubBassSourceBuffer(ctx: AudioContext): AudioBuffer {
    const duration = 8.0;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(2, length, sampleRate);

    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);

    // Deep sub harmonic frequencies (F0=43.65Hz, A0=55Hz, C1=65.41Hz, F1=87.31Hz, A1=110Hz)
    const baseFreqs = [43.65, 55.0, 65.41, 87.31, 110.0];

    let lastNoiseL = 0;
    let lastNoiseR = 0;

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;

      let sampleL = 0;
      let sampleR = 0;

      // Layered sine & triangle harmonics with slow phase modulation
      baseFreqs.forEach((freq, idx) => {
        const lfoRate = 0.08 + idx * 0.03;
        const phaseMod = Math.sin(2 * Math.PI * lfoRate * t) * 0.15;
        const weight = 1.0 / (idx + 1);

        const sineL = Math.sin(2 * Math.PI * (freq * (1 + phaseMod)) * t);
        const sineR = Math.sin(2 * Math.PI * (freq * (1 - phaseMod)) * t + (Math.PI / 4));

        sampleL += sineL * weight;
        sampleR += sineR * weight;
      });

      // Filtered thermal brownian noise component
      const whiteL = Math.random() * 2 - 1;
      const whiteR = Math.random() * 2 - 1;
      lastNoiseL = (lastNoiseL + (0.02 * whiteL)) / 1.02;
      lastNoiseR = (lastNoiseR + (0.02 * whiteR)) / 1.02;

      sampleL = (sampleL * 0.65) + (lastNoiseL * 0.35);
      sampleR = (sampleR * 0.65) + (lastNoiseR * 0.35);

      // Nonlinear analog warmth soft clipping (tanh curve)
      left[i] = Math.tanh(sampleL * 1.3);
      right[i] = Math.tanh(sampleR * 1.3);
    }

    return buffer;
  }

  /**
   * Procedural Bamboo & Flowing Spring Water acoustic texture buffer.
   */
  private generateBambooWaterBuffer(ctx: AudioContext): AudioBuffer {
    const duration = 8.0;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(2, length, sampleRate);

    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);

    let waterFilterL = 0;
    let waterFilterR = 0;

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;

      // Water bubbling stochastic noise
      const randL = Math.random() * 2 - 1;
      const randR = Math.random() * 2 - 1;
      const swirlLFO = (Math.sin(2 * Math.PI * 0.4 * t) + 1.2) * 0.5;

      waterFilterL = 0.88 * waterFilterL + 0.12 * randL;
      waterFilterR = 0.88 * waterFilterR + 0.12 * randR;

      let droplet = 0;
      // Periodic gentle resonant bamboo tone (wood resonance at 380Hz / 760Hz)
      if (Math.sin(2 * Math.PI * 0.75 * t) > 0.985) {
        droplet = Math.sin(2 * Math.PI * 380 * t) * Math.exp(-((t % 1.33) * 12));
      }

      left[i] = (waterFilterL * swirlLFO * 0.7 + droplet * 0.3);
      right[i] = (waterFilterR * swirlLFO * 0.7 + droplet * 0.25);
    }

    return buffer;
  }

  /**
   * Procedural Celestial Crystal Shimmer texture buffer (528Hz Solfeggio harmonics).
   */
  private generateCrystalShimmerBuffer(ctx: AudioContext): AudioBuffer {
    const duration = 8.0;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(2, length, sampleRate);

    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);

    const solfeggioFrequencies = [528, 792, 1056, 1584, 2112];

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      let sL = 0;
      let sR = 0;

      solfeggioFrequencies.forEach((f, idx) => {
        const panPhase = idx * 0.4;
        const mod = Math.sin(2 * Math.PI * (0.15 + idx * 0.05) * t);
        const val = Math.sin(2 * Math.PI * f * t) * (0.4 + 0.6 * mod) * (1 / (idx + 1.2));
        sL += val * Math.cos(panPhase);
        sR += val * Math.sin(panPhase);
      });

      // Air shimmer noise layer
      const airNoise = (Math.random() * 2 - 1) * 0.08;
      left[i] = Math.tanh((sL * 0.45 + airNoise) * 1.1);
      right[i] = Math.tanh((sR * 0.45 + airNoise) * 1.1);
    }

    return buffer;
  }

  /**
   * Procedural Forest Canopy Wind & Organic Rustle texture buffer.
   */
  private generateForestCanopyBuffer(ctx: AudioContext): AudioBuffer {
    const duration = 8.0;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(2, length, sampleRate);

    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);

    let b0L = 0, b1L = 0, b2L = 0;
    let b0R = 0, b1R = 0, b2R = 0;

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      const whiteL = Math.random() * 2 - 1;
      const whiteR = Math.random() * 2 - 1;

      // 3-pole organic pink/green tree rustle filter
      b0L = 0.99765 * b0L + whiteL * 0.0990460;
      b1L = 0.96300 * b1L + whiteL * 0.2965164;
      b2L = 0.57000 * b2L + whiteL * 1.0526913;

      b0R = 0.99765 * b0R + whiteR * 0.0990460;
      b1R = 0.96300 * b1R + whiteR * 0.2965164;
      b2R = 0.57000 * b2R + whiteR * 1.0526913;

      const canopySwell = (Math.sin(2 * Math.PI * 0.12 * t) * 0.35 + 0.65);
      left[i] = ((b0L + b1L + b2L) * 0.15) * canopySwell;
      right[i] = ((b0R + b1R + b2R) * 0.15) * canopySwell;
    }

    return buffer;
  }

  /**
   * Starts granular synthesis emission.
   */
  public start(): void {
    if (this.isRunning || !this.ctx || !this.sourceBuffer) return;

    this.isRunning = true;
    this.nextGrainTime = this.ctx.currentTime + 0.05;

    // Smoothly fade in granular master gain
    if (this.granularMasterGain) {
      const now = this.ctx.currentTime;
      this.granularMasterGain.gain.cancelScheduledValues(now);
      this.granularMasterGain.gain.setValueAtTime(0.0001, now);
      this.granularMasterGain.gain.linearRampToValueAtTime(this.volume, now + 1.2);
    }

    this.scheduleGrains();
  }

  /**
   * Pauses granular synthesis emission with smooth fade out.
   */
  public stop(fadeDuration = 1.0): void {
    if (!this.isRunning) return;
    this.isRunning = false;

    if (this.schedulerTimer) {
      clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (this.ctx && this.granularMasterGain) {
      const now = this.ctx.currentTime;
      this.granularMasterGain.gain.cancelScheduledValues(now);
      this.granularMasterGain.gain.setValueAtTime(this.granularMasterGain.gain.value, now);
      this.granularMasterGain.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);
    }
  }

  /**
   * Lookahead Grain Scheduling Loop
   */
  private scheduleGrains = (): void => {
    if (!this.isRunning || !this.ctx || !this.sourceBuffer || !this.subFilter) return;

    const currentTime = this.ctx.currentTime;
    const scheduleUntil = currentTime + this.scheduleAheadTime;

    while (this.nextGrainTime < scheduleUntil) {
      this.spawnGrain(this.nextGrainTime);

      // Interval between grains is inversely proportional to density
      const grainInterval = 1.0 / Math.max(5, this.density);
      // Slight stochastic timing dispersion (±10%) to prevent robotic periodicity
      const timingJitter = (Math.random() * 2 - 1) * 0.1 * grainInterval;
      this.nextGrainTime += Math.max(0.01, grainInterval + timingJitter);
    }

    this.schedulerTimer = setTimeout(this.scheduleGrains, this.lookaheadMs);
  };

  /**
   * Spawns an individual acoustic grain with Hanning envelope and randomized pitch jitter.
   */
  private spawnGrain(grainTime: number): void {
    if (!this.ctx || !this.sourceBuffer || !this.subFilter) return;

    try {
      const source = this.ctx.createBufferSource();
      source.buffer = this.sourceBuffer;

      // Pitch Jitter: randomized playbackRate deviation
      const jitterFactor = (Math.random() * 2 - 1) * this.pitchJitter;
      const playbackRate = Math.max(0.3, Math.min(2.5, 1.0 + jitterFactor));
      source.playbackRate.setValueAtTime(playbackRate, grainTime);

      // Random starting offset in source buffer
      const maxOffset = Math.max(0, this.sourceBuffer.duration - this.grainSize - 0.1);
      const startOffset = Math.random() * maxOffset;

      // Grain Amplitude Envelope Gain Node
      const grainGain = this.ctx.createGain();
      grainGain.gain.setValueAtTime(0.0001, grainTime);
      grainGain.gain.setValueCurveAtTime(this.hanningCurve, grainTime, this.grainSize);

      // Stereo Spatialization per grain (immerses listener in dark sub-bass space)
      const panner = this.ctx.createStereoPanner();
      const panAmount = (Math.random() * 2 - 1) * 0.65;
      panner.pan.setValueAtTime(panAmount, grainTime);

      // Connect pipeline: Source -> GrainGain -> Panner -> SubFilter
      source.connect(grainGain);
      grainGain.connect(panner);
      panner.connect(this.subFilter);

      // Trigger grain playback
      source.start(grainTime, startOffset, this.grainSize);
      source.stop(grainTime + this.grainSize + 0.05);

      // Auto garbage clean-up nodes after grain concludes
      setTimeout(() => {
        try {
          source.disconnect();
          grainGain.disconnect();
          panner.disconnect();
        } catch {
          // Ignore
        }
      }, (this.grainSize + 0.1) * 1000 + (grainTime - this.ctx!.currentTime) * 1000);
    } catch {
      // AudioContext state edge case protection
    }
  }

  /**
   * Parameter Setters
   */
  public setGrainSize(seconds: number): void {
    this.grainSize = Math.max(0.05, Math.min(0.60, seconds));
  }

  public setDensity(grainsPerSec: number): void {
    this.density = Math.max(5, Math.min(60, grainsPerSec));
  }

  public setPitchJitter(jitter: number): void {
    this.pitchJitter = Math.max(0, Math.min(0.5, jitter));
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.granularMasterGain && this.isRunning) {
      const now = this.ctx.currentTime;
      this.granularMasterGain.gain.cancelScheduledValues(now);
      this.granularMasterGain.gain.linearRampToValueAtTime(this.volume, now + 0.1);
    }
  }

  public setFilterCutoff(hz: number): void {
    if (this.ctx && this.subFilter) {
      const now = this.ctx.currentTime;
      this.subFilter.frequency.cancelScheduledValues(now);
      this.subFilter.frequency.linearRampToValueAtTime(Math.max(60, Math.min(1200, hz)), now + 0.2);
    }
  }

  public getParams(): GranularEngineParams {
    return {
      grainSize: this.grainSize,
      density: this.density,
      pitchJitter: this.pitchJitter,
      volume: this.volume,
    };
  }

  public destroy(): void {
    this.stop(0.1);
    if (this.outputNode) {
      try {
        this.outputNode.disconnect();
      } catch {
        // Ignore
      }
    }
  }
}
