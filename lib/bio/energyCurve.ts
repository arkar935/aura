export interface BioSchedule {
  wakeTime: string; // "HH:MM" e.g., "07:00"
  bedTime: string;  // "HH:MM" e.g., "23:00"
}

export interface EnergyPoint {
  minuteOfDay: number; // 0 to 1439
  timeString: string;  // "07:30"
  hour: number;
  minute: number;
  energy: number;      // 0 - 100
  phase: string;
  derivative: number;  // slope (>0 rising, <0 falling)
}

export interface PhaseInfo {
  name: string;
  description: string;
  recommendedMode: 'focus' | 'relax' | 'sleep' | 'flow';
  startMinute: number;
  endMinute: number;
}

export interface RealtimeTelemetry {
  currentMinute: number;
  timeString: string;
  energy: number;          // 0 - 100
  trend: 'Rising' | 'Falling' | 'Stable';
  trendAngle: '↗' | '↘' | '→';
  currentPhase: string;
  currentPhaseDesc: string;
  recommendedMode: 'focus' | 'relax' | 'sleep' | 'flow';
  nextPhaseName: string;
  minutesToNextPhase: number;
  chronotype: string;
  sleepDurationHours: number;
}

// Convert "HH:MM" string to minutes from midnight
export function parseTimeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

// Format minutes from midnight to "HH:MM"
export function formatMinutesToTime(minutes: number): string {
  const totalM = (Math.round(minutes) % 1440 + 1440) % 1440;
  const h = Math.floor(totalM / 60);
  const m = totalM % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

// Calculate the mid-sleep minute
export function calculateMidSleep(wakeMin: number, bedMin: number): number {
  if (bedMin > wakeMin) {
    // Bed at 23:00 (1380), Wake at 07:00 (420). Sleep span = (1440 - 1380) + 420 = 480 mins.
    const sleepDuration = (1440 - bedMin) + wakeMin;
    const mid = (bedMin + sleepDuration / 2) % 1440;
    return mid;
  } else {
    // Bed e.g. 01:00 (60), Wake 09:00 (540). Sleep span = 540 - 60 = 480.
    const sleepDuration = wakeMin - bedMin;
    return (bedMin + sleepDuration / 2) % 1440;
  }
}

/**
 * Mathematical Energy Model combining Circadian (24-hour) and Ultradian (110-minute) harmonic waves
 * Normalized and phase-aligned with personalized Wake & Bed times.
 */
export function calculateMathematicalEnergy(
  minuteOfDay: number,
  wakeMin: number,
  bedMin: number
): { energy: number; derivative: number } {
  // Normalize minuteOfDay to 0..1439
  const m = (minuteOfDay % 1440 + 1440) % 1440;

  // 1. Calculate relative time from wake in minutes (can be negative if before wake)
  let diffFromWake = m - wakeMin;
  if (diffFromWake < -720) diffFromWake += 1440;
  if (diffFromWake > 720) diffFromWake -= 1440;

  // Sleep duration
  let sleepDuration = bedMin > wakeMin ? (1440 - bedMin) + wakeMin : wakeMin - bedMin;
  if (sleepDuration <= 0) sleepDuration = 480; // default 8 hours

  // Is current time in sleep window?
  let isAsleep = false;
  if (bedMin > wakeMin) {
    isAsleep = m >= bedMin || m < wakeMin;
  } else {
    isAsleep = m >= bedMin && m < wakeMin;
  }

  // Mid-sleep time
  const midSleep = calculateMidSleep(wakeMin, bedMin);
  
  // 2. Circadian Master Wave (24h = 1440m period)
  // We want the circadian minimum to occur near mid-sleep (e.g. 03:30)
  // and primary peak around wakeMin + 150m (2.5h after waking).
  const circadianAngle = ((m - midSleep) / 1440) * Math.PI * 2;
  // Base asymmetric cosine: -cos(angle) gives minimum at midSleep (angle=0) and max at midSleep+12h
  // We add second harmonic to shape the natural afternoon dip (~7h after wake) and second wind
  const harmonic1 = -Math.cos(circadianAngle); // min at midSleep, max at midSleep+12h
  const harmonic2 = -0.35 * Math.cos(circadianAngle * 2 + 0.6); // creates afternoon dip & morning ascent boost
  const baseCircadian = 50 + (harmonic1 * 34) + (harmonic2 * 14); // yields ~15 to 90

  // 3. Ultradian Cycle (110 min period = ~1.833 hours)
  // BRAC (Basic Rest-Activity Cycle) discovered by Kleitman
  const ultradianPeriod = 110;
  const ultradianAngle = ((diffFromWake) / ultradianPeriod) * Math.PI * 2;
  const ultradianModulation = isAsleep ? Math.sin(ultradianAngle) * 3 : Math.sin(ultradianAngle) * 7.5;

  // 4. Combine & Clamp
  let rawEnergy = baseCircadian + ultradianModulation;

  // If in sleep window, smoothly pull toward restorative baseline
  if (isAsleep) {
    rawEnergy = Math.min(rawEnergy, 32);
    rawEnergy = Math.max(rawEnergy, 10);
  }

  const energy = Math.round(Math.min(100, Math.max(5, rawEnergy)) * 10) / 10;

  // 5. Numerical derivative (instantaneous rate of change slope)
  const delta = 2; // 2 minutes forward
  const nextCircadianAngle = ((m + delta - midSleep) / 1440) * Math.PI * 2;
  const nextH1 = -Math.cos(nextCircadianAngle);
  const nextH2 = -0.35 * Math.cos(nextCircadianAngle * 2 + 0.6);
  const nextBase = 50 + (nextH1 * 34) + (nextH2 * 14);
  const nextUltra = isAsleep ? Math.sin(((diffFromWake + delta) / ultradianPeriod) * Math.PI * 2) * 3 : Math.sin(((diffFromWake + delta) / ultradianPeriod) * Math.PI * 2) * 7.5;
  const nextRaw = isAsleep ? Math.min(nextBase + nextUltra, 32) : nextBase + nextUltra;
  const derivative = (nextRaw - rawEnergy) / delta;

  return { energy, derivative };
}

/**
 * Determine dynamic biological phase from schedule and current time
 */
export function getBiologicalPhase(
  minuteOfDay: number,
  wakeMin: number,
  bedMin: number
): { name: string; description: string; recommendedMode: 'focus' | 'relax' | 'sleep' | 'flow'; nextPhaseName: string; minutesToNext: number } {
  const m = (minuteOfDay % 1440 + 1440) % 1440;

  // Define dynamic phase anchor offsets from wakeTime (in minutes)
  // Wake = 0
  // Morning Ascent: 0 to +150 (0 to 2.5h)
  // Midday Peak Flow: +150 to +390 (2.5h to 6.5h)
  // Afternoon Dip: +390 to +540 (6.5h to 9h)
  // Second Wind / Flow: +540 to +750 (9h to 12.5h)
  // Twilight Deceleration: +750 to Bed (12.5h to Bed)
  // Nocturnal Restoration: Bed to Wake
  
  // Calculate relative minutes from wake
  const minsSinceWake = (m - wakeMin + 1440) % 1440;
  const minsUntilBed = (bedMin - m + 1440) % 1440;
  const wakeDuration = (bedMin - wakeMin + 1440) % 1440;

  // Check phases in sequential chronological order from wake
  if (minsSinceWake >= 0 && minsSinceWake < 150) {
    const remaining = 150 - minsSinceWake;
    return {
      name: 'Morning Ascent',
      description: 'Rising cortisol & neural activation. Ideal for intentional planning & deep focus.',
      recommendedMode: 'focus',
      nextPhaseName: 'Energy Peak',
      minutesToNext: remaining,
    };
  } else if (minsSinceWake >= 150 && minsSinceWake < 390) {
    const remaining = 390 - minsSinceWake;
    return {
      name: 'Energy Peak',
      description: 'Maximum cognitive bandwidth & working memory capacity. Prime deep work zone.',
      recommendedMode: 'focus',
      nextPhaseName: 'Afternoon Dip',
      minutesToNext: remaining,
    };
  } else if (minsSinceWake >= 390 && minsSinceWake < 510) {
    const remaining = 510 - minsSinceWake;
    return {
      name: 'Afternoon Dip',
      description: 'Natural post-prandial circadian dip. Light cognitive load or restorative soundscape.',
      recommendedMode: 'relax',
      nextPhaseName: 'Secondary Peak Flow',
      minutesToNext: remaining,
    };
  } else if (minsSinceWake >= 510 && minsSinceWake < Math.min(780, wakeDuration - 60)) {
    const nextLimit = Math.min(780, wakeDuration - 60);
    const remaining = nextLimit - minsSinceWake;
    return {
      name: 'Secondary Peak Flow',
      description: 'Second-wind neurochemical rebound. Excellent for creative momentum & fluid output.',
      recommendedMode: 'flow',
      nextPhaseName: 'Twilight Deceleration',
      minutesToNext: remaining,
    };
  } else if (minsSinceWake < wakeDuration) {
    return {
      name: 'Twilight Deceleration',
      description: 'Adenosine accumulation & melatonin onset. Wind down mental arousal for restorative rest.',
      recommendedMode: 'relax',
      nextPhaseName: 'Nocturnal Restoration',
      minutesToNext: minsUntilBed,
    };
  } else {
    // Inside sleep window
    const minsToWake = (wakeMin - m + 1440) % 1440;
    return {
      name: 'Nocturnal Restoration',
      description: 'Cellular repair, memory consolidation, and delta wave regeneration.',
      recommendedMode: 'sleep',
      nextPhaseName: 'Morning Ascent',
      minutesToNext: minsToWake,
    };
  }
}

/**
 * Generate 24-hour curve points (e.g. every 5 or 10 minutes = 144 or 288 data points)
 */
export function generate24HourEnergyCurve(wakeTime: string, bedTime: string, stepMinutes = 8): EnergyPoint[] {
  const wakeMin = parseTimeToMinutes(wakeTime);
  const bedMin = parseTimeToMinutes(bedTime);
  const points: EnergyPoint[] = [];

  for (let m = 0; m < 1440; m += stepMinutes) {
    const { energy, derivative } = calculateMathematicalEnergy(m, wakeMin, bedMin);
    const phase = getBiologicalPhase(m, wakeMin, bedMin);
    const hour = Math.floor(m / 60);
    const minute = m % 60;

    points.push({
      minuteOfDay: m,
      timeString: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
      hour,
      minute,
      energy,
      phase: phase.name,
      derivative,
    });
  }

  return points;
}

/**
 * Compute real-time telemetry snapshot for current timestamp
 */
export function getRealtimeTelemetry(schedule: BioSchedule, customDate?: Date): RealtimeTelemetry {
  const now = customDate || new Date();
  const currentMinute = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const wakeMin = parseTimeToMinutes(schedule.wakeTime);
  const bedMin = parseTimeToMinutes(schedule.bedTime);

  const { energy, derivative } = calculateMathematicalEnergy(currentMinute, wakeMin, bedMin);
  const phaseData = getBiologicalPhase(currentMinute, wakeMin, bedMin);

  let trend: 'Rising' | 'Falling' | 'Stable' = 'Stable';
  let trendAngle: '↗' | '↘' | '→' = '→';

  if (derivative > 0.015) {
    trend = 'Rising';
    trendAngle = '↗';
  } else if (derivative < -0.015) {
    trend = 'Falling';
    trendAngle = '↘';
  }

  // Sleep duration
  const sleepDurationMinutes = bedMin > wakeMin ? (1440 - bedMin) + wakeMin : wakeMin - bedMin;
  const sleepDurationHours = Math.round((sleepDurationMinutes / 60) * 10) / 10;

  // Chronotype based on midSleep
  const midSleep = calculateMidSleep(wakeMin, bedMin);
  let chronotype = 'Third Bird (Balanced)';
  if (midSleep < 210) { // before 03:30 AM
    chronotype = 'Early Lark (Morning Oriented)';
  } else if (midSleep > 300) { // after 05:00 AM
    chronotype = 'Night Owl (Evening Oriented)';
  }

  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');

  return {
    currentMinute,
    timeString: `${hours}:${minutes}`,
    energy,
    trend,
    trendAngle,
    currentPhase: phaseData.name,
    currentPhaseDesc: phaseData.description,
    recommendedMode: phaseData.recommendedMode,
    nextPhaseName: phaseData.nextPhaseName,
    minutesToNextPhase: Math.max(1, Math.round(phaseData.minutesToNext)),
    chronotype,
    sleepDurationHours,
  };
}
