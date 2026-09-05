'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Play,
  Pause,
  Square,
  Briefcase,
  Sprout,
  Timer,
  Bell,
  BellOff,
  Volume2,
  VolumeX,
  Headphones,
  Sparkles,
  Moon,
  Sun,
  Wind,
  Layers,
  CloudRain,
  Cloud,
  Trees,
  Waves,
  Flame,
  Gem,
  Award,
  ScrollText,
  Download,
  Trash2,
} from 'lucide-react';
import { overlaySheet } from '@/lib/motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  GOAL_PRESETS_MS,
  TrackerLane,
  TrackerMilestoneId,
  formatCompactDuration,
  formatElapsed,
  formatLogDate,
} from '@/lib/tracker/store';
import type { useTimeTracker } from '@/hooks/useTimeTracker';
import { SOUNDSCAPE_MODES, type SoundscapeMode } from '@/lib/audio/types';
import { PlayingDot } from '@/components/ui/PlayingDot';

type TrackerApi = ReturnType<typeof useTimeTracker>;
type PanelTab = 'timer' | 'record' | 'logs';
type LogFilter = 'all' | TrackerLane;

export interface TrackerSoundControls {
  isPlaying: boolean;
  mode: SoundscapeMode;
  masterVolume: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onSelectMode: (mode: SoundscapeMode) => void;
  onSetMasterVolume: (vol: number) => void;
  onToggleMute: () => void;
  favoriteModes?: SoundscapeMode[];
  orderedModes?: SoundscapeMode[];
}

interface TimeTrackerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  tracker: TrackerApi;
  sound?: TrackerSoundControls;
}

const MODE_ORDER = SOUNDSCAPE_MODES;

const MODE_ICONS: Record<SoundscapeMode, React.ComponentType<{ className?: string }>> = {
  focus: Sun,
  relax: Wind,
  sleep: Moon,
  flow: Sparkles,
  abyss: Layers,
  rain: CloudRain,
  wind: Cloud,
  forest: Trees,
  tide: Waves,
  glass: Gem,
  ember: Flame,
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-zinc-500 mb-2">
      {children}
    </p>
  );
}

function GoalRing({
  progress,
  label,
  isRunning,
}: {
  progress: number | null;
  label: string;
  isRunning: boolean;
}) {
  const size = 168;
  const stroke = 2.5;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = progress == null ? 0 : Math.min(1, Math.max(0, progress));
  const dash = c * p;

  return (
    <div className="relative mx-auto w-[168px] h-[168px] flex items-center justify-center">
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-black/10 dark:text-white/10"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c - dash}`}
          className={
            isRunning
              ? 'text-zinc-800 dark:text-zinc-100 transition-[stroke-dasharray] duration-300 ease-out motion-reduce:transition-none'
              : 'text-zinc-400 dark:text-zinc-500 transition-[stroke-dasharray] duration-300 ease-out motion-reduce:transition-none'
          }
        />
      </svg>
      <div className="relative text-center px-3">
        <p className="font-mono text-[1.75rem] leading-none sm:text-4xl tracking-tight tabular-nums text-black dark:text-white">
          {label}
        </p>
      </div>
    </div>
  );
}

function milestoneLabel(
  id: TrackerMilestoneId,
  labels: Record<TrackerMilestoneId, string>
): string {
  return labels[id];
}

export function TimeTrackerPanel({ isOpen, onClose, tracker, sound }: TimeTrackerPanelProps) {
  const { t, language } = useLanguage();
  const tt = t.tracker;
  const [tab, setTab] = useState<PanelTab>('timer');
  const [logFilter, setLogFilter] = useState<LogFilter>('all');

  const laneLabel = (lane: TrackerLane) =>
    lane === 'working' ? tt.working : tt.personal;

  const goalChips = useMemo(
    () => [
      { ms: null as number | null, label: tt.goalOpen },
      ...GOAL_PRESETS_MS.map(ms => ({
        ms: ms as number | null,
        label: `${ms / 60000}${tt.minSuffix}`,
      })),
    ],
    [tt.goalOpen, tt.minSuffix]
  );

  const milestoneLabels: Record<TrackerMilestoneId, string> = useMemo(
    () => ({
      first_session: tt.milestoneFirst,
      streak_3: tt.milestoneStreak3,
      streak_7: tt.milestoneStreak7,
      sessions_10: tt.milestoneSessions10,
      sessions_25: tt.milestoneSessions25,
      total_1h: tt.milestoneTotal1h,
      total_10h: tt.milestoneTotal10h,
      both_lanes: tt.milestoneBothLanes,
    }),
    [tt]
  );

  const filteredLogs = useMemo(() => {
    if (logFilter === 'all') return tracker.history;
    return tracker.history.filter(e => e.lane === logFilter);
  }, [tracker.history, logFilter]);

  const logLocale = language === 'my' ? 'my-MM' : undefined;

  if (!isOpen) return null;

  const notifyHint =
    !tracker.notifySupported
      ? tt.notifyUnsupported
      : tracker.notifyPermission === 'denied'
        ? tt.notifyDenied
        : tracker.notifyEnabled
          ? tt.notifyOn
          : tt.notifyOff;

  const tabs: { id: PanelTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'timer', label: tt.tabTimer, icon: Timer },
    { id: 'record', label: tt.tabRecord, icon: Award },
    { id: 'logs', label: tt.tabLogs, icon: ScrollText },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        <motion.div
          initial={overlaySheet.initial}
          animate={overlaySheet.animate}
          exit={overlaySheet.exit}
          transition={overlaySheet.transition}
          className="relative w-full max-w-md bg-white/95 dark:bg-[#0c0c0e]/95 backdrop-blur-md border border-black/15 dark:border-white/15 shadow-2xl z-10 flex flex-col max-h-[92vh] max-h-[92dvh] overflow-hidden rounded-t-lg sm:rounded-xs text-[#0a0a0a] dark:text-[#f4f4f5]"
          role="dialog"
          aria-modal="true"
          aria-label={tt.title}
        >
          {/* Header */}
          <div className="px-4 pt-4 pb-3 sm:p-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-950/50 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xs bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                <Timer className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-semibold tracking-tight truncate">
                  {tt.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-500 truncate">{tt.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="tap-target p-2 hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-black/10 dark:hover:border-white/10 inline-flex items-center justify-center"
              aria-label={t.common.close}
            >
              <X className="w-4 h-4 text-zinc-500" />
            </button>
          </div>

          {/* Tabs — phone-friendly */}
          <div
            className="shrink-0 px-3 pt-2 pb-2 border-b border-black/10 dark:border-white/10 flex gap-1"
            role="tablist"
            aria-label={tt.title}
          >
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(id)}
                  className={`tap-target flex-1 min-h-[40px] px-2 py-2 text-[11px] sm:text-xs border inline-flex items-center justify-center gap-1.5 transition-colors duration-200 motion-reduce:transition-none ${
                    active
                      ? 'border-black/35 dark:border-white/35 bg-black/[0.06] dark:bg-white/[0.08] font-medium'
                      : 'border-transparent text-zinc-500'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 sm:p-5 space-y-6 overscroll-contain">
            {tab === 'timer' && (
              <>
                {/* Lane */}
                <section>
                  <SectionLabel>{tt.laneLabel}</SectionLabel>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'working' as const, icon: Briefcase },
                        { id: 'personal' as const, icon: Sprout },
                      ] as const
                    ).map(({ id, icon: Icon }) => {
                      const selected = tracker.lane === id;
                      const locked = !!tracker.active && tracker.active.lane !== id;
                      return (
                        <button
                          key={id}
                          type="button"
                          disabled={locked}
                          onClick={() => tracker.setLane(id)}
                          className={`tap-target min-h-[48px] px-3 py-3 border text-sm inline-flex items-center justify-center gap-2 transition-colors duration-200 motion-reduce:transition-none ${
                            selected
                              ? 'border-black/40 dark:border-white/40 bg-black/[0.06] dark:bg-white/[0.08] font-medium'
                              : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
                          } ${locked ? 'opacity-40 cursor-not-allowed' : ''}`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{laneLabel(id)}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Big time */}
                <section className="space-y-3">
                  <SectionLabel>{tt.timeLabel}</SectionLabel>
                  <GoalRing
                    progress={tracker.progress}
                    label={formatElapsed(tracker.elapsedMs)}
                    isRunning={tracker.isRunning}
                  />

                  <p className="text-center text-xs text-zinc-500">
                    <span
                      className={
                        tracker.isRunning
                          ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                          : ''
                      }
                    >
                      {tracker.isRunning
                        ? tt.statusRunning
                        : tracker.isPaused
                          ? tt.statusPaused
                          : tt.statusIdle}
                    </span>
                    {tracker.active?.goalMs
                      ? ` · ${tt.goalLabel} ${tracker.active.goalMs / 60000}${tt.minSuffix}`
                      : tracker.isIdle && tracker.goalMs
                        ? ` · ${tt.goalLabel} ${tracker.goalMs / 60000}${tt.minSuffix}`
                        : ''}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {tracker.isIdle && (
                      <button
                        type="button"
                        onClick={() => tracker.start()}
                        className="tap-target min-h-[48px] px-6 py-3 bg-black text-white dark:bg-white dark:text-black text-sm font-semibold inline-flex items-center gap-2 border border-black dark:border-white"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        {tt.start}
                      </button>
                    )}
                    {tracker.isRunning && (
                      <button
                        type="button"
                        onClick={() => tracker.pause()}
                        className="tap-target min-h-[48px] px-6 py-3 border border-black/20 dark:border-white/20 text-sm font-medium inline-flex items-center gap-2"
                      >
                        <Pause className="w-4 h-4" />
                        {tt.pause}
                      </button>
                    )}
                    {tracker.isPaused && (
                      <button
                        type="button"
                        onClick={() => tracker.resume()}
                        className="tap-target min-h-[48px] px-6 py-3 bg-black text-white dark:bg-white dark:text-black text-sm font-semibold inline-flex items-center gap-2"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        {tt.resume}
                      </button>
                    )}
                    {tracker.active && (
                      <button
                        type="button"
                        onClick={() => tracker.stopAndSave()}
                        className="tap-target min-h-[48px] px-5 py-3 border border-black/15 dark:border-white/15 text-sm inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300"
                      >
                        <Square className="w-3.5 h-3.5" />
                        {tt.stopSave}
                      </button>
                    )}
                  </div>
                </section>

                {/* Soft goal */}
                <section>
                  <SectionLabel>{tt.softGoal}</SectionLabel>
                  <div className="flex flex-wrap gap-2">
                    {goalChips.map(chip => {
                      const selected = tracker.goalMs === chip.ms;
                      return (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => tracker.setGoalMs(chip.ms)}
                          className={`tap-target min-h-[44px] px-3.5 py-2 text-xs sm:text-sm border transition-colors duration-200 motion-reduce:transition-none ${
                            selected
                              ? 'border-black/35 dark:border-white/35 bg-black/[0.05] dark:bg-white/[0.07]'
                              : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Optional note while session live */}
                {tracker.active && (
                  <section>
                    <SectionLabel>{tt.noteLabel}</SectionLabel>
                    <input
                      type="text"
                      value={tracker.sessionNote}
                      onChange={e => tracker.setSessionNote(e.target.value.slice(0, 160))}
                      placeholder={tt.notePlaceholder}
                      maxLength={160}
                      className="w-full min-h-[44px] px-3 py-2 text-sm border border-black/10 dark:border-white/10 bg-transparent placeholder:text-zinc-400 focus:outline-none focus:border-black/30 dark:focus:border-white/30"
                    />
                  </section>
                )}

                {/* Soundscape controls */}
                {sound && (
                  <section
                    className="border border-black/10 dark:border-white/10 p-3 sm:p-3.5 space-y-3 bg-black/[0.02] dark:bg-white/[0.03]"
                    aria-label={tt.soundTitle}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Headphones className="w-4 h-4 shrink-0 text-zinc-500" />
                        <p className="text-[11px] font-medium tracking-wide text-zinc-500 truncate">
                          {tt.soundTitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500 shrink-0">
                        {sound.isPlaying ? (
                          <>
                            <PlayingDot className="w-2 h-2" />
                            <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                              {t.chrome.playing}
                            </span>
                          </>
                        ) : (
                          <span>{t.chrome.standby}</span>
                        )}
                      </div>
                    </div>

                    <p className="text-[11px] text-zinc-500 leading-relaxed -mt-1">{tt.soundHint}</p>

                    <button
                      type="button"
                      onClick={() => sound.onTogglePlay()}
                      aria-pressed={sound.isPlaying}
                      aria-label={
                        sound.isPlaying ? t.chrome.pauseSoundscape : t.chrome.playSoundscape
                      }
                      className={`tap-target w-full min-h-[48px] px-4 py-3 text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-colors duration-200 motion-reduce:transition-none ${
                        sound.isPlaying
                          ? 'border-black/20 dark:border-white/20 bg-transparent'
                          : 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black'
                      }`}
                    >
                      {sound.isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                      {sound.isPlaying ? t.chrome.pauseSoundscape : t.chrome.playSoundscape}
                    </button>

                    <div
                      className="flex flex-wrap gap-1.5"
                      role="group"
                      aria-label={t.chrome.mode}
                    >
                      {(sound.orderedModes?.length ? sound.orderedModes : MODE_ORDER).map(modeKey => {
                        const active = sound.mode === modeKey;
                        const Icon = MODE_ICONS[modeKey];
                        return (
                          <button
                            key={modeKey}
                            type="button"
                            onClick={() => sound.onSelectMode(modeKey)}
                            aria-pressed={active}
                            className={`tap-target min-h-[40px] px-2.5 py-1.5 text-[11px] sm:text-xs border inline-flex items-center gap-1.5 transition-colors duration-200 motion-reduce:transition-none ${
                              active
                                ? 'border-black/40 dark:border-white/40 bg-black text-white dark:bg-white dark:text-black font-medium'
                                : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
                            }`}
                          >
                            <Icon className="w-3 h-3 shrink-0" />
                            <span className="truncate max-w-[4.5rem] sm:max-w-none">
                              {t.modes[modeKey].name}
                            </span>
                            {sound.favoriteModes?.includes(modeKey) ? (
                              <span className="text-amber-500 text-[10px]" aria-hidden>★</span>
                            ) : null}
                            {active && sound.isPlaying && (
                              <PlayingDot
                                className={`w-1.5 h-1.5 ${active ? 'bg-white dark:bg-black' : ''}`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => sound.onToggleMute()}
                        className="tap-target p-2 inline-flex items-center justify-center text-zinc-500 hover:text-black dark:hover:text-white shrink-0"
                        aria-label={sound.isMuted ? t.common.unmute : t.common.mute}
                      >
                        {sound.isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={sound.masterVolume}
                        disabled={sound.isMuted}
                        onChange={e => sound.onSetMasterVolume(parseFloat(e.target.value))}
                        className="flex-1 min-w-0 cursor-pointer disabled:opacity-40"
                        aria-label={t.common.masterVolume}
                      />
                      <span className="w-10 text-right text-[11px] text-zinc-400 tabular-nums shrink-0">
                        {sound.isMuted
                          ? t.common.mute
                          : `${Math.round(sound.masterVolume * 100)}%`}
                      </span>
                    </div>
                  </section>
                )}

                {/* Notifications */}
                <section className="border border-black/10 dark:border-white/10 p-3 space-y-2 bg-black/[0.02] dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm min-w-0">
                      {tracker.notifyEnabled ? (
                        <Bell className="w-4 h-4 shrink-0 text-zinc-500" />
                      ) : (
                        <BellOff className="w-4 h-4 shrink-0 text-zinc-500" />
                      )}
                      <span className="truncate">{tt.notifyTitle}</span>
                    </div>
                    {tracker.notifySupported && tracker.notifyPermission !== 'denied' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (tracker.notifyEnabled) {
                            tracker.disableNotifications();
                          } else {
                            void tracker.enableNotifications();
                          }
                        }}
                        className="tap-target min-h-[40px] px-3 py-2 text-xs border border-black/15 dark:border-white/15 shrink-0"
                      >
                        {tracker.notifyEnabled ? tt.notifyDisable : tt.notifyEnable}
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">{notifyHint}</p>
                </section>

                {/* Insights */}
                <section className="space-y-3 pb-1">
                  <SectionLabel>{tt.insights}</SectionLabel>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border border-black/10 dark:border-white/10 p-3 bg-white/50 dark:bg-black/30 min-w-0">
                      <p className="text-[11px] text-zinc-500 mb-1.5">{tt.today}</p>
                      <p className="text-sm font-medium tabular-nums truncate">
                        {tt.working}: {formatCompactDuration(tracker.insights.today.working)}
                      </p>
                      <p className="text-sm font-medium tabular-nums text-zinc-600 dark:text-zinc-400 truncate">
                        {tt.personal}: {formatCompactDuration(tracker.insights.today.personal)}
                      </p>
                    </div>
                    <div className="border border-black/10 dark:border-white/10 p-3 bg-white/50 dark:bg-black/30 min-w-0">
                      <p className="text-[11px] text-zinc-500 mb-1.5">{tt.thisWeek}</p>
                      <p className="text-sm font-medium tabular-nums truncate">
                        {tt.working}: {formatCompactDuration(tracker.insights.week.working)}
                      </p>
                      <p className="text-sm font-medium tabular-nums text-zinc-600 dark:text-zinc-400 truncate">
                        {tt.personal}: {formatCompactDuration(tracker.insights.week.personal)}
                      </p>
                    </div>
                  </div>
                </section>
              </>
            )}

            {tab === 'record' && (
              <section className="space-y-5 pb-1">
                <div>
                  <SectionLabel>{tt.recordTitle}</SectionLabel>
                  <p className="text-xs text-zinc-500 leading-relaxed mb-3">{tt.recordHint}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border border-black/10 dark:border-white/10 p-3 min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 mb-1.5">
                        <Flame className="w-3.5 h-3.5" />
                        {tt.currentStreak}
                      </div>
                      <p className="text-2xl font-semibold tabular-nums tracking-tight">
                        {tracker.record.currentStreak}
                        <span className="text-sm font-normal text-zinc-500 ml-1">
                          {tt.daysSuffix}
                        </span>
                      </p>
                    </div>
                    <div className="border border-black/10 dark:border-white/10 p-3 min-w-0">
                      <p className="text-[11px] text-zinc-500 mb-1.5">{tt.bestStreak}</p>
                      <p className="text-2xl font-semibold tabular-nums tracking-tight">
                        {tracker.record.bestStreak}
                        <span className="text-sm font-normal text-zinc-500 ml-1">
                          {tt.daysSuffix}
                        </span>
                      </p>
                    </div>
                    <div className="border border-black/10 dark:border-white/10 p-3 min-w-0">
                      <p className="text-[11px] text-zinc-500 mb-1.5">{tt.totalSessions}</p>
                      <p className="text-2xl font-semibold tabular-nums tracking-tight">
                        {tracker.record.totalSessions}
                      </p>
                    </div>
                    <div className="border border-black/10 dark:border-white/10 p-3 min-w-0">
                      <p className="text-[11px] text-zinc-500 mb-1.5">{tt.totalTime}</p>
                      <p className="text-2xl font-semibold tabular-nums tracking-tight truncate">
                        {formatCompactDuration(tracker.record.totalMs)}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <SectionLabel>{tt.byLane}</SectionLabel>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border border-black/10 dark:border-white/10 p-3 min-w-0">
                      <p className="text-[11px] text-zinc-500 mb-1.5">{tt.working}</p>
                      <p className="text-sm font-medium tabular-nums">
                        {tracker.record.byLane.working.sessions} ·{' '}
                        {formatCompactDuration(tracker.record.byLane.working.ms)}
                      </p>
                    </div>
                    <div className="border border-black/10 dark:border-white/10 p-3 min-w-0">
                      <p className="text-[11px] text-zinc-500 mb-1.5">{tt.personal}</p>
                      <p className="text-sm font-medium tabular-nums">
                        {tracker.record.byLane.personal.sessions} ·{' '}
                        {formatCompactDuration(tracker.record.byLane.personal.ms)}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <SectionLabel>{tt.milestones}</SectionLabel>
                  {tracker.record.milestones.length === 0 ? (
                    <p className="text-sm text-zinc-500">{tt.milestonesEmpty}</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {tracker.record.milestones.map(id => (
                        <span
                          key={id}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] sm:text-xs border border-black/12 dark:border-white/12 text-zinc-700 dark:text-zinc-300 bg-black/[0.02] dark:bg-white/[0.03]"
                        >
                          <Award className="w-3 h-3 text-zinc-400 shrink-0" />
                          {milestoneLabel(id, milestoneLabels)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {tab === 'logs' && (
              <section className="space-y-4 pb-1">
                <div>
                  <SectionLabel>{tt.logsTitle}</SectionLabel>
                  <p className="text-xs text-zinc-500 leading-relaxed mb-3">{tt.logsHint}</p>
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label={tt.filterLabel}>
                    {(
                      [
                        { id: 'all' as const, label: tt.filterAll },
                        { id: 'working' as const, label: tt.working },
                        { id: 'personal' as const, label: tt.personal },
                      ] as const
                    ).map(f => {
                      const active = logFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setLogFilter(f.id)}
                          className={`tap-target min-h-[40px] px-3 py-1.5 text-xs border transition-colors duration-200 motion-reduce:transition-none ${
                            active
                              ? 'border-black/35 dark:border-white/35 bg-black/[0.05] dark:bg-white/[0.07] font-medium'
                              : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => tracker.exportHistoryJson()}
                    disabled={tracker.history.length === 0}
                    className="tap-target min-h-[40px] px-3 py-2 text-xs border border-black/15 dark:border-white/15 inline-flex items-center gap-1.5 disabled:opacity-40"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {tt.exportJson}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (tracker.history.length === 0) return;
                      if (window.confirm(tt.clearConfirm)) {
                        tracker.clearHistory();
                      }
                    }}
                    disabled={tracker.history.length === 0}
                    className="tap-target min-h-[40px] px-3 py-2 text-xs border border-black/15 dark:border-white/15 inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 disabled:opacity-40"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {tt.clearLogs}
                  </button>
                </div>

                {filteredLogs.length === 0 ? (
                  <p className="text-sm text-zinc-500">{tt.noSessions}</p>
                ) : (
                  <ul className="space-y-1.5 max-h-[50vh] overflow-y-auto overscroll-contain pr-0.5">
                    {filteredLogs.map(entry => (
                      <li
                        key={entry.id}
                        className="border border-black/8 dark:border-white/8 px-2.5 py-2.5 min-h-[52px] space-y-0.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="text-zinc-600 dark:text-zinc-400 truncate">
                            {laneLabel(entry.lane)}
                          </span>
                          <span className="font-mono text-xs tabular-nums shrink-0">
                            {formatElapsed(entry.durationMs)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500">
                          <span className="truncate">
                            {formatLogDate(entry.endedAt, logLocale)}
                          </span>
                          {entry.goalMs != null && (
                            <span className="shrink-0">
                              {tt.goalLabel} {entry.goalMs / 60000}
                              {tt.minSuffix}
                            </span>
                          )}
                        </div>
                        {entry.note ? (
                          <p className="text-[11px] text-zinc-500 leading-snug truncate">
                            {entry.note}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

/** Compact idle-card / header chip */
export function TimeTrackerChip({
  onOpen,
  elapsedLabel,
  isRunning,
}: {
  onOpen: () => void;
  elapsedLabel?: string;
  isRunning?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <button
      type="button"
      onClick={onOpen}
      className="tap-target min-h-[40px] px-3 py-1.5 border border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/60 backdrop-blur-md text-xs sm:text-sm inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300"
    >
      <Timer className="w-3.5 h-3.5 text-zinc-500" />
      <span>
        {isRunning && elapsedLabel
          ? `${t.tracker.chipRunning} ${elapsedLabel}`
          : t.chrome.tracker}
      </span>
      {isRunning && <PlayingDot className="w-2 h-2" />}
    </button>
  );
}
