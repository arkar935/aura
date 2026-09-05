'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { LandingPage } from '@/components/landing/LandingPage';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { hasMixInLocation } from '@/lib/session/mixShare';

function StudioLoading() {
  const { t, isBurmese } = useLanguage();
  return (
    <div
      className={`relative min-h-screen min-h-[100dvh] w-full bg-[#fafafa] dark:bg-[#050505] text-[#0a0a0a] dark:text-white flex flex-col items-center justify-center px-6 ${
        isBurmese ? 'font-burmese' : ''
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4 max-w-sm text-center">
        <div className="w-11 h-11 bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-semibold text-sm">
          A
        </div>
        <div className="space-y-1.5">
          <p className="text-base font-medium tracking-tight">{t.chrome.loading}</p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.chrome.loadingHint}</p>
        </div>
        <div className="w-32 h-px bg-zinc-200 dark:bg-zinc-800 overflow-hidden" aria-hidden>
          <div className="h-full w-1/2 bg-zinc-500 dark:bg-zinc-400 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

const SoundscapeApp = dynamic(
  () => import('@/components/SoundscapeApp').then((mod) => mod.SoundscapeApp),
  {
    ssr: false,
    loading: () => <StudioLoading />,
  }
);

function initialView(): 'landing' | 'app' {
  if (typeof window === 'undefined') return 'landing';
  try {
    if (hasMixInLocation()) return 'app';
  } catch {
    // ignore
  }
  return 'landing';
}

export function HomeClient() {
  const [currentView, setCurrentView] = useState<'landing' | 'app'>(initialView);

  return (
    <main id="main" className="w-full min-h-screen min-h-[100dvh] overflow-x-clip bg-[#F9F9F8] dark:bg-[#070709] transition-colors duration-200">
      {currentView === 'landing' ? (
        <LandingPage onLaunchEngine={() => setCurrentView('app')} />
      ) : (
        <SoundscapeApp onBackToLanding={() => setCurrentView('landing')} />
      )}
    </main>
  );
}
