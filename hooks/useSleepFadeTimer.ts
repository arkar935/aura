'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export const SLEEP_FADE_PRESETS = [15, 30, 45, 60, 90] as const;
export type SleepFadeMinutes = (typeof SLEEP_FADE_PRESETS)[number];

/** Last window of the countdown used to ease master volume down before pause. */
const FADE_WINDOW_SEC = 45;

interface SleepFadeArgs {
  isPlaying: boolean;
  masterVolume: number;
  setMasterVolume: (v: number) => void;
  pause: (fadeDuration?: number) => void;
  /** Optional: stop tracker when fade completes. */
  onStopTracker?: () => void;
}

/**
 * Quiet sleep/fade timer — countdown, ease master volume, then pause.
 * No AudioEngine math changes; uses existing volume + pause APIs.
 */
export function useSleepFadeTimer({
  isPlaying,
  masterVolume,
  setMasterVolume,
  pause,
  onStopTracker,
}: SleepFadeArgs) {
  const [activeMinutes, setActiveMinutes] = useState<SleepFadeMinutes | null>(null);
  const [remainingSec, setRemainingSec] = useState(0);
  const [stopTrackerOnEnd, setStopTrackerOnEnd] = useState(true);
  const startVolumeRef = useRef(1);
  const masterVolumeRef = useRef(masterVolume);
  const stopTrackerRef = useRef(stopTrackerOnEnd);
  const onStopTrackerRef = useRef(onStopTracker);
  const pauseRef = useRef(pause);
  const setVolRef = useRef(setMasterVolume);
  const isPlayingRef = useRef(isPlaying);
  const finishingRef = useRef(false);

  useEffect(() => {
    masterVolumeRef.current = masterVolume;
  }, [masterVolume]);
  useEffect(() => {
    stopTrackerRef.current = stopTrackerOnEnd;
  }, [stopTrackerOnEnd]);
  useEffect(() => {
    onStopTrackerRef.current = onStopTracker;
  }, [onStopTracker]);
  useEffect(() => {
    pauseRef.current = pause;
  }, [pause]);
  useEffect(() => {
    setVolRef.current = setMasterVolume;
  }, [setMasterVolume]);
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const cancel = useCallback(() => {
    setActiveMinutes(null);
    setRemainingSec(0);
    finishingRef.current = false;
  }, []);

  const start = useCallback((minutes: SleepFadeMinutes) => {
    startVolumeRef.current = Math.max(0.05, masterVolumeRef.current);
    finishingRef.current = false;
    setActiveMinutes(minutes);
    setRemainingSec(minutes * 60);
  }, []);

  useEffect(() => {
    if (activeMinutes == null) return undefined;

    const id = window.setInterval(() => {
      setRemainingSec(prev => {
        if (prev <= 1) {
          return 0;
        }
        const next = prev - 1;
        if (next <= FADE_WINDOW_SEC && isPlayingRef.current) {
          const t = next / FADE_WINDOW_SEC;
          const eased = startVolumeRef.current * Math.max(0.02, t * t);
          setVolRef.current(Math.min(masterVolumeRef.current, eased));
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [activeMinutes]);

  // Complete when countdown hits zero
  useEffect(() => {
    if (activeMinutes == null || remainingSec > 0 || finishingRef.current) return;
    finishingRef.current = true;
    pauseRef.current(2.4);
    window.setTimeout(() => {
      setVolRef.current(startVolumeRef.current);
    }, 2600);
    if (stopTrackerRef.current) {
      onStopTrackerRef.current?.();
    }
    setActiveMinutes(null);
  }, [activeMinutes, remainingSec]);

  const remainingLabel = (() => {
    if (activeMinutes == null || remainingSec <= 0) return null;
    const m = Math.floor(remainingSec / 60);
    const s = remainingSec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  })();

  return {
    activeMinutes,
    remainingSec,
    remainingLabel,
    isActive: activeMinutes != null && remainingSec > 0,
    stopTrackerOnEnd,
    setStopTrackerOnEnd,
    start,
    cancel,
    presets: SLEEP_FADE_PRESETS,
  };
}
