'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { RotateCw, Compass, Clock, Cpu, Sparkles, Feather, Terminal, Layers } from 'lucide-react';

interface SceneProps {
  index: number;
  isBurmese: boolean;
}

// =========================================================================
// SCENE 1: THE TRANSMISSION (ZEN · 5TH CENTURY CE)
// Bodhidharma facing cave wall in Shikantaza + Ensō calligraphic stroke
// =========================================================================
function SceneTransmission({ index, isBurmese }: SceneProps) {
  const [replayKey, setReplayKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: '-10% 0px -10% 0px' });

  const drawTransition = {
    duration: 2.2,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Storyboard Card / Drawing Canvas */}
      <div className="relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-6 sm:p-10">
        {/* Architectural Canvas Grid Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-black dark:bg-white" />
            <span className="font-bold tracking-widest text-black dark:text-white uppercase">
              FIG. 01 · CALLIGRAPHIC INK STUDY
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-zinc-500 hidden sm:inline">SHAOLIN CAVE · SONGSHAN</span>
            <button
              onClick={() => setReplayKey(k => k + 1)}
              className="px-2 py-1 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors"
              title="Re-ink SVG animation"
            >
              <RotateCw className="w-2.5 h-2.5" />
              <span>RE-INK</span>
            </button>
          </div>
        </div>

        {/* The SVG Canvas: Pure India Ink Line Art */}
        <div className="w-full aspect-[16/10] max-h-[360px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5">
          {/* Subtle Blueprint Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* Coordinate Crosshairs */}
          <div className="absolute top-3 left-3 font-mono text-[8px] text-zinc-400">
            [X: 34.502°N, Y: 112.936°E]
          </div>
          <div className="absolute bottom-3 right-3 font-mono text-[8px] text-zinc-400">
            [SHIKANTAZA · WALL-GAZING]
          </div>

          <svg
            key={replayKey}
            viewBox="0 0 500 320"
            className="w-full h-full max-w-[480px] stroke-black dark:stroke-white fill-none text-black dark:text-white"
            style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
          >
            {/* 1. Ground & Cave Horizon Line */}
            <motion.path
              d="M 30 250 L 470 250"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.25 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              strokeDasharray="4 4"
            />

            {/* 2. Cave Wall Contour lines (Left) */}
            <motion.path
              d="M 40 40 Q 70 120 50 180 T 60 250"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.1 }}
            />
            <motion.path
              d="M 60 30 Q 95 100 80 170 T 90 250"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.3 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.2 }}
            />

            {/* 3. The Great Zen Ensō (Circle of Emptiness) */}
            <motion.path
              d="M 280 80 C 360 75 420 135 415 210 C 410 275 340 300 270 290 C 200 280 180 210 190 150 C 198 105 240 78 285 80"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 2.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ strokeWidth: 2.2 }}
            />

            {/* 4. Bodhidharma Seated Profile (Shikantaza Silhouette facing left wall) */}
            {/* Robe Outer Back & Shoulders */}
            <motion.path
              d="M 230 250 C 220 220 205 195 200 170 C 195 145 202 135 210 120 C 215 110 210 95 198 90 C 185 85 175 95 175 108 C 175 120 160 135 150 150 C 138 168 120 210 115 250 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.5 }}
              style={{ strokeWidth: 1.8 }}
            />

            {/* Head Silhouette & Beard Contour */}
            <motion.path
              d="M 185 92 C 180 85 170 85 165 92 C 160 100 160 108 165 115 C 168 120 165 126 158 128"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.7 }}
            />

            {/* Intense Focused Eye Gaze Vector towards wall */}
            <motion.path
              d="M 162 100 L 70 100"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.4 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.5, delay: 1.4 }}
              strokeDasharray="3 3"
            />

            {/* Robe Fold Drapery Lines */}
            <motion.path
              d="M 175 135 Q 160 180 135 220"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.9 }}
            />
            <motion.path
              d="M 195 160 Q 180 200 155 245"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 1.0 }}
            />

            {/* Crossed Legs Lotus Base Cushion */}
            <motion.path
              d="M 105 250 C 130 240 210 240 240 250"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.8 }}
            />

            {/* 5. Incense Censer & Delicate Rising Smoke Wisp */}
            <motion.path
              d="M 330 250 L 345 250 L 342 242 L 333 242 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.0, delay: 1.1 }}
            />
            <motion.path
              d="M 338 242 Q 335 210 345 180 T 335 120 T 348 70"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.65 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 2.8, delay: 1.2, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        {/* Editorial Text Caption */}
        <div className="mt-6 pt-6 border-t border-black/10 dark:border-white/10 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            <span>TRANSMISSION LINEAGE</span>
            <span>·</span>
            <span>SONGSHAN SHAOLIN</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif italic text-black dark:text-white font-medium">
            {isBurmese
              ? 'ဗောဓိဓမ္မ မထေရ်၏ ဇင်အစ · နံရံရှုထိုင်ခြင်း (Shikantaza)'
              : 'The Transmission: Bodhidharma & The Non-Dual Wall'}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
            {isBurmese
              ? 'အေဒီ ၅ ရာစုတွင် ဗောဓိဓမ္မသည် တရုတ်နိုင်ငံ ရှောင်လင်ကျောင်းတော်သို့ ရောက်ရှိပြီး ကျောက်ဂူနံရံကို ၉ နှစ်တိုင် မှတ်ရှုကာ ဇင်၏ “ရှိနေခြင်း သက်သက်” (Shikantaza) ကို စတင်ပျိုးထောင်ခဲ့သည်။'
              : 'Bodhidharma brings Chan to the Shaolin Monastery, sitting in wordless contemplation before a limestone cave wall for nine years. The birth of Shikantaza—just sitting without seeking enlightenment elsewhere.'}
          </p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// SCENE 2: THE PRESERVATION (MYANMAR THERAVADA · 1860–1871 CE)
// Architectural Blueprint of Kuthodaw Pagoda Stupa & Marble Stelae Shrine
// =========================================================================
function ScenePreservation({ index, isBurmese }: SceneProps) {
  const [replayKey, setReplayKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: '-10% 0px -10% 0px' });

  const drawTransition = {
    duration: 2.2,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Storyboard Card */}
      <div className="relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-6 sm:p-10">
        {/* Architectural Canvas Grid Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-amber-600 dark:bg-amber-400" />
            <span className="font-bold tracking-widest text-black dark:text-white uppercase">
              FIG. 02 · ARCHITECTURAL ELEVATION BLUEPRINT
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-zinc-500 hidden sm:inline">KUTHODAW · 729 MARBLE STELAE</span>
            <button
              onClick={() => setReplayKey(k => k + 1)}
              className="px-2 py-1 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors"
              title="Re-ink SVG animation"
            >
              <RotateCw className="w-2.5 h-2.5" />
              <span>RE-INK</span>
            </button>
          </div>
        </div>

        {/* The SVG Canvas: Architectural Line Art of Kuthodaw Stupa & Stelae */}
        <div className="w-full aspect-[16/10] max-h-[360px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5">
          {/* Subtle Blueprint Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* Coordinate Crosshairs */}
          <div className="absolute top-3 left-3 font-mono text-[8px] text-zinc-400">
            [ELEVATION: +52.4m, AZIMUTH: 094°]
          </div>
          <div className="absolute bottom-3 right-3 font-mono text-[8px] text-zinc-400">
            [PĀLI TIPIṬAKA IN STONE]
          </div>

          <svg
            key={replayKey}
            viewBox="0 0 500 320"
            className="w-full h-full max-w-[480px] stroke-black dark:stroke-white fill-none text-black dark:text-white"
            style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
          >
            {/* 1. Ground Datum line */}
            <motion.path
              d="M 30 270 L 470 270"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.3 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2 }}
            />

            {/* 2. Central Kuthodaw Maha Lawka Marazein Stupa Elevation */}
            {/* Tiered Plinth (Octagonal Base) */}
            <motion.path
              d="M 170 270 L 180 250 L 320 250 L 330 270"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.1 }}
            />
            <motion.path
              d="M 185 250 L 195 235 L 305 235 L 315 250"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.2 }}
            />
            <motion.path
              d="M 200 235 L 208 222 L 292 222 L 300 235"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.3 }}
            />

            {/* Bell Shape (Anda / Gaung-laung-bon) */}
            <motion.path
              d="M 208 222 C 205 190 215 160 250 160 C 285 160 295 190 292 222 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.4 }}
              style={{ strokeWidth: 1.8 }}
            />

            {/* Relic Chamber Molding Band */}
            <motion.path
              d="M 215 195 L 285 195"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.0, delay: 0.6 }}
            />

            {/* Conical Rings (Hpaung-yit) & Lotus Petals */}
            <motion.path
              d="M 235 160 L 235 125 L 265 125 L 265 160"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.7 }}
            />
            <motion.path
              d="M 232 150 L 268 150 M 234 140 L 266 140 M 235 130 L 265 130"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
            />

            {/* Banana Bud (Hnget-pyaw-bu) & Finial Spire */}
            <motion.path
              d="M 240 125 C 242 90 248 60 250 45 C 252 60 258 90 260 125"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.9 }}
              style={{ strokeWidth: 1.8 }}
            />

            {/* Umbrella Crown (Hti Spire) */}
            <motion.path
              d="M 230 75 Q 250 65 270 75 L 265 85 Q 250 78 235 85 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 1.0 }}
            />
            {/* Diamond Orb (Sein-bu) Apex Point */}
            <motion.circle
              cx="250"
              cy="38"
              r="4"
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            />

            {/* 3. Left Kyauk-sa-gu (Stone Inscription Cave Stela Shrine) */}
            <motion.path
              d="M 60 270 L 60 200 L 100 170 L 140 200 L 140 270 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.5 }}
            />
            {/* Stela Arch opening */}
            <motion.path
              d="M 80 270 L 80 215 C 80 205 120 205 120 215 L 120 270"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.7 }}
            />
            {/* Marble Stela Slab inside shrine */}
            <motion.path
              d="M 90 270 L 90 220 Q 100 212 110 220 L 110 270 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.9 }}
            />
            {/* Pali Script Inscription Engraving Lines on Stone */}
            <motion.path
              d="M 94 232 L 106 232 M 94 240 L 106 240 M 94 248 L 106 248 M 94 256 L 106 256"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2, delay: 1.1 }}
              strokeDasharray="2 1"
            />

            {/* 4. Right Stela Shrine */}
            <motion.path
              d="M 360 270 L 360 200 L 400 170 L 440 200 L 440 270 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.6 }}
            />
            <motion.path
              d="M 380 270 L 380 215 C 380 205 420 205 420 215 L 420 270"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.8 }}
            />
            <motion.path
              d="M 390 270 L 390 220 Q 400 212 410 220 L 410 270 Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 1.0 }}
            />
            <motion.path
              d="M 394 232 L 406 232 M 394 240 L 406 240 M 394 248 L 406 248 M 394 256 L 406 256"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2, delay: 1.2 }}
              strokeDasharray="2 1"
            />
          </svg>
        </div>

        {/* Editorial Text Caption */}
        <div className="mt-6 pt-6 border-t border-black/10 dark:border-white/10 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            <span>PRESERVATION CRUCIBLE</span>
            <span>·</span>
            <span>FIFTH BUDDHIST COUNCIL</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif italic text-black dark:text-white font-medium">
            {isBurmese
              ? 'ကုသိုလ်တော် ကျောက်စာရုံ ၇၂၉ ချပ်နှင့် ဝိပဿနာအခြေခံ သန့်စင်မှု'
              : 'The Preservation: 729 Marble Stelae of Kuthodaw'}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
            {isBurmese
              ? 'မင်းတုန်းမင်းတရားကြီးလက်ထက် ပဉ္စမသင်္ဂါယနာတင်ပြီး ပိဋကတ်သုံးပုံကို ကျောက်ထက်အက္ခရာတင်ကာ မြန်မာပြည်သည် ကမ္ဘာ့ဝိပဿနာတရား၏ စစ်မှန်သော ရင်းမြစ်အဖြစ် တည်တံ့ခိုင်မြဲစေခဲ့သည်။'
              : 'The preservation of the Pāli Tipiṭaka in stone. Convened under King Mindon, 729 marble slabs codified the exact phenomenological teachings, anchoring Myanmar as the global crucible for pure Vipassanā insight.'}
          </p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// SCENE 3: THE SYNTHESIS (AURA ENGINE · PRESENT REAL-TIME)
// Bodhi Leaf Morphing into Geometric Waveforms & FFT Frequency Matrix
// =========================================================================
function SceneSynthesis({ index, isBurmese }: SceneProps) {
  const [replayKey, setReplayKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: '-10% 0px -10% 0px' });

  const drawTransition = {
    duration: 2.2,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Storyboard Card */}
      <div className="relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-6 sm:p-10">
        {/* Architectural Canvas Grid Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400" />
            <span className="font-bold tracking-widest text-black dark:text-white uppercase">
              FIG. 03 · BIOMORPHIC & DSP SYNTHESIS SCHEMATIC
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-zinc-500 hidden sm:inline">ZERO-LATENCY · 44.1 kHz DSP</span>
            <button
              onClick={() => setReplayKey(k => k + 1)}
              className="px-2 py-1 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors"
              title="Re-ink SVG animation"
            >
              <RotateCw className="w-2.5 h-2.5" />
              <span>RE-INK</span>
            </button>
          </div>
        </div>

        {/* The SVG Canvas: Bodhi Leaf Morphing into FFT Carrier Waveform */}
        <div className="w-full aspect-[16/10] max-h-[360px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5">
          {/* Subtle Blueprint Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* Coordinate Crosshairs */}
          <div className="absolute top-3 left-3 font-mono text-[8px] text-zinc-400">
            [COSINE CARRIER: 432 Hz, NYQUIST: 22.05 kHz]
          </div>
          <div className="absolute bottom-3 right-3 font-mono text-[8px] text-zinc-400">
            [BIOMORPHIC DSP SYNTHESIS]
          </div>

          <svg
            key={replayKey}
            viewBox="0 0 500 320"
            className="w-full h-full max-w-[480px] stroke-black dark:stroke-white fill-none text-black dark:text-white"
            style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
          >
            {/* 1. Left Half: Organic Sacred Bodhi Leaf Line Art */}
            {/* Heart-Shaped Contour with Elongated Drip Tip (Ficus Religiosa) */}
            <motion.path
              d="M 140 260 C 120 250 60 210 60 145 C 60 90 105 70 140 100 C 175 70 220 90 220 145 C 220 210 160 250 140 260"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.1 }}
              style={{ strokeWidth: 1.8 }}
            />
            {/* Elongated Leaf Tip curling gently */}
            <motion.path
              d="M 140 260 C 140 280 148 295 160 300"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.3 }}
            />
            {/* Central Primary Midrib Vein */}
            <motion.path
              d="M 140 100 L 140 260"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.4 }}
            />
            {/* Secondary Lateral Veins (Arcuate Venation) */}
            <motion.path
              d="M 140 130 C 110 120 85 130 75 140 M 140 130 C 170 120 195 130 205 140"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
            />
            <motion.path
              d="M 140 165 C 110 160 90 175 80 190 M 140 165 C 170 160 190 175 200 190"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.7 }}
            />
            <motion.path
              d="M 140 205 C 120 205 105 220 95 230 M 140 205 C 160 205 175 220 185 230"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
            />

            {/* 2. Transition Bridge: Organic Veins Transforming into Circuit Traces */}
            <motion.path
              d="M 220 145 L 255 145 L 270 160 L 290 160"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0 }}
              transition={{ ...drawTransition, delay: 0.9 }}
              strokeDasharray="4 2"
            />
            <motion.circle
              cx="255"
              cy="145"
              r="3"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            />
            <motion.circle
              cx="290"
              cy="160"
              r="3"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            />

            {/* 3. Right Half: Mathematical Procedural Audio Waveform & FFT Spectrum */}
            {/* Harmonic Sine/Cosine Carrier Waveform */}
            <motion.path
              d="M 290 160 Q 310 90 330 160 T 370 160 T 410 160 T 450 160 T 480 160"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 2.2, delay: 1.0, ease: 'easeInOut' }}
              style={{ strokeWidth: 1.8 }}
            />

            {/* FFT Spectrum Reticle Frame & Frequency Columns */}
            <motion.path
              d="M 300 260 L 470 260"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.3 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.0, delay: 1.2 }}
            />
            {/* Spectrum Vertical Bins (20 Hz to 20 kHz) */}
            {[
              { x: 315, h: 35 },
              { x: 330, h: 65 },
              { x: 345, h: 80 },
              { x: 360, h: 50 },
              { x: 375, h: 95 },
              { x: 390, h: 70 },
              { x: 405, h: 45 },
              { x: 420, h: 60 },
              { x: 435, h: 30 },
              { x: 450, h: 20 },
            ].map((bin, i) => (
              <motion.path
                key={i}
                d={`M ${bin.x} 260 L ${bin.x} ${260 - bin.h}`}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.75 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 0.8, delay: 1.3 + i * 0.06 }}
                style={{ strokeWidth: 2 }}
              />
            ))}

            {/* Audio Buffer DSP Node Symbol (Circle with crosshair) */}
            <motion.circle
              cx="410"
              cy="90"
              r="18"
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 0.7 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 1.0, delay: 1.4 }}
            />
            <motion.path
              d="M 410 65 L 410 115 M 385 90 L 435 90"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.4 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              strokeDasharray="2 2"
            />
          </svg>
        </div>

        {/* Editorial Text Caption */}
        <div className="mt-6 pt-6 border-t border-black/10 dark:border-white/10 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            <span>PROCEDURAL SYNTHESIS</span>
            <span>·</span>
            <span>44.1 kHz NATIVE DSP</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif italic text-black dark:text-white font-medium">
            {isBurmese
              ? 'ရှေးခေတ် စိတ်လေ့ကျင့်မှုနည်းပညာနှင့် သင်္ချာနည်းကျ အသံစနစ် ပေါင်းစပ်မှု'
              : 'The Synthesis: Ancient Mindware & Real-Time DSP'}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
            {isBurmese
              ? 'ဗောဓိပင်ရိပ်၏ အေးချမ်းမှုနှင့် ရှေးဟောင်း သမာဓိ၊ ဝိပဿနာ တရားတော်များကို သုည-ကြာချိန် (Zero-Latency) ရှိသော သင်္ချာဆိုင်ရာ Web Audio DSP စနစ်ဖြင့် အချိန်နှင့်တစ်ပြေးညီ ပေါင်းစပ်ဖန်တီးထားခြင်း။'
              : 'Ancient technologies of mind, executed through zero-latency mathematical procedural audio. The organic Bodhi arbor morphs directly into real-time Fourier synthesis, pink noise percolation, and circadian binaural entrainment.'}
          </p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN EXPORTED COMPONENT: <HistoryTimeline />
// Vertical Scroll-Linked Timeline with Sticky Telemetry Flank
// =========================================================================
export function HistoryTimeline() {
  const { isBurmese } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start end', 'end start'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const timelineMilestones = [
    {
      epoch: isBurmese ? 'အေဒီ ၅ ရာစု' : '5TH CENTURY CE',
      tag: 'TRANSMISSION',
      lineage: 'MAHĀYĀNA ZEN',
      geo: 'SONGSHAN [34.5°N]',
      canon: 'SHIKANTAZA · WALL-GAZING',
      component: SceneTransmission,
    },
    {
      epoch: isBurmese ? 'အေဒီ ၁၈၆၀-၁၈၇၁' : '1860–1871 CE',
      tag: 'PRESERVATION',
      lineage: 'MYANMAR THERAVĀDA',
      geo: 'MANDALAY [22.0°N]',
      canon: '729 MARBLE STELAE · TIPIṬAKA',
      component: ScenePreservation,
    },
    {
      epoch: isBurmese ? 'ယနေ့ခေတ် ၂၀၂၆' : 'PRESENT · 2026',
      tag: 'SYNTHESIS',
      lineage: 'AURA DSP ENGINE',
      geo: 'BROWSER FLT32 [0ms]',
      canon: 'PROCEDURAL HARMONICS',
      component: SceneSynthesis,
    },
  ];

  return (
    <section
      id="history-lineage-timeline"
      ref={timelineRef}
      className="w-full border-b border-black/10 dark:border-white/10 bg-[#F9F9F8] dark:bg-[#070709] transition-colors"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 uppercase tracking-widest mb-2">
            <span className="text-black dark:text-white font-bold">{'// 003.'}</span>
            <span>HISTORICAL LINEAGE GENEALOGY</span>
            <span className="text-zinc-300 dark:text-zinc-700">|</span>
            <span>EDITORIAL INK STORYBOARDS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-black dark:text-white font-medium mb-4">
            {isBurmese
              ? 'ရှေးဟောင်း ဉာဏ်ပညာ လမ်းစဉ်များ၏ သမိုင်းစဉ် ရေးဆွဲချက်'
              : 'Chronology of Contemplative Lineages'}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
            {isBurmese
              ? 'ဗောဓိဓမ္မ ၏ ဇင်နံရံရှုထိုင်မှု မှသည် မန္တလေး ကုသိုလ်တော် ကျောက်စာရုံများ နှင့် ခေတ်သစ် သင်္ချာဆိုင်ရာ အသံလှိုင်း ဖန်တီးခန်း အထိ အချိန်နှင့်တစ်ပြေးညီ ပေါ်ပေါက်လာသော ဆက်စပ်မှုများ။'
              : 'Continuous-line architectural storyboards chronicling the fifteen-century evolution from Bodhidharma’s silent wall-gazing to the stone preservation of the Pāli canon, converging into procedural digital acoustics.'}
          </p>
        </div>

        {/* The Timeline Spread: Left Sticky Flank + Right Animated Storyboards */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Vertical Continuous Ink Rail */}
          <div className="hidden lg:block absolute left-[31.5%] top-0 bottom-0 w-[1px] bg-black/10 dark:bg-white/10">
            <motion.div
              style={{ height: progressHeight }}
              className="w-[2px] -left-[0.5px] relative bg-black dark:bg-white origin-top"
            />
          </div>

          {/* Sequential Timeline Nodes */}
          <div className="lg:col-span-12 space-y-20 sm:space-y-28">
            {timelineMilestones.map((item, idx) => {
              const SceneComp = item.component;

              return (
                <div
                  key={idx}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
                >
                  {/* Left Flank: Sticky Telemetry & Historical Data (4 Cols) */}
                  <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                    {/* Epoch Monospace Badge */}
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs px-2.5 py-1 bg-black text-white dark:bg-white dark:text-black font-bold uppercase tracking-wider">
                        {item.epoch}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                        [{item.tag}]
                      </span>
                    </div>

                    {/* Historical Metadata Matrix */}
                    <div className="p-4 border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] font-mono text-[11px] space-y-2.5">
                      <div className="flex items-center justify-between pb-2 border-b border-black/5 dark:border-white/5">
                        <span className="text-zinc-500 uppercase">LINEAGE</span>
                        <span className="font-bold text-black dark:text-white">{item.lineage}</span>
                      </div>
                      <div className="flex items-center justify-between pb-2 border-b border-black/5 dark:border-white/5">
                        <span className="text-zinc-500 uppercase">COORDINATES</span>
                        <span className="text-zinc-800 dark:text-zinc-200">{item.geo}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 uppercase">CANONICAL FORM</span>
                        <span className="text-zinc-800 dark:text-zinc-200 text-right">{item.canon}</span>
                      </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-2 font-mono text-[9px] text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-pulse" />
                      <span>CONTINUOUS SCROLL-LINKED INK DRAWING</span>
                    </div>
                  </div>

                  {/* Right Flank: The Animated Storyboard Scene (8 Cols) */}
                  <div className="lg:col-span-8">
                    <SceneComp index={idx} isBurmese={isBurmese} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
