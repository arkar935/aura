'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import {
  reviveSilentKeepAlive,
  startSilentKeepAlive,
  stopSilentKeepAlive,
} from '@/lib/audio/silentKeepAlive';
import {
  disposeStreamOutput,
  reviveStreamOutput,
  startStreamOutput,
  stopStreamOutput,
} from '@/lib/audio/streamOutput';
import { MODE_PRESETS } from '@/lib/audio/presets';
import {
  BioSchedule,
  CircadianData,
  EntrainmentType,
  GranularTextureType,
  NoiseType,
  SoundEngineState,
  SoundscapeMode,
  TimerState,
  VisualizerMode,
} from '@/lib/audio/types';
import { getRealtimeTelemetry, RealtimeTelemetry } from '@/lib/bio/energyCurve';

const DEFAULT_SCHEDULE: BioSchedule = {
  wakeTime: '07:00',
  bedTime: '23:00',
};

function getInitialSchedule(): BioSchedule {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('aura_bio_schedule');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
  }
  return DEFAULT_SCHEDULE;
}

export function useSoundscapeEngine() {
  const [bioSchedule, setBioSchedule] = useState<BioSchedule>(getInitialSchedule);
  const [currentTime, setCurrentTime] = useState<Date>(() => new Date());

  const saveBioSchedule = useCallback((newSchedule: BioSchedule) => {
    setBioSchedule(newSchedule);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('aura_bio_schedule', JSON.stringify(newSchedule));
      } catch {
        // Ignore
      }
    }
  }, []);

  // Update real-time clock every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const [engine] = useState<AudioEngine | null>(() => {
    if (typeof window !== 'undefined') {
      return new AudioEngine();
    }
    return null;
  });

  // Sound Engine State
  const [state, setState] = useState<SoundEngineState>({
    isPlaying: false,
    isMuted: false,
    masterVolume: 0.8,
    mode: 'focus',
    entrainmentType: 'binaural',
    binauralVolume: 0.35,
    binauralCarrierFreq: 180,
    binauralBeatFreq: 14.0,
    noiseVolume: 0.35,
    noiseType: 'brown',
    droneVolume: 0.45,
    harmonicResonance: 1.5,
    filterCutoff: 480,
    granularTexture: 'sub_abyss',
    granularVolume: 0.55,
    granularGrainSize: 0.22,
    granularDensity: 28,
    granularPitchJitter: 0.15,
    spatialDrift: true,
    spatialFieldWidth: 0.5,
    ambientNatureEnabled: false,
    ambientNatureVolume: 0.35,
    isRecording: false,
    recordingSeconds: 0,
    breathingGuide: false,
    breathingPhase: 'inhale',
    isDucked: false,
    effectiveMasterVolume: 0.8,
  });

  // Recording State & Timer
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  useEffect(() => {
    if (!isRecording) return;
    const interval = setInterval(() => {
      setRecordingSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRecording]);

  // Web Speech API Vocal Guidance Ducking State (40% volume reduction over 1.0s CSS/DSP transition)
  const [isDucked, setIsDucked] = useState<boolean>(false);
  const [isSpeechActive, setIsSpeechActive] = useState<boolean>(false);

  // Visualizer Mode
  const [visualizerMode, setVisualizerMode] = useState<VisualizerMode>('lissajous');

  // Session Timer State
  const [timer, setTimer] = useState<TimerState>({
    durationMinutes: 0,
    secondsRemaining: 0,
    isRunning: false,
    isPaused: false,
    totalSeconds: 0,
  });

  // Bio Modals
  const [isBioSettingsOpen, setIsBioSettingsOpen] = useState(false);
  const [isEnergyGraphVisible, setIsEnergyGraphVisible] = useState(false);

  // Compute live real-time telemetry from math model
  const telemetry = useMemo<RealtimeTelemetry>(() => {
    return getRealtimeTelemetry(bioSchedule, currentTime);
  }, [bioSchedule, currentTime]);

  // Circadian Rhythm mapped to telemetry
  const circadian = useMemo<CircadianData>(() => {
    return {
      timeString: telemetry.timeString,
      phaseName: telemetry.currentPhase,
      phaseDescription: telemetry.currentPhaseDesc,
      recommendedMode: telemetry.recommendedMode,
      energyLevel: telemetry.trend === 'Rising' ? 'Rising' : telemetry.energy > 75 ? 'Peak' : telemetry.energy < 30 ? 'Restorative' : 'Winding Down',
    };
  }, [telemetry]);

  // Is UI in Fullscreen
  const [isFullscreen, setIsFullscreen] = useState(false);
  // Is Sound Mixer Drawer Open
  const [isMixerOpen, setIsMixerOpen] = useState(false);
  // Is Hotkey modal open
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  // Clean up engine on unmount
  useEffect(() => {
    return () => {
      stopSilentKeepAlive();
      stopStreamOutput();
      disposeStreamOutput();
      engine?.destroy();
    };
  }, [engine]);

  // Breathing guide oscillator loop (4s inhale - 4s hold - 4s exhale - 2s rest)
  useEffect(() => {
    if (!state.breathingGuide) return;

    let timeoutId: NodeJS.Timeout;
    const cycle = () => {
      setState(prev => {
        if (prev.breathingAudioCue && prev.isPlaying && engine) {
          engine.playBreathingCue('inhale');
        }
        return { ...prev, breathingPhase: 'inhale' };
      });

      timeoutId = setTimeout(() => {
        setState(prev => ({ ...prev, breathingPhase: 'hold' }));
        timeoutId = setTimeout(() => {
          setState(prev => {
            if (prev.breathingAudioCue && prev.isPlaying && engine) {
              engine.playBreathingCue('exhale');
            }
            return { ...prev, breathingPhase: 'exhale' };
          });

          timeoutId = setTimeout(() => {
            setState(prev => ({ ...prev, breathingPhase: 'rest' }));
            timeoutId = setTimeout(cycle, 2000);
          }, 4000);
        }, 4000);
      }, 4000);
    };

    cycle();
    return () => clearTimeout(timeoutId);
  }, [state.breathingGuide, engine]);

  // Timer Tick & Fade-out Logic
  useEffect(() => {
    if (!timer.isRunning || timer.isPaused || timer.durationMinutes === 0) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev.secondsRemaining <= 1) {
          // Timer finished!
          clearInterval(interval);
          if (engine) {
            stopSilentKeepAlive();
            stopStreamOutput();
            engine.pause(5.0); // 5-second fade out
            setTimeout(() => {
              engine.playCompletionChime();
            }, 5200);
          }
          setState(s => ({ ...s, isPlaying: false }));
          return { ...prev, isRunning: false, secondsRemaining: 0 };
        }
        return { ...prev, secondsRemaining: prev.secondsRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer.isRunning, timer.isPaused, timer.durationMinutes, engine]);

  // Actions
  const play = useCallback(async () => {
    if (!engine) return;
    // iOS: kick MediaElements in the same user gesture, before awaits.
    // 1) silent keep-alive (media category / Media Session hedge)
    // 2) ensure graph sync, then stream output if iOS (real speakers path)
    startSilentKeepAlive();
    try {
      engine.ensureGraph();
      if (engine.usesMediaElementOutput()) {
        const stream = engine.getOutputStream();
        if (stream) startStreamOutput(stream);
      }
      await engine.play();
    } catch (err) {
      stopSilentKeepAlive();
      stopStreamOutput();
      throw err;
    }
    setState(prev => ({ ...prev, isPlaying: true }));
    if (timer.isPaused) {
      setTimer(prev => ({ ...prev, isPaused: false }));
    } else if (timer.durationMinutes > 0 && !timer.isRunning) {
      setTimer(prev => ({
        ...prev,
        isRunning: true,
        isPaused: false,
        secondsRemaining: prev.totalSeconds > 0 ? prev.totalSeconds : prev.durationMinutes * 60,
        totalSeconds: prev.durationMinutes * 60,
      }));
    }
  }, [engine, timer.durationMinutes, timer.isPaused, timer.isRunning]);

  const pause = useCallback((fadeDuration = 1.2) => {
    if (!engine) return;
    stopSilentKeepAlive();
    stopStreamOutput();
    engine.pause(fadeDuration);
    setState(prev => ({ ...prev, isPlaying: false }));
    if (timer.isRunning) {
      setTimer(prev => ({ ...prev, isPaused: true }));
    }
  }, [engine, timer.isRunning]);

  const togglePlay = useCallback(async () => {
    if (!engine) return;

    if (state.isPlaying) {
      pause(1.2);
    } else {
      await play();
    }
  }, [engine, state.isPlaying, play, pause]);

  const setMode = useCallback((mode: SoundscapeMode) => {
    const preset = MODE_PRESETS[mode];
    if (engine) {
      engine.setMode(mode);
    }
    setState(prev => ({
      ...prev,
      mode,
      binauralCarrierFreq: preset.carrierFreq,
      binauralBeatFreq: preset.beatFreq,
      noiseType: preset.noiseType,
      noiseVolume: preset.noiseVolume,
      droneVolume: preset.droneVolume,
      binauralVolume: preset.binauralVolume,
      filterCutoff: preset.filterCutoff,
      granularTexture: preset.granularTexture
        ?? (mode === 'forest'
          ? 'forest_canopy'
          : mode === 'glass'
            ? 'crystal_shimmer'
            : mode === 'abyss'
              ? 'sub_abyss'
              : prev.granularTexture),
    }));
  }, [engine]);

  const setMasterVolume = useCallback((vol: number) => {
    engine?.setMasterVolume(vol);
    setState(prev => ({
      ...prev,
      masterVolume: vol,
      effectiveMasterVolume: prev.isDucked ? vol * 0.60 : vol,
    }));
  }, [engine]);

  // Master Gain dynamic ducking (40% drop over 1.0s transition for vocal clarity)
  const setMasterDucked = useCallback((ducked: boolean, factor: number = 0.60, duration: number = 1.0) => {
    setIsDucked(ducked);
    if (engine) {
      engine.setMasterDucked(ducked, factor, duration);
    }
    setState(prev => ({
      ...prev,
      isDucked: ducked,
      effectiveMasterVolume: ducked ? prev.masterVolume * factor : prev.masterVolume,
    }));
  }, [engine]);

  // Web Speech API Vocal Guidance Ducking Sync (Drops master gain by 40% over 1s when active)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const checkSpeechActivity = () => {
      const isSpeaking = window.speechSynthesis.speaking;
      setIsSpeechActive(isSpeaking);
      setIsDucked(prevDucked => {
        if (prevDucked !== isSpeaking) {
          if (engine) {
            // Drops gain by 40% (factor = 0.60) smoothly over 1.0 second linear ramp
            engine.setMasterDucked(isSpeaking, 0.60, 1.0);
          }
          setState(prev => ({
            ...prev,
            isDucked: isSpeaking,
            effectiveMasterVolume: isSpeaking ? prev.masterVolume * 0.60 : prev.masterVolume,
          }));
          return isSpeaking;
        }
        return prevDucked;
      });
    };

    const interval = setInterval(checkSpeechActivity, 100);
    return () => clearInterval(interval);
  }, [engine]);

  const toggleMute = useCallback(() => {
    setState(prev => {
      const nextMute = !prev.isMuted;
      engine?.setMuted(nextMute);
      return { ...prev, isMuted: nextMute };
    });
  }, [engine]);

  const setBinauralVolume = useCallback((vol: number) => {
    engine?.setBinauralLevel(vol);
    setState(prev => ({ ...prev, binauralVolume: vol }));
  }, [engine]);

  const setBinauralBeatFreq = useCallback((freq: number) => {
    engine?.setBinauralBeatFreq(freq);
    setState(prev => ({ ...prev, binauralBeatFreq: freq }));
  }, [engine]);

  const setBinauralCarrierFreq = useCallback((freq: number) => {
    engine?.setBinauralCarrierFreq(freq);
    setState(prev => ({ ...prev, binauralCarrierFreq: freq }));
  }, [engine]);

  const setEntrainmentType = useCallback((type: EntrainmentType) => {
    engine?.setEntrainmentType(type);
    setState(prev => ({ ...prev, entrainmentType: type }));
  }, [engine]);

  const setGranularTexture = useCallback((texture: GranularTextureType) => {
    engine?.setGranularTexture(texture);
    setState(prev => ({ ...prev, granularTexture: texture }));
  }, [engine]);

  const startRecording = useCallback(() => {
    if (!engine) return false;
    const ok = engine.startRecording();
    if (ok) {
      setRecordingSeconds(0);
      setIsRecording(true);
      setState(prev => ({ ...prev, isRecording: true, recordingSeconds: 0 }));
    }
    return ok;
  }, [engine]);

  const stopRecording = useCallback(async () => {
    if (!engine) return null;
    const blob = await engine.stopRecording();
    setIsRecording(false);
    setRecordingSeconds(0);
    setState(prev => ({ ...prev, isRecording: false, recordingSeconds: 0 }));
    return blob;
  }, [engine]);

  const downloadMix = useCallback((blob: Blob, filename?: string) => {
    if (!engine) return;
    engine.downloadMix(blob, filename);
  }, [engine]);

  const setNoiseVolume = useCallback((vol: number) => {
    engine?.setNoiseLevel(vol);
    setState(prev => ({ ...prev, noiseVolume: vol }));
  }, [engine]);

  const setNoiseType = useCallback((type: NoiseType) => {
    engine?.setNoiseType(type);
    setState(prev => ({ ...prev, noiseType: type }));
  }, [engine]);

  const setDroneVolume = useCallback((vol: number) => {
    engine?.setDroneLevel(vol);
    setState(prev => ({ ...prev, droneVolume: vol }));
  }, [engine]);

  const setFilterCutoff = useCallback((hz: number) => {
    engine?.setFilterCutoff(hz);
    setState(prev => ({ ...prev, filterCutoff: hz }));
  }, [engine]);

  const setGranularVolume = useCallback((vol: number) => {
    engine?.setGranularVolume(vol);
    setState(prev => ({ ...prev, granularVolume: vol }));
  }, [engine]);

  const setGranularGrainSize = useCallback((seconds: number) => {
    engine?.setGranularGrainSize(seconds);
    setState(prev => ({ ...prev, granularGrainSize: seconds }));
  }, [engine]);

  const setGranularDensity = useCallback((density: number) => {
    engine?.setGranularDensity(density);
    setState(prev => ({ ...prev, granularDensity: density }));
  }, [engine]);

  const setGranularPitchJitter = useCallback((jitter: number) => {
    engine?.setGranularPitchJitter(jitter);
    setState(prev => ({ ...prev, granularPitchJitter: jitter }));
  }, [engine]);

  const setSpatialDrift = useCallback((enabled: boolean) => {
    engine?.setSpatialDrift(enabled);
    setState(prev => ({ ...prev, spatialDrift: enabled }));
  }, [engine]);

  const toggleSpatialDrift = useCallback(() => {
    setState(prev => {
      const next = !(prev.spatialDrift ?? true);
      engine?.setSpatialDrift(next);
      return { ...prev, spatialDrift: next };
    });
  }, [engine]);

  const setSpatialFieldWidth = useCallback((width: number) => {
    const w = Math.max(0, Math.min(1, width));
    engine?.setSpatialFieldWidth(w);
    setState(prev => ({ ...prev, spatialFieldWidth: w }));
  }, [engine]);

  const setAmbientNature = useCallback((enabled: boolean) => {
    engine?.setAmbientNature(enabled);
    setState(prev => ({ ...prev, ambientNatureEnabled: enabled }));
  }, [engine]);

  const toggleAmbientNature = useCallback(() => {
    setState(prev => {
      const next = !(prev.ambientNatureEnabled ?? false);
      engine?.setAmbientNature(next);
      return { ...prev, ambientNatureEnabled: next };
    });
  }, [engine]);

  const setAmbientNatureVolume = useCallback((vol: number) => {
    engine?.setAmbientNatureVolume(vol);
    setState(prev => ({ ...prev, ambientNatureVolume: vol }));
  }, [engine]);

  const toggleBreathingGuide = useCallback(() => {
    setState(prev => ({ ...prev, breathingGuide: !prev.breathingGuide }));
  }, []);

  const toggleBreathingAudioCue = useCallback(() => {
    setState(prev => ({ ...prev, breathingAudioCue: !prev.breathingAudioCue }));
  }, []);

  const loadBlueprint = useCallback((partialState: Partial<SoundEngineState>) => {
    if (partialState.mode) {
      engine?.setMode(partialState.mode);
    }
    if (typeof partialState.binauralVolume === 'number') engine?.setBinauralLevel(partialState.binauralVolume);
    if (typeof partialState.binauralCarrierFreq === 'number') engine?.setBinauralCarrierFreq(partialState.binauralCarrierFreq);
    if (typeof partialState.binauralBeatFreq === 'number') engine?.setBinauralBeatFreq(partialState.binauralBeatFreq);
    if (partialState.noiseType) engine?.setNoiseType(partialState.noiseType);
    if (typeof partialState.noiseVolume === 'number') engine?.setNoiseLevel(partialState.noiseVolume);
    if (typeof partialState.filterCutoff === 'number') engine?.setFilterCutoff(partialState.filterCutoff);
    if (typeof partialState.droneVolume === 'number') engine?.setDroneLevel(partialState.droneVolume);
    if (typeof partialState.granularVolume === 'number') engine?.setGranularVolume(partialState.granularVolume);
    if (typeof partialState.spatialDrift === 'boolean') engine?.setSpatialDrift(partialState.spatialDrift);
    if (typeof partialState.spatialFieldWidth === 'number') engine?.setSpatialFieldWidth(partialState.spatialFieldWidth);
    if (typeof partialState.ambientNatureEnabled === 'boolean') engine?.setAmbientNature(partialState.ambientNatureEnabled);
    if (typeof partialState.ambientNatureVolume === 'number') engine?.setAmbientNatureVolume(partialState.ambientNatureVolume);

    setState(prev => ({
      ...prev,
      ...partialState,
    }));
  }, [engine]);

  const setTimerPreset = useCallback((minutes: number) => {
    if (minutes === 0) {
      setTimer({
        durationMinutes: 0,
        secondsRemaining: 0,
        isRunning: false,
        isPaused: false,
        totalSeconds: 0,
      });
    } else {
      const totalSec = minutes * 60;
      setTimer({
        durationMinutes: minutes,
        secondsRemaining: totalSec,
        isRunning: state.isPlaying,
        isPaused: !state.isPlaying,
        totalSeconds: totalSec,
      });
    }
  }, [state.isPlaying]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  }, []);

  // iOS / standalone PWA: never pause/suspend the graph on visibilitychange,
  // pagehide, freeze, or blur — that kills background Web Audio on app-switch.
  // Resume AudioContext + revive silent keep-alive + stream MediaElement when allowed.
  // Honest limit: Safari may still hard-suspend the AudioContext (and thus the
  // MediaStreamDestination feed) while fully backgrounded; see README.
  useEffect(() => {
    if (!engine) return;

    const resumeIfNeeded = async () => {
      if (!state.isPlaying) return;
      reviveSilentKeepAlive();
      reviveStreamOutput();
      const ctx = engine.getAudioContext();
      if (!ctx || ctx.state !== 'suspended') return;
      try {
        await ctx.resume();
      } catch {
        // Browser refused — user may need another gesture
      }
    };

    const onVisibility = () => {
      // Do not pause when hidden (app switch / lock). Only resume when visible.
      if (document.visibilityState === 'visible') {
        void resumeIfNeeded();
      }
    };
    const onPageShow = () => {
      void resumeIfNeeded();
    };
    const onResume = () => {
      void resumeIfNeeded();
    };
    // freeze: Page Lifecycle — do not stop audio; revive on resume.
    const onFreeze = () => {
      // intentionally no-op (no pause / no suspend)
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pageshow', onPageShow);
    document.addEventListener('resume', onResume);
    document.addEventListener('freeze', onFreeze);

    const ctx = engine.getAudioContext();
    const onStateChange = () => {
      // After phone calls / Siri / app-switch, iOS often leaves ctx suspended.
      if (state.isPlaying && ctx?.state === 'suspended') {
        void resumeIfNeeded();
      }
    };
    ctx?.addEventListener('statechange', onStateChange);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pageshow', onPageShow);
      document.removeEventListener('resume', onResume);
      document.removeEventListener('freeze', onFreeze);
      ctx?.removeEventListener('statechange', onStateChange);
    };
  }, [engine, state.isPlaying]);

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'Digit1':
          setMode('focus');
          break;
        case 'Digit2':
          setMode('relax');
          break;
        case 'Digit3':
          setMode('sleep');
          break;
        case 'Digit4':
          setMode('flow');
          break;
        case 'Digit5':
          setMode('abyss');
          break;
        case 'Digit6':
          setMode('rain');
          break;
        case 'Digit7':
          setMode('wind');
          break;
        case 'Digit8':
          setMode('forest');
          break;
        case 'Digit9':
          setMode('tide');
          break;
        case 'Digit0':
          if (e.shiftKey) {
            setMode('ember');
          } else {
            setMode('glass');
          }
          break;
        case 'KeyM':
          toggleMute();
          break;
        case 'KeyF':
          toggleFullscreen();
          break;
        case 'KeyX':
          setIsMixerOpen(prev => !prev);
          break;
        case 'KeyV':
          // Cycle visualizer mode
          setVisualizerMode(prev => {
            if (prev === 'bodhi_tree') return 'lissajous';
            if (prev === 'lissajous') return 'harmonic_rings';
            if (prev === 'harmonic_rings') return 'particle_flow';
            if (prev === 'particle_flow') return 'nebula_pulse';
            return 'bodhi_tree';
          });
          break;
        case 'KeyT':
          // Directly toggle 3D Bodhi Tree
          setVisualizerMode(prev => prev === 'bodhi_tree' ? 'lissajous' : 'bodhi_tree');
          break;
        case 'KeyB':
          setIsEnergyGraphVisible(prev => !prev);
          break;
        case 'KeyE':
          setIsBioSettingsOpen(prev => !prev);
          break;
        case 'Slash':
          if (e.shiftKey) {
            setIsShortcutsOpen(prev => !prev);
          }
          break;
        case 'Escape':
          setIsMixerOpen(false);
          setIsShortcutsOpen(false);
          setIsBioSettingsOpen(false);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, setMode, toggleMute, toggleFullscreen]);

  return {
    engine,
    state,
    timer,
    circadian,
    bioSchedule,
    saveBioSchedule,
    telemetry,
    currentTime,
    isBioSettingsOpen,
    setIsBioSettingsOpen,
    isEnergyGraphVisible,
    setIsEnergyGraphVisible,
    visualizerMode,
    isFullscreen,
    isMixerOpen,
    isShortcutsOpen,
    setVisualizerMode,
    setIsMixerOpen,
    setIsShortcutsOpen,
    play,
    pause,
    togglePlay,
    setMode,
    setMasterVolume,
    toggleMute,
    setBinauralVolume,
    setBinauralBeatFreq,
    setBinauralCarrierFreq,
    setEntrainmentType,
    setGranularTexture,
    isRecording,
    recordingSeconds,
    startRecording,
    stopRecording,
    downloadMix,
    setNoiseVolume,
    setNoiseType,
    setDroneVolume,
    setFilterCutoff,
    setGranularVolume,
    setGranularGrainSize,
    setGranularDensity,
    setGranularPitchJitter,
    setSpatialDrift,
    toggleSpatialDrift,
    setSpatialFieldWidth,
    setAmbientNature,
    toggleAmbientNature,
    setAmbientNatureVolume,
    toggleBreathingGuide,
    toggleBreathingAudioCue,
    loadBlueprint,
    setTimerPreset,
    toggleFullscreen,
    // Web Speech API Vocal Ducking
    isDucked,
    isSpeechActive,
    effectiveMasterVolume: isDucked ? state.masterVolume * 0.60 : state.masterVolume,
    duckingFactor: 0.60,
    duckingDuration: 1.0,
    duckingTransitionClass: 'transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]',
    duckingTransitionStyle: {
      transition: 'all 1000ms cubic-bezier(0.16, 1, 0.3, 1)',
    } as React.CSSProperties,
    setMasterDucked,
  };
}
