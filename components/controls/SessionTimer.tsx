'use client';

import React, { useEffect, useState } from 'react';
import { TIMER_PRESETS } from '@/lib/audio/presets';
import { TimerState } from '@/lib/audio/types';
import {
  FocusIntervalConfig,
  FocusIntervalPreset,
  FocusIntervalRatioPreset,
  FocusIntervalState,
} from '@/lib/audio/intervalPresets';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { PlayingDot } from '@/components/ui/PlayingDot';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Clock,
  RotateCcw,
  Sliders,
  Play,
  Pause,
  SkipForward,
  Zap,
  Coffee,
  Repeat,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface FocusIntervalControls {
  config: FocusIntervalConfig;
  intervalState: FocusIntervalState;
  ratioPresets: FocusIntervalRatioPreset[];
  activePreset: FocusIntervalPreset;
  startInterval: () => Promise<void>;
  pauseInterval: () => void;
  resumeInterval: () => Promise<void>;
  toggleIntervalPlay: () => Promise<void>;
  skipPhase: () => void;
  resetCurrentPhase: () => void;
  stopInterval: () => void;
  setRatioPreset: (workMin: number, restMin: number) => void;
  openConfigModal: () => void;
}

interface SessionTimerProps {
  timer: TimerState;
  onSelectPreset: (minutes: number) => void;
  isPlaying: boolean;
  focusInterval?: FocusIntervalControls;
}

export function SessionTimer({
  timer,
  onSelectPreset,
  isPlaying: _isPlaying,
  focusInterval,
}: SessionTimerProps) {
  const { t, isBurmese } = useLanguage();
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState<'timer' | 'interval'>(() => {
    return focusInterval?.intervalState.isActive ? 'interval' : 'interval';
  });
  /** Phone: collapse dense WORK/REST panel until Adjust. Desktop stays expanded. */
  const [phoneExpanded, setPhoneExpanded] = useState(false);

  useEffect(() => {
    if (!isMobile) setPhoneExpanded(false);
  }, [isMobile]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Standard timer progress
  const standardProgress =
    timer.totalSeconds > 0
      ? ((timer.totalSeconds - timer.secondsRemaining) / timer.totalSeconds) * 100
      : 0;

  // Interval timer progress
  const intervalProgress =
    focusInterval && focusInterval.intervalState.totalPhaseSeconds > 0
      ? ((focusInterval.intervalState.totalPhaseSeconds -
          focusInterval.intervalState.secondsRemaining) /
          focusInterval.intervalState.totalPhaseSeconds) *
        100
      : 0;

  const isIntervalWork = focusInterval?.intervalState.currentPhase === 'work';

  const compactTime = focusInterval
    ? formatTime(focusInterval.intervalState.secondsRemaining)
    : formatTime(timer.secondsRemaining);

  const compactPhaseLabel = focusInterval?.intervalState.isActive
    ? isIntervalWork
      ? isBurmese
        ? 'အလုပ်'
        : 'Work'
      : isBurmese
        ? 'အနား'
        : 'Rest'
    : null;

  // Phone default: one calm Focus timer chip — expand via Adjust
  if (isMobile && !phoneExpanded && focusInterval) {
    return (
      <div
        id="session-timer-container"
        className="w-full max-w-5xl mx-auto pointer-events-auto"
      >
        <div className="flex items-center gap-2 px-3 py-2 border border-black/10 dark:border-white/10 bg-white/90 dark:bg-black/70 backdrop-blur-md supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-black/60 shadow-sm">
          <Repeat className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-hidden />
          <div className="flex-1 min-w-0 flex items-center gap-2 text-sm">
            <span className="font-medium text-black dark:text-white truncate">
              {t.chrome.focusTimer}
            </span>
            {compactPhaseLabel && (
              <span
                className={`shrink-0 text-[10px] font-semibold uppercase px-1.5 py-0.5 ${
                  isIntervalWork
                    ? 'bg-black/8 dark:bg-white/10 text-zinc-700 dark:text-zinc-200'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {compactPhaseLabel}
              </span>
            )}
            <span className="tabular-nums text-zinc-600 dark:text-zinc-300 shrink-0">
              {compactTime}
            </span>
            {focusInterval.intervalState.isActive && (
              <PlayingDot className="w-1.5 h-1.5 shrink-0" />
            )}
          </div>
          {focusInterval.intervalState.isActive && (
            <button
              type="button"
              onClick={focusInterval.toggleIntervalPlay}
              className="tap-target px-2.5 py-1 text-xs font-medium border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-200 shrink-0"
              aria-label={
                focusInterval.intervalState.isRunning
                  ? isBurmese
                    ? 'ရပ်မည်'
                    : 'Pause'
                  : isBurmese
                    ? 'ဆက်မည်'
                    : 'Resume'
              }
            >
              {focusInterval.intervalState.isRunning ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setPhoneExpanded(true)}
            className="tap-target px-2.5 py-1 text-xs font-medium border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1 shrink-0"
          >
            <Sliders className="w-3 h-3 text-zinc-500" />
            <span>{isBurmese ? 'ချိန်ညှိ' : 'Adjust'}</span>
            <ChevronDown className="w-3 h-3 opacity-60" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="session-timer-container"
      className="w-full max-w-5xl mx-auto bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-white/10 shadow-sm transition-colors duration-200 overflow-hidden"
    >
      {/* Tab Switcher Header */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 bg-zinc-50/70 dark:bg-black/40 px-3 py-1.5 text-sm">
        <div className="flex items-center gap-1">
          {isMobile && (
            <button
              type="button"
              onClick={() => setPhoneExpanded(false)}
              className="px-2 py-1 text-zinc-500 hover:text-black dark:hover:text-white"
              aria-label={isBurmese ? 'ခေါက်မည်' : 'Collapse'}
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={() => setActiveTab('interval')}
            className={`px-2.5 py-1 tracking-wider uppercase font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'interval'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Repeat className="w-3 h-3" />
            <span>{isBurmese ? 'အလုပ်/အနား' : 'Work / rest'}</span>
            {focusInterval?.intervalState.isActive && (
              <PlayingDot />
            )}
          </button>

          <button
            onClick={() => setActiveTab('timer')}
            className={`px-2.5 py-1 tracking-wider uppercase font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'timer'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Clock className="w-3 h-3" />
            <span>{isBurmese ? 'အချိန်မှတ်' : 'Timer'}</span>
            {timer.isRunning && (
              <PlayingDot />
            )}
          </button>
        </div>

        {/* Right Tab Status */}
        {activeTab === 'interval' && focusInterval ? (
          <div className="flex items-center gap-2 text-[10px] text-zinc-500">
            <span className="hidden sm:inline">
              RATIO: {focusInterval.config.workMinutes}m / {focusInterval.config.restMinutes}m
            </span>
            <button
              onClick={focusInterval.openConfigModal}
              title="Configure Work/Rest Ratio & Presets"
              className="px-2 py-0.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200 transition-colors flex items-center gap-1 font-semibold"
            >
              <Sliders className="w-3 h-3 text-zinc-500" />
              <span>{isBurmese ? 'ချိန်ညှိ' : 'Adjust'}</span>
            </button>
          </div>
        ) : (
          <div className="text-[10px] text-zinc-500 hidden sm:block">
            CONTINUOUS / COUNTDOWN
          </div>
        )}
      </div>

      {/* Tab Body */}
      {activeTab === 'interval' && focusInterval ? (
        /* FOCUS INTERVAL VIEW */
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4">
          {/* Left: Phase & Countdown Readout */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              className={`p-2.5 border transition-colors flex items-center justify-center ${
                focusInterval.intervalState.isActive
                  ? isIntervalWork
                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-xs'
                    : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  : 'bg-zinc-100 dark:bg-black border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {isIntervalWork ? <Zap className="w-4 h-4" /> : <Coffee className="w-4 h-4" />}
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest uppercase font-semibold text-zinc-500">
                  {focusInterval.intervalState.isActive
                    ? isIntervalWork
                      ? isBurmese
                        ? 'အာရုံစိုက်ချိန်'
                        : 'Focus'
                      : isBurmese
                      ? 'အနားယူချိန်'
                      : 'Rest'
                    : isBurmese
                    ? 'အသင့်'
                    : 'Ready'}
                </span>

                {focusInterval.intervalState.isActive && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.2 font-bold uppercase ${
                      isIntervalWork
                        ? 'bg-black dark:bg-white text-white dark:text-black'
                        : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {isIntervalWork
                      ? `${focusInterval.config.workMinutes}m ${isBurmese ? 'အလုပ်' : 'work'}`
                      : `${focusInterval.config.restMinutes}m ${isBurmese ? 'အနား' : 'rest'}`}
                  </span>
                )}

                {focusInterval.intervalState.completedCycles > 0 && (
                  <span className="text-[9px] font-mono text-zinc-500 font-semibold">
                    {isBurmese
                      ? `ပြီးစီးစက်ဝန်း: ${focusInterval.intervalState.completedCycles}`
                      : `CYCLE ${focusInterval.intervalState.completedCycles + 1}${
                          focusInterval.config.targetCycles > 0
                            ? `/${focusInterval.config.targetCycles}`
                            : ''
                        }`}
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-2">
                <div className="text-xl sm:text-2xl font-mono tracking-tight text-black dark:text-white font-semibold">
                  {formatTime(focusInterval.intervalState.secondsRemaining)}
                </div>
                <div className="hidden md:block text-[11px] font-mono text-zinc-500 truncate max-w-[200px] sm:max-w-none">
                  {focusInterval.activePreset.name} ({focusInterval.activePreset.tagline})
                </div>
              </div>
            </div>
          </div>

          {/* Center: Interval Progress Rail & Cycle Telemetry */}
          <div className="flex-1 max-w-sm flex flex-col gap-1 px-1 sm:px-2 font-mono">
            <div className="flex justify-between text-[10px] text-zinc-500">
              <span>
                {focusInterval.intervalState.isActive
                  ? `${Math.round(intervalProgress)}%`
                  : isBurmese
                  ? 'အလိုအလျောက် အသံကူးပြောင်းမှု'
                  : 'Gentle transitions'}
              </span>
              <span>
                {isIntervalWork
                  ? isBurmese
                    ? `နောက်: အနား (${focusInterval.config.restMinutes} မိနစ်)`
                    : `Next: Rest (${focusInterval.config.restMinutes}m)`
                  : isBurmese
                    ? `နောက်: အလုပ် (${focusInterval.config.workMinutes} မိနစ်)`
                    : `Next: Focus (${focusInterval.config.workMinutes}m)`}
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 border border-black/5 dark:border-white/5 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ease-out ${
                  isIntervalWork ? 'bg-black dark:bg-white' : 'bg-emerald-500'
                }`}
                style={{ width: `${intervalProgress}%` }}
              />
            </div>
          </div>

          {/* Right: Ratio Presets & Play / Skip / Reset Controls */}
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {/* Quick Ratio Presets */}
            {focusInterval.ratioPresets.map(preset => {
              const isSelected =
                focusInterval.config.workMinutes === preset.workMinutes &&
                focusInterval.config.restMinutes === preset.restMinutes;

              return (
                <button
                  key={preset.id}
                  onClick={() => focusInterval.setRatioPreset(preset.workMinutes, preset.restMinutes)}
                  title={preset.name}
                  className={`px-2.5 py-1.5 text-xs font-mono tracking-wider transition-colors border flex items-center justify-center ${
                    isSelected
                      ? 'bg-black text-white font-bold border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-zinc-50 text-zinc-700 hover:text-black hover:bg-zinc-100 border-zinc-200 dark:bg-black dark:text-zinc-400 dark:hover:text-white dark:border-white/10 dark:hover:border-white/30'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}

            {/* Play/Pause Button */}
            <button
              onClick={focusInterval.toggleIntervalPlay}
              className={`min-h-[38px] px-3 py-1 text-xs font-mono font-bold tracking-wider uppercase transition-all border flex items-center gap-1.5 ${
                focusInterval.intervalState.isRunning
                  ? 'bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300'
                  : 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-xs'
              }`}
            >
              {focusInterval.intervalState.isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>{isBurmese ? 'ရပ်မည်' : 'Pause'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{focusInterval.intervalState.isActive ? (isBurmese ? 'ဆက်မည်' : 'Resume') : (isBurmese ? 'စတင်မည်' : 'Start')}</span>
                </>
              )}
            </button>

            {/* Skip Phase Button */}
            {focusInterval.intervalState.isActive && (
              <button
                onClick={focusInterval.skipPhase}
                title={isBurmese ? 'နောက်တစ်ဆင့်သို့ ကူးမည်' : 'Skip phase'}
                className="p-2 bg-zinc-50 hover:bg-zinc-100 dark:bg-black dark:hover:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-700 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors flex items-center justify-center"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Reset Current Phase */}
            {focusInterval.intervalState.isActive && (
              <button
                onClick={focusInterval.resetCurrentPhase}
                title={isBurmese ? 'အချိန် ပြန်စမည်' : 'Reset phase'}
                className="p-2 bg-zinc-50 hover:bg-zinc-100 dark:bg-black dark:hover:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-700 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors flex items-center justify-center"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* STANDARD CONTINUOUS / CHRONOMETER VIEW */
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4">
          {/* Left: Stopwatch Readout */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2.5 bg-zinc-100 dark:bg-black border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-400">
              <Clock className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                  {timer.durationMinutes === 0
                    ? isBurmese
                      ? 'အချိန်အကန့်အသတ်မဲ့'
                      : 'Continuous'
                    : isBurmese
                    ? 'အချိန်မှတ်'
                    : 'Timer'}
                </span>
                {timer.isRunning && (
                  <span className="text-[9px] font-mono px-1.5 py-0.2 bg-black dark:bg-white text-white dark:text-black font-semibold uppercase">
                    {t.common.active}
                  </span>
                )}
              </div>
              <div className="text-xl font-mono tracking-tight text-black dark:text-white font-medium">
                {timer.durationMinutes === 0
                  ? isBurmese
                    ? 'စဉ်ဆက်မပြတ်'
                    : 'Open'
                  : formatTime(timer.secondsRemaining)}
              </div>
            </div>
          </div>

          {/* Center: Linear Progress Rail */}
          {timer.durationMinutes > 0 && (
            <div className="flex-1 max-w-xs flex flex-col gap-1 px-1 sm:px-2 font-mono">
              <div className="flex justify-between text-[10px] text-zinc-500">
                <span>{Math.round(standardProgress)}% ELAPSED</span>
                <span>AUTOFADE 5S</span>
              </div>
              <div className="w-full h-1 bg-zinc-200 dark:bg-black border border-black/5 dark:border-white/5">
                <div
                  className="h-full bg-black dark:bg-white transition-all duration-300 ease-out"
                  style={{ width: `${standardProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Right: Preset Selector Grid */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {TIMER_PRESETS.map(preset => {
              const isSelected = timer.durationMinutes === preset.minutes;
              const displayLabel =
                preset.minutes === 0
                  ? isBurmese
                    ? 'အကန့်အသတ်မဲ့'
                    : 'Continuous'
                  : `${preset.minutes}m`;

              return (
                <button
                  key={preset.label}
                  id={`timer-preset-${preset.minutes}`}
                  onClick={() => onSelectPreset(preset.minutes)}
                  className={`min-h-[44px] sm:min-h-0 px-3 py-1.5 text-xs font-mono tracking-wider transition-colors border flex items-center justify-center ${
                    isSelected
                      ? 'bg-black text-white font-semibold border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-zinc-50 text-zinc-700 hover:text-black hover:bg-zinc-100 border-zinc-200 dark:bg-black dark:text-zinc-400 dark:hover:text-white dark:border-white/10 dark:hover:border-white/30'
                  }`}
                >
                  {displayLabel}
                </button>
              );
            })}

            {timer.durationMinutes > 0 && (
              <button
                onClick={() => onSelectPreset(timer.durationMinutes)}
                title={t.common.reset}
                className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 p-2 sm:p-1.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-black dark:hover:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-700 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors flex items-center justify-center"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
