'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BioSchedule, parseTimeToMinutes, calculateMidSleep } from '@/lib/bio/energyCurve';
import { overlaySheet } from '@/lib/motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { X, Sun, Moon, Clock, Check } from 'lucide-react';

interface CircadianSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  schedule: BioSchedule;
  onSaveSchedule: (newSchedule: BioSchedule) => void;
}

const PRESET_SCHEDULES = [
  {
    name: 'EARLY LARK',
    wake: '06:00',
    bed: '22:00',
    desc: 'Early waking and an early evening wind down.',
  },
  {
    name: 'BALANCED (STANDARD)',
    wake: '07:00',
    bed: '23:00',
    desc: 'Standard schedule with an 8-hour rest window.',
  },
  {
    name: 'NIGHT OWL',
    wake: '09:00',
    bed: '01:00',
    desc: 'Later wake time and a later evening rhythm.',
  },
  {
    name: 'DAWN ASCENT',
    wake: '05:30',
    bed: '21:30',
    desc: 'Early dawn wake time and quiet morning start.',
  },
];

export function CircadianSettingsModal({
  isOpen,
  onClose,
  schedule,
  onSaveSchedule,
}: CircadianSettingsModalProps) {
  const { t, isBurmese } = useLanguage();
  const [wakeTime, setWakeTime] = useState(schedule.wakeTime);
  const [bedTime, setBedTime] = useState(schedule.bedTime);

  if (!isOpen) return null;

  const wakeMin = parseTimeToMinutes(wakeTime);
  const bedMin = parseTimeToMinutes(bedTime);
  const sleepDurationMinutes = bedMin > wakeMin ? (1440 - bedMin) + wakeMin : wakeMin - bedMin;
  const sleepDurationHours = Math.round((sleepDurationMinutes / 60) * 10) / 10;

  const midSleep = calculateMidSleep(wakeMin, bedMin);
  let chronotype = isBurmese ? 'မျှတသော စည်းချက်' : 'Third Bird (Balanced)';
  if (midSleep < 210) {
    chronotype = isBurmese ? 'မနက်စောထလေ့ရှိသူ (Early Lark)' : 'Early Lark (Morning Oriented)';
  } else if (midSleep > 300) {
    chronotype = isBurmese ? 'ညဉ့်နက်အလုပ်လုပ်သူ (Night Owl)' : 'Night Owl (Evening Oriented)';
  }

  const handleSave = () => {
    onSaveSchedule({ wakeTime, bedTime });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 dark:bg-black/85 backdrop-blur-md">
        <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            {...overlaySheet}
            className="relative w-full max-w-xl bg-white dark:bg-[#070709] border-t sm:border border-black/10 dark:border-white/20 p-5 sm:p-8 shadow-2xl text-[#0a0a0a] dark:text-white z-10 rounded-t-2xl sm:rounded-none max-h-[88vh] max-h-[88dvh] overflow-y-auto"
          >
          {/* Mobile Sheet Drag Handle */}
          <div className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 mx-auto mb-4 sm:hidden rounded-full" />

          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-xs">
                <Clock className="w-3.5 h-3.5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-black dark:text-white">
                  {t.circadian.title}
                </h2>
                <p className="text-[10px] text-zinc-500 mt-0.5">
                  {t.circadian.subtitle}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 p-2 sm:p-1.5 bg-zinc-100 dark:bg-black hover:bg-zinc-200 dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Schedule Presets Grid */}
          <div className="mt-5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-2">
              {isBurmese ? 'အချိန်ဇယား ပုံစံများ' : 'Schedule Presets'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-zinc-200 dark:bg-white/10 border border-zinc-200 dark:border-white/10">
              {PRESET_SCHEDULES.map(preset => {
                const isSelected = wakeTime === preset.wake && bedTime === preset.bed;
                return (
                  <button
                    key={preset.name}
                    onClick={() => {
                      setWakeTime(preset.wake);
                      setBedTime(preset.bed);
                    }}
                    className={`min-h-[44px] p-3 text-left transition-colors ${
                      isSelected
                        ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                        : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{preset.name}</span>
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                      {preset.wake} — {preset.bed}
                    </div>
                    <div className="text-[9px] text-zinc-500 mt-1 line-clamp-1">{preset.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Time Adjuster Inputs */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="p-4 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2 mb-2 text-zinc-600 dark:text-zinc-400">
                <Sun className="w-3.5 h-3.5" />
                <span className="text-[10px] font-mono uppercase tracking-widest">{t.circadian.wakeTime}</span>
              </div>
              <input
                type="time"
                value={wakeTime}
                onChange={e => setWakeTime(e.target.value)}
                className="w-full min-h-[44px] bg-white dark:bg-[#08080a] border border-black/20 dark:border-white/20 p-2 text-sm font-mono text-black dark:text-white text-center focus:outline-none"
              />
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2 mb-2 text-zinc-600 dark:text-zinc-400">
                <Moon className="w-3.5 h-3.5" />
                <span className="text-[10px] font-mono uppercase tracking-widest">{t.circadian.bedTime}</span>
              </div>
              <input
                type="time"
                value={bedTime}
                onChange={e => setBedTime(e.target.value)}
                className="w-full min-h-[44px] bg-white dark:bg-[#08080a] border border-black/20 dark:border-white/20 p-2 text-sm font-mono text-black dark:text-white text-center focus:outline-none"
              />
            </div>
          </div>

          {/* Real-time Telemetry Summary */}
          <div className="mt-4 p-3 bg-zinc-50 dark:bg-black border border-black/5 dark:border-white/5 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">{isBurmese ? 'စည်းချက်' : 'Rhythm'}</span>
              <span className="text-black dark:text-white font-medium">{chronotype}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">{isBurmese ? 'အိပ်စက်ချိန်' : 'Sleep Window'}</span>
              <span className="text-black dark:text-white font-medium">{sleepDurationHours} {isBurmese ? 'နာရီ' : 'h'}</span>
            </div>
          </div>

          {/* Footer Action */}
          <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-black dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-xs font-mono tracking-widest uppercase text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center justify-center"
            >
              {t.common.cancel}
            </button>
            <button
              onClick={handleSave}
              className="min-h-[44px] px-6 py-2 bg-black dark:bg-white text-white dark:text-black font-semibold text-xs font-mono tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center justify-center"
            >
              {t.common.apply}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
