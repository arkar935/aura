'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { SoundscapeMode } from '@/lib/audio/types';
import { PlayingDot } from '@/components/ui/PlayingDot';

interface PresenceHudProps {
  mode: SoundscapeMode;
  isPlaying: boolean;
  sessionElapsedLabel: string;
  streak?: number;
  trackerRunningLabel?: string | null;
  wakeLockHeld: boolean;
  adaptiveEnabled?: boolean;
  className?: string;
}

/** Compact calm glass chrome — mode, streak/timer, wake-lock, session elapsed. */
export function PresenceHud({
  mode,
  isPlaying,
  sessionElapsedLabel,
  streak,
  trackerRunningLabel,
  wakeLockHeld,
  adaptiveEnabled,
  className = '',
}: PresenceHudProps) {
  const { t } = useLanguage();
  const modeName = t.modes[mode]?.name ?? mode;

  return (
    <div
      className={`pointer-events-none select-none inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 px-2 py-1 rounded-xs border border-black/10 dark:border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur-md text-[10px] sm:text-[11px] tracking-wide text-zinc-500 dark:text-zinc-400 ${className}`}
      aria-label={t.chrome.presenceHud}
    >
      <span className="inline-flex items-center gap-1.5 font-medium text-black dark:text-white">
        {isPlaying && <PlayingDot className="w-1.5 h-1.5" />}
        <span className="truncate max-w-[7rem]">{modeName}</span>
      </span>
      <span className="opacity-30" aria-hidden>
        ·
      </span>
      <span className="tabular-nums">{sessionElapsedLabel}</span>
      {trackerRunningLabel ? (
        <>
          <span className="opacity-30" aria-hidden>
            ·
          </span>
          <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
            {trackerRunningLabel}
          </span>
        </>
      ) : typeof streak === 'number' && streak > 0 ? (
        <>
          <span className="opacity-30" aria-hidden>
            ·
          </span>
          <span className="tabular-nums">
            {streak}d
          </span>
        </>
      ) : null}
      {wakeLockHeld && (
        <>
          <span className="opacity-30" aria-hidden>
            ·
          </span>
          <span
            className="inline-flex items-center gap-1"
            title={t.chrome.stayingAwake}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" aria-hidden />
            <span className="hidden sm:inline">{t.chrome.stayingAwake}</span>
          </span>
        </>
      )}
      {adaptiveEnabled && (
        <>
          <span className="opacity-30" aria-hidden>
            ·
          </span>
          <span>{t.chrome.adaptiveOn}</span>
        </>
      )}
    </div>
  );
}
