'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { SoundscapeMode, WeatherTextureType } from '@/lib/audio/types';
import {
  loadStudioPrefs,
  saveStudioPrefs,
  sortModesWithFavorites,
} from '@/lib/session/studioPrefs';

interface AdaptiveArgs {
  enabled: boolean;
  recommendedMode: SoundscapeMode;
  energy: number;
  weatherTexture: WeatherTextureType;
  currentMode: SoundscapeMode;
  isPlaying: boolean;
  /** True after user manually picks a mode — cools auto-switch for a while. */
  userModeStamp: number;
  setMode: (mode: SoundscapeMode) => void;
  setFilterCutoff: (hz: number) => void;
  setNoiseVolume: (vol: number) => void;
  currentFilterCutoff: number;
  currentNoiseVolume: number;
}

function weatherNudge(mode: SoundscapeMode, weather: WeatherTextureType): SoundscapeMode {
  if (weather === 'rain' && (mode === 'focus' || mode === 'flow' || mode === 'forest')) return 'rain';
  if (weather === 'thunder' && (mode === 'relax' || mode === 'sleep' || mode === 'tide')) return 'wind';
  return mode;
}

/**
 * Quiet adaptive bias from day-cycle / energy curve (+ weather texture).
 * No medical claims — just a soft listening suggestion.
 */
export function useAdaptiveSoundscape(args: AdaptiveArgs) {
  const {
    enabled,
    recommendedMode,
    energy,
    weatherTexture,
    currentMode,
    isPlaying,
    userModeStamp,
    setMode,
    setFilterCutoff,
    setNoiseVolume,
    currentFilterCutoff,
    currentNoiseVolume,
  } = args;

  const lastAppliedMode = useRef<SoundscapeMode | null>(null);
  const lastBiasAt = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const now = Date.now();
    // Respect recent manual mode picks (~8 min)
    if (now - userModeStamp < 8 * 60 * 1000) return;

    const suggested = weatherNudge(recommendedMode, weatherTexture);
    if (suggested === currentMode) {
      lastAppliedMode.current = suggested;
      return;
    }

    // Soft mode shift when idle, or rare nudge while playing if far from suggestion
    const idleOk = !isPlaying;
    const playingOk =
      isPlaying &&
      lastAppliedMode.current !== suggested &&
      now - (lastBiasAt.current || 0) > 12 * 60 * 1000;

    if (idleOk || playingOk) {
      setMode(suggested);
      lastAppliedMode.current = suggested;
      lastBiasAt.current = now;
    }
  }, [
    enabled,
    recommendedMode,
    weatherTexture,
    currentMode,
    isPlaying,
    userModeStamp,
    setMode,
  ]);

  // Light mix bias from energy curve (filter / noise) — subtle, non-medical
  useEffect(() => {
    if (!enabled) return;
    const now = Date.now();
    if (now - lastBiasAt.current < 45_000) return;
    lastBiasAt.current = now;

    // Higher energy → slightly brighter filter; lower → warmer
    const targetCutoff = Math.round(
      Math.max(160, Math.min(2800, currentFilterCutoff * 0.92 + (energy / 100) * 900))
    );
    let noiseTarget = currentNoiseVolume;
    if (weatherTexture === 'rain') noiseTarget = Math.min(0.62, currentNoiseVolume + 0.02);
    if (weatherTexture === 'thunder') noiseTarget = Math.min(0.58, currentNoiseVolume + 0.015);
    if (energy < 30) noiseTarget = Math.min(0.55, noiseTarget + 0.01);

    if (Math.abs(targetCutoff - currentFilterCutoff) > 40) {
      setFilterCutoff(targetCutoff);
    }
    if (Math.abs(noiseTarget - currentNoiseVolume) > 0.015) {
      setNoiseVolume(Math.max(0.12, Math.min(0.7, noiseTarget)));
    }
  }, [
    enabled,
    energy,
    weatherTexture,
    currentFilterCutoff,
    currentNoiseVolume,
    setFilterCutoff,
    setNoiseVolume,
  ]);
}

export function useStudioAdaptiveToggle() {
  const [adaptiveEnabled, setAdaptiveEnabledState] = useState(() => loadStudioPrefs().adaptiveEnabled);
  const [spatialFieldWidth, setSpatialFieldWidthState] = useState(
    () => loadStudioPrefs().spatialFieldWidth
  );
  const [favoriteModes, setFavoriteModesState] = useState<SoundscapeMode[]>(
    () => loadStudioPrefs().favoriteModes
  );

  const setAdaptiveEnabled = useCallback((on: boolean) => {
    setAdaptiveEnabledState(on);
    const prefs = loadStudioPrefs();
    saveStudioPrefs({ ...prefs, adaptiveEnabled: on });
  }, []);

  const setSpatialFieldWidth = useCallback((w: number) => {
    const clamped = Math.max(0, Math.min(1, w));
    setSpatialFieldWidthState(clamped);
    const prefs = loadStudioPrefs();
    saveStudioPrefs({ ...prefs, spatialFieldWidth: clamped });
  }, []);

  const toggleAdaptive = useCallback(() => {
    setAdaptiveEnabled(!adaptiveEnabled);
  }, [adaptiveEnabled, setAdaptiveEnabled]);

  const toggleFavoriteMode = useCallback((mode: SoundscapeMode) => {
    setFavoriteModesState(prev => {
      const next = prev.includes(mode) ? prev.filter(m => m !== mode) : [...prev, mode];
      const prefs = loadStudioPrefs();
      saveStudioPrefs({ ...prefs, favoriteModes: next });
      return next;
    });
  }, []);

  const orderedModes = sortModesWithFavorites(favoriteModes);

  return {
    adaptiveEnabled,
    setAdaptiveEnabled,
    toggleAdaptive,
    spatialFieldWidth,
    setSpatialFieldWidth,
    favoriteModes,
    toggleFavoriteMode,
    orderedModes,
  };
}
