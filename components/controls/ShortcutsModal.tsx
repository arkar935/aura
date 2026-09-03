'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Command } from 'lucide-react';
import { overlaySheet } from '@/lib/motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShortcutsModal({ isOpen, onClose }: ShortcutsModalProps) {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 dark:bg-black/85 backdrop-blur-md">
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            {...overlaySheet}
            className="relative w-full max-w-md bg-white dark:bg-[#070709] border-t sm:border border-black/10 dark:border-white/20 p-5 sm:p-6 shadow-2xl text-[#0a0a0a] dark:text-white z-10 rounded-t-2xl sm:rounded-none max-h-[85vh] max-h-[85dvh] overflow-y-auto"
          >
            {/* Mobile Sheet Drag Handle */}
            <div className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 mx-auto mb-4 sm:hidden rounded-full" />

            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-xs">
                  <Command className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-black dark:text-white">
                    {t.shortcuts.title}
                  </h2>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    {t.shortcuts.subtitle}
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

            {/* Matrix list */}
            <div className="mt-4 divide-y divide-black/5 dark:divide-white/5 text-sm max-h-[50vh] max-h-[50dvh] overflow-y-auto pr-1">
              {t.shortcuts.list.map(s => (
                <div key={s.key} className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-600 dark:text-zinc-400">{s.desc}</span>
                  <kbd className="px-2 py-0.5 bg-zinc-100 dark:bg-black border border-black/15 dark:border-white/20 text-black dark:text-white text-sm shrink-0">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex justify-end">
              <button
                onClick={onClose}
                className="min-h-[44px] px-6 py-2 bg-black dark:bg-white text-white dark:text-black font-semibold text-sm hover:opacity-90 transition-opacity w-full sm:w-auto flex items-center justify-center"
              >
                {t.common.close}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
