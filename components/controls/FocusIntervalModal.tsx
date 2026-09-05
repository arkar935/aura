'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Clock, Sparkles, Bell, Check, Zap, Coffee, RotateCcw } from 'lucide-react';
import {
  FocusIntervalConfig,
  FocusIntervalPreset,
  FocusIntervalRatioPreset,
  FocusIntervalState,
} from '@/lib/audio/intervalPresets';
import { overlaySheet } from '@/lib/motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface FocusIntervalModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: FocusIntervalConfig;
  intervalState: FocusIntervalState;
  focusPresets: FocusIntervalPreset[];
  restPresets: FocusIntervalPreset[];
  ratioPresets: FocusIntervalRatioPreset[];
  onUpdateConfig: (newConfig: Partial<FocusIntervalConfig>) => void;
  onStartInterval: () => void;
  onResetPhase: () => void;
  onStopInterval: () => void;
}

export function FocusIntervalModal({
  isOpen,
  onClose,
  config,
  intervalState,
  focusPresets,
  restPresets,
  ratioPresets,
  onUpdateConfig,
  onStartInterval,
  onResetPhase,
  onStopInterval,
}: FocusIntervalModalProps) {
  const { t, isBurmese } = useLanguage();

  if (!isOpen) return null;

  const totalMinutes = config.workMinutes + config.restMinutes;
  const workPercent = Math.round((config.workMinutes / totalMinutes) * 100);
  const restPercent = 100 - workPercent;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={overlaySheet.transition}
          className="relative w-full max-w-2xl bg-white dark:bg-[#0c0c0e] border border-black/15 dark:border-white/15 shadow-2xl z-10 flex flex-col max-h-[90vh] max-h-[90dvh] overflow-hidden rounded-xs text-[#0a0a0a] dark:text-[#f4f4f5] font-sans"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-950/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xs bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-mono font-bold text-xs">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-semibold tracking-tight">
                  {t.focusInterval.workRest}
                </h2>
                <p className="text-sm text-zinc-500">
                  {isBurmese
                    ? 'အာရုံစိုက်နားဆင်ချိန်နှင့် အနားယူချိန် အလှည့်ကျ'
                    : 'Alternate focused listening with rest'}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-black/10 dark:hover:border-white/10 transition-colors"
            >
              <X className="w-4 h-4 text-zinc-500 hover:text-black dark:hover:text-white" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* 1. Quick Ratio Presets */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500">
                  1. {t.focusInterval.workRest}
                </label>
                <span className="text-[11px] font-mono text-zinc-400">
                  {config.workMinutes}m {isBurmese ? 'အလုပ်' : 'Work'} · {config.restMinutes}m {isBurmese ? 'အနား' : 'Rest'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ratioPresets.map(preset => {
                  const isSelected =
                    config.workMinutes === preset.workMinutes &&
                    config.restMinutes === preset.restMinutes;

                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        onUpdateConfig({
                          workMinutes: preset.workMinutes,
                          restMinutes: preset.restMinutes,
                        });
                      }}
                      className={`p-3 text-left border rounded-xs transition-all flex flex-col justify-between min-h-[72px] ${
                        isSelected
                          ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-xs'
                          : 'bg-zinc-50/80 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-900 border-black/10 dark:border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-mono text-sm font-bold tracking-tight">
                          {preset.label}
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-[11px] font-medium opacity-80 leading-tight">
                        {preset.id === 'pomodoro_25_5'
                          ? t.focusInterval.pomodoro25_5
                          : preset.id === 'ultradian_50_10'
                          ? t.focusInterval.ultradian50_10
                          : preset.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Sliders */}
              <div className="p-3.5 bg-zinc-50 dark:bg-zinc-900/40 border border-black/10 dark:border-white/10 rounded-xs space-y-4">
                {/* Work Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Zap className="w-3.5 h-3.5 text-amber-500" />
                      <span>{isBurmese ? 'အလုပ်ချိန် (မိနစ်)' : 'Work Interval'}</span>
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 font-bold">
                      {config.workMinutes} MIN
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="90"
                    step="5"
                    value={config.workMinutes}
                    onChange={e => onUpdateConfig({ workMinutes: parseInt(e.target.value) || 25 })}
                    className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 appearance-none cursor-pointer accent-black dark:accent-white"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-zinc-400">
                    <span>5m</span>
                    <span>25m ({t.focusInterval.pomodoro25_5})</span>
                    <span>50m ({t.focusInterval.ultradian50_10})</span>
                    <span>90m</span>
                  </div>
                </div>

                {/* Rest Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Coffee className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{isBurmese ? 'အနားယူချိန် (မိနစ်)' : 'Rest Interval'}</span>
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 font-bold">
                      {config.restMinutes} MIN
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    step="1"
                    value={config.restMinutes}
                    onChange={e => onUpdateConfig({ restMinutes: parseInt(e.target.value) || 5 })}
                    className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 appearance-none cursor-pointer accent-black dark:accent-white"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-zinc-400">
                    <span>1m</span>
                    <span>5m</span>
                    <span>15m</span>
                    <span>30m</span>
                  </div>
                </div>

                {/* Visual Ratio Balance Indicator */}
                <div className="pt-2 space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                    <span>{isBurmese ? 'အလုပ်' : 'WORK'} ({workPercent}%)</span>
                    <span>{isBurmese ? 'အနား' : 'REST'} ({restPercent}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-xs overflow-hidden flex border border-black/10 dark:border-white/10">
                    <div
                      className="h-full bg-black dark:bg-white transition-all duration-300"
                      style={{ width: `${workPercent}%` }}
                    />
                    <div
                      className="h-full bg-emerald-500/80 dark:bg-emerald-400/80 transition-all duration-300"
                      style={{ width: `${restPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Binaural Focus Preset */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500">
                  {isBurmese ? '၂။ အာရုံစိုက်ချိန် အသံ' : '2. Focus Sound (Work Phase)'}
                </label>
                <span className="text-[10px] font-mono text-zinc-400">
                  {isBurmese ? 'စည်းချက်' : 'BEATS'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {focusPresets.map(preset => {
                  const isSelected = config.focusPresetId === preset.id;

                  return (
                    <button
                      key={preset.id}
                      onClick={() => onUpdateConfig({ focusPresetId: preset.id })}
                      className={`p-3 text-left border rounded-xs transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-black bg-black/5 dark:border-white dark:bg-white/5 ring-1 ring-black dark:ring-white shadow-xs'
                          : 'border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 bg-zinc-50/40 dark:bg-zinc-900/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs tracking-tight">
                              {preset.name}
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.2 bg-black/5 dark:bg-white/10 rounded-2xs font-semibold">
                              {preset.tagline}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-zinc-500 block mt-0.5">
                            {preset.entrainmentLabel}
                          </span>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                            : 'border-zinc-400'
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5" />}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-2">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Ambient Relaxation Preset */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500">
                  {isBurmese ? '၃။ အနားယူချိန် အသံ' : '3. Rest Sound (Rest Phase)'}
                </label>
                <span className="text-[10px] font-mono text-zinc-400">
                  {isBurmese ? 'အနားယူသံ' : 'REST'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {restPresets.map(preset => {
                  const isSelected = config.restPresetId === preset.id;

                  return (
                    <button
                      key={preset.id}
                      onClick={() => onUpdateConfig({ restPresetId: preset.id })}
                      className={`p-3 text-left border rounded-xs transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-500/5 dark:border-emerald-400 dark:bg-emerald-400/5 ring-1 ring-emerald-600 dark:ring-emerald-400 shadow-xs'
                          : 'border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 bg-zinc-50/40 dark:bg-zinc-900/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs tracking-tight text-emerald-800 dark:text-emerald-300">
                              {preset.name}
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.2 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 rounded-2xs font-semibold">
                              {preset.tagline}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-zinc-500 block mt-0.5">
                            {preset.entrainmentLabel}
                          </span>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-black'
                            : 'border-zinc-400'
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5" />}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-2">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Interval Cycle Preferences */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500 block">
                {isBurmese ? '၄။ အကြိမ်အရေအတွက်နှင့် အသိပေးသံ' : '4. Target Cycles & Chime Preferences'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Target Cycles */}
                <div className="p-3 bg-zinc-50 dark:bg-zinc-900/50 border border-black/10 dark:border-white/10 rounded-xs space-y-2">
                  <span className="text-xs font-mono font-medium block">
                    {isBurmese ? 'ပစ်မှတ်ထားသော အကြိမ်ရေ' : 'Target Cycles'}
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[2, 4, 8, 0].map(cycles => {
                      const isSelected = config.targetCycles === cycles;
                      const label = cycles === 0
                        ? (isBurmese ? 'အကန့်အသတ်မဲ့' : 'Continuous')
                        : (isBurmese ? `${cycles} ကြိမ်` : `${cycles} Cycles`);

                      return (
                        <button
                          key={cycles}
                          onClick={() => onUpdateConfig({ targetCycles: cycles })}
                          className={`px-2.5 py-1 text-xs font-mono border rounded-xs transition-colors ${
                            isSelected
                              ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                              : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-300 border-black/10 dark:border-white/10 hover:border-black/30'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Transition Chime Style */}
                <div className="p-3 bg-zinc-50 dark:bg-zinc-900/50 border border-black/10 dark:border-white/10 rounded-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-medium flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{isBurmese ? 'ကူးပြောင်းမှု ခေါင်းလောင်းသံ' : 'Transition Chimes'}</span>
                    </span>
                    <button
                      onClick={() => onUpdateConfig({ chimeOnTransition: !config.chimeOnTransition })}
                      className={`text-[10px] font-mono px-2 py-0.5 border rounded-xs font-bold uppercase transition-colors ${
                        config.chimeOnTransition
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                          : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500 border-transparent'
                      }`}
                    >
                      {config.chimeOnTransition ? (isBurmese ? 'ဖွင့်' : 'On') : (isBurmese ? 'ပိတ်' : 'Off')}
                    </button>
                  </div>

                  {config.chimeOnTransition && (
                    <div className="flex items-center gap-1.5 pt-1">
                      {[
                        { id: 'zen_rin', label: 'Zen Rin' },
                        { id: 'burmese_kyeezee', label: 'Kyeezee' },
                        { id: 'temple_bell', label: 'Temple' },
                      ].map(style => (
                        <button
                          key={style.id}
                          onClick={() => onUpdateConfig({ chimeStyle: style.id as any })}
                          className={`px-2 py-0.5 text-[11px] font-mono border rounded-xs transition-colors ${
                            config.chimeStyle === style.id
                              ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-bold'
                              : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10'
                          }`}
                        >
                          {style.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="p-4 sm:p-5 border-t border-black/10 dark:border-white/10 bg-zinc-50/70 dark:bg-zinc-950/70 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-zinc-500 text-[11px]">
              <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
              <span>
                {intervalState.isActive
                  ? isBurmese
                    ? `စက်ဝန်း ${intervalState.completedCycles + 1} (${intervalState.currentPhase === 'work' ? 'အလုပ်' : 'အနား'})`
                    : `Active Cycle ${intervalState.completedCycles + 1} (${intervalState.currentPhase === 'work' ? 'Focus' : 'Rest'})`
                  : isBurmese
                    ? 'အလုပ်နှင့် အနား စတင်ရန် အသင့်'
                    : 'Ready to cycle between Focus & Rest'}
              </span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {intervalState.isActive && (
                <button
                  onClick={() => {
                    onStopInterval();
                    onClose();
                  }}
                  className="px-3 py-2 border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors uppercase tracking-wider rounded-xs font-semibold"
                >
                  {isBurmese ? 'အချိန် ရပ်မည်' : 'Stop Interval'}
                </button>
              )}

              <button
                onClick={() => {
                  onStartInterval();
                  onClose();
                }}
                className="flex-1 sm:flex-none px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black hover:opacity-90 font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm rounded-xs"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {intervalState.isActive
                    ? isBurmese
                      ? 'ပြန်စမည်'
                      : 'Apply & Restart'
                    : isBurmese
                      ? 'စတင်မည်'
                      : 'Start Interval'}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
