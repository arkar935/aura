'use client';

import React, { useEffect, useState, useCallback, useMemo, useRef, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSoundscapeEngine } from '@/hooks/useSoundscapeEngine';
import { useMeditationPacer } from '@/hooks/useMeditationPacer';
import { useFocusInterval } from '@/hooks/useFocusInterval';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useTheme } from '@/lib/theme/ThemeContext';
import { MeditationOverlay } from '@/components/meditation/MeditationOverlay';
import { GenerativeCanvas } from '@/components/visualizer/GenerativeCanvas';
import { TreeVisualizer } from '@/components/visualizer/TreeVisualizer';
import { ModeSwitcher } from '@/components/controls/ModeSwitcher';
import { SessionTimer } from '@/components/controls/SessionTimer';
import { AudioMixerDrawer } from '@/components/controls/AudioMixerDrawer';
import { PresenceHud } from '@/components/controls/PresenceHud';
import { ShortcutsModal } from '@/components/controls/ShortcutsModal';
import { FocusIntervalModal } from '@/components/controls/FocusIntervalModal';
import { TimeTrackerPanel, TimeTrackerChip } from '@/components/tracker/TimeTrackerPanel';
import { useTimeTracker } from '@/hooks/useTimeTracker';
import { formatElapsed, TrackerLane } from '@/lib/tracker/store';
import { EnergyCurveGraph } from '@/components/bio/EnergyCurveGraph';
import { CircadianSettingsModal } from '@/components/bio/CircadianSettingsModal';
import { SessionAnalyticsModal } from '@/components/analytics/SessionAnalyticsModal';
import { SOUNDSCAPE_MODES, WeatherTextureType } from '@/lib/audio/types';
import { fadeTransition, overlayTransition } from '@/lib/motion';
import { PlayingDot } from '@/components/ui/PlayingDot';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import {
  Play,
  Pause,
  Sliders,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Command,
  Heart,
  Eye,
  Activity,
  Zap,
  Compass,
  TreeDeciduous,
  Languages,
  Sun,
  Moon,
  CloudRain,
  CloudLightning,
  Cloud,
  BarChart3,
  Repeat,
  Coffee,
  Menu,
  X,
  Layers,
  Plus,
  Timer,
  Hourglass,
} from 'lucide-react';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import { isIosDevice } from '@/lib/audio/iosDetect';
import { useWakeLock } from '@/hooks/useWakeLock';
import { useMediaSession } from '@/hooks/useMediaSession';
import {
  formatContinueLabel,
  getLastSession,
  lastSessionMixToState,
  scheduleSaveLastSession,
} from '@/lib/session/lastSession';
import { readMixFromLocation } from '@/lib/session/mixShare';
import { readSceneFromLocation, copySceneShareLink } from '@/lib/session/sceneShare';
import {
  useAdaptiveSoundscape,
  useStudioAdaptiveToggle,
} from '@/hooks/useAdaptiveSoundscape';
import { useSleepFadeTimer, SLEEP_FADE_PRESETS } from '@/hooks/useSleepFadeTimer';
import { useGestureStudio } from '@/hooks/useGestureStudio';

const NOISE_LABELS: Record<string, { en: string; my: string }> = {
  brown: { en: 'Deep', my: 'နက်ရှိုင်း' },
  pink: { en: 'Soft', my: 'နူးညံ့' },
  rain: { en: 'Rain', my: 'မိုးသံ' },
  wind: { en: 'Wind', my: 'လေသံ' },
  tide: { en: 'Tide', my: 'ဒီရေ' },
  ember: { en: 'Ember', my: 'မီးသွေး' },
  white: { en: 'Bright', my: 'ကြည်လင်' },
};

interface SoundscapeAppProps {
  onBackToLanding?: () => void;
}

export function SoundscapeApp({ onBackToLanding }: SoundscapeAppProps = {}) {
  const { t, language, toggleLanguage, isBurmese } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const { canInstall, showIosHint, promptInstall, dismissIos } = usePwaInstall();
  const IOS_BG_HINT_KEY = 'aura_ios_bg_hint_dismissed';
  const showIosBgHint = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === 'undefined') return () => undefined;
      const handler = () => onStoreChange();
      window.addEventListener('storage', handler);
      window.addEventListener('aura-ios-bg-hint', handler as EventListener);
      return () => {
        window.removeEventListener('storage', handler);
        window.removeEventListener('aura-ios-bg-hint', handler as EventListener);
      };
    },
    () => {
      if (!isIosDevice()) return false;
      try {
        return window.localStorage.getItem(IOS_BG_HINT_KEY) !== '1';
      } catch {
        return true;
      }
    },
    () => false,
  );
  const dismissIosBgHint = useCallback(() => {
    try {
      window.localStorage.setItem(IOS_BG_HINT_KEY, '1');
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event('aura-ios-bg-hint'));
  }, []);

  // Dynamic Weather Texture state
  const [weatherTexture, setWeatherTexture] = useState<WeatherTextureType>('rain');
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [modePickerOpen, setModePickerOpen] = useState<boolean>(false);
  const [userModeStamp, setUserModeStamp] = useState(0);
  const [sceneCopied, setSceneCopied] = useState(false);
  const [modeDockEl, setModeDockEl] = useState<HTMLButtonElement | null>(null);
  const modeDockRef = useCallback((node: HTMLButtonElement | null) => {
    setModeDockEl(node);
  }, []);
  const {
    adaptiveEnabled,
    toggleAdaptive,
    spatialFieldWidth,
    setSpatialFieldWidth: setSpatialFieldWidthPref,
    favoriteModes,
    toggleFavoriteMode,
    orderedModes,
  } = useStudioAdaptiveToggle();

  const toggleWeatherTexture = useCallback(() => {
    setWeatherTexture(prev => {
      if (prev === 'none') return 'rain';
      if (prev === 'rain') return 'thunder';
      return 'none';
    });
  }, []);

  const {
    engine,
    state,
    timer,
    circadian: _circadian,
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
    togglePlay,
    pause,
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
    loadBlueprint,
    toggleBreathingGuide,
    setTimerPreset,
    toggleFullscreen,
    play,
  } = useSoundscapeEngine();

  const meditationPacer = useMeditationPacer({
    engine,
    currentSoundscapeMode: state.mode,
    setSoundscapeMode: setMode,
    playAudio: play,
  });

  const focusInterval = useFocusInterval({
    engine,
    soundscapeState: state,
    loadBlueprint,
    setSoundscapeMode: setMode,
    playAudio: play,
  });

  const allowPersistRef = useRef(false);
  const [allowPersist, setAllowPersist] = useState(false);
  const [showContinue] = useState(() => getLastSession() != null);
  const continueLabel = useMemo(() => {
    if (!showContinue) return null;
    return formatContinueLabel(
      t.modes[state.mode]?.name ?? state.mode,
      meditationPacer.currentModule.id,
      language,
      t.chrome.continueSession
    );
  }, [
    showContinue,
    state.mode,
    meditationPacer.currentModule.id,
    language,
    t.modes,
    t.chrome.continueSession,
  ]);

  // Restore shared scene/mix (hash/query wins) or last local session — never auto-play.
  useEffect(() => {
    const scene = readSceneFromLocation();
    const fromUrl = scene.state ?? readMixFromLocation();
    const last = getLastSession();
    if (fromUrl) {
      // Shared link wins over saved mix
      loadBlueprint(fromUrl);
      if (scene.lane) {
        // Soft-set preferred tracker lane from scene card
        try {
          // tracker not yet constructed — deferred below via session flag
          (window as unknown as { __auraSceneLane?: string }).__auraSceneLane = scene.lane;
        } catch {
          // ignore
        }
      }
    } else if (last) {
      const mixState = lastSessionMixToState(last);
      if (mixState) {
        loadBlueprint(mixState);
      } else if (last.mode) {
        loadBlueprint({ mode: last.mode });
      }
    }
    // Sit prefs always restore when present (mix source may be URL)
    if (last) {
      meditationPacer.selectModule(last.sitModuleId);
      if (last.targetSessionMinutes != null) {
        meditationPacer.setTargetSessionMinutes(last.targetSessionMinutes);
      }
    }

    // Defer persist so restored state wins over defaults (also satisfies set-state-in-effect).
    const id = window.setTimeout(() => {
      allowPersistRef.current = true;
      setAllowPersist(true);
    }, 120);
    return () => window.clearTimeout(id);
    // Intentionally once on studio mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep last session fresh (debounced). Skip until hydrate so defaults do not wipe memory.
  useEffect(() => {
    if (!allowPersistRef.current) return;
    scheduleSaveLastSession({
      mode: state.mode,
      state,
      sitModuleId: meditationPacer.currentModule.id,
      targetSessionMinutes: meditationPacer.targetSessionMinutes,
    });
  }, [
    allowPersist,
    state.mode,
    state.masterVolume,
    state.binauralVolume,
    state.binauralCarrierFreq,
    state.binauralBeatFreq,
    state.noiseType,
    state.noiseVolume,
    state.filterCutoff,
    state.droneVolume,
    state.granularVolume,
    state.granularGrainSize,
    state.granularDensity,
    state.granularPitchJitter,
    state.spatialDrift,
    state.ambientNatureEnabled,
    state.ambientNatureVolume,
    meditationPacer.currentModule.id,
    meditationPacer.targetSessionMinutes,
    state,
  ]);


  const [isTrackerOpen, setIsTrackerOpen] = useState(false);

  const goalCompleteBody = useCallback(
    (lane: TrackerLane, minutes: number) => {
      const template =
        lane === 'working'
          ? t.tracker.goalCompleteBodyWorking
          : t.tracker.goalCompleteBodyPersonal;
      return template.replace('{minutes}', String(minutes));
    },
    [t.tracker.goalCompleteBodyWorking, t.tracker.goalCompleteBodyPersonal]
  );

  const tracker = useTimeTracker({
    goalCompleteTitle: t.tracker.goalCompleteTitle,
    goalCompleteBody,
  });

  const sleepFade = useSleepFadeTimer({
    isPlaying: state.isPlaying,
    masterVolume: state.masterVolume,
    setMasterVolume,
    pause,
    onStopTracker: () => {
      if (tracker.isRunning || tracker.isPaused) {
        tracker.stopAndSave();
      }
    },
  });

  useEffect(() => {
    try {
      const lane = (window as unknown as { __auraSceneLane?: string }).__auraSceneLane;
      if (lane === 'working' || lane === 'personal') {
        tracker.setLane(lane);
        delete (window as unknown as { __auraSceneLane?: string }).__auraSceneLane;
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectMode = useCallback(
    (mode: (typeof SOUNDSCAPE_MODES)[number]) => {
      setUserModeStamp(Date.now());
      setMode(mode);
    },
    [setMode]
  );

  const cycleMode = useCallback(() => {
    const modes = SOUNDSCAPE_MODES;
    const idx = modes.indexOf(state.mode);
    const next = modes[(idx + 1) % modes.length]!;
    selectMode(next);
  }, [state.mode, selectMode]);

  // Hydrate engine field-width from persisted studio pref
  useEffect(() => {
    setSpatialFieldWidth(spatialFieldWidth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setSpatialFieldWidth]);

  const handleFieldWidth = useCallback(
    (w: number) => {
      setSpatialFieldWidthPref(w);
      setSpatialFieldWidth(w);
    },
    [setSpatialFieldWidth, setSpatialFieldWidthPref]
  );

  useAdaptiveSoundscape({
    enabled: adaptiveEnabled,
    recommendedMode: telemetry.recommendedMode,
    energy: telemetry.energy,
    weatherTexture,
    currentMode: state.mode,
    isPlaying: state.isPlaying,
    userModeStamp,
    setMode,
    setFilterCutoff,
    setNoiseVolume,
    currentFilterCutoff: state.filterCutoff,
    currentNoiseVolume: state.noiseVolume,
  });

  // Session elapsed clock (studio visit)
  const [sessionElapsedSec, setSessionElapsedSec] = useState(0);
  const playingSinceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!state.isPlaying) return undefined;
    if (playingSinceRef.current == null) {
      playingSinceRef.current = Date.now();
    }
    const origin = playingSinceRef.current;
    // Sync immediately, then tick
    setSessionElapsedSec(Math.max(0, Math.floor((Date.now() - origin) / 1000)));
    const id = window.setInterval(() => {
      setSessionElapsedSec(Math.max(0, Math.floor((Date.now() - origin) / 1000)));
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.isPlaying]);

  const sessionElapsedLabel = useMemo(() => {
    const m = Math.floor(sessionElapsedSec / 60);
    const s = sessionElapsedSec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }, [sessionElapsedSec]);

  const handleShareScene = useCallback(async () => {
    const laneLabel =
      tracker.lane === 'working'
        ? t.tracker.working
        : tracker.lane === 'personal'
          ? t.tracker.personal
          : undefined;
    const ok = await copySceneShareLink(state, tracker.lane, {
      modeLabel: t.modes[state.mode]?.name ?? state.mode,
      laneLabel,
    });
    if (ok) {
      setSceneCopied(true);
      window.setTimeout(() => setSceneCopied(false), 1600);
    }
  }, [state, tracker.lane, t.modes, t.tracker.working, t.tracker.personal]);

  useGestureStudio({
    enabled: true,
    onShakeToggle: () => {
      void togglePlay();
    },
    longPressTarget: modeDockEl,
    onLongPressCycle: cycleMode,
  });

  const sitActive =
    meditationPacer.isOpen && meditationPacer.hasBegun && !meditationPacer.isPaused;
  const keepAwake = state.isPlaying || sitActive || tracker.isRunning;
  const { held: wakeLockHeld } = useWakeLock(keepAwake);

  const mediaArtist = sitActive
    ? meditationPacer.currentModule.title.split(':')[0]?.trim() || meditationPacer.currentModule.title
    : (t.modes[state.mode]?.name ?? state.mode);

  const resumeAudioContext = useCallback(async () => {
    const ctx = engine?.getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // ignore — Play gesture may still unlock
      }
    }
  }, [engine]);

  const mediaPause = useCallback(() => {
    pause(1.2);
  }, [pause]);

  useMediaSession({
    title: 'Aura',
    artist: mediaArtist,
    isPlaying: state.isPlaying,
    onPlay: play,
    onPause: mediaPause,
    resumeAudioContext,
  });

  // Global key listener for 'z' (meditation), 'w' (weather texture), 'a' (analytics), 'i' (interval)
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (['input', 'textarea'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) return;
      if (e.key.toLowerCase() === 'z') {
        if (!meditationPacer.isOpen) {
          meditationPacer.openSession();
        }
      } else if (e.key.toLowerCase() === 'w') {
        toggleWeatherTexture();
      } else if (e.key.toLowerCase() === 'a') {
        setIsAnalyticsOpen(prev => !prev);
      } else if (e.key.toLowerCase() === 'i') {
        focusInterval.setIsConfigModalOpen(prev => !prev);
      } else if (e.key.toLowerCase() === 't') {
        setIsTrackerOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [focusInterval, meditationPacer, toggleWeatherTexture]);

  const modeLoc = t.modes[state.mode];
  const is3DTreeActive = visualizerMode === 'bodhi_tree';

  const cycleVisualizer = useCallback(() => {
    setVisualizerMode(prev => {
      if (prev === 'bodhi_tree') return 'lissajous';
      if (prev === 'lissajous') return 'harmonic_rings';
      if (prev === 'harmonic_rings') return 'particle_flow';
      if (prev === 'particle_flow') return 'nebula_pulse';
      return 'bodhi_tree';
    });
  }, [setVisualizerMode]);

  const intervalLabel = focusInterval.intervalState.isActive
    ? `${focusInterval.intervalState.currentPhase === 'work' ? (isBurmese ? 'အလုပ်' : 'Work') : (isBurmese ? 'အနား' : 'Rest')} (${Math.floor(focusInterval.intervalState.secondsRemaining / 60)}${isBurmese ? ' မိနစ်' : 'm'})`
    : t.chrome.interval;

  return (
    <div className={`relative min-h-screen min-h-[100dvh] w-full bg-[#F9F9F8] text-[#0a0a0a] dark:bg-[#050505] dark:text-[#ededed] flex flex-col justify-between overflow-x-clip select-none transition-colors duration-200 pb-20 md:pb-0 ${isBurmese ? 'font-burmese' : ''}`}>
      {/* Background Visualizer Stage — never steal Play / Mode / Mixer taps */}
      <div className={`absolute inset-0 z-0 overflow-hidden ${is3DTreeActive ? 'pointer-events-none md:pointer-events-auto' : 'pointer-events-none'}`}>
        {is3DTreeActive ? (
          <TreeVisualizer
            engine={engine}
            mode={state.mode}
            isPlaying={state.isPlaying}
            breathingPhase={state.breathingPhase}
            onOpenMeditation={() => meditationPacer.openSession()}
          />
        ) : (
          <GenerativeCanvas
            engine={engine}
            mode={state.mode}
            visualizerMode={visualizerMode}
            weatherTexture={weatherTexture}
            isPlaying={state.isPlaying}
            breathingGuide={state.breathingGuide}
            breathingPhase={state.breathingPhase}
            binauralBeatFreq={state.binauralBeatFreq}
          />
        )}
        {/* Subtle architectural hairline overlay */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.4)_85%,rgba(0,0,0,0.8)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,5,5,0.7)_85%,#050505_100%)]" />
      </div>

      {/* Top Header Bar: wordmark + More. Play / Mode / Mixer live in the stage or mobile dock. */}
      <header
        className={`relative z-20 w-full border-b border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#070709]/95 backdrop-blur-md transition-opacity pt-[env(safe-area-inset-top)] ${
          state.isPlaying ? 'opacity-40 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
        style={{ transitionDuration: reduceMotion ? '0ms' : '200ms' }}
      >
        <div className="w-full px-3 sm:px-6 lg:px-8 min-h-14 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {onBackToLanding && (
              <button
                onClick={onBackToLanding}
                title={t.chrome.backHome}
                className="tap-target px-3 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-black dark:text-white text-sm transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                <span className="text-zinc-500">←</span>
                <span className="hidden sm:inline font-medium">{t.chrome.backHome}</span>
              </button>
            )}

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-semibold text-sm shrink-0">
                A
              </div>
              <div className="flex flex-col min-w-0 hidden sm:flex">
                <span className="text-sm font-semibold tracking-tight text-black dark:text-white truncate">
                  {t.chrome.studioTitle}
                </span>
                <span className="text-xs text-zinc-500 truncate hidden md:inline">
                  {t.chrome.studioSubtitle}
                </span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-1.5 px-2.5 min-h-9 text-xs text-zinc-600 dark:text-zinc-400">
              {state.isPlaying ? <PlayingDot /> : <span className="w-2 h-2 rounded-full bg-zinc-400" />}
              <span>{state.isPlaying ? t.chrome.playing : t.chrome.standby}</span>
            </div>

            {wakeLockHeld && (
              <span
                className="inline-flex items-center gap-1.5 px-1.5 sm:px-2 min-h-7 text-[10px] sm:text-[11px] font-medium tracking-wide text-zinc-500 dark:text-zinc-400 border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04]"
                title={t.chrome.stayingAwake}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" aria-hidden />
                <span className="hidden sm:inline">{t.chrome.stayingAwake}</span>
              </span>
            )}

            <div className="hidden sm:block ml-1">
              <PresenceHud
                mode={state.mode}
                isPlaying={state.isPlaying}
                sessionElapsedLabel={sessionElapsedLabel}
                streak={tracker.record.currentStreak}
                trackerRunningLabel={
                  tracker.isRunning ? formatElapsed(tracker.elapsedMs) : null
                }
                wakeLockHeld={wakeLockHeld}
                adaptiveEnabled={adaptiveEnabled}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => { void handleShareScene(); }}
              className="tap-target px-2.5 hidden sm:inline-flex items-center justify-center border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-xs font-medium"
              title={t.chrome.shareScene}
            >
              {sceneCopied ? t.chrome.sceneCopied : t.chrome.shareScene}
            </button>
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label={mobileMenuOpen ? t.chrome.closeMenu : t.chrome.moreMenu}
              aria-expanded={mobileMenuOpen}
              className="tap-target px-3 border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 inline-flex items-center justify-center gap-1.5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span className="hidden sm:inline text-sm font-medium">{t.chrome.moreMenu}</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={overlayTransition}
              className="overflow-hidden border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#070709]"
              aria-label={t.chrome.moreMenu}
            >
              <div className="px-3 sm:px-6 py-3 space-y-4 max-h-[min(70vh,32rem)] max-h-[min(70dvh,32rem)] overflow-y-auto">
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-zinc-500 px-0.5 mb-1.5">{t.chrome.groupSit}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { setMobileMenuOpen(false); meditationPacer.openSession(); }}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <Compass className="w-4 h-4" /> {t.chrome.meditation}
                    </button>
                    <button
                      onClick={toggleBreathingGuide}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <Heart className="w-4 h-4" /> {t.chrome.breath}
                    </button>
                    <button
                      onClick={() => { setMobileMenuOpen(false); focusInterval.setIsConfigModalOpen(true); }}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <Repeat className="w-4 h-4" /> {intervalLabel}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-zinc-500 px-0.5 mb-1.5">{t.chrome.groupLook}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={cycleVisualizer}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      {is3DTreeActive ? <TreeDeciduous className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {t.chrome.visualizer}
                    </button>
                    <button
                      onClick={toggleWeatherTexture}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      {weatherTexture === 'thunder' ? <CloudLightning className="w-4 h-4" /> : weatherTexture === 'rain' ? <CloudRain className="w-4 h-4" /> : <Cloud className="w-4 h-4" />}
                      {t.chrome.weather}
                    </button>
                    <button
                      onClick={() => setIsEnergyGraphVisible(prev => !prev)}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <Activity className="w-4 h-4" /> {t.chrome.energy}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-zinc-500 px-0.5 mb-1.5">{t.chrome.groupSession}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { setMobileMenuOpen(false); setIsAnalyticsOpen(true); }}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <BarChart3 className="w-4 h-4" /> {t.chrome.analytics}
                    </button>
                    <button
                      onClick={() => { setMobileMenuOpen(false); setIsTrackerOpen(true); }}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <Timer className="w-4 h-4" />
                      {tracker.isRunning
                        ? `${t.chrome.tracker} ${formatElapsed(tracker.elapsedMs)}`
                        : t.chrome.tracker}
                    </button>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 px-0.5">
                      <p className="text-[11px] font-medium tracking-wide text-zinc-500 inline-flex items-center gap-1.5">
                        <Hourglass className="w-3.5 h-3.5" />
                        {t.chrome.fadeTimer}
                        {sleepFade.remainingLabel ? (
                          <span className="tabular-nums text-zinc-700 dark:text-zinc-300">
                            · {sleepFade.remainingLabel}
                          </span>
                        ) : null}
                      </p>
                      {sleepFade.isActive && (
                        <button
                          type="button"
                          onClick={() => sleepFade.cancel()}
                          className="text-[11px] text-zinc-500 underline"
                        >
                          {t.chrome.fadeTimerCancel}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-500 px-0.5">{t.chrome.fadeTimerHint}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {SLEEP_FADE_PRESETS.map(mins => (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => sleepFade.start(mins)}
                          className={`tap-target px-2.5 py-1.5 text-xs border ${
                            sleepFade.activeMinutes === mins
                              ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black'
                              : 'border-black/10 dark:border-white/10'
                          }`}
                        >
                          {mins}m
                        </button>
                      ))}
                    </div>
                    <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 px-0.5">
                      <input
                        type="checkbox"
                        checked={sleepFade.stopTrackerOnEnd}
                        onChange={e => sleepFade.setStopTrackerOnEnd(e.target.checked)}
                      />
                      {t.chrome.fadeTimerStopTracker}
                    </label>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-zinc-500 px-0.5 mb-1.5">{t.chrome.groupDevice}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={toggleLanguage}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <Languages className="w-4 h-4" /> {language === 'en' ? 'MY' : 'EN'}
                    </button>
                    <button
                      onClick={toggleTheme}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                      {isDark ? t.chrome.day : t.chrome.night}
                    </button>
                    <button
                      onClick={() => { setMobileMenuOpen(false); setIsShortcutsOpen(true); }}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      <Command className="w-4 h-4" /> {t.common.shortcuts}
                    </button>
                    <button
                      onClick={toggleFullscreen}
                      className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2"
                    >
                      {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                      {t.common.fullscreen}
                    </button>
                    {canInstall && (
                      <button
                        onClick={() => { void promptInstall(); }}
                        className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center gap-2 col-span-2"
                      >
                        <Plus className="w-4 h-4" /> {t.chrome.installAura}
                      </button>
                    )}
                  </div>
                  {showIosHint && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-zinc-500 px-0.5">
                      <p className="flex-1 leading-relaxed">{t.chrome.installIosHint}</p>
                      <button
                        type="button"
                        onClick={dismissIos}
                        className="tap-target px-2 shrink-0 text-zinc-600 dark:text-zinc-400"
                      >
                        {t.chrome.installDismiss}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {showIosBgHint && (
        <div className="relative z-20 w-full px-3 sm:px-6 pointer-events-auto">
          <div className="mt-2 flex items-start gap-2 px-3 py-2 border border-black/10 dark:border-white/10 bg-white/85 dark:bg-black/70 backdrop-blur-md text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 leading-snug">
            <p className="flex-1 min-w-0">{t.chrome.backgroundAudioHint}</p>
            <button
              type="button"
              onClick={dismissIosBgHint}
              className="tap-target shrink-0 px-2 text-zinc-600 dark:text-zinc-300"
            >
              {t.chrome.installDismiss}
            </button>
          </div>
        </div>
      )}

      {/* Center Stage Container */}
      <main
        className={`relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-8 pointer-events-none w-full max-w-7xl mx-auto transition-all ${
          state.isPlaying ? 'py-3 sm:py-4' : 'py-6'
        }`}
        style={{ transitionDuration: reduceMotion ? '0ms' : '200ms' }}
      >
        {/* 1. Expandable 24-Hour Energy Curve Graph */}
        {isEnergyGraphVisible && !state.isPlaying && (
          <div className="pointer-events-auto w-full mb-6">
            <EnergyCurveGraph
              schedule={bioSchedule}
              onOpenSettings={() => setIsBioSettingsOpen(true)}
              onApplyRecommendedMode={mode => selectMode(mode)}
              currentMode={state.mode}
              telemetry={telemetry}
              currentTime={currentTime}
            />
          </div>
        )}

        {/* 2. Center Stage Hero & Meditation Directory Spread */}
        {!is3DTreeActive && (
          <div className="pointer-events-auto w-full max-w-2xl my-auto">
            {/* Current mode + Play */}
            <motion.div
              animate={{
                opacity: state.isPlaying ? 0.72 : 1,
                borderColor: state.breathingGuide
                  ? state.breathingPhase === 'inhale' || state.breathingPhase === 'hold'
                    ? 'rgba(244, 63, 94, 0.85)'
                    : 'rgba(244, 63, 94, 0.35)'
                  : undefined,
                boxShadow: state.breathingGuide
                  ? state.breathingPhase === 'inhale' || state.breathingPhase === 'hold'
                    ? isDark
                      ? '-4px 0 28px rgba(244, 63, 94, 0.45), 0 0 40px rgba(244, 63, 94, 0.08)'
                      : '-4px 0 24px rgba(244, 63, 94, 0.35), 0 0 32px rgba(244, 63, 94, 0.06)'
                    : isDark
                    ? '-2px 0 12px rgba(244, 63, 94, 0.15)'
                    : '-2px 0 8px rgba(244, 63, 94, 0.1)'
                  : 'none',
              }}
              transition={
                reduceMotion
                  ? fadeTransition
                  : {
                      duration: state.breathingPhase === 'rest' ? 2.0 : 4.0,
                      ease: [0.4, 0, 0.2, 1],
                    }
              }
              className={`relative flex flex-col justify-between border-l-2 pl-4 sm:pl-8 py-2 space-y-5 rounded-xs transition-colors md:bg-transparent ${
                state.breathingGuide
                  ? 'border-rose-500/80 bg-rose-500/[0.015] dark:bg-rose-500/[0.025]'
                  : 'border-black/20 dark:border-white/20 bg-white/55 dark:bg-black/45 backdrop-blur-sm supports-[backdrop-filter]:bg-white/40 dark:supports-[backdrop-filter]:bg-black/35 md:backdrop-blur-none'
              }`}
            >
              {/* Subtle Breathing Glow Aura Backdrop */}
              {state.breathingGuide && (
                <motion.div
                  key="breathing-glow-aura"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{
                    opacity:
                      state.breathingPhase === 'inhale' || state.breathingPhase === 'hold'
                        ? isDark ? 0.85 : 0.65
                        : state.breathingPhase === 'exhale'
                        ? isDark ? 0.35 : 0.25
                        : isDark ? 0.18 : 0.12,
                    scale:
                      state.breathingPhase === 'inhale' || state.breathingPhase === 'hold'
                        ? 1.06
                        : state.breathingPhase === 'exhale'
                        ? 0.98
                        : 0.94,
                  }}
                  transition={{
                    duration: state.breathingPhase === 'rest' ? 2.0 : 4.0,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  className="absolute -inset-4 sm:-inset-6 -z-10 rounded-2xl pointer-events-none blur-3xl"
                  style={{
                    background: isDark
                      ? 'radial-gradient(ellipse at 15% 45%, rgba(244, 63, 94, 0.26), rgba(217, 119, 6, 0.14), rgba(168, 85, 247, 0.08), transparent 70%)'
                      : 'radial-gradient(ellipse at 15% 45%, rgba(244, 63, 94, 0.18), rgba(251, 146, 60, 0.12), rgba(56, 189, 248, 0.06), transparent 70%)',
                  }}
                />
              )}

              {/* Telemetry Tag — phone keeps mode name; Hz chrome is desktop / idle */}
              <div className={`flex items-center flex-wrap gap-2 text-sm text-zinc-500 ${state.isPlaying ? 'opacity-50 md:opacity-60' : ''}`}>
                <span className="font-medium text-black dark:text-white">{modeLoc.name}</span>
                <span className={`hidden ${state.isPlaying ? 'md:inline' : 'sm:inline'}`}>·</span>
                <span className={`hidden ${state.isPlaying ? 'md:inline' : 'sm:inline'}`}>{state.binauralCarrierFreq} Hz</span>
                <span className={`hidden ${state.isPlaying ? 'md:inline' : 'sm:inline'}`}>·</span>
                <span className={`hidden ${state.isPlaying ? 'md:inline' : 'sm:inline'}`}>Δ {state.binauralBeatFreq.toFixed(1)} Hz</span>
                {state.breathingGuide && (
                  <>
                    <span>·</span>
                    <motion.span
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 font-medium"
                    >
                      <Heart className="w-2.5 h-2.5 fill-rose-500 text-rose-500" />
                      <span>
                        {t.visualizer[state.breathingPhase as 'inhale' | 'hold' | 'exhale' | 'rest']}{' '}
                        {state.breathingPhase === 'inhale'
                          ? (isBurmese ? '↑ ၄ စက္ကန့်' : '↑ 4s')
                          : state.breathingPhase === 'hold'
                          ? (isBurmese ? '· ၄ စက္ကန့်' : '· 4s')
                          : state.breathingPhase === 'exhale'
                          ? (isBurmese ? '↓ ၄ စက္ကန့်' : '↓ 4s')
                          : (isBurmese ? '· ၂ စက္ကန့်' : '· 2s')}
                      </span>
                    </motion.span>
                  </>
                )}
                {focusInterval.intervalState.isActive && (
                  <>
                    <span>·</span>
                    <button
                      onClick={() => focusInterval.setIsConfigModalOpen(true)}
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs font-medium transition-all ${
                        focusInterval.intervalState.currentPhase === 'work'
                          ? 'bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300'
                          : 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      <Repeat className="w-2.5 h-2.5" />
                      <span>
                        {intervalLabel}
                      </span>
                    </button>
                  </>
                )}
              </div>

              {/* Display Headline */}
              <div className="relative">
                {/* Ambient Subtle Headline Glow behind typography */}
                {state.breathingGuide && (
                  <motion.div
                    animate={{
                      scale:
                        state.breathingPhase === 'inhale' || state.breathingPhase === 'hold'
                          ? 1.05
                          : 0.96,
                      opacity:
                        state.breathingPhase === 'inhale' || state.breathingPhase === 'hold'
                          ? isDark ? 0.55 : 0.35
                          : 0.15,
                    }}
                    transition={{
                      duration: state.breathingPhase === 'rest' ? 2.0 : 4.0,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    className="absolute -top-6 -left-4 w-64 sm:w-80 h-28 bg-gradient-to-r from-rose-500/25 via-amber-500/15 to-transparent blur-2xl pointer-events-none -z-10 rounded-full"
                  />
                )}

                <div className="flex items-baseline gap-3 min-h-[3.5rem] sm:min-h-[4.5rem] lg:min-h-[5.5rem]">
                  <AnimatePresence mode="wait">
                    <motion.h1
                      key={state.mode}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={fadeTransition}
                      className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight text-[#0a0a0a] dark:text-white leading-none"
                    >
                      {modeLoc.name}
                    </motion.h1>
                  </AnimatePresence>
                  {state.isPlaying && <PlayingDot className="w-2.5 h-2.5" />}
                </div>

                {!state.isPlaying && (
                  <>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                      {modeLoc.subtitle} · {isBurmese ? (NOISE_LABELS[state.noiseType]?.my ?? state.noiseType) : (NOISE_LABELS[state.noiseType]?.en ?? state.noiseType)} · {modeLoc.beatType}
                    </p>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 font-light max-w-lg mt-3 leading-relaxed">
                      {modeLoc.tagline}
                    </p>
                  </>
                )}
              </div>

              {!state.isPlaying && (
                <div className="p-4 border border-black/10 dark:border-white/10 bg-white/90 dark:bg-black/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-black/70 shadow-sm max-w-lg space-y-3">
                  <div>
                    <p className="text-sm font-medium text-black dark:text-white">{t.chrome.idleTitle}</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{t.chrome.idleHint}</p>
                  </div>
                  <TimeTrackerChip
                    onOpen={() => setIsTrackerOpen(true)}
                    isRunning={tracker.isRunning}
                    elapsedLabel={tracker.isRunning ? formatElapsed(tracker.elapsedMs) : undefined}
                  />
                  {showContinue && continueLabel && (
                    <div className="pt-1 border-t border-black/8 dark:border-white/8 space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          const last = getLastSession();
                          if (last) {
                            meditationPacer.openSession(last.sitModuleId, 'practice', {
                              targetSessionMinutes: last.targetSessionMinutes,
                            });
                          } else {
                            meditationPacer.openSession();
                          }
                        }}
                        className="tap-target px-4 bg-white/90 hover:bg-white dark:bg-black/80 dark:hover:bg-black backdrop-blur-md supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-black/70 border border-black/15 dark:border-white/15 shadow-sm text-sm text-zinc-800 dark:text-zinc-200 font-medium transition-colors inline-flex items-center gap-2"
                      >
                        <Compass className="w-4 h-4 text-zinc-500" />
                        {continueLabel}
                      </button>
                      <p className="text-sm text-zinc-500">{t.chrome.continueHint}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  id="studio-play-btn"
                  onClick={togglePlay}
                  className={`hidden md:inline-flex tap-target px-6 sm:px-8 text-base font-semibold transition-all items-center gap-3 border shadow-sm ${
                    state.isPlaying
                      ? 'bg-white text-black border-black/30 hover:border-black dark:bg-black dark:text-white dark:border-white/30 dark:hover:border-white'
                      : 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white hover:opacity-90'
                  }`}
                >
                  {state.isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-current" />
                  )}
                  <span>
                    {state.isPlaying ? t.chrome.pauseSoundscape : t.chrome.playSoundscape}
                  </span>
                </button>

                <button
                  onClick={() => meditationPacer.openSession()}
                  className={`tap-target transition-colors inline-flex items-center gap-1.5 ${
                    state.isPlaying
                      ? 'hidden md:inline-flex opacity-60 px-4 bg-white/90 hover:bg-white dark:bg-black/80 dark:hover:bg-black backdrop-blur-md border border-black/15 dark:border-white/15 shadow-sm text-sm text-zinc-800 dark:text-zinc-200 font-medium'
                      : 'px-2.5 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium text-zinc-500 md:text-zinc-800 dark:text-zinc-400 md:dark:text-zinc-200 border border-transparent md:border-black/15 md:dark:border-white/15 md:bg-white/90 md:dark:bg-black/80 md:backdrop-blur-md md:shadow-sm hover:text-zinc-700 dark:hover:text-zinc-200'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 md:w-4 md:h-4 text-zinc-400 md:text-zinc-500" />
                  <span>{t.meditation.startFiveMin}</span>
                </button>
              </div>

              {!state.isPlaying && (
                <p className="pt-1 text-sm text-zinc-500 hidden md:block">
                  {t.chrome.tip}
                </p>
              )}

            </motion.div>
          </div>
        )}

      </main>

      <footer
        className={`relative z-10 w-full px-4 sm:px-8 pb-6 pt-2 flex flex-col gap-3 transition-opacity ${
          state.isPlaying ? 'opacity-50 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
        style={{ transitionDuration: reduceMotion ? '0ms' : '200ms' }}
      >
        <div className="hidden md:block pointer-events-auto">
          {modePickerOpen ? (
            <ModeSwitcher
              currentMode={state.mode}
              onSelectMode={(mode) => {
                selectMode(mode);
                setModePickerOpen(false);
              }}
              isPlaying={state.isPlaying}
              favoriteModes={favoriteModes}
              onToggleFavorite={toggleFavoriteMode}
              orderedModes={orderedModes}
            />
          ) : (
            <ModeSwitcher
              currentMode={state.mode}
              onSelectMode={selectMode}
              isPlaying={state.isPlaying}
              favoriteModes={favoriteModes}
              onToggleFavorite={toggleFavoriteMode}
              orderedModes={orderedModes}
              variant="current"
              onOpenPicker={() => setModePickerOpen(true)}
            />
          )}
        </div>

        {modePickerOpen && (
          <div className="md:hidden pointer-events-auto">
            <ModeSwitcher
              currentMode={state.mode}
              onSelectMode={(mode) => {
                selectMode(mode);
                setModePickerOpen(false);
              }}
              isPlaying={state.isPlaying}
              favoriteModes={favoriteModes}
              onToggleFavorite={toggleFavoriteMode}
              orderedModes={orderedModes}
            />
          </div>
        )}

        {state.isPlaying && (
          <SessionTimer
            timer={timer}
            onSelectPreset={setTimerPreset}
            isPlaying={state.isPlaying}
            focusInterval={{
              config: focusInterval.config,
              intervalState: focusInterval.intervalState,
              ratioPresets: focusInterval.ratioPresets,
              activePreset: focusInterval.activePreset,
              startInterval: focusInterval.startInterval,
              pauseInterval: focusInterval.pauseInterval,
              resumeInterval: focusInterval.resumeInterval,
              toggleIntervalPlay: focusInterval.toggleIntervalPlay,
              skipPhase: focusInterval.skipPhase,
              resetCurrentPhase: focusInterval.resetCurrentPhase,
              stopInterval: focusInterval.stopInterval,
              setRatioPreset: focusInterval.setRatioPreset,
              openConfigModal: () => focusInterval.setIsConfigModalOpen(true),
            }}
          />
        )}

        <div className="hidden md:flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-zinc-500 max-w-5xl mx-auto w-full px-1 pt-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate">{t.chrome.studioSubtitle}</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline tabular-nums">{state.binauralCarrierFreq} Hz</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline tabular-nums">Δ {state.binauralBeatFreq.toFixed(1)} Hz</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleMute}
              className="tap-target px-2 text-zinc-500 hover:text-black dark:hover:text-white transition-colors inline-flex items-center justify-center"
              aria-label={state.isMuted ? t.common.unmute : t.common.mute}
            >
              {state.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={state.masterVolume}
              disabled={state.isMuted}
              onChange={e => setMasterVolume(parseFloat(e.target.value))}
              className="w-24 cursor-pointer"
              aria-label={t.common.masterVolume}
            />
            <span className="w-12 text-right text-xs text-zinc-400 tabular-nums">
              {state.isMuted ? t.common.mute : `${Math.round(state.masterVolume * 100)}%`}
            </span>
          </div>
        </div>
      </footer>

      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#070709]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        aria-label={t.chrome.studioTitle}
      >
        <div className="px-3 pt-1.5 pb-0.5 flex justify-center opacity-80">
          <PresenceHud
            mode={state.mode}
            isPlaying={state.isPlaying}
            sessionElapsedLabel={sessionElapsedLabel}
            streak={tracker.record.currentStreak}
            trackerRunningLabel={
              tracker.isRunning ? formatElapsed(tracker.elapsedMs) : null
            }
            wakeLockHeld={wakeLockHeld}
            adaptiveEnabled={adaptiveEnabled}
            className="max-w-full"
          />
        </div>
        <div className="grid grid-cols-3">
          <button
            onClick={togglePlay}
            aria-pressed={state.isPlaying}
            aria-label={state.isPlaying ? t.chrome.pauseSoundscape : t.chrome.playSoundscape}
            className={`tap-target flex flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors ${
              state.isPlaying
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-zinc-700 dark:text-zinc-200'
            }`}
          >
            <span className="relative inline-flex items-center justify-center">
              {state.isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current" />
              )}
              {state.isPlaying && (
                <PlayingDot className="absolute -right-2 -top-0.5 w-2 h-2" />
              )}
            </span>
            <span>{state.isPlaying ? t.chrome.playing : t.chrome.playSoundscape}</span>
          </button>
          <button
            ref={modeDockRef}
            onClick={() => setModePickerOpen(prev => !prev)}
            className="tap-target flex flex-col items-center justify-center gap-1 py-2 text-xs font-medium"
          >
            <Layers className="w-5 h-5" />
            <span>{t.chrome.mode}</span>
          </button>
          <button
            onClick={() => setIsMixerOpen(true)}
            className="tap-target flex flex-col items-center justify-center gap-1 py-2 text-xs font-medium"
          >
            <Sliders className="w-5 h-5" />
            <span>{t.chrome.mixer}</span>
          </button>
        </div>
      </nav>

      {/* Modals & Drawers */}
      <AudioMixerDrawer
        isOpen={isMixerOpen}
        onClose={() => setIsMixerOpen(false)}
        state={state}
        engine={engine}
        setMasterVolume={setMasterVolume}
        toggleMute={toggleMute}
        setBinauralVolume={setBinauralVolume}
        setBinauralBeatFreq={setBinauralBeatFreq}
        setBinauralCarrierFreq={setBinauralCarrierFreq}
        setEntrainmentType={setEntrainmentType}
        setGranularTexture={setGranularTexture}
        isRecording={isRecording}
        recordingSeconds={recordingSeconds}
        startRecording={startRecording}
        stopRecording={stopRecording}
        downloadMix={downloadMix}
        setNoiseVolume={setNoiseVolume}
        setNoiseType={setNoiseType}
        setDroneVolume={setDroneVolume}
        setFilterCutoff={setFilterCutoff}
        setGranularVolume={setGranularVolume}
        setGranularGrainSize={setGranularGrainSize}
        setGranularDensity={setGranularDensity}
        setGranularPitchJitter={setGranularPitchJitter}
        setSpatialDrift={setSpatialDrift}
        toggleSpatialDrift={toggleSpatialDrift}
        setSpatialFieldWidth={handleFieldWidth}
        adaptiveEnabled={adaptiveEnabled}
        onToggleAdaptive={toggleAdaptive}
        trackerLane={tracker.lane}
        sleepFade={sleepFade}
        setAmbientNature={setAmbientNature}
        toggleAmbientNature={toggleAmbientNature}
        setAmbientNatureVolume={setAmbientNatureVolume}
        loadBlueprint={loadBlueprint}
      />

      <CircadianSettingsModal
        isOpen={isBioSettingsOpen}
        onClose={() => setIsBioSettingsOpen(false)}
        schedule={bioSchedule}
        onSaveSchedule={saveBioSchedule}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <SessionAnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
      />

      <TimeTrackerPanel
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        tracker={tracker}
        sound={{
          isPlaying: state.isPlaying,
          mode: state.mode,
          masterVolume: state.masterVolume,
          isMuted: state.isMuted,
          onTogglePlay: () => {
            void togglePlay();
          },
          onSelectMode: selectMode,
          onSetMasterVolume: setMasterVolume,
          onToggleMute: toggleMute,
          favoriteModes,
          orderedModes,
        }}
      />

      <FocusIntervalModal
        isOpen={focusInterval.isConfigModalOpen}
        onClose={() => focusInterval.setIsConfigModalOpen(false)}
        config={focusInterval.config}
        intervalState={focusInterval.intervalState}
        focusPresets={focusInterval.focusPresets}
        restPresets={focusInterval.restPresets}
        ratioPresets={focusInterval.ratioPresets}
        onUpdateConfig={focusInterval.updateConfig}
        onStartInterval={focusInterval.startInterval}
        onResetPhase={focusInterval.resetCurrentPhase}
        onStopInterval={focusInterval.stopInterval}
      />

      {/* Quiet scene-copied chip */}
      <AnimatePresence>
        {sceneCopied && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={overlayTransition}
            className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 text-xs font-medium tracking-wide bg-white/90 dark:bg-black/80 border border-black/10 dark:border-white/10 backdrop-blur-md text-zinc-700 dark:text-zinc-200"
          >
            {t.chrome.sceneCopied}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Transition Toast Banner */}
      <AnimatePresence>
        {focusInterval.transitionBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={overlayTransition}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 max-w-lg w-[92%] p-3.5 sm:p-4 bg-white/95 dark:bg-[#0c0c0e]/95 text-[#0a0a0a] dark:text-[#f4f4f5] shadow-2xl border border-black/15 dark:border-white/15 backdrop-blur-md flex items-center justify-between gap-3 font-mono rounded-xs"
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-xs shrink-0 ${
                  focusInterval.transitionBanner.phase === 'work'
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                    : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                }`}
              >
                {focusInterval.transitionBanner.phase === 'work' ? (
                  <Zap className="w-4 h-4" />
                ) : (
                  <Coffee className="w-4 h-4" />
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">
                  {focusInterval.transitionBanner.text}
                </span>
                <span className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {focusInterval.transitionBanner.subtext}
                </span>
              </div>
            </div>
            <button
              onClick={focusInterval.dismissBanner}
              className="p-1.5 opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <MeditationOverlay
        pacer={meditationPacer}
        engine={engine}
        wakeLockHeld={wakeLockHeld}
      />
    </div>
  );
}
