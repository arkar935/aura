'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useTheme } from '@/lib/theme/ThemeContext';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import {
  formatContinueLabel,
  getLastSession,
} from '@/lib/session/lastSession';
import { InteractiveHeroCanvas } from './InteractiveHeroCanvas';
import { HistoryTimeline } from './HistoryTimeline';
import { playHarmonicPulse, playSolfeggioTone, playModeAudition } from './audioPulse';
import {
  ArrowRight,
  Activity,
  Radio,
  Sliders,
  TreeDeciduous,
  ShieldCheck,
  Zap,
  Clock,
  Sun,
  Moon,
  Volume2,
  Compass,
  BookOpen,
  Play,
  Languages,
  Menu,
  X,
  Headphones,
  Music,
} from 'lucide-react';

interface LandingPageProps {
  onLaunchEngine: () => void;
}

export function LandingPage({ onLaunchEngine }: LandingPageProps) {
  const { toggleLanguage, isBurmese, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const { canInstall, promptInstall } = usePwaInstall();
  const [currentTimeStr, setCurrentTimeStr] = useState<string>('');
  const [pulseActive, setPulseActive] = useState<boolean>(false);
  const [activeAuditionMode, setActiveAuditionMode] = useState<string | null>(null);
  const [activeSolfeggio, setActiveSolfeggio] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [learnMoreOpen, setLearnMoreOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.hash === '#learn-more';
  });
  const [clockPhase, setClockPhase] = useState<
    'dawn' | 'morning' | 'afternoon' | 'evening' | 'night'
  >('morning');
  const continueLabel = useMemo(() => {
    const last = getLastSession();
    if (!last) return null;
    const modeName = t.modes[last.mode]?.name ?? last.mode;
    return formatContinueLabel(
      modeName,
      last.sitModuleId,
      isBurmese ? 'my' : 'en',
      t.chrome.continueSession
    );
  }, [t.modes, t.chrome.continueSession, isBurmese]);

  const clockPhaseLabel: Record<typeof clockPhase, string> = {
    dawn: t.chrome.clockDawn,
    morning: t.chrome.clockMorning,
    afternoon: t.chrome.clockAfternoon,
    evening: t.chrome.clockEvening,
    night: t.chrome.clockNight,
  };

  useEffect(() => {
    const updateTimeAndPhase = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      const tzOffset = -now.getTimezoneOffset() / 60;
      const tzSign = tzOffset >= 0 ? '+' : '';
      setCurrentTimeStr(`${hours}:${mins}:${secs} UTC${tzSign}${tzOffset}`);

      const currentHour = now.getHours();
      if (currentHour >= 5 && currentHour < 9) {
        setClockPhase('dawn');
      } else if (currentHour >= 9 && currentHour < 13) {
        setClockPhase('morning');
      } else if (currentHour >= 13 && currentHour < 17) {
        setClockPhase('afternoon');
      } else if (currentHour >= 17 && currentHour < 21) {
        setClockPhase('evening');
      } else {
        setClockPhase('night');
      }
    };

    updateTimeAndPhase();
    const timer = setInterval(updateTimeAndPhase, 1000);
    return () => clearInterval(timer);
  }, []);


  const handleTestPulse = () => {
    setPulseActive(true);
    playHarmonicPulse(432);
    setTimeout(() => setPulseActive(false), 2800);
  };

  const handleAuditionMode = (mode: 'focus' | 'relax' | 'sleep' | 'flow' | 'abyss' | 'rain' | 'wind' | 'forest' | 'tide') => {
    setActiveAuditionMode(mode);
    playModeAudition(mode);
    setTimeout(() => {
      setActiveAuditionMode(null);
    }, 3600);
  };

  const handlePlaySolfeggio = (freq: number) => {
    setActiveSolfeggio(freq);
    playSolfeggioTone(freq);
    setTimeout(() => {
      setActiveSolfeggio(null);
    }, 3500);
  };

  return (
    <div
      className={`min-h-screen w-full bg-[#F9F9F8] text-[#0A0A0A] dark:bg-[#070709] dark:text-[#EDEDED] transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black ${
        isBurmese ? 'font-burmese' : ''
      }`}
    >
      {/* ========================================================================= */}
      {/* SECTION A: THE HEADER & GLOBAL INDEX                                       */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-50 w-full border-b border-black/10 dark:border-white/10 bg-[#F9F9F8]/95 dark:bg-[#070709]/95 backdrop-blur-md transition-colors duration-200 pt-[env(safe-area-inset-top)]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 min-h-14 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
                }
              }}
              className="tap-target flex items-center gap-2.5 group text-left shrink-0"
              aria-label="Aura Home"
            >
              <div className="w-8 h-8 bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-semibold text-sm group-hover:scale-95 transition-transform">
                A
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-semibold tracking-tight text-black dark:text-white text-sm">
                  Aura
                </span>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 hidden sm:inline truncate">
                  {t.chrome.studioSubtitle}
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
            <a
              href="#learn-more"
              onClick={() => {
                setLearnMoreOpen(true);
                setMobileMenuOpen(false);
              }}
              className="tap-target px-3 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {t.chrome.learnMore}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={toggleLanguage}
              title={t.app.languageToggle}
              aria-label={t.app.languageToggle}
              className="hidden sm:inline-flex tap-target px-3 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-sm text-black dark:text-white transition-colors items-center gap-1.5"
            >
              <Languages className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
              <span className="font-medium">{isBurmese ? 'မြန်မာ' : 'EN'}</span>
            </button>

            <button
              onClick={toggleTheme}
              title={isDark ? t.chrome.day : t.chrome.night}
              aria-label={isDark ? t.chrome.day : t.chrome.night}
              className="hidden sm:inline-flex tap-target px-3 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-sm text-black dark:text-white transition-colors items-center gap-1.5"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-700" />
              )}
              <span className="hidden lg:inline font-medium">{isDark ? t.chrome.day : t.chrome.night}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label={mobileMenuOpen ? t.chrome.closeMenu : t.chrome.moreMenu}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden tap-target px-3 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-black dark:text-white transition-colors inline-flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden border-t border-black/10 dark:border-white/10 bg-[#F9F9F8] dark:bg-[#070709]"
            >
              <nav className="px-4 sm:px-8 py-4 space-y-3" aria-label="Mobile">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={toggleLanguage}
                    className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center justify-center gap-2"
                  >
                    <Languages className="w-4 h-4" />
                    {isBurmese ? 'မြန်မာ' : 'EN'}
                  </button>
                  <button
                    onClick={toggleTheme}
                    className="tap-target px-3 border border-black/10 dark:border-white/10 text-sm inline-flex items-center justify-center gap-2"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {isDark ? t.chrome.day : t.chrome.night}
                  </button>
                </div>
                <a
                  href="#learn-more"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setLearnMoreOpen(true);
                  }}
                  className="tap-target w-full px-4 border border-black/10 dark:border-white/10 text-sm inline-flex items-center justify-center"
                >
                  {t.chrome.learnMore}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
        {canInstall && (
          <div className="border-t border-black/10 dark:border-white/10">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-1.5 flex items-center">
              <button
                type="button"
                onClick={() => { void promptInstall(); }}
                className="tap-target text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
              >
                {t.chrome.installAura}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* SECTION B: THE HERO SPREAD (ASYMMETRIC EDITORIAL SPREAD)                   */}
      {/* ========================================================================= */}
      <section className="relative w-full border-b border-black/10 dark:border-white/10 overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-stretch">
            {/* Left Flank (60% / 7 cols) */}
            <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8">
              <div className="space-y-4 min-w-0">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {isBurmese ? 'Browser ထဲတွင် တိတ်ဆိတ်သော အသံ' : 'Quiet sound in the browser'}
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-black dark:text-white font-medium leading-[1.15] tracking-tight overflow-wrap-anywhere">
                  {isBurmese
                    ? 'နားဆင်ရန်နှင့် ထိုင်ရန် တိတ်ဆိတ်သော အသံ'
                    : 'Quiet sound for listening and sitting.'}
                </h1>

                <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl pt-1">
                  {isBurmese
                    ? 'စည်းချက်များ၊ ဒရုန်းသံ၊ အသံရောစပ်မှုနှင့် လမ်းညွှန် ထိုင်ရှုမှတ်မှု။ ဒေါင်းလုဒ်မလို၊ အကောင့်မလို။'
                    : 'Beats, drones, a mixer, and guided sits. No download. No account.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  id="launch-engine-hero-cta"
                  onClick={onLaunchEngine}
                  className="tap-target px-6 bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 border border-black dark:border-white font-semibold text-base transition-all duration-200 inline-flex items-center gap-2 shadow-sm"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t.chrome.launch}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {continueLabel && (
                  <button
                    type="button"
                    onClick={onLaunchEngine}
                    className="tap-target px-6 border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white text-black dark:text-white font-semibold text-base transition-all duration-200 inline-flex items-center gap-2 bg-black/5 dark:bg-white/5"
                  >
                    {continueLabel}
                  </button>
                )}

                <button
                  onClick={handleTestPulse}
                  className={`tap-target px-4 border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white text-black dark:text-white font-medium text-sm transition-all duration-200 inline-flex items-center gap-2 ${
                    pulseActive
                      ? 'bg-sky-500/10 border-sky-500 text-sky-600 dark:text-sky-400'
                      : 'bg-black/5 dark:bg-white/5'
                  }`}
                >
                  <Volume2 className={`w-4 h-4 ${pulseActive ? 'animate-pulse text-sky-500' : ''}`} />
                  <span>{pulseActive ? t.chrome.chimeActive : t.chrome.chime}</span>
                </button>

                <a
                  href="#learn-more"
                  onClick={() => setLearnMoreOpen(true)}
                  className="tap-target px-3 text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white text-sm underline underline-offset-4 transition-colors"
                >
                  {t.chrome.learnMore}
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-4 border-t border-black/10 dark:border-white/10 text-sm">
                <div className="p-3 bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 min-w-0">
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 block">{isBurmese ? 'အသံ' : 'Audio'}</span>
                  <span className="font-medium text-black dark:text-white">
                    {isBurmese ? 'Web Audio၊ ဖိုင်မရှိ' : 'Web Audio, no files'}
                  </span>
                </div>
                <div className="p-3 bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 min-w-0">
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 block">{isBurmese ? 'ဘာသာစကား' : 'Language'}</span>
                  <span className="font-medium text-black dark:text-white">
                    {isBurmese ? 'အင်္ဂလိပ် နှင့် မြန်မာ' : 'English and Burmese'}
                  </span>
                </div>
                <div className="p-3 bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 min-w-0">
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 block">{isBurmese ? 'လေ့ကျင့်မှု' : 'Practice'}</span>
                  <span className="font-medium text-black dark:text-white">Zen · Theravāda</span>
                </div>
              </div>
            </div>

            {/* Right Flank (40% / 5 cols): Interactive Canvas Preview */}
            <div className="md:col-span-5 lg:col-span-5 flex flex-col justify-between border border-black/10 dark:border-white/10 bg-white dark:bg-[#070709] p-2">
              <div className="relative w-full h-[280px] sm:h-[340px] md:h-[360px] lg:h-full min-h-[280px] overflow-hidden">
                <InteractiveHeroCanvas isDark={isDark} />
              </div>
              <div className="p-2.5 border-t border-black/10 dark:border-white/10 font-mono text-[10px] text-zinc-600 dark:text-zinc-400 flex items-center justify-between bg-zinc-50 dark:bg-black/40">
                <span className="flex items-center gap-1.5 text-sm">
                  <Activity className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>{isBurmese ? 'တိုက်ရိုက် မြင်ကွင်း' : 'Live visualizer'}</span>
                </span>
                <span className="text-zinc-600 dark:text-zinc-400 text-sm">
                  {isBurmese ? 'လှုပ်၍ ပြောင်းကြည့်ပါ' : 'Move to shift'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION B.2: 3-STEP INTUITIVE WORKFLOW (HOW IT WORKS)                      */}
      {/* ========================================================================= */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#F4F4F2]/70 dark:bg-[#0A0A0E]/70">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {isBurmese ? 'အသုံးပြုပုံ' : 'How it works'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif text-black dark:text-white font-medium">
              {isBurmese ? 'အဆင့် သုံးဆင့်' : 'Three quiet steps'}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {isBurmese
                ? 'အကောင့် မလိုပါ။ Browser ထဲတွင်ပင် အသံကို ထုတ်ပေးသည်။'
                : 'No setup and no account. Sound is generated in this tab.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            <div className="p-5 sm:p-6 bg-white dark:bg-[#08080C] border border-black/10 dark:border-white/10 flex flex-col justify-between space-y-3">
              <Headphones className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <h3 className="text-xl font-serif text-black dark:text-white font-medium">
                {t.chrome.cardListenTitle}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t.chrome.cardListenBody}
              </p>
            </div>
            <div className="p-5 sm:p-6 bg-white dark:bg-[#08080C] border border-black/10 dark:border-white/10 flex flex-col justify-between space-y-3">
              <Compass className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <h3 className="text-xl font-serif text-black dark:text-white font-medium">
                {t.chrome.cardPracticeTitle}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t.chrome.cardPracticeBody}
              </p>
            </div>
            <div className="p-5 sm:p-6 bg-white dark:bg-[#08080C] border border-black/10 dark:border-white/10 flex flex-col justify-between space-y-3">
              <Sliders className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <h3 className="text-xl font-serif text-black dark:text-white font-medium">
                {t.chrome.cardMixTitle}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t.chrome.cardMixBody}
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            {learnMoreOpen ? (
              <button
                type="button"
                onClick={() => setLearnMoreOpen(false)}
                className="tap-target px-4 text-sm underline underline-offset-4 text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                {t.chrome.learnLess}
              </button>
            ) : (
              <a
                href="#learn-more"
                onClick={() => setLearnMoreOpen(true)}
                className="tap-target px-4 text-sm underline underline-offset-4 text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                {t.chrome.learnMore}
              </a>
            )}
          </div>
        </div>
      </section>

      <div id="learn-more">
      {learnMoreOpen && (
      <>
      {/* Clock (moved off the header) */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-white/40 dark:bg-[#070709]/40">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <Clock className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
          <span className="tabular-nums" suppressHydrationWarning>{currentTimeStr || '—'}</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span suppressHydrationWarning>{clockPhaseLabel[clockPhase]}</span>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION B.5: INTERACTIVE PROCEDURAL AUDITION & SOLFEGGIO PLAYGROUND       */}
      {/* ========================================================================= */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-white/40 dark:bg-[#070709]/40 backdrop-blur-sm">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 border-b border-black/10 dark:border-white/10 gap-2">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1 flex items-center gap-1.5">
                <Headphones className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>{isBurmese ? 'နမူနာ နားဆင်ရန်' : 'Hear a short sample'}</span>
              </p>
              <h2 className="text-xl sm:text-2xl font-serif text-black dark:text-white font-medium">
                {isBurmese ? 'အသံပုံစံ ငါးမျိုး' : 'Five modes, a few seconds each'}
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {isBurmese ? 'ကတ်တစ်ခုကို နှိပ်၍ ၃.၅ စက္ကန့် နားထောင်ပါ' : 'Tap a mode to hear about 3.5 seconds'}
            </p>
          </div>

          {/* Procedural Mode Audition Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 font-mono">
            {[
              {
                id: 'focus' as const,
                name: isBurmese ? 'အာရုံစိုက်' : 'Focus',
                hz: '14.0 Hz',
                carrier: '180 Hz',
                desc: isBurmese ? 'တည်ငြိမ်သော ၁၄ Hz' : 'Steady 14 Hz',
                tag: 'Beta',
              },
              {
                id: 'relax' as const,
                name: isBurmese ? 'အနားယူ' : 'Relax',
                hz: '8.5 Hz',
                carrier: '140 Hz',
                desc: isBurmese ? 'နူးညံ့သော ၈.၅ Hz' : 'Softer 8.5 Hz',
                tag: 'Alpha',
              },
              {
                id: 'sleep' as const,
                name: isBurmese ? 'အိပ်စက်' : 'Sleep',
                hz: '2.5 Hz',
                carrier: '104 Hz',
                desc: isBurmese ? 'နှေးကွေးသော ၂.၅ Hz' : 'Slow 2.5 Hz',
                tag: 'Delta',
              },
              {
                id: 'flow' as const,
                name: isBurmese ? 'စီးဆင်းမှု' : 'Flow',
                hz: '18.5 Hz',
                carrier: '196 Hz',
                desc: isBurmese ? 'စီးဆင်းသော စည်းချက်' : 'Moving pulse',
                tag: 'Beta',
              },
              {
                id: 'abyss' as const,
                name: isBurmese ? 'နက်ရှိုင်းမှု' : 'Abyss',
                hz: '1.8 Hz',
                carrier: '55 Hz',
                desc: isBurmese ? 'နက်ရှိုင်းပြီး နှေးကွေးသော အသံ' : 'Very slow and deep',
                tag: 'Sub-delta',
              },
              {
                id: 'rain' as const,
                name: isBurmese ? 'မိုးသံ' : 'Rain',
                hz: '0.8 Hz',
                carrier: '118 Hz',
                desc: isBurmese ? 'နူးညံ့သော မိုးသံ' : 'Soft rain bed',
                tag: 'Rain',
              },
              {
                id: 'wind' as const,
                name: isBurmese ? 'လေသံ' : 'Wind',
                hz: '3.2 Hz',
                carrier: '156 Hz',
                desc: isBurmese ? 'ပွင့်လင်းသော လေ' : 'Open airy filter',
                tag: 'Wind',
              },
              {
                id: 'forest' as const,
                name: isBurmese ? 'သစ်တော' : 'Forest',
                hz: '5.0 Hz',
                carrier: '132 Hz',
                desc: isBurmese ? 'ရွက်ကြွေအလွှာ' : 'Canopy grain',
                tag: 'Forest',
              },
              {
                id: 'tide' as const,
                name: isBurmese ? 'ဒီရေ' : 'Tide',
                hz: '0.22 Hz',
                carrier: '86 Hz',
                desc: isBurmese ? 'နှေးကွေးသော ဒီရေ' : 'Slow filtered swell',
                tag: 'Tide',
              },
            ].map(item => {
              const isAuditioning = activeAuditionMode === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleAuditionMode(item.id)}
                  aria-label={isBurmese ? `${item.name} နမူနာ` : `Preview ${item.name}`}
                  className={`p-4 border text-left transition-all duration-200 flex flex-col justify-between space-y-3 relative overflow-hidden group min-h-[11rem] ${
                    isAuditioning
                      ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-md'
                      : 'bg-white dark:bg-[#0A0A0D] border-black/10 dark:border-white/10 hover:border-black dark:hover:border-white text-black dark:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs font-bold tracking-wider">{item.name}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 border ${
                        isAuditioning
                          ? 'border-white/30 text-white dark:border-black/30 dark:text-black'
                          : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-lg font-serif italic font-medium leading-none">
                      {item.hz}
                    </div>
                    <div
                      className={`text-[10px] ${
                        isAuditioning ? 'text-zinc-300 dark:text-zinc-700' : 'text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {isBurmese ? 'အခြေခံသံ' : 'Tone'}: {item.carrier}
                    </div>
                    <p
                      className={`text-[11px] leading-snug font-sans ${
                        isAuditioning ? 'text-zinc-200 dark:text-zinc-800' : 'text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>

                  <div
                    className={`pt-2 border-t flex items-center justify-between text-[10px] ${
                      isAuditioning
                        ? 'border-white/20 dark:border-black/20 text-white dark:text-black'
                        : 'border-black/5 dark:border-white/5 text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Volume2 className={`w-3 h-3 ${isAuditioning ? 'animate-pulse' : ''}`} />
                      <span>{isAuditioning ? (isBurmese ? 'ဖွင့်နေသည်' : 'Playing') : (isBurmese ? 'နားထောင်မည်' : 'Listen')}</span>
                    </span>
                    <span className="text-[9px]">3.5s</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Harmonic Tuning Bar */}
          <div className="p-4 sm:p-5 border border-black/10 dark:border-white/10 bg-white/70 dark:bg-[#09090C] space-y-3 font-mono">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
              <div className="flex items-center gap-2">
                <Music className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400" />
                <span className="font-semibold tracking-tight text-black dark:text-white">
                  {isBurmese ? 'ညှိသံ ကြိမ်နှုန်းများ' : 'Tuning tones'}
                </span>
              </div>
              <span className="text-xs text-zinc-600 dark:text-zinc-400">
                {isBurmese ? 'စင်ကြယ်သော သံလှိုင်းနှင့် တိတ်ဆိတ်သော ပဲ့တင်သံ' : 'Sine tone with a quiet harmonic overtone'}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-1.5 text-center">
              {[
                { freq: 174, name: '174 Hz', label: 'Low' },
                { freq: 285, name: '285 Hz', label: 'Soft' },
                { freq: 396, name: '396 Hz', label: 'Clear' },
                { freq: 417, name: '417 Hz', label: 'Warm' },
                { freq: 432, name: '432 Hz', label: 'Earth' },
                { freq: 528, name: '528 Hz', label: 'Bright' },
                { freq: 639, name: '639 Hz', label: 'Open' },
                { freq: 741, name: '741 Hz', label: 'High' },
                { freq: 852, name: '852 Hz', label: 'Air' },
              ].map(sol => {
                const isActive = activeSolfeggio === sol.freq;
                return (
                  <button
                    key={sol.freq}
                    onClick={() => handlePlaySolfeggio(sol.freq)}
                    title={`Play ${sol.name} (${sol.label})`}
                    className={`min-h-11 py-2 px-1 border transition-all text-left flex flex-col items-center justify-center gap-0.5 ${
                      isActive
                        ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white font-semibold'
                        : 'bg-black/[0.02] dark:bg-white/[0.02] border-black/10 dark:border-white/10 hover:border-black dark:hover:border-white text-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    <span className="text-[11px] font-bold">{sol.name}</span>
                    <span className="text-[9px] text-zinc-600 dark:text-zinc-400 uppercase">{sol.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION C: THE ARCHITECTURAL SPEC MATRIX                                   */}
      {/* ========================================================================= */}
      <section id="sound-architecture" className="w-full border-b border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#070709]/60">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-black/10 dark:border-white/10 gap-4">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
                {isBurmese ? 'အသံ ဘယ်လိုထွက်သလဲ' : 'How sound is made'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif text-black dark:text-white font-medium">
                {isBurmese ? 'အသံစနစ် အပိုင်းများ' : 'Six parts, all on this device'}
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {isBurmese ? 'Browser ထဲတွင်သာ လည်ပတ်သည်' : 'Runs in the browser'}
            </p>
          </div>

          {/* Matrix Grid (6 items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/10 dark:border-white/10">
            {/* 01: Sound made in this browser */}
            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 bg-transparent hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-black dark:text-white font-bold">[01]</span>
                  <Radio className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                </div>
                <h3 className="text-lg font-serif italic text-black dark:text-white font-semibold">
                  {isBurmese ? 'ဤ browser တွင် တိုက်ရိုက် ဖန်တီးသော အသံ' : 'Sound made in this browser'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  {isBurmese
                    ? 'အသံဖိုင် မလိုပါ။ တိတ်ဆိတ်သော လှိုင်းသံများကို နားဆင်နေစဉ် တိုက်ရိုက် ထုတ်ပေးသည်။'
                    : 'No audio files. Brownian and pink noise, built as you listen.'}
                </p>
              </div>
              <div className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 pt-2 border-t border-black/5 dark:border-white/5">
                {isBurmese ? 'ဒေတာ လွှဲပြောင်းမှု မရှိ' : 'No streaming · small buffers'}
              </div>
            </div>

            {/* 02: Real-Time FFT Frequency Spectrum */}
            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 bg-transparent hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-black dark:text-white font-bold">[02]</span>
                  <Activity className="w-4 h-4 text-sky-500" />
                </div>
                <h3 className="text-lg font-serif italic text-black dark:text-white font-semibold">
                  {isBurmese ? 'ကြိမ်နှုန်း မြင်ကွင်း' : 'Spectrum'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  {isBurmese
                    ? 'ရောစပ်ထားသော အသံ၏ လှိုင်းပြကွက်။'
                    : 'A spectrum view of the mix.'}
                </p>
              </div>
              <div className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 pt-2 border-t border-black/5 dark:border-white/5">
                {isBurmese ? '၁၆ Hz – ၁၆ kHz' : '16 Hz – 16 kHz'}
              </div>
            </div>

            {/* 03: Circadian & Ultradian Bio-Engine */}
            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 bg-transparent hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-black dark:text-white font-bold">[03]</span>
                  <Zap className="w-4 h-4 text-amber-500" />
                </div>
                <h3 className="text-lg font-serif italic text-black dark:text-white font-semibold">
                {isBurmese ? 'နေ့စဉ်စက်ဝန်း' : 'Day cycle'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  {isBurmese
                    ? 'သတ်မှတ်ထားသော နိုးထချိန်နှင့် အိပ်ချိန်အတိုင်း ချိန်ညှိပေးသည့် ၂၄ နာရီ မျဉ်းကွေး။'
                    : 'A 24-hour curve from the wake and sleep times you set.'}
                </p>
              </div>
              <div className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 pt-2 border-t border-black/5 dark:border-white/5">
                {isBurmese ? 'နိုးထချိန် / အိပ်ချိန်' : 'Wake and sleep times'}
              </div>
            </div>

            {/* 04: Dual-Lineage Contemplative Studio */}
            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 bg-transparent hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-black dark:text-white font-bold">[04]</span>
                  <BookOpen className="w-4 h-4 text-emerald-500" />
                </div>
                <h3 className="text-lg font-serif italic text-black dark:text-white font-semibold">
                  {isBurmese ? 'တရားရှုမှတ်မှု' : 'Meditation'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  {isBurmese
                    ? 'ဇင်နှင့် ထေရဝါဒ ထိုင်ရှုမှတ်မှု၊ စိတ်ကြိုက် သုံးနိုင်သော အသက်ရှူ လမ်းညွှန်နှင့်အတူ။'
                    : 'Zen and Theravāda sits, with an optional breath guide.'}
                </p>
              </div>
              <div className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 pt-2 border-t border-black/5 dark:border-white/5">
                {t.chrome.traditions}
              </div>
            </div>

            {/* 05: 3D Bodhi tree (R3F) */}
            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 bg-transparent hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-black dark:text-white font-bold">[05]</span>
                  <TreeDeciduous className="w-4 h-4 text-emerald-600" />
                </div>
                <h3 className="text-lg font-serif italic text-black dark:text-white font-semibold">
                  {isBurmese ? '၃D ဗောဓိပင်' : '3D Bodhi tree'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  {isBurmese
                    ? 'မှန်မှန် ထိုင်ရှုမှတ်မှုနှင့်အတူ ကြီးထွားလာသော ဗောဓိပင်။'
                    : 'A 3D Bodhi tree that grows with how often you sit.'}
                </p>
              </div>
              <div className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 pt-2 border-t border-black/5 dark:border-white/5">
                Three.js · {isBurmese ? 'အဆင့် ၅ ဆင့်' : 'five stages'}
              </div>
            </div>

            {/* 06: Privacy — practice local; cookieless Vercel analytics */}
            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 bg-transparent hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-black dark:text-white font-bold">[06]</span>
                  <ShieldCheck className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
                </div>
                <h3 className="text-lg font-serif italic text-black dark:text-white font-semibold">
                  {isBurmese ? 'လေ့ကျင့်မှု ဤစက်ပေါ်တွင်' : 'Practice stays on device'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  {isBurmese
                    ? 'ထိုင်မှတ် မှတ်တမ်းသည် ဤစက်ပေါ်တွင်သာ။ စာမျက်နှာ အသုံးပြုမှုကို Vercel ၏ cookie မပါ Analytics ဖြင့်သာ တိုင်းတာသည်။'
                    : 'Sitting data stays on this device. Page traffic uses Vercel’s cookieless Analytics only — no ad trackers.'}
                </p>
              </div>
              <div className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 pt-2 border-t border-black/5 dark:border-white/5">
                {isBurmese ? 'လေ့ကျင့်မှု ဒေသခံ · cookieless analytics' : 'Practice local · cookieless analytics'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION D: THE HISTORY TIMELINE & STORYBOARD INK ANIMATIONS (HALLMARK)    */}
      {/* ========================================================================= */}
      <HistoryTimeline />

      {/* ========================================================================= */}
      {/* SECTION E: THE CONTEMPLATIVE PHILOSOPHY SPREAD (ZEN VS. THERAVADA)         */}
      {/* ========================================================================= */}
      <section
        id="contemplative-philosophy"
        className="w-full border-b border-black/10 dark:border-white/10 bg-[#F9F9F8] dark:bg-[#070709]"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="max-w-3xl mb-12">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
              {isBurmese ? 'နှိုင်းယှဉ် လေ့လာချက်' : 'Two lineages, side by side'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-black dark:text-white font-medium mb-4">
              {isBurmese
                ? 'ဇင်နှင့် ထေရဝါဒ ရှုမှတ်နည်းများ'
                : 'Zen and Theravāda, side by side'}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
              {isBurmese
                ? 'ဇင် သက်သက်ထိုင်ခြင်းနှင့် မြန်မာ ဝိပဿနာ မှတ်သားခြင်း အနှစ်ချုပ်။'
                : 'Zen just-sitting and Myanmar noting, in brief.'}
            </p>
          </div>

          {/* Dual Column Comparative Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Column 1: Sōtō Zen Tradition */}
            <div className="p-6 sm:p-8 border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-black dark:bg-white rounded-none" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-black dark:text-white">
                      MAHĀYĀNA ZEN (曹洞宗)
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400">SŌTŌ / RINZAI</span>
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                    {isBurmese ? 'အနှစ်သာရ' : 'Premise'}
                  </span>
                  <h3 className="text-xl font-serif italic text-black dark:text-white font-medium">
                    Shikantaza (只管打坐) · &ldquo;Just Sitting&rdquo;
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                  {isBurmese
                    ? 'ဒိုဂန်း၏ Fukanzazengi မှ — ထိုင်ခြင်းသည်ပင် ကျင့်ကြံမှုဖြစ်သည်၊ အခြားတစ်နေရာသို့ ရောက်ရန် အဆင့်မဟုတ်။'
                    : 'From Dōgen’s Fukanzazengi: sitting is the practice — not a ladder to somewhere else.'}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                    {isBurmese ? 'နည်းလမ်း' : 'How attention works'}
                  </span>
                  <div className="p-3 bg-zinc-50 dark:bg-black/60 border border-black/5 dark:border-white/5 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                    <strong>Hishiryō (非思量)</strong>: {isBurmese ? 'အတွေးများကို ဖြတ်သန်းပါစေ။ မလိုက်ပါနှင့်၊ မတွန်းထုတ်ပါနှင့်။' : 'Let thoughts pass. Do not chase or push them away.'}
                  </div>
                </div>

                {/* Badges */}
                <div className="pt-2">
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block mb-2">
                    {isBurmese ? 'ဝေါဟာရ' : 'Terms'}
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Shikantaza
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Mushin (無心)
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Kenshō (見性)
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Sōsokukan (数息観)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 dark:border-white/10 font-mono text-[10px] text-zinc-600 dark:text-zinc-400">
                {isBurmese ? 'အစဉ်အလာ' : 'Lineage'}: Bodhidharma → Dōgen Zenji → Keizan Jōkin
              </div>
            </div>

            {/* Column 2: Myanmar Theravada Tradition */}
            <div className="p-6 sm:p-8 border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-amber-600 dark:bg-amber-400 rounded-none" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-black dark:text-white">
                      MYANMAR THERAVĀDA (ထေရဝါဒ ဝိပဿနာ)
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400">MAHĀSI / LEDI / MOGOK</span>
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                    {isBurmese ? 'အနှစ်သာရ' : 'Premise'}
                  </span>
                  <h3 className="text-xl font-serif italic text-black dark:text-white font-medium">
                    Sati-Sampajañña (သတိသမ္ပဇဉ်) · Noting
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                  {isBurmese
                    ? 'မဟာသတိပဋ္ဌာန်သုတ်မှ — ဝမ်းဗိုက် ဖောင်းခြင်း၊ ပိန်ခြင်းကို ရှုမှတ်ပြီး ပေါ်လာသမျှကို သိမှတ်ပါ။'
                    : 'From the Mahāsatipaṭṭhāna Sutta: watch the belly rise and fall, and note what appears.'}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block">
                    {isBurmese ? 'နည်းလမ်း' : 'How attention works'}
                  </span>
                  <div className="p-3 bg-zinc-50 dark:bg-black/60 border border-black/5 dark:border-white/5 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                    <strong>Udayabbaya-ñāṇa</strong>: {isBurmese ? 'အခိုက်အတန့်တိုင်း ဖြစ်ပျက်နေသည်ကို ရှုမြင်ပါ — မမြဲခြင်း၊ အခိုင်အမာ အတ္တမဟုတ်ခြင်း။' : 'See each moment arise and pass — impermanent, not a fixed self.'}
                  </div>
                </div>

                {/* Badges */}
                <div className="pt-2">
                  <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block mb-2">
                    {isBurmese ? 'ဝေါဟာရ' : 'Terms'}
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Ānāpānasati
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Vāyo-dhātu
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Udayabbaya-ñāṇa
                    </span>
                    <span className="px-2 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200">
                      Anattā (အနတ္တ)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 dark:border-white/10 font-mono text-[10px] text-zinc-600 dark:text-zinc-400">
                {isBurmese ? 'အစဉ်အလာ' : 'Lineage'}: Tipitaka → Ledi Sayadaw → Mahāsi Sayadaw
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION F: TECHNICAL TELEMETRY & PRIVACY LEDGER                           */}
      {/* ========================================================================= */}
      <section id="technical-ledger" className="w-full border-b border-black/10 dark:border-white/10 bg-white dark:bg-[#070709]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
            {isBurmese ? 'ဘယ်လို လည်ပတ်သလဲ' : 'How it runs'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif text-black dark:text-white font-medium mb-8">
            {isBurmese ? 'စနစ်နှင့် သီးသန့်မှု' : 'Local, light, and private'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/10 dark:border-white/10">
            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 min-w-0">
              <span className="text-sm text-zinc-600 dark:text-zinc-400 block mb-1">
                {isBurmese ? 'နှောင့်နှေးမှု' : 'Latency'}
              </span>
              <div className="text-3xl font-serif text-black dark:text-white font-medium">
                &lt; 5 ms
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                {isBurmese
                  ? 'Web Audio API ဖြင့် စက်ပေါ်တွင် တိုက်ရိုက် ဖွင့်သည်။'
                  : 'Web Audio runs the mix on this device.'}
              </p>
            </div>

            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 min-w-0">
              <span className="text-sm text-zinc-600 dark:text-zinc-400 block mb-1">
                {isBurmese ? 'ခြေရာခံမှု' : 'Tracking'}
              </span>
              <div className="text-3xl font-serif text-black dark:text-white font-medium">
                {isBurmese ? 'Cookie မပါ' : 'Cookieless'}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                {isBurmese
                  ? 'Vercel Analytics / Speed Insights သာ — cookie မရှိ၊ ကြော်ငြာခြေရာခံမှု မရှိ။ လေ့ကျင့်မှု ဒေတာ ဤစက်ပေါ်တွင်သာ။'
                  : 'Vercel Analytics & Speed Insights only — no cookies, no ad trackers. Practice data never leaves this device.'}
              </p>
            </div>

            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 min-w-0">
              <span className="text-sm text-zinc-600 dark:text-zinc-400 block mb-1">
                {isBurmese ? 'အသံဖိုင်' : 'Audio files'}
              </span>
              <div className="text-3xl font-serif text-black dark:text-white font-medium">
                {isBurmese ? 'မရှိ' : 'None'}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                {isBurmese
                  ? 'ကြိုတင်သွင်းထားသော အသံဖိုင် မရှိပါ။ နားဆင်နေစဉ် တိုက်ရိုက် ထုတ်ပေးသည်။'
                  : 'No MP3 beds. The mix is generated as you listen.'}
              </p>
            </div>

            <div className="p-6 border-r border-b border-black/10 dark:border-white/10 min-w-0">
              <span className="text-sm text-zinc-600 dark:text-zinc-400 block mb-1">
                {isBurmese ? 'အလွှာများ' : 'Layers'}
              </span>
              <div className="text-3xl font-serif text-black dark:text-white font-medium">
                8
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                {isBurmese
                  ? 'ငြိမ်သက်သော လှိုင်းသံ၊ ဒရုန်းသံ နှင့် ဘိုင်နော်ရယ် အသံလွှာများကို တစ်ပြိုင်နက် ရောစပ်နိုင်သည်။'
                  : 'Noise, drones, and binaural layers can run together.'}
              </p>
            </div>
          </div>
        </div>
      </section>
      </>
      )}
      </div>

      <footer className="w-full bg-[#F9F9F8] dark:bg-[#070709] py-8 text-sm text-zinc-600 dark:text-zinc-400">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-black dark:text-white">Aura</span>
            <span className="text-zinc-500 dark:text-zinc-400">·</span>
            <span>{isBurmese ? 'တိတ်ဆိတ်သော အသံ၊ ဤ browser တွင်' : 'Quiet sound, in the browser'}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-black dark:hover:text-white underline underline-offset-4">
              {isBurmese ? 'ကိုယ်ရေးလုံခြုံမှု' : 'Privacy'}
            </a>
            <a href="/support" className="hover:text-black dark:hover:text-white underline underline-offset-4">
              {isBurmese ? 'အကူအညီ' : 'Support'}
            </a>
            <span className="text-zinc-600 dark:text-zinc-400">2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
