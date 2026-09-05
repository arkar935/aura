'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { SoundEngineState, SoundscapeMode } from '@/lib/audio/types';
import {
  FocusIntervalConfig,
  FocusIntervalPhase,
  FocusIntervalPreset,
  FocusIntervalState,
  DEFAULT_INTERVAL_CONFIG,
  FOCUS_BINAURAL_PRESETS,
  REST_AMBIENT_PRESETS,
  INTERVAL_RATIO_PRESETS,
} from '@/lib/audio/intervalPresets';
import { useProgressionStore } from '@/lib/progression/store';
import { showLocalNotification } from '@/hooks/useLocalNotify';

interface UseFocusIntervalProps {
  engine: AudioEngine | null;
  soundscapeState: SoundEngineState;
  loadBlueprint: (state: Partial<SoundEngineState>) => void;
  setSoundscapeMode: (mode: SoundscapeMode) => void;
  playAudio: () => Promise<void>;
}

export function useFocusInterval({
  engine,
  soundscapeState,
  loadBlueprint,
  setSoundscapeMode,
  playAudio,
}: UseFocusIntervalProps) {
  const [config, setConfig] = useState<FocusIntervalConfig>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('aura_focus_interval_config');
        if (saved) return { ...DEFAULT_INTERVAL_CONFIG, ...JSON.parse(saved) };
      } catch {
        // Fallback to default
      }
    }
    return DEFAULT_INTERVAL_CONFIG;
  });

  const [intervalState, setIntervalState] = useState<FocusIntervalState>({
    isActive: false,
    currentPhase: 'work',
    secondsRemaining: DEFAULT_INTERVAL_CONFIG.workMinutes * 60,
    totalPhaseSeconds: DEFAULT_INTERVAL_CONFIG.workMinutes * 60,
    completedCycles: 0,
    isRunning: false,
    isPaused: false,
  });

  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [transitionBanner, setTransitionBanner] = useState<{
    text: string;
    subtext: string;
    phase: FocusIntervalPhase;
  } | null>(null);

  const addSession = useProgressionStore(state => state.addSession);

  // Active presets lookup
  const currentFocusPreset = useMemo<FocusIntervalPreset>(() => {
    return FOCUS_BINAURAL_PRESETS.find(p => p.id === config.focusPresetId) || FOCUS_BINAURAL_PRESETS[0];
  }, [config.focusPresetId]);

  const currentRestPreset = useMemo<FocusIntervalPreset>(() => {
    return REST_AMBIENT_PRESETS.find(p => p.id === config.restPresetId) || REST_AMBIENT_PRESETS[0];
  }, [config.restPresetId]);

  const activePreset = intervalState.currentPhase === 'work' ? currentFocusPreset : currentRestPreset;

  // Persist config
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('aura_focus_interval_config', JSON.stringify(config));
      } catch {
        // Ignore storage errors
      }
    }
  }, [config]);

  // Keep references to avoid stale interval closures
  const stateRef = useRef(intervalState);
  const configRef = useRef(config);
  const engineRef = useRef(engine);
  const focusPresetRef = useRef(currentFocusPreset);
  const restPresetRef = useRef(currentRestPreset);

  useEffect(() => {
    stateRef.current = intervalState;
  }, [intervalState]);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    engineRef.current = engine;
  }, [engine]);

  useEffect(() => {
    focusPresetRef.current = currentFocusPreset;
  }, [currentFocusPreset]);

  useEffect(() => {
    restPresetRef.current = currentRestPreset;
  }, [currentRestPreset]);

  // Apply a preset to the underlying AudioEngine
  const applyPreset = useCallback((preset: FocusIntervalPreset) => {
    const eng = engineRef.current;
    if (!eng) return;

    eng.setMode(preset.mode);
    eng.setBinauralCarrierFreq(preset.carrierFreq);
    eng.setBinauralBeatFreq(preset.beatFreq);
    eng.setNoiseType(preset.noiseType);
    if (preset.filterCutoff) {
      eng.setFilterCutoff(preset.filterCutoff);
    }
    eng.setSpatialDrift(preset.spatialDrift);

    if (preset.ambientNatureEnabled !== undefined) {
      eng.setAmbientNature(preset.ambientNatureEnabled);
      if (preset.ambientNatureVolume !== undefined) {
        eng.setAmbientNatureVolume(preset.ambientNatureVolume);
      }
    }

    if (preset.granularVolume !== undefined && preset.mode === 'abyss') {
      eng.setGranularVolume(preset.granularVolume);
    }

    loadBlueprint({
      mode: preset.mode,
      binauralCarrierFreq: preset.carrierFreq,
      binauralBeatFreq: preset.beatFreq,
      noiseType: preset.noiseType,
      filterCutoff: preset.filterCutoff,
      spatialDrift: preset.spatialDrift,
      ambientNatureEnabled: preset.ambientNatureEnabled,
      ambientNatureVolume: preset.ambientNatureVolume,
      granularVolume: preset.granularVolume,
    });
  }, [loadBlueprint]);

  // Trigger acoustic chime
  const playChime = useCallback((style: 'zen_rin' | 'burmese_kyeezee' | 'temple_bell' = 'zen_rin') => {
    if (!configRef.current.chimeOnTransition) return;
    const eng = engineRef.current;
    if (eng) {
      eng.playStepTransitionChime(style);
    }
  }, []);

  // Dismiss toast banner after duration
  const showBanner = useCallback((text: string, subtext: string, phase: FocusIntervalPhase) => {
    setTransitionBanner({ text, subtext, phase });
    setTimeout(() => {
      setTransitionBanner(prev => (prev?.text === text ? null : prev));
    }, 5500);
  }, []);

  // Transition to next phase
  const transitionToPhase = useCallback((targetPhase: FocusIntervalPhase, isAuto = false) => {
    const curConfig = configRef.current;
    const curState = stateRef.current;

    if (targetPhase === 'rest') {
      // Finished a Work interval
      playChime(curConfig.chimeStyle);
      const restSec = curConfig.restMinutes * 60;

      applyPreset(restPresetRef.current);

      setIntervalState(prev => ({
        ...prev,
        currentPhase: 'rest',
        secondsRemaining: restSec,
        totalPhaseSeconds: restSec,
      }));

      showBanner(
        `Focus Interval Complete (${curConfig.workMinutes}m)`,
        `Transitioned to ${restPresetRef.current.name} · Ambient Rest for ${curConfig.restMinutes}m`,
        'rest'
      );
      showLocalNotification(
        'Aura · interval',
        `Focus ${curConfig.workMinutes}m complete · rest ${curConfig.restMinutes}m`,
        'aura-focus-interval'
      );

      // Record to progression store
      try {
        addSession(curConfig.workMinutes, 'focus-interval', 'Focus interval completed');
      } catch {
        // Progression store fallback
      }
    } else {
      // Finished a Rest interval (completes 1 full cycle)
      const nextCycle = curState.completedCycles + 1;

      // Check if target cycles reached
      if (curConfig.targetCycles > 0 && nextCycle >= curConfig.targetCycles && isAuto) {
        // Complete full session!
        if (engineRef.current) {
          engineRef.current.playCompletionChime();
        }

        setIntervalState(prev => ({
          ...prev,
          isActive: false,
          isRunning: false,
          isPaused: false,
          completedCycles: nextCycle,
          currentPhase: 'work',
          secondsRemaining: curConfig.workMinutes * 60,
          totalPhaseSeconds: curConfig.workMinutes * 60,
        }));

        showBanner(
          `All ${curConfig.targetCycles} Focus Intervals Complete!`,
          `Great work. Enjoy continued open ambient synthesis.`,
          'work'
        );
        showLocalNotification(
          'Aura · intervals complete',
          `All ${curConfig.targetCycles} focus intervals finished.`,
          'aura-focus-interval-done'
        );
        return;
      }

      // Transition back to Focus
      playChime('burmese_kyeezee');
      const workSec = curConfig.workMinutes * 60;

      applyPreset(focusPresetRef.current);

      setIntervalState(prev => ({
        ...prev,
        currentPhase: 'work',
        completedCycles: nextCycle,
        secondsRemaining: workSec,
        totalPhaseSeconds: workSec,
      }));

      showBanner(
        `Rest Complete · Commencing Focus Cycle ${nextCycle + 1}`,
        `Engaging ${focusPresetRef.current.name} (${focusPresetRef.current.entrainmentLabel}) for ${curConfig.workMinutes}m`,
        'work'
      );
    }
  }, [addSession, applyPreset, playChime, showBanner]);

  // Main Interval Countdown Tick
  useEffect(() => {
    if (!intervalState.isActive || !intervalState.isRunning || intervalState.isPaused) {
      return;
    }

    const intervalId = setInterval(() => {
      setIntervalState(prev => {
        if (prev.secondsRemaining <= 1) {
          // Time to switch!
          const nextPhase: FocusIntervalPhase = prev.currentPhase === 'work' ? 'rest' : 'work';
          // Trigger phase switch asynchronously outside set state
          setTimeout(() => {
            transitionToPhase(nextPhase, true);
          }, 0);

          return { ...prev, secondsRemaining: 0 };
        }
        return { ...prev, secondsRemaining: prev.secondsRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [intervalState.isActive, intervalState.isRunning, intervalState.isPaused, transitionToPhase]);

  // Actions
  const startInterval = useCallback(async () => {
    const curConfig = configRef.current;
    const workSec = curConfig.workMinutes * 60;

    // Apply the initial focus preset immediately
    applyPreset(focusPresetRef.current);

    if (!soundscapeState.isPlaying) {
      await playAudio();
    }

    playChime(curConfig.chimeStyle);

    setIntervalState({
      isActive: true,
      currentPhase: 'work',
      secondsRemaining: workSec,
      totalPhaseSeconds: workSec,
      completedCycles: 0,
      isRunning: true,
      isPaused: false,
    });

    showBanner(
      `Focus Interval Started (${curConfig.workMinutes}m / ${curConfig.restMinutes}m)`,
      `Synchronized to ${focusPresetRef.current.name} (${focusPresetRef.current.entrainmentLabel})`,
      'work'
    );
  }, [applyPreset, playAudio, playChime, showBanner, soundscapeState.isPlaying]);

  const pauseInterval = useCallback(() => {
    setIntervalState(prev => ({ ...prev, isRunning: false, isPaused: true }));
  }, []);

  const resumeInterval = useCallback(async () => {
    if (!soundscapeState.isPlaying) {
      await playAudio();
    }
    setIntervalState(prev => ({ ...prev, isRunning: true, isPaused: false }));
  }, [playAudio, soundscapeState.isPlaying]);

  const toggleIntervalPlay = useCallback(async () => {
    if (!intervalState.isActive) {
      await startInterval();
    } else if (intervalState.isRunning) {
      pauseInterval();
    } else {
      await resumeInterval();
    }
  }, [intervalState.isActive, intervalState.isRunning, pauseInterval, resumeInterval, startInterval]);

  const skipPhase = useCallback(() => {
    if (!intervalState.isActive) return;
    const nextPhase: FocusIntervalPhase = intervalState.currentPhase === 'work' ? 'rest' : 'work';
    transitionToPhase(nextPhase, false);
  }, [intervalState.currentPhase, intervalState.isActive, transitionToPhase]);

  const resetCurrentPhase = useCallback(() => {
    const curConfig = configRef.current;
    const totalSec = intervalState.currentPhase === 'work'
      ? curConfig.workMinutes * 60
      : curConfig.restMinutes * 60;

    setIntervalState(prev => ({
      ...prev,
      secondsRemaining: totalSec,
      totalPhaseSeconds: totalSec,
    }));
  }, [intervalState.currentPhase]);

  const stopInterval = useCallback(() => {
    setIntervalState(prev => ({
      ...prev,
      isActive: false,
      isRunning: false,
      isPaused: false,
      secondsRemaining: config.workMinutes * 60,
      totalPhaseSeconds: config.workMinutes * 60,
    }));
  }, [config.workMinutes]);

  const setRatioPreset = useCallback((workMin: number, restMin: number) => {
    setConfig(prev => ({
      ...prev,
      workMinutes: workMin,
      restMinutes: restMin,
    }));

    if (!intervalState.isActive || !intervalState.isRunning) {
      setIntervalState(prev => ({
        ...prev,
        currentPhase: 'work',
        secondsRemaining: workMin * 60,
        totalPhaseSeconds: workMin * 60,
      }));
    }
  }, [intervalState.isActive, intervalState.isRunning]);

  const updateConfig = useCallback((newConfig: Partial<FocusIntervalConfig>) => {
    setConfig(prev => {
      const updated = { ...prev, ...newConfig };
      // If work/rest changed and not running, refresh remaining
      if (!intervalState.isActive || !intervalState.isRunning) {
        if (newConfig.workMinutes) {
          setIntervalState(s => ({
            ...s,
            secondsRemaining: newConfig.workMinutes! * 60,
            totalPhaseSeconds: newConfig.workMinutes! * 60,
          }));
        }
      }
      return updated;
    });
  }, [intervalState.isActive, intervalState.isRunning]);

  return {
    config,
    intervalState,
    isConfigModalOpen,
    transitionBanner,
    currentFocusPreset,
    currentRestPreset,
    activePreset,
    focusPresets: FOCUS_BINAURAL_PRESETS,
    restPresets: REST_AMBIENT_PRESETS,
    ratioPresets: INTERVAL_RATIO_PRESETS,
    setIsConfigModalOpen,
    startInterval,
    pauseInterval,
    resumeInterval,
    toggleIntervalPlay,
    skipPhase,
    resetCurrentPhase,
    stopInterval,
    setRatioPreset,
    updateConfig,
    dismissBanner: () => setTransitionBanner(null),
  };
}
