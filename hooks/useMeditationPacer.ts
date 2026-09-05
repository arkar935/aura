'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { MEDITATION_MODULES } from '@/lib/meditation/modules';
import {
  MeditationModule,
  MeditationStep,
  MeditationViewMode,
} from '@/lib/meditation/types';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { SoundscapeMode } from '@/lib/audio/types';
import { useProgressionStore } from '@/lib/progression/store';

export type BreathingPace = 'slow' | 'natural' | 'open' | 'noting';
export type BreathingPhase = 'inhale' | 'hold' | 'exhale' | 'rest';

export const BREATHING_PACE_DURATIONS: Record<BreathingPace, Record<BreathingPhase, number>> = {
  slow: { inhale: 5000, hold: 3000, exhale: 5000, rest: 2000 },
  noting: { inhale: 3500, hold: 1000, exhale: 3500, rest: 1000 },
  natural: { inhale: 4000, hold: 2000, exhale: 4000, rest: 1000 },
  open: { inhale: 4000, hold: 2000, exhale: 4000, rest: 2000 },
};

interface UseMeditationPacerProps {
  engine: AudioEngine | null;
  currentSoundscapeMode: SoundscapeMode;
  setSoundscapeMode: (mode: SoundscapeMode) => void;
  playAudio: () => Promise<void>;
}

export function useMeditationPacer({
  engine,
  currentSoundscapeMode: _currentSoundscapeMode,
  setSoundscapeMode,
  playAudio,
}: UseMeditationPacerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<MeditationViewMode>('practice');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('module-breath');
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [stepSecondsRemaining, setStepSecondsRemaining] = useState<number>(60);
  const [totalSessionSeconds, setTotalSessionSeconds] = useState<number>(0);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);
  const [soundChimesEnabled, setSoundChimesEnabled] = useState<boolean>(true);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('inhale');
  const [targetSessionMinutes, setTargetSessionMinutes] = useState<number | null>(5);
  const [hasBegun, setHasBegun] = useState(false);

  // Find active module
  const currentModule = useMemo<MeditationModule>(() => {
    const found = MEDITATION_MODULES.find(m => m.id === selectedModuleId);
    return found || MEDITATION_MODULES[0];
  }, [selectedModuleId]);

  // Current Step
  const currentStep = useMemo<MeditationStep>(() => {
    return currentModule.practiceSteps[currentStepIndex] || currentModule.practiceSteps[0];
  }, [currentModule, currentStepIndex]);

  const stepDuration = currentStep.durationSeconds || 60;
  const totalSteps = currentModule.practiceSteps.length;
  const isLastStep = currentStepIndex === totalSteps - 1;
  const isFirstStep = currentStepIndex === 0;

  // Refs to track latest state for intervals without stale closures
  const isPausedRef = useRef(isPaused);
  const autoAdvanceRef = useRef(autoAdvance);
  const soundEnabledRef = useRef(soundChimesEnabled);
  const engineRef = useRef(engine);
  const currentModuleRef = useRef(currentModule);
  const stepDurationRef = useRef(stepDuration);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    autoAdvanceRef.current = autoAdvance;
  }, [autoAdvance]);

  useEffect(() => {
    soundEnabledRef.current = soundChimesEnabled;
  }, [soundChimesEnabled]);

  useEffect(() => {
    engineRef.current = engine;
  }, [engine]);

  useEffect(() => {
    currentModuleRef.current = currentModule;
  }, [currentModule]);

  useEffect(() => {
    stepDurationRef.current = stepDuration;
  }, [stepDuration]);

  // Handle Drone Ducking based on View Mode
  useEffect(() => {
    if (!isOpen || !engine) return;
    if (viewMode === 'study') {
      // Duck drone by 30% during reading / study mode
      engine.setDroneDucked(true, 0.70);
    } else {
      // Normal practice immersion
      engine.setDroneDucked(false);
    }
  }, [viewMode, isOpen, engine]);

  // Breathing guide cycle during practice
  useEffect(() => {
    if (!isOpen || viewMode !== 'practice' || isPaused) return;

    let timerId: NodeJS.Timeout;
    const pace = currentStep.breathingPace;
    const durations = BREATHING_PACE_DURATIONS[pace];

    const cycle = () => {
      setBreathingPhase('inhale');
      timerId = setTimeout(() => {
        setBreathingPhase('hold');
        timerId = setTimeout(() => {
          setBreathingPhase('exhale');
          timerId = setTimeout(() => {
            setBreathingPhase('rest');
            timerId = setTimeout(cycle, durations.rest);
          }, durations.exhale);
        }, durations.hold);
      }, durations.inhale);
    };

    cycle();
    return () => clearTimeout(timerId);
  }, [isOpen, viewMode, isPaused, currentStep.breathingPace]);

  // Sound chime trigger helper
  const playStepChime = useCallback((style?: 'zen_rin' | 'burmese_kyeezee' | 'temple_bell') => {
    if (soundEnabledRef.current && engineRef.current) {
      const chimeStyle = style || currentModuleRef.current.chimeStyle || 'zen_rin';
      engineRef.current.playStepTransitionChime(chimeStyle);
    }
  }, []);

  // Next Step Handler
  const goToNextStep = useCallback(() => {
    if (currentStepIndex < totalSteps - 1) {
      const nextIdx = currentStepIndex + 1;
      const nextStep = currentModule.practiceSteps[nextIdx];
      setCurrentStepIndex(nextIdx);
      setStepSecondsRemaining(nextStep?.durationSeconds || 60);
      playStepChime();
    } else {
      // Completed last step
      if (soundEnabledRef.current && engineRef.current) {
        engineRef.current.playCompletionChime();
      }
      setIsPaused(true);
      // Record completed session to Bodhi tree progression
      const elapsedMins = Math.max(1, Math.round(totalSessionSeconds / 60));
      useProgressionStore.getState().addSession(elapsedMins, currentModuleRef.current.id);
    }
  }, [currentStepIndex, totalSteps, currentModule.practiceSteps, totalSessionSeconds, playStepChime]);

  // Previous Step Handler
  const goToPrevStep = useCallback(() => {
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      const prevStep = currentModule.practiceSteps[prevIdx];
      setCurrentStepIndex(prevIdx);
      setStepSecondsRemaining(prevStep?.durationSeconds || 60);
      playStepChime();
    }
  }, [currentStepIndex, currentModule.practiceSteps, playStepChime]);

  // Go directly to a step
  const goToStep = useCallback((index: number) => {
    if (index >= 0 && index < totalSteps) {
      const targetStep = currentModule.practiceSteps[index];
      setCurrentStepIndex(index);
      setStepSecondsRemaining(targetStep?.durationSeconds || 60);
      playStepChime();
    }
  }, [totalSteps, currentModule.practiceSteps, playStepChime]);

  // Select Module
  const selectModule = useCallback((moduleId: string) => {
    setSelectedModuleId(moduleId);
    setCurrentStepIndex(0);
    const mod = MEDITATION_MODULES.find(m => m.id === moduleId);
    if (mod) {
      setStepSecondsRemaining(mod.practiceSteps[0]?.durationSeconds || 60);
    }
    setTotalSessionSeconds(0);
  }, []);

  // Main countdown tick effect
  useEffect(() => {
    if (!isOpen || viewMode !== 'practice' || isPaused) return;

    const interval = setInterval(() => {
      setTotalSessionSeconds(prev => {
        const next = prev + 1;
        // Check if target session timer reached
        if (targetSessionMinutes && next === targetSessionMinutes * 60) {
          if (soundEnabledRef.current && engineRef.current) {
            engineRef.current.playCompletionChime();
          }
        }
        return next;
      });

      setStepSecondsRemaining(prev => {
        if (prev <= 1) {
          // Step complete! Check auto-advance
          if (autoAdvanceRef.current) {
            goToNextStep();
          }
          return stepDurationRef.current;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, viewMode, isPaused, targetSessionMinutes, goToNextStep]);

  // Start / Open Session
  const openSession = useCallback(async (
    moduleId?: string,
    initialMode: MeditationViewMode = 'practice',
    options?: { targetSessionMinutes?: number | null }
  ) => {
    if (moduleId) {
      setSelectedModuleId(moduleId);
    }
    const targetModule = MEDITATION_MODULES.find(m => m.id === (moduleId || selectedModuleId)) || MEDITATION_MODULES[0];
    setCurrentStepIndex(0);
    setStepSecondsRemaining(targetModule.practiceSteps[0]?.durationSeconds || 60);
    setViewMode(initialMode);
    setIsPaused(true);
    setHasBegun(false);
    const minutes =
      options && 'targetSessionMinutes' in options
        ? options.targetSessionMinutes ?? 5
        : 5;
    setTargetSessionMinutes(minutes);
    setIsOpen(true);

    if (initialMode === 'study') {
      return;
    }
  }, [selectedModuleId]);

  const beginSit = useCallback(async () => {
    // Keep any restored / user-chosen session length; default only if unset
    setTargetSessionMinutes(prev => (prev == null ? 5 : prev));
    setHasBegun(true);
    setIsPaused(false);
    setSoundscapeMode('relax');
    await playAudio();
    if (engineRef.current && soundEnabledRef.current) {
      engineRef.current.playStepTransitionChime(currentModuleRef.current.chimeStyle);
    }
  }, [setSoundscapeMode, playAudio]);

  // Close Session
  const closeSession = useCallback(() => {
    setIsOpen(false);
    setIsPaused(true);
    setHasBegun(false);
    if (engineRef.current) {
      engineRef.current.setDroneDucked(false);
    }
  }, []);

  // Toggle Pause
  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  // Toggle Auto-Advance
  const toggleAutoAdvance = useCallback(() => {
    setAutoAdvance(prev => !prev);
  }, []);

  // Toggle Sound Chimes
  const toggleSoundChimes = useCallback(() => {
    setSoundChimesEnabled(prev => !prev);
  }, []);

  return {
    isOpen,
    viewMode,
    selectedModuleId,
    currentModule,
    currentStep,
    currentStepIndex,
    totalSteps,
    isFirstStep,
    isLastStep,
    isPaused,
    stepDuration,
    stepSecondsRemaining,
    totalSessionSeconds,
    autoAdvance,
    soundChimesEnabled,
    breathingPhase,
    breathingDurations: BREATHING_PACE_DURATIONS[currentStep.breathingPace],
    breathingPace: currentStep.breathingPace,
    phaseDurationMs: BREATHING_PACE_DURATIONS[currentStep.breathingPace][breathingPhase],
    targetSessionMinutes,
    setTargetSessionMinutes,
    hasBegun,
    beginSit,
    modules: MEDITATION_MODULES,
    openSession,
    closeSession,
    setViewMode,
    selectModule,
    goToNextStep,
    goToPrevStep,
    goToStep,
    togglePause,
    toggleAutoAdvance,
    toggleSoundChimes,
    playStepChime,
  };
}
