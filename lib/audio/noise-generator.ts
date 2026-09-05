/**
 * Procedural Noise Buffers using pure browser mathematical synthesis.
 * No external MP3/WAV audio assets.
 */

export function createWhiteNoiseBuffer(ctx: AudioContext, durationSeconds: number = 5): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);
  
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  return buffer;
}

/**
 * Pink Noise (1/f) using Paul Kellet's filtered algorithm.
 * Balanced 3dB/octave roll-off.
 */
export function createPinkNoiseBuffer(ctx: AudioContext, durationSeconds: number = 6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  }
  return buffer;
}

/**
 * Brown Noise (1/f^2 - Brownian / Red Noise)
 * Deep warm rumble with 6dB/octave roll-off.
 */
export function createBrownNoiseBuffer(ctx: AudioContext, durationSeconds: number = 6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Leaky integrator to prevent DC drift
      lastOut = (lastOut * 0.97) + (white * 0.05);
      data[i] = lastOut * 3.5;
    }
  }
  return buffer;
}

/**
 * Procedural Rain Texture Buffer
 * Generates continuous soft ambient rain with Poisson micro-droplets.
 */
export function createRainNoiseBuffer(ctx: AudioContext, durationSeconds: number = 6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let b0 = 0, b1 = 0, b2 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // High-frequency patter
      b0 = 0.85 * b0 + white * 0.15;
      b1 = 0.65 * b1 + white * 0.35;
      b2 = 0.45 * b2 + white * 0.55;

      let sample = (b0 + b1 + b2) * 0.18;
      
      // Random raindrop impact impulses
      if (Math.random() < 0.0008) {
        sample += (Math.random() * 0.6 + 0.2) * (Math.random() > 0.5 ? 1 : -1);
      }
      data[i] = sample;
    }
  }
  return buffer;
}

/**
 * Procedural Wind Texture Buffer
 * Slow modulated air movement.
 */
export function createWindNoiseBuffer(ctx: AudioContext, durationSeconds: number = 8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let low = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      low = 0.99 * low + white * 0.01;
      
      // Slow swell envelope
      const t = i / sampleRate;
      const swell = Math.sin(t * 0.7 + channel) * 0.3 + 0.7;
      
      data[i] = low * 4.0 * swell;
    }
  }
  return buffer;
}

/**
 * Procedural Ambient Nature Layer Buffer:
 * Synthesizes subtle insect stridulation (crickets & evening cicadas)
 * organically blended with gentle atmospheric wind swells and leaf rustles.
 */
export function createAmbientNatureBuffer(ctx: AudioContext, durationSeconds: number = 8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  // Filter state registers for wind breeze
  let windLowL = 0;
  let windLowR = 0;
  let windMidL = 0;
  let windMidR = 0;

  for (let i = 0; i < bufferSize; i++) {
    const t = i / sampleRate;

    // --- 1. Organic Wind Swells & Air Movement ---
    const whiteL = Math.random() * 2 - 1;
    const whiteR = Math.random() * 2 - 1;

    // Multi-stage lowpass and mid-band filter (breeze acoustic resonance)
    windLowL = 0.982 * windLowL + whiteL * 0.018;
    windLowR = 0.982 * windLowR + whiteR * 0.018;

    windMidL = 0.94 * windMidL + whiteL * 0.06;
    windMidR = 0.94 * windMidR + whiteR * 0.06;

    // Dual-speed sinusoidal wind swell modulation with stereo phase shift
    const swellL = Math.sin(2 * Math.PI * 0.12 * t) * 0.35 + Math.sin(2 * Math.PI * 0.045 * t + 0.5) * 0.25 + 0.55;
    const swellR = Math.sin(2 * Math.PI * 0.10 * t + 1.1) * 0.35 + Math.sin(2 * Math.PI * 0.055 * t + 2.2) * 0.25 + 0.55;

    const windSampleL = (windLowL * 2.8 + windMidL * 0.7) * Math.max(0.12, swellL);
    const windSampleR = (windLowR * 2.8 + windMidR * 0.7) * Math.max(0.12, swellR);

    // --- 2. Subtle Insect Sounds (Crickets & Cicadas Stridulation) ---
    // Multi-tone high-frequency harmonic carrier (4.5 kHz, 4.9 kHz, 5.3 kHz)
    const insectCarrier1 = Math.sin(2 * Math.PI * 4650 * t);
    const insectCarrier2 = Math.sin(2 * Math.PI * 5250 * t + (Math.PI / 4));
    const insectCarrier3 = Math.sin(2 * Math.PI * 4200 * t + 1.2);

    // Fast stridulation wing-rub pulse rate (~22 Hz rhythm)
    const stridulationPulse = Math.max(0, Math.sin(2 * Math.PI * 22 * t)) ** 3;

    // Macro rhythmic cycles (cricket colony bursts with organic pauses)
    const macroColonyA = Math.max(0, Math.sin(2 * Math.PI * 0.35 * t)); // ~2.8s cycle
    const macroColonyB = Math.max(0, Math.sin(2 * Math.PI * 0.22 * t + 1.8)); // ~4.5s cycle

    // Subtle natural friction noise
    const frictionNoiseL = (Math.random() * 2 - 1) * 0.08;
    const frictionNoiseR = (Math.random() * 2 - 1) * 0.08;

    // Discrete spatial chirp voices
    const insectVoiceL = (insectCarrier1 * 0.6 + insectCarrier3 * 0.4 + frictionNoiseL) * stridulationPulse * macroColonyA * 0.24;
    const insectVoiceR = (insectCarrier2 * 0.65 + insectCarrier3 * 0.35 + frictionNoiseR) * stridulationPulse * macroColonyB * 0.24;

    // Soft organic blend into master stereo channels (tanh soft saturation)
    left[i] = Math.tanh(windSampleL * 0.75 + insectVoiceL * 0.85);
    right[i] = Math.tanh(windSampleR * 0.75 + insectVoiceR * 0.85);
  }

  return buffer;
}

/**
 * Soft shoreline swell: pink/brown blend with a very slow amplitude LFO.
 * Used as the Tide mode bed — not a sample download.
 */
export function createTideNoiseBuffer(ctx: AudioContext, durationSeconds: number = 8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let brown = 0;
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      brown = (brown * 0.97) + (white * 0.05);

      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;

      const t = i / sampleRate;
      const swell = 0.55 + 0.45 * Math.sin(t * 0.18 + channel * 0.7);
      data[i] = (brown * 2.2 + pink * 0.7) * swell;
    }
  }
  return buffer;
}

/**
 * Quiet ember crackle: sparse filtered pops over a warm brown bed.
 * Used as the Ember mode bed — not a sample download.
 */
export function createEmberNoiseBuffer(ctx: AudioContext, durationSeconds: number = 8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(2, bufferSize, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let brown = 0;
    let crackleEnv = 0;
    let nextPop = Math.floor(Math.random() * sampleRate * 0.4);

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      brown = (brown * 0.985) + (white * 0.03);

      if (i >= nextPop) {
        crackleEnv = 0.55 + Math.random() * 0.45;
        nextPop = i + Math.floor(sampleRate * (0.08 + Math.random() * 0.55));
      }
      crackleEnv *= 0.992;
      const pop = white * crackleEnv * crackleEnv * 0.55;
      const t = i / sampleRate;
      const glow = 0.72 + 0.28 * Math.sin(t * 0.31 + channel * 1.1);
      data[i] = (brown * 1.8 + pop) * glow;
    }
  }
  return buffer;
}
