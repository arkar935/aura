'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Headphones,
  Bell,
  BellOff,
  Sparkles,
  ArrowRight,
  Clock,
  Compass,
  CheckCircle2,
  Layers,
  RotateCcw,
  Mic,
  MicOff,
  Volume2,
  Activity,
  Table,
  FileText,
  Milestone,
  Bookmark,
  Trash2,
  Plus,
  Calendar,
  BarChart3,
} from 'lucide-react';
import {
  CartoonSettlingMonk,
  CartoonObservingMonk,
  CartoonSamadhiMonk,
  CartoonDissolutionMonk,
  CartoonAwakeningMonk,
  PracticeSitCartoon,
  ZenSettlingAnimation,
  ZenObservingAnimation,
  ZenBeingAnimation,
  TheravadaConcentrationAnimation,
  TheravadaDeconstructionAnimation,
  TheravadaInsightAnimation,
} from '@/components/meditation/ProgressionAnimations';
import { useMeditationPacer } from '@/hooks/useMeditationPacer';
import { useMeditationVoice } from '@/hooks/useMeditationVoice';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useProgressionStore } from '@/lib/progression/store';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { overlayFade } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface MeditationOverlayProps {
  pacer: ReturnType<typeof useMeditationPacer>;
  engine?: AudioEngine | null;
  /** True only while a screen wake lock sentinel is held. */
  wakeLockHeld?: boolean;
}

export function MeditationOverlay({ pacer, engine, wakeLockHeld = false }: MeditationOverlayProps) {
  const { t, isBurmese } = useLanguage();
  const reduceMotion = usePrefersReducedMotion();
  const [studySection, setStudySection] = useState<'matrix' | 'glossary' | 'progression' | 'modules' | 'journal' | 'analytics'>('modules');
  const [progressionStyle, setProgressionStyle] = useState<'ink' | 'blueprint'>('ink');
  const [activeProgressionTradition, setActiveProgressionTradition] = useState<'all' | 'zen' | 'theravada'>('all');
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>('zen-0');
  const [newReflectionText, setNewReflectionText] = useState<string>('');
  const [selectedJournalTradition, setSelectedJournalTradition] = useState<'zen' | 'theravada' | 'secular'>('zen');
  const [journalInputOpen, setJournalInputOpen] = useState<boolean>(false);

  const {
    totalSessions,
    totalMinutes,
    currentStage,
    leavesCount,
    journalEntries,
    addJournalEntry,
    deleteJournalEntry,
  } = useProgressionStore();

  const {
    isOpen,
    viewMode,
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
    breathingDurations,
    breathingPace,
    targetSessionMinutes,
    setTargetSessionMinutes,
    hasBegun,
    beginSit,
    modules,
    closeSession,
    setViewMode,
    selectModule,
    goToNextStep,
    goToPrevStep,
    goToStep,
    togglePause,
    toggleAutoAdvance,
    toggleSoundChimes,
  } = pacer;

  // Sync breathing phase changes with subtle acoustic cues and haptic pulse
  useEffect(() => {
    if (!isOpen || viewMode !== 'practice' || isPaused || !soundChimesEnabled || !engine) return;
    if (breathingPhase === 'inhale') {
      engine.playBreathingCue('inhale');
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try { navigator.vibrate(12); } catch {}
      }
    } else if (breathingPhase === 'exhale') {
      engine.playBreathingCue('exhale');
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try { navigator.vibrate([10, 30, 10]); } catch {}
      }
    }
  }, [isOpen, viewMode, isPaused, soundChimesEnabled, breathingPhase, engine]);

  const matchedModuleLoc = t.meditation.modules.find(m => m.id === currentModule.id);
  const localizedModule = matchedModuleLoc || {
    id: currentModule.id,
    number: currentModule.number,
    title: currentModule.title,
    subtitle: currentModule.subtitle,
    zenPerspective: {
      tradition: t.meditation.zenTradition,
      title: currentModule.studyData.zenPerspective.coreConcept,
      keyConcept: currentModule.studyData.zenPerspective.coreConcept,
      description: currentModule.studyData.zenPerspective.practicalMethod,
      scripture: currentModule.studyData.zenPerspective.canonicalBasis,
    },
    myanmarPerspective: {
      tradition: t.meditation.myanmarTradition,
      title: currentModule.studyData.theravadaPerspective.coreConcept,
      keyConcept: currentModule.studyData.theravadaPerspective.coreConcept,
      description: currentModule.studyData.theravadaPerspective.practicalMethod,
      scripture: currentModule.studyData.theravadaPerspective.canonicalBasis,
    },
    comparativeAnalysis: {
      title: t.meditation.comparativeBridge,
      coreSynthesis: currentModule.studyData.comparativeSynthesis.epistemologicalComparison,
      differences: currentModule.studyData.comparativeSynthesis.divergentNuances,
      sharedTruth: currentModule.studyData.comparativeSynthesis.convergentInsights[0] || '',
    },
  };

  const localizedStep = (() => {
    const dictSteps = 'practiceSteps' in localizedModule ? localizedModule.practiceSteps : undefined;
    const found = dictSteps?.find(s => s.id === currentStep.id);
    return {
      title: found?.title ?? currentStep.title,
      instruction: found?.instruction ?? currentStep.instruction,
      subtext: found?.subtext ?? currentStep.subtext,
      traditionLabel: found?.traditionLabel ?? currentStep.traditionLabel,
    };
  })();

  // Vocal Guided Meditation Speech Engine
  const voice = useMeditationVoice({
    engine: engine ?? null,
    language: isBurmese ? 'my' : 'en',
  });

  // Automatically trigger speech when step changes in practice view and unpaused
  const { speakStep, stopSpeaking, voiceEnabled } = voice;
  useEffect(() => {
    if (isOpen && viewMode === 'practice' && !isPaused && voiceEnabled) {
      speakStep(localizedStep.title, localizedStep.instruction, localizedStep.subtext);
    } else {
      stopSpeaking();
    }
  }, [isOpen, viewMode, currentStep.id, localizedStep.title, localizedStep.instruction, localizedStep.subtext, isPaused, voiceEnabled, speakStep, stopSpeaking]);

  // Stop speaking when overlay closes
  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
    }
  }, [isOpen, stopSpeaking]);

  // Global key listener within the meditation overlay
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['input', 'textarea'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) return;

      if (e.key === 'Escape') {
        voice.stopSpeaking();
        closeSession();
      } else if (e.code === 'Space') {
        e.preventDefault();
        togglePause();
      } else if (e.key === 'ArrowRight' || e.key === 'l') {
        goToNextStep();
      } else if (e.key === 'ArrowLeft' || e.key === 'j') {
        goToPrevStep();
      } else if (e.key.toLowerCase() === 's') {
        setViewMode(viewMode === 'practice' ? 'study' : 'practice');
      } else if (e.key.toLowerCase() === 'a') {
        toggleAutoAdvance();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, viewMode, closeSession, togglePause, goToNextStep, goToPrevStep, setViewMode, toggleAutoAdvance, voice]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const remainingSeconds =
    targetSessionMinutes != null
      ? Math.max(0, targetSessionMinutes * 60 - totalSessionSeconds)
      : stepSecondsRemaining;

  const breathFeel = {
    slow: { size: 72, max: 1.36, min: 0.5 },
    natural: { size: 56, max: 1.22, min: 0.62 },
    open: { size: 64, max: 1.28, min: 0.46 },
    noting: { size: 42, max: 1.1, min: 0.74 },
  }[breathingPace];
  const breathScale = breathingPhase === 'inhale' || breathingPhase === 'hold' ? breathFeel.max : breathFeel.min;
  const phaseMs = breathingDurations[breathingPhase];
  const breathTransition = reduceMotion
    ? 'opacity 0.4s ease'
    : `transform ${phaseMs}ms cubic-bezier(0.37, 0, 0.63, 1), opacity ${phaseMs}ms cubic-bezier(0.37, 0, 0.63, 1)`;

  return (
    <AnimatePresence>
      {isOpen && (
    <motion.div
      key="meditation-overlay"
      {...overlayFade}
      className={`fixed inset-0 z-50 flex flex-col bg-[#F9F9F8] text-[#0A0A0A] dark:bg-[#050505] dark:text-[#ededed] select-none overflow-hidden ${isBurmese ? 'font-burmese' : ''}`}
    >
      {/* Top Architectural Navigation Bar */}
      <header className="relative z-20 w-full px-3 sm:px-8 py-2 sm:py-3.5 border-b border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#070709]/95 backdrop-blur-md pt-[max(0.625rem,env(safe-area-inset-top))]">
        {/* Primary Row: Modules & Status on Left, Controls & Close on Right */}
        <div className="flex items-center justify-between gap-2 w-full">
          {/* Left: module indicator & mobile select */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
            <div className="flex items-center gap-1.5 sm:gap-2 px-1 sm:px-2.5 py-1 min-w-0 flex-1">
              <Compass className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400 shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-black dark:text-white truncate">
                <span className="sm:hidden">{localizedModule.title.split(':')[0]}</span>
                <span className="hidden sm:inline">{localizedModule.title}</span>
              </span>
              {viewMode === 'practice' && hasBegun && (
                <span className="hidden lg:inline text-xs sm:text-sm tabular-nums text-zinc-500 shrink-0">
                  {t.meditation.remaining} {formatTime(remainingSeconds)}
                </span>
              )}
            </div>

            <select
              value={currentModule.id}
              onChange={e => selectModule(e.target.value)}
              className={`xl:hidden min-h-[30px] sm:min-h-[36px] px-1.5 sm:px-2 border border-black/10 dark:border-white/10 bg-white dark:bg-black text-[10px] sm:text-xs text-black dark:text-white cursor-pointer shrink-0 max-w-[6.5rem] sm:max-w-[8.5rem] ${isBurmese ? 'font-burmese' : ''}`}
              aria-label={t.meditation.studyChrome?.moduleSelector || t.meditation.startFiveMin}
            >
              {modules.map(mod => {
                const modLoc = t.meditation.modules.find(m => m.id === mod.id);
                const title = (modLoc || mod).title.split(':')[0];
                return (
                  <option key={mod.id} value={mod.id} className={isBurmese ? 'font-burmese' : ''}>
                    {String(mod.number).padStart(2, '0')}. {title}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Desktop & Tablet actions (sm and up) */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-px bg-zinc-200 dark:bg-white/10 border border-zinc-200 dark:border-white/10 text-sm">
              <button
                onClick={() => setViewMode('practice')}
                className={`min-h-[36px] flex items-center gap-2 px-3 sm:px-4 py-1.5 transition-colors cursor-pointer ${
                  viewMode === 'practice'
                    ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                    : 'bg-white text-zinc-600 hover:text-black dark:bg-black dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>{t.meditation.practiceTab}</span>
              </button>
              <button
                onClick={() => setViewMode('study')}
                className={`min-h-[36px] flex items-center gap-2 px-3 sm:px-4 py-1.5 transition-colors cursor-pointer ${
                  viewMode === 'study'
                    ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                    : 'bg-white text-zinc-600 hover:text-black dark:bg-black dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t.meditation.studyTab}</span>
              </button>
            </div>

            {/* Voice Over Toggle */}
            <button
              onClick={voice.toggleVoiceEnabled}
              title={voice.voiceEnabled ? (t.meditation.voiceOn || 'Voice ON') : (t.meditation.voiceOff || 'Voice OFF')}
              className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 border text-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                voice.voiceEnabled
                  ? 'bg-zinc-200 text-black border-black/20 dark:bg-zinc-800 dark:border-white/20 dark:text-white'
                  : 'bg-white text-zinc-500 border-black/10 dark:bg-black dark:border-white/10 dark:text-zinc-500'
              }`}
            >
              {voice.voiceEnabled ? <Mic className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <MicOff className="w-3.5 h-3.5" />}
              <span>{voice.voiceEnabled ? (t.meditation.voiceOn || 'Voice on') : (t.meditation.voiceOff || 'Voice off')}</span>
            </button>

            {/* Chimes Toggle */}
            <button
              onClick={toggleSoundChimes}
              title={soundChimesEnabled ? t.meditation.chimesOff : t.meditation.chimesOn}
              className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 border text-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                soundChimesEnabled
                  ? 'bg-zinc-200 text-black border-black/20 dark:bg-zinc-800 dark:border-white/20 dark:text-white'
                  : 'bg-white text-zinc-500 border-black/10 dark:bg-black dark:border-white/10 dark:text-zinc-500'
              }`}
            >
              {soundChimesEnabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
              <span>{soundChimesEnabled ? t.meditation.chimesOn : t.meditation.chimesOff}</span>
            </button>

            {wakeLockHeld && (
              <span
                className="inline-flex items-center gap-1.5 px-2 min-h-7 text-[10px] font-medium tracking-wide text-zinc-600 dark:text-zinc-400 border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] shrink-0"
                title={t.chrome.stayingAwake}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" aria-hidden />
                <span className="max-w-[7rem] truncate sm:max-w-none">{t.chrome.stayingAwake}</span>
              </span>
            )}

            {/* Close Button */}
            <button
              onClick={() => {
                voice.stopSpeaking();
                closeSession();
              }}
              title={t.meditation.closeModal}
              className="tap-target p-2 shrink-0 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Right: Close button is guaranteed reachable in top right corner */}
          <div className="flex sm:hidden items-center gap-1.5 shrink-0">
            {wakeLockHeld && (
              <span className="w-2 h-2 rounded-full bg-emerald-500" title={t.chrome.stayingAwake} />
            )}
            <button
              onClick={() => {
                voice.stopSpeaking();
                closeSession();
              }}
              title={t.meditation.closeModal}
              className="tap-target p-1.5 shrink-0 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Row 2: Mode Switcher + Voice + Chimes Controls */}
        <div className="flex sm:hidden items-center justify-between gap-1.5 w-full pt-1.5 mt-1 border-t border-black/5 dark:border-white/5">
          <div className="flex items-center gap-px bg-zinc-200 dark:bg-white/10 border border-zinc-200 dark:border-white/10 text-xs">
            <button
              onClick={() => setViewMode('practice')}
              className={`min-h-[30px] flex items-center gap-1 px-2 py-1 transition-colors cursor-pointer ${
                viewMode === 'practice'
                  ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                  : 'bg-white text-zinc-600 hover:text-black dark:bg-black dark:text-zinc-400'
              }`}
            >
              <Headphones className="w-3 h-3" />
              <span>{t.meditation.practiceTab}</span>
            </button>
            <button
              onClick={() => setViewMode('study')}
              className={`min-h-[30px] flex items-center gap-1 px-2 py-1 transition-colors cursor-pointer ${
                viewMode === 'study'
                  ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                  : 'bg-white text-zinc-600 hover:text-black dark:bg-black dark:text-zinc-400'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>{t.meditation.studyTab}</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={voice.toggleVoiceEnabled}
              title={voice.voiceEnabled ? (t.meditation.voiceOn || 'Voice ON') : (t.meditation.voiceOff || 'Voice OFF')}
              className={`min-h-[30px] px-2 py-1 border text-xs transition-colors flex items-center gap-1 cursor-pointer ${
                voice.voiceEnabled
                  ? 'bg-zinc-200 text-black border-black/20 dark:bg-zinc-800 dark:border-white/20 dark:text-white'
                  : 'bg-white text-zinc-500 border-black/10 dark:bg-black dark:border-white/10'
              }`}
            >
              {voice.voiceEnabled ? <Mic className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> : <MicOff className="w-3 h-3" />}
              <span className="text-[10px]">{voice.voiceEnabled ? (t.meditation.voiceOn || 'Voice') : (t.meditation.voiceOff || 'Mute')}</span>
            </button>
            <button
              onClick={toggleSoundChimes}
              title={soundChimesEnabled ? t.meditation.chimesOff : t.meditation.chimesOn}
              className={`min-h-[30px] px-2 py-1 border text-xs transition-colors flex items-center gap-1 cursor-pointer ${
                soundChimesEnabled
                  ? 'bg-zinc-200 text-black border-black/20 dark:bg-zinc-800 dark:border-white/20 dark:text-white'
                  : 'bg-white text-zinc-500 border-black/10 dark:bg-black dark:border-white/10'
              }`}
            >
              {soundChimesEnabled ? <Bell className="w-3 h-3" /> : <BellOff className="w-3 h-3" />}
              <span className="text-[10px]">{soundChimesEnabled ? (t.meditation.chimesOn || 'Chimes') : (t.meditation.chimesOff || 'Off')}</span>
            </button>
          </div>
        </div>

        {/* Sit strip on its own row from xl up — narrower widths use the select + in-body chips */}
        <div className="hidden xl:flex items-center gap-1 overflow-x-auto w-full min-w-0 pt-1.5 mt-1 border-t border-black/5 dark:border-white/5">
          {modules.map(mod => {
            const modLoc = t.meditation.modules.find(m => m.id === mod.id);
            const displayTitle = modLoc ? modLoc.title.split(':')[0] : mod.title.split(':')[0];
            const isSelected = mod.id === currentModule.id;
            return (
              <button
                key={mod.id}
                onClick={() => selectModule(mod.id)}
                className={`px-3 py-1 text-xs ${isBurmese ? 'font-burmese tracking-normal' : 'font-mono tracking-wider'} transition-colors shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                    : 'bg-white text-zinc-600 hover:text-black dark:bg-black dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {displayTitle}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Structural Layout */}
      <div className="relative flex-1 min-h-0 flex flex-col justify-between overflow-hidden">
        {viewMode === 'practice' && !hasBegun ? (
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
          <div className="flex flex-col items-center justify-start px-6 pt-4 pb-3 text-center max-w-md mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-serif text-black dark:text-white font-medium">
              {t.meditation.startFiveMin}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.meditation.sitFiveHint}
            </p>
            {/* Sit cartoon above module chips — compact so Close + Start stay on-screen at 375 */}
            <div className="w-full max-w-md mx-auto shrink-0">
              <PracticeSitCartoon
                moduleId={currentModule.id}
                breathingPhase={breathingPhase}
                breathingPace={breathingPace}
                phaseDurationMs={phaseMs}
                reduceMotion={reduceMotion}
                compact
                stepId={currentStep.id}
              />
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 max-w-lg">
              {modules.map(mod => {
                const modLoc = t.meditation.modules.find(m => m.id === mod.id);
                const label = modLoc ? modLoc.title.split(':')[0] : mod.title.split(':')[0];
                const isSelected = mod.id === currentModule.id;
                return (
                  <button
                    key={mod.id}
                    onClick={() => selectModule(mod.id)}
                    className={`px-3 py-1.5 text-[11px] ${isBurmese ? 'font-burmese tracking-normal' : 'font-mono tracking-wider'} border transition-colors ${
                      isSelected
                        ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                        : 'bg-white text-zinc-600 border-black/10 dark:bg-black dark:border-white/10 dark:text-zinc-400'
                    }`}
                  >
                    {String(mod.number).padStart(2, '0')} · {label}
                  </button>
                );
              })}
            </div>
            {/* Pre-sit settings: length, voice, chimes — quiet and centred */}
            <div className="w-full max-w-xs space-y-3">
              <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block">
                {t.meditation.beforeSit}
              </span>

              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block mb-1.5 text-left">
                  {t.meditation.sessionLength}
                </span>
                <div className="grid grid-cols-4 gap-1 p-1 bg-zinc-100 dark:bg-black border border-black/10 dark:border-white/10 text-[10px] font-mono">
                  {[
                    { label: t.meditation.openSit, value: null as number | null },
                    { label: `5 ${t.common.minutes}`, value: 5 },
                    { label: `10 ${t.common.minutes}`, value: 10 },
                    { label: `20 ${t.common.minutes}`, value: 20 },
                  ].map(opt => (
                    <button
                      key={String(opt.value)}
                      onClick={() => setTargetSessionMinutes(opt.value)}
                      className={`tap-target py-1 text-center transition-colors uppercase font-medium ${
                        targetSessionMinutes === opt.value
                          ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={voice.toggleVoiceEnabled}
                  className={`tap-target px-2 py-1 border text-[10px] font-mono uppercase transition-colors flex items-center justify-center gap-1.5 ${
                    voice.voiceEnabled
                      ? 'bg-zinc-200 text-black border-black/20 dark:bg-zinc-800 dark:border-white/20 dark:text-white'
                      : 'bg-white text-zinc-500 border-black/10 dark:bg-black dark:border-white/10 dark:text-zinc-500'
                  }`}
                >
                  {voice.voiceEnabled ? <Mic className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> : <MicOff className="w-3 h-3" />}
                  <span>{voice.voiceEnabled ? t.meditation.voiceOn : t.meditation.voiceOff}</span>
                </button>
                <button
                  onClick={toggleSoundChimes}
                  className={`tap-target px-2 py-1 border text-[10px] font-mono uppercase transition-colors flex items-center justify-center gap-1.5 ${
                    soundChimesEnabled
                      ? 'bg-zinc-200 text-black border-black/20 dark:bg-zinc-800 dark:border-white/20 dark:text-white'
                      : 'bg-white text-zinc-500 border-black/10 dark:bg-black dark:border-white/10 dark:text-zinc-500'
                  }`}
                >
                  {soundChimesEnabled ? <Bell className="w-3 h-3" /> : <BellOff className="w-3 h-3" />}
                  <span>{soundChimesEnabled ? t.meditation.chimesOn : t.meditation.chimesOff}</span>
                </button>
              </div>

              {isBurmese && voice.voiceEnabled && !voice.hasBurmeseVoice && (
                <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 text-center italic">
                  {t.meditation.noBurmeseVoice}
                </p>
              )}
            </div>
          </div>
          </div>
          <div className="shrink-0 px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-black/10 dark:border-white/10 bg-white/90 dark:bg-[#070709]/90 backdrop-blur-md flex justify-center">
            <button
              onClick={() => beginSit()}
              className="tap-target px-8 bg-black text-white dark:bg-white dark:text-black font-semibold text-base inline-flex items-center gap-2 border border-black dark:border-white"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{t.meditation.startFiveMin}</span>
            </button>
          </div>
          </div>
        ) : viewMode === 'practice' ? (
          /* ============================================================
             PRACTICE MODE: Asymmetrical Editorial Meditation Studio
             ============================================================ */
          <div className="flex-1 min-h-0 flex flex-col w-full max-w-7xl mx-auto">
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-8 py-4 sm:py-6 flex flex-col justify-between">
            <div className="w-full max-w-lg mx-auto mb-3 sm:mb-4 shrink-0 sm:max-w-xl">
              <PracticeSitCartoon
                moduleId={currentModule.id}
                breathingPhase={breathingPhase}
                breathingPace={breathingPace}
                phaseDurationMs={phaseMs}
                reduceMotion={reduceMotion}
                compact
                stepId={currentStep.id}
              />
            </div>
            {/* Top Segmented Progress Rail */}
            <div className="w-full flex flex-col gap-2 border-b border-black/10 dark:border-white/10 pb-3 sm:pb-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-black dark:text-white font-medium truncate">{localizedModule.title}</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                  <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-black dark:text-white tabular-nums">
                      {t.meditation.remaining} {formatTime(remainingSeconds)}
                    </span>
                  </div>
                  <span className="text-sm text-zinc-500">
                    {currentStepIndex + 1} / {totalSteps}
                  </span>
                </div>
              </div>

              {/* Segmented Timeline */}
              <div className="w-full flex items-center gap-1 py-1">
                {currentModule.practiceSteps.map((step, idx) => {
                  const isActive = idx === currentStepIndex;
                  const isCompleted = idx < currentStepIndex;
                  return (
                    <button
                      key={step.id}
                      onClick={() => goToStep(idx)}
                      title={`${t.common.step} ${idx + 1}: ${(localizedModule as { practiceSteps?: Array<{ id: string; title: string }> }).practiceSteps?.find(s => s.id === step.id)?.title ?? step.title}`}
                      className="group relative flex-1 h-1.5 sm:h-1 bg-zinc-200 dark:bg-zinc-900 border border-black/5 dark:border-white/5 transition-all overflow-hidden"
                    >
                      <div
                        className={`h-full transition-all duration-300 ${
                          isActive
                            ? 'bg-black dark:bg-white'
                            : isCompleted
                            ? 'bg-zinc-400 dark:bg-zinc-500'
                            : 'bg-transparent'
                        }`}
                        style={
                          isActive && stepDuration > 0
                            ? {
                                width: `${Math.min(
                                  100,
                                  ((stepDuration - stepSecondsRemaining) / stepDuration) * 100
                                )}%`,
                              }
                            : {}
                        }
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetrical Studio Spread: Left Anchor (Meta) + Right Focus (Text) */}
            <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-6 sm:gap-8 items-start lg:items-center my-4 sm:my-6">
              {/* Lineage comparison lives in Study — keep first sit on the instruction. */}
              <div className="flex md:col-span-5 lg:col-span-4 flex-col gap-3 sm:gap-4 text-left border-l-2 border-black/15 dark:border-white/15 pl-4 sm:pl-6 order-2 lg:order-1">
                <div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block mb-1">
                    {isBurmese ? 'အစဉ်အလာ' : 'Tradition'}
                  </span>
                  <div className="inline-block px-2.5 py-1 bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white tracking-wider uppercase font-semibold">
                    {localizedStep.traditionLabel}
                  </div>
                </div>

                {currentStep.paliOrJapaneseTerm && (
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block mb-1">
                      {isBurmese ? 'ဝေါဟာရ' : 'Term'}
                    </span>
                    <div className="p-3 bg-zinc-50 dark:bg-[#08080a] border border-black/10 dark:border-white/10 font-mono">
                      <div className="text-base font-serif italic text-black dark:text-white">
                        {currentStep.paliOrJapaneseTerm.script}
                      </div>
                      <div className="text-xs text-zinc-700 dark:text-zinc-300 mt-0.5 font-semibold">
                        {currentStep.paliOrJapaneseTerm.term}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-1">
                        {currentStep.paliOrJapaneseTerm.definition}
                      </div>
                    </div>
                  </div>
                )}

                {/* Voice Guided Meditation Controls */}
                <div className="pt-1">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block mb-1.5">
                    [{t.meditation.voiceGuide || 'Voice guidance'}]
                  </span>
                  <div className="p-3 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {voice.isSpeaking ? (
                          <Activity className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-zinc-500" />
                        )}
                        <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-black dark:text-white">
                          {voice.isSpeaking ? (t.meditation.voiceSpeaking || 'Speaking') : (t.meditation.voiceReady || 'Ready')}
                        </span>
                      </div>
                      <button
                        onClick={() => voice.speakStep(localizedStep.title, localizedStep.instruction, localizedStep.subtext)}
                        title={t.meditation.replayInstruction || 'Replay Prompt'}
                        className="px-2 py-0.5 text-[9px] font-mono uppercase bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-black dark:text-white border border-black/10 dark:border-white/10 flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-2.5 h-2.5" />
                        <span>{t.meditation.replayInstruction || 'Replay'}</span>
                      </button>
                    </div>

                    {isBurmese && !voice.hasBurmeseVoice && (
                      <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 italic">
                        {t.meditation.noBurmeseVoice || 'No Burmese speech synthesizer detected; visual guidance active.'}
                      </p>
                    )}

                    {voice.languageVoices && voice.languageVoices.length > 1 && (
                      <div className="flex items-center gap-2 pt-1 border-t border-black/5 dark:border-white/5">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase">{t.meditation.voiceSelect || 'Voice'}:</span>
                        <select
                          value={voice.selectedVoiceURI || ''}
                          onChange={e => voice.setSelectedVoiceURI(e.target.value || null)}
                          className="flex-1 bg-transparent text-[10px] font-mono text-black dark:text-white border border-black/10 dark:border-white/10 px-1.5 py-0.5 cursor-pointer truncate"
                        >
                          <option value="" className="bg-white dark:bg-zinc-900 text-black dark:text-white">
                            {t.meditation.voiceDefault || 'System Default'}
                          </option>
                          {voice.languageVoices.map(v => (
                            <option key={v.voiceURI} value={v.voiceURI} className="bg-white dark:bg-zinc-900 text-black dark:text-white">
                              {voice.formatVoiceName(v)}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="flex items-center gap-2 pt-1 border-t border-black/5 dark:border-white/5">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase">{t.meditation.voiceVolume}:</span>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={voice.voiceVolume}
                        onChange={e => voice.setVoiceVolume(parseFloat(e.target.value))}
                        className="flex-1 h-1 bg-zinc-200 dark:bg-zinc-800 appearance-none cursor-pointer"
                      />
                      <span className="text-[9px] font-mono text-black dark:text-white w-7 text-right">
                        {Math.round(voice.voiceVolume * 100)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Breathing rhythm */}
                <div className="pt-1">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block mb-1.5">
                    {t.meditation.breathingRhythm}
                  </span>
                  <div className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
                    <div
                      className="relative flex items-center justify-center shrink-0"
                      style={{ width: breathFeel.size, height: breathFeel.size }}
                    >
                      <div
                        className="absolute rounded-full border border-black/30 dark:border-white/30 bg-black/10 dark:bg-white/10"
                        style={{
                          inset: 8,
                          transform: reduceMotion ? 'none' : `scale(${breathScale})`,
                          opacity: reduceMotion
                            ? 0.7
                            : breathingPhase === 'rest'
                            ? 0.35
                            : breathingPhase === 'hold'
                            ? 0.9
                            : 0.7,
                          transition: breathTransition,
                        }}
                      />
                      <div className="absolute rounded-full border border-black/15 dark:border-white/15" style={{ inset: 2, opacity: 0.5 }} />
                    </div>
                    <div className="text-xs font-mono uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                      <span className="text-black dark:text-white font-semibold">{t.visualizer[breathingPhase]}</span>
                    </div>
                  </div>
                </div>

                {/* Session Target Duration Preset */}
                <div className="pt-1">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block mb-1.5">
                    {t.meditation.sessionLength}
                  </span>
                  <div className="grid grid-cols-4 gap-1 p-1 bg-zinc-100 dark:bg-black border border-black/10 dark:border-white/10 text-[10px] font-mono">
                    {[
                      { label: t.meditation.openSit, value: null as number | null },
                      { label: `5 ${t.common.minutes}`, value: 5 },
                      { label: `10 ${t.common.minutes}`, value: 10 },
                      { label: `20 ${t.common.minutes}`, value: 20 },
                    ].map(opt => (
                      <button
                        key={String(opt.value)}
                        onClick={() => setTargetSessionMinutes(opt.value)}
                        className={`tap-target py-1 text-center transition-colors uppercase font-medium ${
                          targetSessionMinutes === opt.value
                            ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {targetSessionMinutes && (
                    <div className="mt-1.5 text-[9px] font-mono text-zinc-500 flex justify-between">
                      <span>{t.meditation.sessionLength}: {targetSessionMinutes} {t.common.minutes}</span>
                      <span>
                        {t.meditation.remaining} {Math.max(0, Math.ceil((targetSessionMinutes * 60 - totalSessionSeconds) / 60))} {t.common.minutes}
                      </span>
                    </div>
                  )}
                </div>

                {/* Acoustic Sound Bell Triggers */}
                <div className="pt-1">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block mb-1.5">
                    {t.common.soundChimes}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => engine?.playSingingBowl(432, 5.0)}
                      className="tap-target px-2 py-1 bg-zinc-50 dark:bg-[#09090b] hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-[10px] font-mono uppercase text-zinc-800 dark:text-zinc-200 transition-colors flex items-center justify-center gap-1"
                    >
                      <Bell className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      <span>{t.meditation.bowl}</span>
                    </button>
                    <button
                      onClick={() => engine?.playStepTransitionChime('burmese_kyeezee')}
                      className="min-h-[36px] px-2 py-1 bg-zinc-50 dark:bg-[#09090b] hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-[10px] font-mono uppercase text-zinc-800 dark:text-zinc-200 transition-colors flex items-center justify-center gap-1"
                    >
                      <Bell className="w-3 h-3 text-zinc-500" />
                      <span>KYEEZEE</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column (8 cols): Primary Editorial Typography */}
              <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-center text-left order-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentModule.id}-${currentStep.id}`}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: reduceMotion ? 0.01 : 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className="space-y-4 sm:space-y-6"
                  >
                    {/* Primary Display Title */}
                    <div className="flex items-start gap-4 sm:gap-6">
                      <div
                        className="relative mt-1 sm:mt-2 flex items-center justify-center shrink-0"
                        style={{ width: breathFeel.size, height: breathFeel.size }}
                        aria-hidden="true"
                      >
                        <div
                          className={`absolute rounded-full border border-black/25 dark:border-white/25 ${
                            breathingPace === 'open'
                              ? 'bg-black/10 dark:bg-white/10'
                              : breathingPace === 'noting'
                              ? 'bg-black/25 dark:bg-white/25'
                              : 'bg-black/15 dark:bg-white/15'
                          }`}
                          style={{
                            inset: 6,
                            transform: reduceMotion ? 'none' : `scale(${breathScale})`,
                            opacity: reduceMotion
                              ? 0.65
                              : breathingPhase === 'rest'
                              ? 0.32
                              : breathingPhase === 'hold'
                              ? 0.92
                              : 0.72,
                            transition: breathTransition,
                          }}
                        />
                        <div className="absolute rounded-full border border-black/10 dark:border-white/10" style={{ inset: 0, opacity: 0.45 }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-3 mb-1.5">
                          <span className="text-sm text-zinc-500">
                            {currentStepIndex + 1}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                            {t.visualizer[breathingPhase]}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-[#0a0a0a] dark:text-white leading-tight">
                          {localizedStep.title}
                        </h2>
                      </div>
                    </div>

                    {/* Instruction Paragraph */}
                    <div className="border-t border-black/10 dark:border-white/10 pt-4 sm:pt-6">
                      <p className="text-base sm:text-xl md:text-2xl font-light leading-relaxed text-zinc-800 dark:text-zinc-200">
                        {localizedStep.instruction}
                      </p>

                      {localizedStep.subtext && (
                        <p className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-black/5 dark:border-white/5 text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400 italic leading-relaxed">
                          {'//'} {localizedStep.subtext}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            </div>

            {/* Sticky sit strip + transport — always visible at 375 without scrolling */}
            <div className="shrink-0 border-t border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#070709]/95 backdrop-blur-md px-4 sm:px-8 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex-1 grid grid-cols-4 gap-0.5 p-0.5 bg-zinc-100 dark:bg-black border border-black/10 dark:border-white/10 text-[10px] font-mono min-w-0">
                  {[
                    { label: t.meditation.openSit, value: null as number | null },
                    { label: '5', value: 5 },
                    { label: '10', value: 10 },
                    { label: '20', value: 20 },
                  ].map(opt => (
                    <button
                      key={String(opt.value)}
                      type="button"
                      onClick={() => setTargetSessionMinutes(opt.value)}
                      className={`tap-target py-1 text-center transition-colors uppercase font-medium ${
                        targetSessionMinutes === opt.value
                          ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => engine?.playSingingBowl(432, 5.0)}
                  className="tap-target px-2.5 py-1 bg-zinc-50 dark:bg-[#09090b] hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-[10px] font-mono uppercase text-zinc-800 dark:text-zinc-200 transition-colors inline-flex items-center justify-center gap-1 shrink-0"
                >
                  <Bell className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                  <span>{t.meditation.bowl}</span>
                </button>
              </div>

              {/* Bottom Transport Console */}
              <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-4 font-mono text-xs">
                {/* Left Utilities */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleAutoAdvance}
                    className={`min-h-[44px] sm:min-h-0 px-3 py-1.5 border transition-colors ${
                      autoAdvance
                        ? 'bg-black text-white dark:bg-zinc-800 dark:border-white/20 dark:text-white'
                        : 'bg-white text-zinc-600 border-black/10 dark:bg-black dark:border-white/10 dark:text-zinc-500'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{autoAdvance ? t.common.autoAdvance : t.common.autoAdvance}</span>
                    </div>
                  </button>

                  <button
                    onClick={() => goToStep(0)}
                    title={t.common.reset}
                    className="min-h-[44px] sm:min-h-0 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5 uppercase"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.common.reset}</span>
                  </button>
                </div>

                {/* Center Stepper Controls */}
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={goToPrevStep}
                    disabled={isFirstStep}
                    className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-300 transition-colors flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={togglePause}
                    className="min-h-[44px] px-6 py-2 bg-black text-white dark:bg-white dark:text-black font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
                    <span>{isPaused ? t.common.play : t.common.pause}</span>
                  </button>

                  <button
                    onClick={goToNextStep}
                    disabled={isLastStep}
                    className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-300 transition-colors flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Right: Mode Switch */}
                <div className="flex justify-end">
                  <button
                    onClick={() => setViewMode('study')}
                    className="min-h-[44px] sm:min-h-0 px-4 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-300 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t.meditation.studyTab}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ============================================================
             STUDY MODE: Editorial Comparative Spread & Scholarly Text
             ============================================================ */
          <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8 pb-[max(2rem,calc(1.5rem+env(safe-area-inset-bottom)))] max-w-6xl mx-auto w-full space-y-6 sm:space-y-8">
            {/* Header Spread */}
            <div className="border-b border-black/10 dark:border-white/10 pb-5 sm:pb-6 text-left space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 bg-zinc-100 dark:bg-black text-[10px] font-mono uppercase tracking-widest text-zinc-700 dark:text-zinc-400 border border-black/10 dark:border-white/10 font-semibold">
                      {t.meditation.comparativeBridge}
                    </span>
                    <span className="text-zinc-400 dark:text-zinc-600">/</span>
                    <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                      Zen · Myanmar Theravāda
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-display italic tracking-tight text-black dark:text-white">
                    {t.meditation.headerSubtitle || 'Guided Practice & Comparative Scholarship'}
                  </h2>
                </div>

                {/* Return to Practice Button */}
                <button
                  onClick={() => setViewMode('practice')}
                  className="min-h-[40px] px-4 py-2 bg-black text-white dark:bg-white dark:text-black font-semibold text-xs tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shrink-0 self-start sm:self-auto cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{t.meditation.studyChrome?.returnToPractice || t.common.practice}</span>
                </button>
              </div>
            </div>

            {/* Sub-tab Navigation Matrix - Sticky on scroll */}
            <div className="sticky top-0 z-10 -mx-4 px-4 sm:-mx-8 sm:px-8 py-2 bg-[#F9F9F8]/95 dark:bg-[#050505]/95 backdrop-blur-md border-b border-black/10 dark:border-white/10">
              <div
                className="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-black border border-black/10 dark:border-white/10 text-xs font-mono overflow-x-auto no-scrollbar sm:flex-wrap"
                role="tablist"
                aria-label={t.meditation.studyChrome?.subtabsAriaLabel || 'Study Subsections'}
              >
                <button
                  role="tab"
                  aria-selected={studySection === 'modules'}
                  onClick={() => setStudySection('modules')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                    studySection === 'modules'
                      ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{t.meditation.studySubtabs?.modules || 'Syllabus Modules'}</span>
                </button>

                <button
                  role="tab"
                  aria-selected={studySection === 'matrix'}
                  onClick={() => setStudySection('matrix')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                    studySection === 'matrix'
                      ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <Table className="w-3.5 h-3.5" />
                  <span>{t.meditation.studySubtabs?.philosophyMatrix || 'Technique Matrix'}</span>
                </button>

                <button
                  role="tab"
                  aria-selected={studySection === 'glossary'}
                  onClick={() => setStudySection('glossary')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                    studySection === 'glossary'
                      ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{t.meditation.studySubtabs?.glossary || 'Glossary Cards'}</span>
                </button>

                <button
                  role="tab"
                  aria-selected={studySection === 'progression'}
                  onClick={() => setStudySection('progression')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                    studySection === 'progression'
                      ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <Milestone className="w-3.5 h-3.5" />
                  <span>{t.meditation.studySubtabs?.progression || 'Practice Timeline'}</span>
                </button>

                <button
                  role="tab"
                  aria-selected={studySection === 'journal'}
                  onClick={() => setStudySection('journal')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                    studySection === 'journal'
                      ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{t.meditation.studySubtabs?.journal || 'Practice Journal'}</span>
                </button>

                <button
                  role="tab"
                  aria-selected={studySection === 'analytics'}
                  onClick={() => setStudySection('analytics')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                    studySection === 'analytics'
                      ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{t.meditation.studySubtabs?.analytics || 'Analytics & Heatmap'}</span>
                </button>
              </div>
            </div>

            {/* SUB-VIEW 1: TECHNIQUE MATRIX & CORE ESSENCE */}
            {studySection === 'matrix' && (
              <div className="space-y-6 text-left">
                {/* 1. Core Essence Placards */}
                <div className="space-y-3">
                  <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                    {'// 001. CORE PHILOSOPHICAL ESSENCE'}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Zen Core Essence */}
                    <div className="p-5 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-black dark:text-white">
                          {t.meditation.philosophyGuide?.coreEssence.zen.tradition || '[Mahāyāna Zen]'}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 border border-black/5 dark:border-white/5 text-zinc-600 dark:text-zinc-400">
                          {t.meditation.philosophyGuide?.coreEssence.zen.tag || 'Original Completeness'}
                        </span>
                      </div>
                      <p className="text-base sm:text-lg font-serif italic text-black dark:text-white font-medium leading-snug">
                        “{t.meditation.philosophyGuide?.coreEssence.zen.summary}”
                      </p>
                    </div>

                    {/* Myanmar Theravada Core Essence */}
                    <div className="p-5 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-black dark:text-white">
                          {t.meditation.philosophyGuide?.coreEssence.theravada.tradition || '[Myanmar Theravāda]'}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 border border-black/5 dark:border-white/5 text-zinc-600 dark:text-zinc-400">
                          {t.meditation.philosophyGuide?.coreEssence.theravada.tag || 'Empirical Discernment'}
                        </span>
                      </div>
                      <p className="text-base sm:text-lg font-serif italic text-black dark:text-white font-medium leading-snug">
                        “{t.meditation.philosophyGuide?.coreEssence.theravada.summary}”
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Mechanics of Practice Matrix */}
                <div className="space-y-3 pt-2">
                  <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                    {'// 002. TECHNIQUE COMPARISON MATRIX (MECHANICS OF PRACTICE)'}
                  </div>

                  <div className="bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-950 font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                          <th className="p-3.5 w-1/4">Dimension</th>
                          <th className="p-3.5 w-3/8 text-black dark:text-white font-semibold">Zen (只管打坐)</th>
                          <th className="p-3.5 w-3/8 text-black dark:text-white font-semibold">Myanmar Theravāda (ဝိပဿနာ)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/5 dark:divide-white/5 font-sans">
                        {t.meditation.philosophyGuide?.techniqueMatrix.items.map((item, idx) => (
                          <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors">
                            <td className="p-3.5 font-mono text-[11px] text-zinc-500 uppercase tracking-wider font-medium">
                              {item.dimension}
                            </td>
                            <td className="p-3.5 text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed font-light">
                              {item.zen}
                            </td>
                            <td className="p-3.5 text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed font-light">
                              {item.theravada}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW 2: GLOSSARY CARDS (MUSEUM PLACARD STYLE) */}
            {studySection === 'glossary' && (
              <div className="space-y-6 text-left">
                <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                  {'// 003. MUSEUM PLACARD GLOSSARY (ORIGINAL SCRIPTS & 2-SENTENCE DEFINITIONS)'}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Zen Glossary */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                      <span className="w-2 h-2 bg-black dark:bg-white" />
                      <span>{t.meditation.philosophyGuide?.glossary.zenTitle || 'Zen Concepts (禅)'}</span>
                    </div>

                    <div className="space-y-3">
                      {t.meditation.philosophyGuide?.glossary.zen.map((card, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-2 hover:border-black/30 dark:hover:border-white/30 transition-colors"
                        >
                          <div className="flex items-baseline justify-between border-b border-black/5 dark:border-white/5 pb-2">
                            <div className="flex items-baseline gap-2">
                              <span className="text-xl font-serif text-black dark:text-white">{card.script}</span>
                              <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">{card.term}</span>
                            </div>
                            <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                              {card.label}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                            {card.definition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Myanmar Theravada Glossary */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                      <span className="w-2 h-2 bg-amber-600 dark:bg-amber-400" />
                      <span>{t.meditation.philosophyGuide?.glossary.theravadaTitle || 'Myanmar Theravāda Concepts (ထေရဝါဒ)'}</span>
                    </div>

                    <div className="space-y-3">
                      {t.meditation.philosophyGuide?.glossary.theravada.map((card, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-2 hover:border-black/30 dark:hover:border-white/30 transition-colors"
                        >
                          <div className="flex items-baseline justify-between border-b border-black/5 dark:border-white/5 pb-2">
                            <div className="flex items-baseline gap-2">
                              <span className="text-lg font-serif text-black dark:text-white">{card.script}</span>
                              <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">{card.term}</span>
                            </div>
                            <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                              {card.label}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                            {card.definition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW 3: PRACTITIONER PROGRESSION TIMELINE */}
            {studySection === 'progression' && (
              <div className="space-y-6 text-left">
                {/* Header & Controls Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b border-black/10 dark:border-white/10">
                  <div>
                    <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                      {'// 004. '}{t.meditation.progressionRoadmap}
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {t.meditation.philosophyGuide?.progression.subtitle}
                    </p>
                  </div>

                  {/* Visual Style & Filter Controls */}
                  <div className="flex items-center gap-2">
                    {/* Style Switcher: Cartoon vs Blueprint */}
                    <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 p-0.5">
                      <button
                        onClick={() => setProgressionStyle('ink')}
                        className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                          progressionStyle === 'ink'
                            ? 'bg-black text-white dark:bg-white dark:text-black font-bold shadow-xs'
                            : 'text-zinc-500 hover:text-black dark:hover:text-white'
                        }`}
                      >
                        <span>✒️</span>
                        <span>{t.meditation.styleInk}</span>
                      </button>
                      <button
                        onClick={() => setProgressionStyle('blueprint')}
                        className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                          progressionStyle === 'blueprint'
                            ? 'bg-black text-white dark:bg-white dark:text-black font-bold shadow-xs'
                            : 'text-zinc-500 hover:text-black dark:hover:text-white'
                        }`}
                      >
                        <span>📐</span>
                        <span>{t.meditation.styleBlueprint}</span>
                      </button>
                    </div>

                    {/* Tradition Filter */}
                    <div className="hidden sm:flex items-center bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 p-0.5 text-[10px] font-mono">
                      <button
                        onClick={() => setActiveProgressionTradition('all')}
                        className={`px-2 py-1 uppercase ${
                          activeProgressionTradition === 'all'
                            ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                            : 'text-zinc-500'
                        }`}
                      >
                        ALL
                      </button>
                      <button
                        onClick={() => setActiveProgressionTradition('zen')}
                        className={`px-2 py-1 uppercase ${
                          activeProgressionTradition === 'zen'
                            ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                            : 'text-zinc-500'
                        }`}
                      >
                        ZEN
                      </button>
                      <button
                        onClick={() => setActiveProgressionTradition('theravada')}
                        className={`px-2 py-1 uppercase ${
                          activeProgressionTradition === 'theravada'
                            ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                            : 'text-zinc-500'
                        }`}
                      >
                        VIPASSANĀ
                      </button>
                    </div>
                  </div>
                </div>

                {/* Lineage diagrams stay in Study. */}

                {/* Detailed 5-Stage Roadmap Dual Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Zen Progression (5 Stages) */}
                  {(activeProgressionTradition === 'all' || activeProgressionTradition === 'zen') && (
                    <div className="p-5 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-6">
                      <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-black dark:bg-white rounded-xs" />
                          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-black dark:text-white">
                            {t.meditation.philosophyGuide?.progression.zen.lineage || '[Zen Progression]'}
                          </h3>
                        </div>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 uppercase">
                          {t.meditation.milestonesFive}
                        </span>
                      </div>

                      <div className="space-y-6">
                        {t.meditation.philosophyGuide?.progression.zen.steps.map((step, idx) => {
                          const stageKey = `zen-${idx}`;
                          const isExpanded = expandedMilestone === stageKey;

                          return (
                            <div
                              key={idx}
                              className="p-4 bg-zinc-50/70 dark:bg-black/40 border border-black/10 dark:border-white/10 space-y-3.5 transition-all hover:border-black/30 dark:hover:border-white/30"
                            >
                              {/* Header Row */}
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-3">
                                  <span className="w-7 h-7 rounded-none bg-black text-white dark:bg-white dark:text-black text-xs font-mono font-bold flex items-center justify-center shrink-0">
                                    {step.step}
                                  </span>
                                  <div>
                                    <div className="font-mono text-xs font-bold text-black dark:text-white uppercase tracking-wider">
                                      {step.name}
                                    </div>
                                    <p className="text-xs text-zinc-600 dark:text-zinc-400 font-light mt-0.5 leading-relaxed">
                                      {step.description}
                                    </p>
                                  </div>
                                </div>

                                <button
                                  onClick={() => setExpandedMilestone(isExpanded ? null : stageKey)}
                                  className="text-[10px] font-mono uppercase px-2 py-1 bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white shrink-0"
                                >
                                  {isExpanded ? 'LESS ▲' : 'DETAILS ▼'}
                                </button>
                              </div>

                              {/* Guided Animation Preview (Calligraphic Ink Storyboard or Technical Blueprint) */}
                              <div className="overflow-hidden">
                                {progressionStyle === 'ink' ? (
                                  idx === 0 ? <CartoonSettlingMonk /> :
                                  idx === 1 ? <CartoonObservingMonk /> :
                                  idx === 2 ? <CartoonSamadhiMonk /> :
                                  idx === 3 ? <CartoonDissolutionMonk /> :
                                  <CartoonAwakeningMonk />
                                ) : (
                                  idx === 0 ? <ZenSettlingAnimation className="w-full h-28" /> :
                                  idx === 1 ? <ZenObservingAnimation className="w-full h-28" /> :
                                  idx === 2 ? <ZenBeingAnimation className="w-full h-28" /> :
                                  idx === 3 ? <ZenBeingAnimation className="w-full h-28" /> :
                                  <ZenBeingAnimation className="w-full h-28" />
                                )}
                              </div>

                              {/* Expanded In-Depth Experiential Contents */}
                              {isExpanded && (
                                <div className="pt-3 border-t border-black/10 dark:border-white/10 space-y-3 font-sans text-xs">
                                  {/* Psychological Experience */}
                                  {step.experience && (
                                    <div className="p-2.5 bg-amber-50/60 dark:bg-[#181308] border-l-2 border-amber-500 space-y-1">
                                      <div className="font-mono text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                                        <Sparkles className="w-3 h-3 text-amber-500" />
                                        <span>DIRECT PSYCHOLOGICAL EXPERIENCE:</span>
                                      </div>
                                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                        {step.experience}
                                      </p>
                                    </div>
                                  )}

                                  {/* Pitfalls & Antidotes Grid */}
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                                    {step.pitfalls && (
                                      <div className="p-2 bg-rose-50/50 dark:bg-[#1a0c0f] border border-rose-200 dark:border-rose-900/40">
                                        <div className="font-mono text-[9px] font-bold text-rose-700 dark:text-rose-400 uppercase">
                                          ⚠️ COMMON TRAPS:
                                        </div>
                                        <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                                          {step.pitfalls}
                                        </p>
                                      </div>
                                    )}
                                    {step.antidotes && (
                                      <div className="p-2 bg-emerald-50/50 dark:bg-[#0c1a12] border border-emerald-200 dark:border-emerald-900/40">
                                        <div className="font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                                          🌱 SKILLFUL ANTIDOTE:
                                        </div>
                                        <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                                          {step.antidotes}
                                        </p>
                                      </div>
                                    )}
                                  </div>

                                  {/* Audio Setting & Daily Challenge */}
                                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-2 bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 font-mono text-[10px]">
                                    <div className="text-zinc-600 dark:text-zinc-400">
                                      <span className="font-bold text-black dark:text-white uppercase">FREQUENCY: </span>
                                      <span>{step.audioRec}</span>
                                    </div>
                                    <div className="text-zinc-600 dark:text-zinc-400">
                                      <span className="font-bold text-black dark:text-white uppercase">PRACTICE: </span>
                                      <span>{step.dailyChallenge}</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Myanmar Theravada Progression (5 Stages) */}
                  {(activeProgressionTradition === 'all' || activeProgressionTradition === 'theravada') && (
                    <div className="p-5 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-6">
                      <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-amber-600 dark:bg-amber-400 rounded-xs" />
                          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-black dark:text-white">
                            {t.meditation.philosophyGuide?.progression.theravada.lineage || '[Myanmar Vipassanā Progression]'}
                          </h3>
                        </div>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 uppercase">
                          {t.meditation.milestonesFive}
                        </span>
                      </div>

                      <div className="space-y-6">
                        {t.meditation.philosophyGuide?.progression.theravada.steps.map((step, idx) => {
                          const stageKey = `theravada-${idx}`;
                          const isExpanded = expandedMilestone === stageKey;

                          return (
                            <div
                              key={idx}
                              className="p-4 bg-zinc-50/70 dark:bg-black/40 border border-black/10 dark:border-white/10 space-y-3.5 transition-all hover:border-black/30 dark:hover:border-white/30"
                            >
                              {/* Header Row */}
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-3">
                                  <span className="w-7 h-7 rounded-none bg-amber-600 text-white dark:bg-amber-400 dark:text-black text-xs font-mono font-bold flex items-center justify-center shrink-0">
                                    {step.step}
                                  </span>
                                  <div>
                                    <div className="font-mono text-xs font-bold text-black dark:text-white uppercase tracking-wider">
                                      {step.name}
                                    </div>
                                    <p className="text-xs text-zinc-600 dark:text-zinc-400 font-light mt-0.5 leading-relaxed">
                                      {step.description}
                                    </p>
                                  </div>
                                </div>

                                <button
                                  onClick={() => setExpandedMilestone(isExpanded ? null : stageKey)}
                                  className="text-[10px] font-mono uppercase px-2 py-1 bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white shrink-0"
                                >
                                  {isExpanded ? 'LESS ▲' : 'DETAILS ▼'}
                                </button>
                              </div>

                              {/* Guided Animation Preview (Calligraphic Ink Storyboard or Technical Blueprint) */}
                              <div className="overflow-hidden">
                                {progressionStyle === 'ink' ? (
                                  idx === 0 ? <CartoonSettlingMonk /> :
                                  idx === 1 ? <CartoonObservingMonk /> :
                                  idx === 2 ? <CartoonSamadhiMonk /> :
                                  idx === 3 ? <CartoonDissolutionMonk /> :
                                  <CartoonAwakeningMonk />
                                ) : (
                                  idx === 0 ? <TheravadaConcentrationAnimation className="w-full h-28" /> :
                                  idx === 1 ? <TheravadaDeconstructionAnimation className="w-full h-28" /> :
                                  idx === 2 ? <TheravadaInsightAnimation className="w-full h-28" /> :
                                  idx === 3 ? <TheravadaDeconstructionAnimation className="w-full h-28" /> :
                                  <TheravadaInsightAnimation className="w-full h-28" />
                                )}
                              </div>

                              {/* Expanded In-Depth Experiential Contents */}
                              {isExpanded && (
                                <div className="pt-3 border-t border-black/10 dark:border-white/10 space-y-3 font-sans text-xs">
                                  {/* Psychological Experience */}
                                  {step.experience && (
                                    <div className="p-2.5 bg-amber-50/60 dark:bg-[#181308] border-l-2 border-amber-500 space-y-1">
                                      <div className="font-mono text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                                        <Sparkles className="w-3 h-3 text-amber-500" />
                                        <span>DIRECT PSYCHOLOGICAL EXPERIENCE:</span>
                                      </div>
                                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                        {step.experience}
                                      </p>
                                    </div>
                                  )}

                                  {/* Pitfalls & Antidotes Grid */}
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                                    {step.pitfalls && (
                                      <div className="p-2 bg-rose-50/50 dark:bg-[#1a0c0f] border border-rose-200 dark:border-rose-900/40">
                                        <div className="font-mono text-[9px] font-bold text-rose-700 dark:text-rose-400 uppercase">
                                          ⚠️ COMMON TRAPS:
                                        </div>
                                        <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                                          {step.pitfalls}
                                        </p>
                                      </div>
                                    )}
                                    {step.antidotes && (
                                      <div className="p-2 bg-emerald-50/50 dark:bg-[#0c1a12] border border-emerald-200 dark:border-emerald-900/40">
                                        <div className="font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                                          🌱 SKILLFUL ANTIDOTE:
                                        </div>
                                        <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                                          {step.antidotes}
                                        </p>
                                      </div>
                                    )}
                                  </div>

                                  {/* Audio Setting & Daily Challenge */}
                                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-2 bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 font-mono text-[10px]">
                                    <div className="text-zinc-600 dark:text-zinc-400">
                                      <span className="font-bold text-black dark:text-white uppercase">FREQUENCY: </span>
                                      <span>{step.audioRec}</span>
                                    </div>
                                    <div className="text-zinc-600 dark:text-zinc-400">
                                      <span className="font-bold text-black dark:text-white uppercase">PRACTICE: </span>
                                      <span>{step.dailyChallenge}</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SUB-VIEW 4: SYLLABUS MODULES (COMPARATIVE DEEP DIVE) */}
            {studySection === 'modules' && (
              <motion.div
                key="study-modules"
                initial={reduceMotion ? undefined : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 text-left"
              >
                {/* Module Selector Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 uppercase tracking-widest">
                    <span>{t.meditation.studyChrome?.moduleSelector || '// SELECT SYLLABUS MODULE'}</span>
                    <span>{currentModule.number} / {modules.length}</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar">
                    {modules.map(mod => {
                      const isSelected = mod.id === currentModule.id;
                      const modLoc = t.meditation.modules.find(m => m.id === mod.id);
                      const displayTitle = modLoc ? modLoc.title.split(':')[0] : mod.title.split(':')[0];
                      return (
                        <button
                          key={mod.id}
                          onClick={() => selectModule(mod.id)}
                          className={`px-3 py-1.5 text-xs ${isBurmese ? 'font-burmese tracking-normal' : 'font-mono tracking-wider uppercase'} border transition-colors whitespace-nowrap cursor-pointer shrink-0 ${
                            isSelected
                              ? 'bg-black text-white border-black dark:bg-white dark:text-black font-semibold shadow-xs'
                              : 'bg-white text-zinc-600 border-black/10 hover:border-black/30 dark:bg-black dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/30'
                          }`}
                        >
                          Mod {String(mod.number).padStart(2, '0')}: {displayTitle}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Module Hero & Essay Card */}
                <motion.div
                  key={`hero-${currentModule.id}`}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="p-5 sm:p-6 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-black/10 dark:border-white/10">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
                        Module {String(currentModule.number).padStart(2, '0')} · {localizedModule.title}
                      </span>
                      <h3 className="text-lg sm:text-xl font-serif italic text-black dark:text-white mt-0.5">
                        {currentModule.studyData.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-500 mt-0.5">
                        {currentModule.studyData.subtitle}
                      </p>
                    </div>

                    <button
                      onClick={() => setViewMode('practice')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black text-white dark:bg-white dark:text-black text-xs font-mono font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity self-start sm:self-auto shrink-0 cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{t.meditation.studyChrome?.returnToPractice || t.common.practice}</span>
                    </button>
                  </div>

                  {/* Visual Cartoon linework */}
                  <div className="overflow-hidden max-w-2xl mx-auto my-2">
                    <PracticeSitCartoon
                      moduleId={currentModule.id}
                      breathingPhase={breathingPhase}
                      breathingPace={breathingPace}
                      phaseDurationMs={phaseMs}
                      reduceMotion={reduceMotion}
                      stepId={currentStep.id}
                    />
                  </div>

                  {/* Overview Essay */}
                  <div className="pt-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                      {t.meditation.studyChrome?.moduleOverview || '[MODULE OVERVIEW & METHODOLOGY]'}
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-light">
                      {currentModule.studyData.overview}
                    </p>
                  </div>
                </motion.div>

                {/* Side-by-side Lineage Comparison Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Zen Column */}
                  <div className="p-5 sm:p-6 bg-white dark:bg-[#070709] border border-zinc-200 dark:border-white/10 text-left space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-black dark:bg-white" />
                        <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-black dark:text-white">
                          {t.meditation.zenTradition}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">
                        {currentModule.studyData.zenPerspective.lineageOrigin.split(',')[0]}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                        {t.meditation.studyChrome?.philosophicalPremise || '[PHILOSOPHICAL PREMISE]'}
                      </span>
                      <h4 className="text-base font-serif italic text-black dark:text-white font-medium">
                        {isBurmese && localizedModule?.zenPerspective ? localizedModule.zenPerspective.keyConcept : currentModule.studyData.zenPerspective.coreConcept}
                      </h4>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                        {t.meditation.studyChrome?.canonicalBasis || '[CANONICAL & TEXTUAL BASIS]'}
                      </span>
                      <div className="p-3 bg-zinc-50 dark:bg-black border border-black/5 dark:border-white/5 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                        {currentModule.studyData.zenPerspective.canonicalBasis}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
                        {t.meditation.studyChrome?.practicalMethodology || '[PRACTICAL METHODOLOGY]'}
                      </span>
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-light">
                        {isBurmese && localizedModule?.zenPerspective ? localizedModule.zenPerspective.description : currentModule.studyData.zenPerspective.practicalMethod}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-black/10 dark:border-white/10">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                        {t.meditation.studyChrome?.philosophicalAim || '[PHILOSOPHICAL AIM & INSIGHT]'}
                      </span>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 italic">
                        {currentModule.studyData.zenPerspective.philosophicalAim}
                      </p>
                    </div>

                    {/* Primary Quotes */}
                    {currentModule.studyData.zenPerspective.quotes && currentModule.studyData.zenPerspective.quotes.length > 0 && (
                      <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                          {t.meditation.studyChrome?.canonicalQuotes || '[CANONICAL LINEAGE QUOTES]'}
                        </span>
                        {currentModule.studyData.zenPerspective.quotes.map((q, idx) => (
                          <div key={idx} className="p-2.5 bg-zinc-50 dark:bg-zinc-950/60 border border-black/5 dark:border-white/5 space-y-1">
                            <p className="text-xs font-serif italic text-zinc-800 dark:text-zinc-200">
                              “{q.text}”
                            </p>
                            <span className="text-[10px] font-mono text-zinc-500 block">
                              — {q.author}, <span className="italic">{q.source}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Myanmar Theravada Column */}
                  <div className="p-5 sm:p-6 bg-white dark:bg-[#070709] border border-zinc-200 dark:border-white/10 text-left space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-amber-600 dark:bg-amber-400" />
                        <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-black dark:text-white">
                          {t.meditation.myanmarTradition}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">
                        {currentModule.studyData.theravadaPerspective.lineageOrigin.split(',')[0]}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                        {t.meditation.studyChrome?.philosophicalPremise || '[PALI DOCTRINAL FOUNDATION]'}
                      </span>
                      <h4 className="text-base font-serif italic text-black dark:text-white font-medium">
                        {isBurmese && localizedModule?.myanmarPerspective ? localizedModule.myanmarPerspective.keyConcept : currentModule.studyData.theravadaPerspective.coreConcept}
                      </h4>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                        {t.meditation.studyChrome?.canonicalBasis || '[TIPITAKA & ABHIDHAMMA ANCHOR]'}
                      </span>
                      <div className="p-3 bg-zinc-50 dark:bg-black border border-black/5 dark:border-white/5 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                        {currentModule.studyData.theravadaPerspective.canonicalBasis}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
                        {t.meditation.studyChrome?.practicalMethodology || '[PRACTICAL METHODOLOGY]'}
                      </span>
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-light">
                        {isBurmese && localizedModule?.myanmarPerspective ? localizedModule.myanmarPerspective.description : currentModule.studyData.theravadaPerspective.practicalMethod}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-black/10 dark:border-white/10">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                        {t.meditation.studyChrome?.philosophicalAim || '[PHILOSOPHICAL AIM & INSIGHT]'}
                      </span>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 italic">
                        {currentModule.studyData.theravadaPerspective.philosophicalAim}
                      </p>
                    </div>

                    {/* Primary Quotes */}
                    {currentModule.studyData.theravadaPerspective.quotes && currentModule.studyData.theravadaPerspective.quotes.length > 0 && (
                      <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                          {t.meditation.studyChrome?.canonicalQuotes || '[CANONICAL LINEAGE QUOTES]'}
                        </span>
                        {currentModule.studyData.theravadaPerspective.quotes.map((q, idx) => (
                          <div key={idx} className="p-2.5 bg-zinc-50 dark:bg-zinc-950/60 border border-black/5 dark:border-white/5 space-y-1">
                            <p className="text-xs font-serif italic text-zinc-800 dark:text-zinc-200">
                              “{q.text}”
                            </p>
                            <span className="text-[10px] font-mono text-zinc-500 block">
                              — {q.author}, <span className="italic">{q.source}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Key Canonical Terminology Plate */}
                <div className="p-5 sm:p-6 bg-white dark:bg-[#070709] border border-zinc-200 dark:border-white/10 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    <FileText className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{t.meditation.studyChrome?.keyTermsPlate || 'KEY CANONICAL TERMINOLOGY'}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Zen Terms */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                        Zen Terms (禅)
                      </span>
                      {currentModule.studyData.zenPerspective.primaryKeyTerms.map((term, i) => (
                        <div key={i} className="p-3 bg-zinc-50 dark:bg-black border border-black/5 dark:border-white/5 space-y-1">
                          <div className="flex items-baseline justify-between">
                            <div className="flex items-baseline gap-2">
                              <span className="text-base font-serif text-black dark:text-white">{term.script}</span>
                              <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">{term.term}</span>
                            </div>
                            <span className="font-mono text-[10px] text-zinc-500 italic">{term.transliteration}</span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 font-light">
                            {term.definition}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Theravada Terms */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                        Theravāda Terms (ထေရဝါဒ)
                      </span>
                      {currentModule.studyData.theravadaPerspective.primaryKeyTerms.map((term, i) => (
                        <div key={i} className="p-3 bg-zinc-50 dark:bg-black border border-black/5 dark:border-white/5 space-y-1">
                          <div className="flex items-baseline justify-between">
                            <div className="flex items-baseline gap-2">
                              <span className="text-base font-serif text-black dark:text-white">{term.script}</span>
                              <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">{term.term}</span>
                            </div>
                            <span className="font-mono text-[10px] text-zinc-500 italic">{term.transliteration}</span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 font-light">
                            {term.definition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Epistemological Synthesis Spread */}
                <div className="p-5 sm:p-6 bg-white dark:bg-[#070709] border border-zinc-200 dark:border-white/10 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-black/10 dark:border-white/10">
                    <Layers className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400" />
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-black dark:text-white">
                      {t.meditation.comparativeBridge}
                    </h3>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                      {t.meditation.studyChrome?.epistemologicalSynthesis || '[EPISTEMOLOGICAL SYNTHESIS]'}
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 font-light">
                      {isBurmese && localizedModule?.comparativeAnalysis
                        ? localizedModule.comparativeAnalysis.coreSynthesis
                        : currentModule.studyData.comparativeSynthesis.epistemologicalComparison}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold block mb-2">
                        {t.meditation.studyChrome?.convergentInsights || 'CONVERGENT INSIGHTS'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                        {currentModule.studyData.comparativeSynthesis.convergentInsights.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-semibold block mb-2">
                        {t.meditation.studyChrome?.divergentNuances || 'DIVERGENT NUANCES'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                        {currentModule.studyData.comparativeSynthesis.divergentNuances.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-zinc-500 shrink-0 mt-1.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {currentModule.studyData.comparativeSynthesis.scholarlyNote && (
                    <div className="p-3.5 bg-zinc-50/70 dark:bg-zinc-950/40 border border-black/5 dark:border-white/5 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                        {t.meditation.studyChrome?.scholarlyNote || '[SCHOLARLY COMMENTARY]'}
                      </span>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 italic leading-relaxed">
                        {currentModule.studyData.comparativeSynthesis.scholarlyNote}
                      </p>
                    </div>
                  )}
                </div>

                {/* Structured Practice Steps Sequence Plate */}
                <div className="p-5 sm:p-6 bg-white dark:bg-[#070709] border border-zinc-200 dark:border-white/10 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-black/10 dark:border-white/10">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                      <Milestone className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{t.meditation.studyChrome?.practiceStepsPlate || 'STRUCTURED PRACTICE SEQUENCE'}</span>
                    </div>
                    <button
                      onClick={() => setViewMode('practice')}
                      className="inline-flex items-center gap-1 text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:underline uppercase cursor-pointer"
                    >
                      <span>{t.meditation.studyChrome?.returnToPractice || 'Begin Sit'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {currentModule.practiceSteps.map((step, idx) => {
                      const localizedStepItem = (localizedModule as { practiceSteps?: Array<{ id: string; title: string; instruction: string; subtext?: string; traditionLabel: string }> }).practiceSteps?.find(s => s.id === step.id);
                      return (
                        <div
                          key={step.id}
                          className="p-3 bg-zinc-50 dark:bg-black border border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 transition-colors flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                        >
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="px-1.5 py-0.5 bg-black text-white dark:bg-white dark:text-black font-mono text-[10px] font-semibold">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <h4 className="text-xs sm:text-sm font-semibold text-black dark:text-white">
                                {localizedStepItem?.title || step.title}
                              </h4>
                              <span className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-200/60 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 uppercase">
                                {localizedStepItem?.traditionLabel || step.traditionLabel}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-700 dark:text-zinc-300 font-light pl-7">
                              {localizedStepItem?.instruction || step.instruction}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 pl-7 sm:pl-0 shrink-0 font-mono text-[10px] text-zinc-500">
                            <span>{step.durationSeconds}s</span>
                            <span>·</span>
                            <span className="capitalize">{step.breathingPace} pace</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SUB-VIEW 5: CONTEMPLATIVE PRACTICE JOURNAL & SESSION REFLECTIONS */}
            {studySection === 'journal' && (
              <div className="space-y-6 text-left">
                {/* Stats Overview Placards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                  <div className="p-4 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                      {isBurmese ? 'ပြီးမြောက်ပြီး အကြိမ်ရေ' : 'TOTAL SESSIONS'}
                    </span>
                    <span className="text-2xl sm:text-3xl font-serif italic text-black dark:text-white font-medium">
                      {totalSessions}
                    </span>
                  </div>

                  <div className="p-4 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                      {isBurmese ? 'တရားရှုမှတ်ချိန် စုစုပေါင်း' : 'PRACTICE MINUTES'}
                    </span>
                    <span className="text-2xl sm:text-3xl font-serif italic text-black dark:text-white font-medium">
                      {totalMinutes}m
                    </span>
                  </div>

                  <div className="p-4 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                      {isBurmese ? 'ဗောဓိပင် အဆင့်' : 'BODHI STAGE'}
                    </span>
                    <span className="text-2xl sm:text-3xl font-serif italic text-emerald-600 dark:text-emerald-400 font-medium">
                      {currentStage}/5
                    </span>
                  </div>

                  <div className="p-4 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                      {isBurmese ? 'ဗောဓိရွက် အရေအတွက်' : 'LIVING LEAVES'}
                    </span>
                    <span className="text-2xl sm:text-3xl font-serif italic text-amber-600 dark:text-amber-400 font-medium">
                      {leavesCount}
                    </span>
                  </div>
                </div>

                {/* Journal Quick Add Header */}
                <div className="p-5 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-black/10 dark:border-white/10">
                    <div>
                      <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-black dark:text-white flex items-center gap-2">
                        <Bookmark className="w-4 h-4 text-zinc-500" />
                        <span>{isBurmese ? 'သတိရဖွယ်ရာ မှတ်စုမှတ်တမ်း' : 'Contemplative Insight & Session Journal'}</span>
                      </h3>
                      <p className="text-xs text-zinc-500 font-sans mt-0.5">
                        {isBurmese
                          ? 'မိမိ၏ သမာဓိ၊ ဝိပဿနာ သတိတရားများနှင့် စိတ်ခံစားမှု အခြေအနေများကို မှတ်တမ်းတင်ပါ'
                          : 'Record direct observations of mind, physical sensations, and contemplative insights'}
                      </p>
                    </div>

                    <button
                      onClick={() => setJournalInputOpen(!journalInputOpen)}
                      className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-xs font-mono uppercase tracking-wider text-black dark:text-white flex items-center gap-1.5 self-start sm:self-auto"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{journalInputOpen ? 'CLOSE WRITER' : 'NEW INSIGHT NOTE'}</span>
                    </button>
                  </div>

                  {/* Add Note Form */}
                  {journalInputOpen && (
                    <div className="p-4 bg-zinc-50 dark:bg-black/60 border border-black/10 dark:border-white/10 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase">TRADITION:</span>
                        {(['zen', 'theravada', 'secular'] as const).map(trad => (
                          <button
                            key={trad}
                            onClick={() => setSelectedJournalTradition(trad)}
                            className={`px-2.5 py-1 text-[10px] font-mono uppercase border transition-colors ${
                              selectedJournalTradition === trad
                                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-bold'
                                : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10'
                            }`}
                          >
                            {trad === 'zen' ? 'Zen (Sōtō)' : trad === 'theravada' ? 'Myanmar Theravāda' : 'Secular Focus'}
                          </button>
                        ))}
                      </div>

                      <textarea
                        value={newReflectionText}
                        onChange={e => setNewReflectionText(e.target.value)}
                        placeholder={
                          isBurmese
                            ? 'ဒီနေ့ ရှုမှတ်မှုတွင် ဖြစ်ပေါ်လာသော အတွေ့အကြုံ သို့မဟုတ် သတိဉာဏ်ကို မှတ်သားပါ...'
                            : 'Log what arose during contemplation (sensations, thoughts noticed, settling depth)...'
                        }
                        rows={3}
                        className="w-full p-3 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 text-xs sm:text-sm font-sans focus:outline-none focus:border-black dark:focus:border-white text-black dark:text-white placeholder:text-zinc-400"
                      />

                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            if (!newReflectionText.trim()) return;
                            addJournalEntry({
                              durationMinutes: 10,
                              tradition: selectedJournalTradition,
                              moduleId: currentModule.id,
                              moduleTitle: currentModule.title.split(':')[0],
                              reflectionNote: newReflectionText.trim(),
                              calmRating: 5,
                            });
                            setNewReflectionText('');
                            setJournalInputOpen(false);
                          }}
                          disabled={!newReflectionText.trim()}
                          className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black text-xs font-mono font-bold uppercase tracking-wider hover:opacity-90 disabled:opacity-40 transition-opacity"
                        >
                          SAVE INSIGHT ENTRY
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Historical Entries Timeline */}
                  <div className="space-y-3 pt-2">
                    {journalEntries.length === 0 ? (
                      <div className="p-8 text-center border border-dashed border-black/10 dark:border-white/10 text-zinc-500 font-mono text-xs">
                        NO LOGGED ENTRIES YET · COMPLETE A PRACTICE SESSION TO AUTOMATICALLY LOG INSIGHTS
                      </div>
                    ) : (
                      journalEntries.map(entry => (
                        <div
                          key={entry.id}
                          className="p-4 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-start justify-between gap-3 group"
                        >
                          <div className="space-y-1.5 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider font-bold border ${
                                  entry.tradition === 'zen'
                                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                                    : entry.tradition === 'theravada'
                                    ? 'bg-amber-700 text-white border-amber-800'
                                    : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border-zinc-300 dark:border-zinc-700'
                                }`}
                              >
                                {entry.tradition === 'zen'
                                  ? 'ZEN'
                                  : entry.tradition === 'theravada'
                                  ? 'THERAVĀDA'
                                  : 'SECULAR'}
                              </span>
                              <span className="text-xs font-mono font-semibold text-black dark:text-white">
                                {entry.moduleTitle}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-500">
                                · {entry.durationMinutes} MINS
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-serif italic leading-relaxed">
                              &ldquo;{entry.reflectionNote}&rdquo;
                            </p>

                            <div className="text-[10px] font-mono text-zinc-400 flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 text-zinc-500" />
                              <span>{new Date(entry.timestamp).toLocaleDateString()} at {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => deleteJournalEntry(entry.id)}
                            title={isBurmese ? 'မှတ်တမ်း ပယ်ဖျက်မည်' : 'Delete log entry'}
                            className="text-zinc-400 hover:text-red-500 p-1 transition-colors opacity-60 group-hover:opacity-100 self-end sm:self-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW 6: PRACTICE ANALYTICS & 35-DAY HEATMAP */}
            {studySection === 'analytics' && (
              <div className="space-y-6 text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-black/10 dark:border-white/10">
                  <div>
                    <h3 className="text-base font-semibold text-black dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-emerald-500" />
                      <span>{isBurmese ? 'တရားရှုမှတ်မှု အချက်အလက်နှင့် အပူချိန်ဇယား' : 'PRACTICE ANALYTICS & HEATMAP'}</span>
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {isBurmese ? 'ဗောဓိပင် အဆင့် တိုးတက်မှုနှင့် နေ့စဉ် လေ့ကျင့်မှု ဇယား' : 'Practice frequency, duration trends, and Bodhi leaf growth metrics'}
                    </p>
                  </div>
                </div>

                {/* Metrics Bento */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-mono">TOTAL TIME</span>
                    <strong className="text-xl font-bold text-black dark:text-white block mt-1">{totalMinutes} mins</strong>
                    <span className="text-[10px] text-zinc-500">{totalSessions} completed sessions</span>
                  </div>

                  <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-mono">BODHI STAGE</span>
                    <strong className="text-xl font-bold text-emerald-600 dark:text-emerald-400 block mt-1">Stage {currentStage} / 5</strong>
                    <span className="text-[10px] text-zinc-500">{leavesCount} Bodhi leaves grown</span>
                  </div>

                  <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-mono">AVG SESSION</span>
                    <strong className="text-xl font-bold text-sky-600 dark:text-sky-400 block mt-1">
                      {journalEntries.length > 0 ? Math.round(totalMinutes / Math.max(1, journalEntries.length)) : 10} mins
                    </strong>
                    <span className="text-[10px] text-zinc-500">Paced stillness depth</span>
                  </div>

                  <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-mono">CONSISTENCY</span>
                    <strong className="text-xl font-bold text-amber-600 dark:text-amber-400 block mt-1">
                      {totalSessions}
                    </strong>
                    <span className="text-[10px] text-zinc-500">{isBurmese ? 'ပြီးစီးသော အကြိမ်' : 'Completed sits'}</span>
                  </div>
                </div>

                {/* 35-Day Practice Heatmap */}
                <div className="p-5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider font-semibold flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                      <span>35-DAY PRACTICE HEATMAP</span>
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">PAST 5 WEEKS</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 pt-2">
                    {Array.from({ length: 35 }).map((_, i) => {
                      const dayOffset = 34 - i;
                      const d = new Date();
                      d.setDate(d.getDate() - dayOffset);
                      const dStr = d.toISOString().split('T')[0];
                      const entriesOnDay = journalEntries.filter(e => new Date(e.timestamp).toISOString().split('T')[0] === dStr);
                      const dayMins = entriesOnDay.reduce((acc, curr) => acc + (curr.durationMinutes || 0), 0);
                      const isHigh = dayMins >= 15;
                      const isMed = dayMins >= 8;
                      const hasMins = dayMins > 0;

                      return (
                        <div
                          key={i}
                          title={`${dStr}: ${dayMins} mins (${entriesOnDay.length} sessions)`}
                          className={`p-2 min-h-[48px] flex flex-col justify-between border text-left ${
                            isHigh
                              ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-black border-emerald-600'
                              : isMed
                              ? 'bg-emerald-200 dark:bg-emerald-900/60 text-emerald-950 dark:text-emerald-200 border-emerald-400/40'
                              : hasMins
                              ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 border-emerald-500/20'
                              : 'bg-white dark:bg-zinc-950/50 text-zinc-400 dark:text-zinc-600 border-black/5 dark:border-white/5'
                          }`}
                        >
                          <div className="flex justify-between text-[8px] font-mono">
                            <span>{d.toLocaleDateString('en-US', { weekday: 'narrow' })}</span>
                            <span>{d.getDate()}</span>
                          </div>
                          <div className="text-[10px] font-semibold">
                            {hasMins ? `${dayMins}m` : '·'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
