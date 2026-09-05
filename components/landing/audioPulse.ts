/**
 * Trigger organic harmonic and procedural audition pulses using standard Web Audio API.
 * Synthesizes pure mathematical tones, solfeggio resonators, and mode auditions with zero asset downloads.
 */

export function playHarmonicPulse(freq = 432, duration = 2.8) {
  if (typeof window === 'undefined') return;

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    // Master Gain for smooth decay envelope
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.28, now + 0.04);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Fundamental Sine (e.g. 432 Hz / Concert Pitch)
    const oscFund = ctx.createOscillator();
    oscFund.type = 'sine';
    oscFund.frequency.setValueAtTime(freq, now);

    // Octave Harmonic (freq * 2)
    const oscOct = ctx.createOscillator();
    oscOct.type = 'sine';
    oscOct.frequency.setValueAtTime(freq * 2, now);
    const octGain = ctx.createGain();
    octGain.gain.value = 0.25;

    // Sub-Bass Anchor (freq / 4)
    const oscSub = ctx.createOscillator();
    oscSub.type = 'sine';
    oscSub.frequency.setValueAtTime(freq / 4, now);
    const subGain = ctx.createGain();
    subGain.gain.value = 0.4;

    // Connect oscillators to gains
    oscFund.connect(masterGain);
    oscOct.connect(octGain);
    octGain.connect(masterGain);
    oscSub.connect(subGain);
    subGain.connect(masterGain);

    masterGain.connect(ctx.destination);

    // Start & Stop
    oscFund.start(now);
    oscOct.start(now);
    oscSub.start(now);

    oscFund.stop(now + duration + 0.1);
    oscOct.stop(now + duration + 0.1);
    oscSub.stop(now + duration + 0.1);

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, (duration + 0.3) * 1000);
  } catch (err) {
    console.warn('AudioContext playback error:', err);
  }
}

/**
 * Play a resonant Solfeggio bell with crystalline overtones
 */
export function playSolfeggioTone(freq: number, duration = 3.5) {
  if (typeof window === 'undefined') return;

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.24, now + 0.03);
    master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    master.connect(ctx.destination);

    // Fundamental
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.connect(master);

    // Golden Ratio overtone
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 1.618, now);
    const g2 = ctx.createGain();
    g2.gain.value = 0.18;
    osc2.connect(g2);
    g2.connect(master);

    // Sub octave warmth
    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 0.5, now);
    const g3 = ctx.createGain();
    g3.gain.value = 0.3;
    osc3.connect(g3);
    g3.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    osc1.stop(now + duration);
    osc2.stop(now + duration);
    osc3.stop(now + duration);

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, (duration + 0.5) * 1000);
  } catch (err) {
    console.warn('Solfeggio tone error:', err);
  }
}

/**
 * Play a procedural 3.5s micro-audition for any soundscape mode
 */
export function playModeAudition(mode: 'focus' | 'relax' | 'sleep' | 'flow' | 'abyss' | 'rain' | 'wind' | 'forest' | 'tide') {
  if (typeof window === 'undefined') return;

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const duration = 3.6;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.3, now + 0.15);
    master.gain.setValueAtTime(0.3, now + duration - 0.6);
    master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    master.connect(ctx.destination);

    const modeConfigs = {
      focus: { carrier: 180, beat: 14.0, drone: [146.83, 220, 293.66], filter: 480 },
      relax: { carrier: 140, beat: 8.5, drone: [110, 164.81, 220], filter: 340 },
      sleep: { carrier: 104, beat: 2.5, drone: [65.41, 98, 130.81], filter: 210 },
      flow: { carrier: 196, beat: 18.5, drone: [174.61, 261.63, 329.63], filter: 620 },
      abyss: { carrier: 55, beat: 1.8, drone: [43.65, 65.41, 73.42], filter: 180 },
      rain: { carrier: 118, beat: 0.8, drone: [98, 146.83, 196], filter: 780 },
      wind: { carrier: 156, beat: 3.2, drone: [130.81, 196, 261.63], filter: 1680 },
      forest: { carrier: 132, beat: 5.0, drone: [98, 146.83, 196], filter: 640 },
      tide: { carrier: 86, beat: 0.22, drone: [65.41, 98, 130.81], filter: 210 },
    };

    const cfg = modeConfigs[mode];

    // Stereo Panner / Binaural Carrier left and right
    const pannerL = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const pannerR = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pannerL) pannerL.pan.value = -0.9;
    if (pannerR) pannerR.pan.value = 0.9;

    const oscL = ctx.createOscillator();
    oscL.type = 'sine';
    oscL.frequency.setValueAtTime(cfg.carrier, now);

    const oscR = ctx.createOscillator();
    oscR.type = 'sine';
    oscR.frequency.setValueAtTime(cfg.carrier + cfg.beat, now);

    const binauralGain = ctx.createGain();
    binauralGain.gain.value = 0.35;

    if (pannerL && pannerR) {
      oscL.connect(pannerL);
      pannerL.connect(binauralGain);
      oscR.connect(pannerR);
      pannerR.connect(binauralGain);
    } else {
      oscL.connect(binauralGain);
      oscR.connect(binauralGain);
    }
    binauralGain.connect(master);

    // Harmonic Chord voicing
    const chordGain = ctx.createGain();
    chordGain.gain.value = 0.22;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cfg.filter, now);
    chordGain.connect(filter);
    filter.connect(master);

    const chordOscs = cfg.drone.map(freq => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(chordGain);
      return osc;
    });

    oscL.start(now);
    oscR.start(now);
    chordOscs.forEach(o => o.start(now));

    oscL.stop(now + duration);
    oscR.stop(now + duration);
    chordOscs.forEach(o => o.stop(now + duration));

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, (duration + 0.4) * 1000);
  } catch (err) {
    console.warn('Mode audition error:', err);
  }
}
