'use client';

import React, { useMemo } from 'react';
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
} from 'lucide-react';
import { overlaySheet } from '@/lib/motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  GOAL_PRESETS_MS,
  TrackerLane,
  formatCompactDuration,
  formatElapsed,
} from '@/lib/tracker/store';
import type { useTimeTracker } from '@/hooks/useTimeTracker';

type TrackerApi = ReturnType<typeof useTimeTracker>;

interface TimeTrackerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  tracker: TrackerApi;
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
  const size = 148;
  const stroke = 3;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = progress == null ? 0 : Math.min(1, Math.max(0, progress));
  const dash = c * p;

  return (
    <div className="relative mx-auto w-[148px] h-[148px] flex items-center justify-center">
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
              ? 'text-zinc-800 dark:text-zinc-100'
              : 'text-zinc-400 dark:text-zinc-500'
          }
        />
      </svg>
      <div className="relative text-center px-2">
        <p className="font-mono text-2xl sm:text-3xl tracking-tight tabular-nums text-black dark:text-white">
          {label}
        </p>
      </div>
    </div>
  );
}

export function TimeTrackerPanel({ isOpen, onClose, tracker }: TimeTrackerPanelProps) {
  const { t } = useLanguage();
  const tt = t.tracker;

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

  if (!isOpen) return null;

  const notifyHint =
    !tracker.notifySupported
      ? tt.notifyUnsupported
      : tracker.notifyPermission === 'denied'
        ? tt.notifyDenied
        : tracker.notifyEnabled
          ? tt.notifyOn
          : tt.notifyOff;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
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
          className="relative w-full max-w-md bg-white/95 dark:bg-[#0c0c0e]/95 backdrop-blur-md border border-black/15 dark:border-white/15 shadow-2xl z-10 flex flex-col max-h-[90vh] max-h-[90dvh] overflow-hidden rounded-xs text-[#0a0a0a] dark:text-[#f4f4f5]"
          role="dialog"
          aria-modal="true"
          aria-label={tt.title}
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between bg-zinc-50/40 dark:bg-zinc-950/40">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xs bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                <Timer className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-semibold tracking-tight truncate">
                  {tt.title}
                </h2>
                <p className="text-sm text-zinc-500 truncate">{tt.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="tap-target p-1.5 hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-black/10 dark:hover:border-white/10"
              aria-label={t.common.close}
            >
              <X className="w-4 h-4 text-zinc-500" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
            {/* Lane toggle */}
            <div className="grid grid-cols-2 gap-2">
              {([
                { id: 'working' as const, icon: Briefcase },
                { id: 'personal' as const, icon: Sprout },
              ]).map(({ id, icon: Icon }) => {
                const selected = tracker.lane === id;
                const locked = !!tracker.active && tracker.active.lane !== id;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={locked}
                    onClick={() => tracker.setLane(id)}
                    className={`tap-target px-3 py-2.5 border text-sm inline-flex items-center justify-center gap-2 transition-colors ${
                      selected
                        ? 'border-black/40 dark:border-white/40 bg-black/[0.06] dark:bg-white/[0.08] font-medium'
                        : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
                    } ${locked ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    <Icon className="w-4 h-4" />
                    {laneLabel(id)}
                  </button>
                );
              })}
            </div>

            {/* Ring + elapsed */}
            <GoalRing
              progress={tracker.progress}
              label={formatElapsed(tracker.elapsedMs)}
              isRunning={tracker.isRunning}
            />

            <p className="text-center text-xs text-zinc-500 -mt-2">
              {tracker.isRunning
                ? tt.statusRunning
                : tracker.isPaused
                  ? tt.statusPaused
                  : tt.statusIdle}
              {tracker.active?.goalMs
                ? ` · ${tt.goalLabel} ${tracker.active.goalMs / 60000}${tt.minSuffix}`
                : tracker.isIdle && tracker.goalMs
                  ? ` · ${tt.goalLabel} ${tracker.goalMs / 60000}${tt.minSuffix}`
                  : ''}
            </p>

            {/* Soft goal chips */}
            <div>
              <p className="text-[11px] font-medium tracking-wide text-zinc-500 mb-1.5">
                {tt.softGoal}
              </p>
              <div className="flex flex-wrap gap-2">
                {goalChips.map(chip => {
                  const selected = tracker.goalMs === chip.ms;
                  return (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => tracker.setGoalMs(chip.ms)}
                      className={`tap-target px-3 py-1.5 text-xs border ${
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
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {tracker.isIdle && (
                <button
                  type="button"
                  onClick={() => tracker.start()}
                  className="tap-target px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black text-sm font-semibold inline-flex items-center gap-2 border border-black dark:border-white"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {tt.start}
                </button>
              )}
              {tracker.isRunning && (
                <button
                  type="button"
                  onClick={() => tracker.pause()}
                  className="tap-target px-5 py-2.5 border border-black/20 dark:border-white/20 text-sm font-medium inline-flex items-center gap-2"
                >
                  <Pause className="w-4 h-4" />
                  {tt.pause}
                </button>
              )}
              {tracker.isPaused && (
                <button
                  type="button"
                  onClick={() => tracker.resume()}
                  className="tap-target px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black text-sm font-semibold inline-flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {tt.resume}
                </button>
              )}
              {tracker.active && (
                <button
                  type="button"
                  onClick={() => tracker.stopAndSave()}
                  className="tap-target px-4 py-2.5 border border-black/15 dark:border-white/15 text-sm inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300"
                >
                  <Square className="w-3.5 h-3.5" />
                  {tt.stopSave}
                </button>
              )}
            </div>

            {/* Notifications */}
            <div className="border border-black/10 dark:border-white/10 p-3 space-y-2 bg-black/[0.02] dark:bg-white/[0.03]">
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
                    className="tap-target px-3 py-1.5 text-xs border border-black/15 dark:border-white/15 shrink-0"
                  >
                    {tracker.notifyEnabled ? tt.notifyDisable : tt.notifyEnable}
                  </button>
                )}
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">{notifyHint}</p>
            </div>

            {/* Insights */}
            <div className="space-y-3">
              <p className="text-[11px] font-medium tracking-wide text-zinc-500">
                {tt.insights}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="border border-black/10 dark:border-white/10 p-3 bg-white/50 dark:bg-black/30">
                  <p className="text-[11px] text-zinc-500 mb-1">{tt.today}</p>
                  <p className="text-sm font-medium tabular-nums">
                    {tt.working}: {formatCompactDuration(tracker.insights.today.working)}
                  </p>
                  <p className="text-sm font-medium tabular-nums text-zinc-600 dark:text-zinc-400">
                    {tt.personal}: {formatCompactDuration(tracker.insights.today.personal)}
                  </p>
                </div>
                <div className="border border-black/10 dark:border-white/10 p-3 bg-white/50 dark:bg-black/30">
                  <p className="text-[11px] text-zinc-500 mb-1">{tt.thisWeek}</p>
                  <p className="text-sm font-medium tabular-nums">
                    {tt.working}: {formatCompactDuration(tracker.insights.week.working)}
                  </p>
                  <p className="text-sm font-medium tabular-nums text-zinc-600 dark:text-zinc-400">
                    {tt.personal}: {formatCompactDuration(tracker.insights.week.personal)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[11px] text-zinc-500 mb-1.5">{tt.recent}</p>
                {tracker.recent.length === 0 ? (
                  <p className="text-sm text-zinc-500">{tt.noSessions}</p>
                ) : (
                  <ul className="space-y-1.5">
                    {tracker.recent.map(entry => (
                      <li
                        key={entry.id}
                        className="flex items-center justify-between gap-2 text-sm border border-black/8 dark:border-white/8 px-2.5 py-2"
                      >
                        <span className="text-zinc-600 dark:text-zinc-400 truncate">
                          {laneLabel(entry.lane)}
                        </span>
                        <span className="font-mono text-xs tabular-nums shrink-0">
                          {formatElapsed(entry.durationMs)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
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
      className="tap-target px-3 py-1.5 border border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/60 backdrop-blur-md text-xs sm:text-sm inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300"
    >
      <Timer className="w-3.5 h-3.5 text-zinc-500" />
      <span>
        {isRunning && elapsedLabel
          ? `${t.tracker.chipRunning} ${elapsedLabel}`
          : t.chrome.tracker}
      </span>
    </button>
  );
}
