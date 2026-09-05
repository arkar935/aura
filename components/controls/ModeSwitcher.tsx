'use client';

import React from 'react';
import { SOUNDSCAPE_MODES, SoundscapeMode } from '@/lib/audio/types';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { PlayingDot } from '@/components/ui/PlayingDot';
import { Sparkles, Moon, Sun, Wind, Layers, CloudRain, Trees, Waves, Cloud, Gem, Flame } from 'lucide-react';

interface ModeSwitcherProps {
  currentMode: SoundscapeMode;
  onSelectMode: (mode: SoundscapeMode) => void;
  isPlaying: boolean;
  variant?: 'grid' | 'current';
  onOpenPicker?: () => void;
  /** Optional ref callback for gesture long-press (dock Mode). */
  modeButtonRef?: React.Ref<HTMLButtonElement>;
}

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

const MODE_KEYS: Record<SoundscapeMode, string> = {
  focus: '1',
  relax: '2',
  sleep: '3',
  flow: '4',
  abyss: '5',
  rain: '6',
  wind: '7',
  forest: '8',
  tide: '9',
  glass: '0',
  ember: '·',
};

export function ModeSwitcher({
  currentMode,
  onSelectMode,
  isPlaying,
  variant = 'grid',
  onOpenPicker,
  modeButtonRef,
}: ModeSwitcherProps) {
  const { t } = useLanguage();
  const modes = SOUNDSCAPE_MODES;

  if (variant === 'current') {
    const modeTranslation = t.modes[currentMode];
    const IconComponent = MODE_ICONS[currentMode];
    return (
      <button
        type="button"
        id="mode-switcher"
        ref={modeButtonRef}
        onClick={() => (onOpenPicker ? onOpenPicker() : undefined)}
        className="w-full max-w-md mx-auto text-left p-4 sm:p-5 bg-black text-white dark:bg-zinc-900 border border-black dark:border-white/20 flex items-center justify-between gap-4 min-h-[72px]"
      >
        <div className="flex items-center gap-3 min-w-0">
          <IconComponent className="w-4 h-4 shrink-0" />
          <div className="min-w-0">
            <h3 className="text-base font-semibold truncate">{modeTranslation.name}</h3>
            <p className="text-xs text-zinc-300 mt-0.5 truncate">{modeTranslation.beatType}</p>
          </div>
        </div>
        <span className="text-xs font-medium shrink-0 opacity-80">
          {t.chrome.changeMode}
        </span>
      </button>
    );
  }

  return (
    <div id="mode-switcher" className="w-full max-w-6xl mx-auto grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-px bg-zinc-200 dark:bg-white/10 border border-zinc-200 dark:border-white/10 shadow-sm">
      {modes.map((modeKey, idx) => {
        const modeTranslation = t.modes[modeKey];
        const isActive = currentMode === modeKey;
        const IconComponent = MODE_ICONS[modeKey];
        const keyShortcut = MODE_KEYS[modeKey];

        return (
          <button
            key={modeKey}
            id={`mode-button-${modeKey}`}
            onClick={() => onSelectMode(modeKey)}
            className={`group relative text-left p-4 sm:p-5 transition-opacity duration-200 flex flex-col justify-between min-h-[96px] sm:min-h-[112px] ${
              isActive
                ? 'bg-black text-white dark:bg-zinc-900 dark:text-white shadow-inner'
                : 'bg-white text-zinc-700 hover:bg-zinc-50 dark:bg-[#09090b] dark:text-zinc-400 dark:hover:bg-zinc-900/60 dark:hover:text-zinc-200'
            }`}
          >
            {/* Header: Raw Numerical Index & Keycap */}
            <div className="flex items-center justify-between w-full mb-3">
              <div className="flex items-center gap-2">
                <span className={`text-xs ${isActive ? 'text-zinc-400 dark:text-zinc-500' : 'text-zinc-400 dark:text-zinc-600'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className={isActive ? 'text-zinc-600' : 'text-zinc-300 dark:text-zinc-700'}>/</span>
                <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-500 dark:text-zinc-500'}`} />
              </div>
              <span className={`text-xs px-1.5 py-0.5 border ${
                isActive
                  ? 'border-white/30 text-white bg-white/10 dark:bg-black/40'
                  : 'border-black/5 dark:border-white/5 text-zinc-400 dark:text-zinc-600'
              }`}>
                [{keyShortcut}]
              </span>
            </div>

            {/* Content: Mode Name & Wave Delta */}
            <div>
              <div className="flex items-baseline gap-2">
                <h3 className={`text-sm sm:text-base font-semibold ${isActive ? 'text-white' : 'text-zinc-900 dark:text-zinc-300'}`}>
                  {modeTranslation.name}
                </h3>
                {isActive && isPlaying && (
                  <PlayingDot className={isActive ? 'bg-white' : ''} />
                )}
              </div>
              <p className={`text-xs mt-1 ${isActive ? 'text-zinc-300 dark:text-zinc-400' : 'text-zinc-500'}`}>
                {modeTranslation.beatType}
              </p>
              <p className="text-xs mt-1.5 font-normal line-clamp-1 opacity-80 hidden sm:block">
                {modeTranslation.tagline}
              </p>
            </div>

            {/* Corner Structural Indicator */}
            {isActive && (
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-white" />
            )}
          </button>
        );
      })}
    </div>
  );
}
