'use client';

import React, { useState, useRef } from 'react';
import { motion, type Transition } from 'motion/react';
import { RotateCw, Sparkles, Bell, Volume2, Compass, Layers, Eye, Wind, Sun, Activity, Zap } from 'lucide-react';
import type { BreathingPace } from '@/hooks/useMeditationPacer';

interface AnimationProps {
  className?: string;
  id?: string;
  onInteract?: (type: string) => void;
  reduceMotion?: boolean;
  breathingPhase?: 'inhale' | 'hold' | 'exhale' | 'rest';
  breathingPace?: BreathingPace;
  phaseDurationMs?: number;
  compact?: boolean;
  stepId?: string;
}

// Architectural SVG ink draw transitions matching HistoryTimeline
const inkDrawTransition = {
  duration: 2.2,
  ease: [0.16, 1, 0.3, 1] as const,
};

const breathOscillation: Transition = {
  duration: 4,
  ease: [0.4, 0, 0.2, 1],
  repeat: Infinity,
  repeatType: 'reverse',
};

const pulseGlow: Transition = {
  duration: 4,
  ease: [0.4, 0, 0.2, 1],
  repeat: Infinity,
  repeatType: 'reverse',
};

/* =========================================================================
   STAGE 01: FOUNDATIONAL BREATH & MONKEY MIND SETTLING
   Style: Architectural Calligraphic Ink Study (Seated Shikantaza, Breath Axis,
   Settling Ensō, Calming Wave Carrier, Coordinate Crosshairs)
   ========================================================================= */
export function CartoonSettlingMonk({ className = 'w-full', id = 'ink-stage-01', onInteract }: AnimationProps) {
  const [replayKey, setReplayKey] = useState(0);
  const [interactiveRipple, setInteractiveRipple] = useState(false);

  const handleReInk = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplayKey(k => k + 1);
    onInteract?.('reink');
  };

  const handleCanvasClick = () => {
    setInteractiveRipple(true);
    onInteract?.('pop-thought');
    setTimeout(() => setInteractiveRipple(false), 2000);
  };

  return (
    <div
      id={id}
      className={`relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-3 sm:p-4 space-y-3 transition-colors ${className}`}
    >
      {/* Architectural Header Bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-black dark:bg-white" />
          <span className="font-medium tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
            Fig. 01 · Settling
          </span>
          <span className="text-zinc-500 hidden sm:inline">| ĀNĀPĀNA & SHIKANTAZA</span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReInk}
            className="px-2 py-0.5 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors cursor-pointer"
            title="Re-ink SVG animation"
          >
            <RotateCw className="w-2.5 h-2.5" />
            <span>RE-INK</span>
          </button>
        </div>
      </div>

      {/* SVG Calligraphic Ink Canvas */}
      <div
        onClick={handleCanvasClick}
        className="w-full aspect-[16/9] max-h-[260px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5 cursor-pointer group"
      >
        {/* Subtle Architectural Blueprint Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Technical Coordinate Crosshairs */}
        <div className="absolute top-2 left-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [AXIS: UPRIGHT · STEADY SEAT]
        </div>
        <div className="absolute bottom-2 right-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [RESTLESS MIND → QUIET EXHALE]
        </div>

        <svg
          key={replayKey}
          viewBox="0 0 460 220"
          className="w-full h-full stroke-black dark:stroke-white fill-none text-black dark:text-white select-none"
          style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
        >
          {/* 1. Ground Datum Line */}
          <motion.path
            d="M 40 185 L 420 185"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.25 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeDasharray="4 4"
          />

          {/* 2. Zafu & Lotus Base (Fine Ink Lines) */}
          <motion.path
            d="M 170 185 C 190 178, 270 178, 290 185"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ ...inkDrawTransition, delay: 0.2 }}
            style={{ strokeWidth: 2 }}
          />
          <motion.path
            d="M 185 180 C 205 174, 255 174, 275 180"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ ...inkDrawTransition, delay: 0.3 }}
            strokeDasharray="2 2"
          />

          {/* 3. Seated Monk Silhouette (Calligraphic India Ink Brush Profile) */}
          {/* Robe and Back Line */}
          <motion.path
            d="M 285 185 C 275 160, 265 140, 258 120 C 252 100, 254 90, 246 76 C 240 68, 232 64, 222 66 C 212 68, 206 78, 208 90 C 202 104, 192 120, 182 140 C 172 160, 168 175, 165 185 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...inkDrawTransition, delay: 0.4 }}
            style={{ strokeWidth: 1.8 }}
          />

          {/* Head & Peaceful Chin Silhouette */}
          <motion.path
            d="M 226 66 C 220 58, 212 60, 208 68 C 204 76, 208 84, 214 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ ...inkDrawTransition, delay: 0.6 }}
          />

          {/* Gaze Vector Angle (45 degrees down) */}
          <motion.path
            d="M 210 76 L 140 146"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ duration: 1.6, delay: 1.0 }}
            strokeDasharray="3 3"
          />

          {/* Cosmic Mudra Hands at Dantian */}
          <motion.path
            d="M 210 152 C 220 148, 240 148, 250 152 C 245 158, 215 158, 210 152 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ ...inkDrawTransition, delay: 0.8 }}
          />

          {/* 4. The Settling Monkey Mind Ensō Arc (From erratic to smooth circle) */}
          <motion.path
            d="M 330 65 C 380 50, 410 90, 395 135 C 380 170, 340 180, 310 165 C 285 150, 280 110, 305 85 C 325 65, 360 60, 385 75"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 2.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ strokeWidth: 2 }}
          />

          {/* Erratic thought turbulence fading into harmonic wave */}
          <motion.path
            d="M 60 70 Q 75 40, 90 70 T 120 70 T 150 70"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ duration: 1.8, delay: 0.9 }}
            strokeDasharray="2 3"
          />

          {/* 5. Living Diaphragmatic Breath Sine Wave */}
          <motion.g
            animate={{
              y: [0, -3, 0],
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={breathOscillation}
          >
            {/* Smooth breath sine wave passing through nose */}
            <path
              d="M 120 76 Q 160 56, 200 76 T 240 76"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="3 2"
              opacity="0.6"
            />
            <circle cx="205" cy="76" r="2.5" fill="currentColor" opacity="0.8" />
          </motion.g>

          {/* Interactive Click Ripple Effect */}
          {interactiveRipple && (
            <motion.circle
              cx="230"
              cy="120"
              r="60"
              initial={{ r: 10, opacity: 0.9 }}
              animate={{ r: 90, opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              stroke="#D97706"
              strokeWidth="1.5"
            />
          )}
        </svg>

        {/* Floating Telemetry Badge */}
        <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 px-2 py-0.5 bg-white/90 dark:bg-black/90 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-600 dark:text-zinc-300">
          <span className="playing-dot w-1.5 h-1.5" />
          <span>STAGE 01 · FOUNDATIONAL SETTLING</span>
        </div>

        <div className="absolute top-2 right-2.5 text-[8px] font-mono text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">
          CLICK TO PULSE ✦
        </div>
      </div>

      {/* Editorial Telemetry Footer */}
      <div className="pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[9px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span>PARAM: GENTLE BREATH CYCLE</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>POSTURE: VERTICAL SPINAL AXIS</span>
        </div>
        <span className="text-zinc-400">PLATE 01/05</span>
      </div>
    </div>
  );
}

/* =========================================================================
   STAGE 02: OBJECTLESS OBSERVATION & THOUGHT DISSIPATION
   Style: Architectural Calligraphic Ink Study (Radar Awareness, Dispersing Ink
   Nodes, Non-Grasping Observation Horizon, Stream of Consciousness)
   ========================================================================= */
export function CartoonObservingMonk({ className = 'w-full', id = 'ink-stage-02', onInteract }: AnimationProps) {
  const [replayKey, setReplayKey] = useState(0);

  const handleReInk = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplayKey(k => k + 1);
    onInteract?.('reink');
  };

  return (
    <div
      id={id}
      className={`relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-3 sm:p-4 space-y-3 transition-colors ${className}`}
    >
      {/* Architectural Header Bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-sky-600 dark:bg-sky-400" />
          <span className="font-medium tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
            Fig. 02 · Observing
          </span>
          <span className="text-zinc-500 hidden sm:inline">| HISHIRYŌ & NOTICING</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[9px] text-zinc-500 hidden md:inline font-mono">[VEDANĀNUPASSANĀ]</span>
          <button
            onClick={handleReInk}
            className="px-2 py-0.5 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors cursor-pointer"
            title="Re-ink SVG animation"
          >
            <RotateCw className="w-2.5 h-2.5" />
            <span>RE-INK</span>
          </button>
        </div>
      </div>

      {/* SVG Calligraphic Ink Canvas */}
      <div
        onClick={() => onInteract?.('noted')}
        className="w-full aspect-[16/9] max-h-[260px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5 cursor-pointer group"
      >
        {/* Subtle Architectural Blueprint Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Technical Coordinate Crosshairs */}
        <div className="absolute top-2 left-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [PERIPHERAL AWARENESS 360° · ZERO ATTACHMENT]
        </div>
        <div className="absolute bottom-2 right-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [ARISING & PASSING OF PHENOMENA]
        </div>

        <svg
          key={replayKey}
          viewBox="0 0 460 220"
          className="w-full h-full stroke-black dark:stroke-white fill-none text-black dark:text-white select-none"
          style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
        >
          {/* 1. Base Concentric Awareness Radar Ripples */}
          <motion.ellipse
            cx="230"
            cy="145"
            rx="140"
            ry="45"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.2 }}
            transition={{ duration: 1.6 }}
            strokeDasharray="4 4"
          />
          <motion.ellipse
            cx="230"
            cy="145"
            rx="85"
            ry="28"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ duration: 1.4, delay: 0.2 }}
          />

          {/* 2. Seated Observer Centered (Stillness Axis) */}
          <motion.path
            d="M 230 55 C 224 55, 220 60, 220 68 C 220 78, 240 78, 240 68 C 240 60, 236 55, 230 55 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...inkDrawTransition, delay: 0.3 }}
          />
          <motion.path
            d="M 230 78 L 230 145 M 195 145 C 205 130, 255 130, 265 145 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ ...inkDrawTransition, delay: 0.4 }}
            style={{ strokeWidth: 1.8 }}
          />

          {/* 3. Dynamic Stream of Sensation Vectors (Drifting Without Grasping) */}
          {/* Thought stream 1: Left to right upper wave */}
          <motion.path
            d="M 60 70 Q 120 40, 180 65 T 280 60 T 400 45"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.45 }}
            transition={{ duration: 2.2, delay: 0.5 }}
            strokeDasharray="3 3"
          />
          {/* Thought stream 2: Lower passing wavelet */}
          <motion.path
            d="M 50 110 Q 130 90, 210 115 T 370 100 T 430 85"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ duration: 2.2, delay: 0.7 }}
            strokeDasharray="4 2"
          />

          {/* 4. Noticing Nodes (Transient thought bubbles labeled [ANICCA]) */}
          {[
            { cx: 120, cy: 60, r: 12, label: 'PLANNING [NOTED]' },
            { cx: 340, cy: 65, r: 14, label: 'MEMORY [DISSOLVED]' },
            { cx: 140, cy: 115, r: 9, label: 'SOUND' },
            { cx: 330, cy: 110, r: 11, label: 'FEELING' },
          ].map((node, i) => (
            <motion.g
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.2, duration: 0.8 }}
            >
              <circle cx={node.cx} cy={node.cy} r={node.r} stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx={node.cx} cy={node.cy} r={1.5} fill="currentColor" />
              <text
                x={node.cx}
                y={node.cy + node.r + 9}
                textAnchor="middle"
                fontSize="6.5"
                fontFamily="monospace"
                fill="currentColor"
                opacity="0.6"
              >
                {node.label}
              </text>
            </motion.g>
          ))}

          {/* 5. Living Open Awareness Glow Arc */}
          <motion.circle
            cx="230"
            cy="100"
            r="75"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="1 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '230px 100px', opacity: 0.3 }}
          />
        </svg>

        {/* Floating Telemetry Badge */}
        <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 px-2 py-0.5 bg-white/90 dark:bg-black/90 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-600 dark:text-zinc-300">
          <span className="playing-dot w-1.5 h-1.5" />
          <span>STAGE 02 · OBJECTLESS WITNESS</span>
        </div>

        <div className="absolute top-2 right-2.5 text-[8px] font-mono text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">
          OBSERVING STREAM ✦
        </div>
      </div>

      {/* Editorial Telemetry Footer */}
      <div className="pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[9px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span>COGNITIVE: NON-JUDGMENTAL OPEN MONITORING</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>PHENOMENA: UNCLUTTERED SKY</span>
        </div>
        <span className="text-zinc-400">PLATE 02/05</span>
      </div>
    </div>
  );
}

/* =========================================================================
   STAGE 03: SINGLE-POINTED SAMĀDHI & RADIANT ABSORPTION
   Style: Architectural Calligraphic Ink Study (Golden Ratio Resonators,
   Crystalline Central Column, Symmetrical Harmonics, 5.5 Hz Theta)
   ========================================================================= */
export function CartoonSamadhiMonk({ className = 'w-full', id = 'ink-stage-03', onInteract }: AnimationProps) {
  const [replayKey, setReplayKey] = useState(0);

  const handleReInk = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplayKey(k => k + 1);
    onInteract?.('reink');
  };

  return (
    <div
      id={id}
      className={`relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-3 sm:p-4 space-y-3 transition-colors ${className}`}
    >
      {/* Architectural Header Bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-amber-500" />
          <span className="font-medium tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
            Fig. 03 · Absorption
          </span>
          <span className="text-zinc-500 hidden sm:inline">| EKAGGATĀ & JHĀNA</span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReInk}
            className="px-2 py-0.5 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors cursor-pointer"
            title="Re-ink SVG animation"
          >
            <RotateCw className="w-2.5 h-2.5" />
            <span>RE-INK</span>
          </button>
        </div>
      </div>

      {/* SVG Calligraphic Ink Canvas */}
      <div
        onClick={() => onInteract?.('bowl-432')}
        className="w-full aspect-[16/9] max-h-[260px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5 cursor-pointer group"
      >
        {/* Subtle Architectural Blueprint Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Technical Coordinate Crosshairs */}
        <div className="absolute top-2 left-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [STILLNESS · QUIET RADIANCE]
        </div>
        <div className="absolute bottom-2 right-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [SINGLE-POINTED UNWAVERING CONCENTRATION]
        </div>

        <svg
          key={replayKey}
          viewBox="0 0 460 220"
          className="w-full h-full stroke-black dark:stroke-white fill-none text-black dark:text-white select-none"
          style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
        >
          {/* 1. Unwavering Vertical Alignment Spine (Sushumna Axis) */}
          <motion.line
            x1="230"
            y1="30"
            x2="230"
            y2="190"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 1.4 }}
            strokeDasharray="2 4"
            style={{ strokeWidth: 1.2 }}
          />

          {/* 2. Concentric Golden Ratio Harmonic Rings (Radiant Aura) */}
          {[28, 48, 72, 100].map((radius, idx) => (
            <motion.circle
              key={idx}
              cx="230"
              cy="110"
              r={radius}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.2 + idx * 0.15 }}
              transition={{ delay: 0.2 + idx * 0.18, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              strokeDasharray={idx % 2 === 0 ? 'none' : '4 3'}
              style={{ strokeWidth: 1.2 }}
            />
          ))}

          {/* 3. Crystalline Geometric Lotus Base & Master Figure */}
          <motion.path
            d="M 170 175 C 190 160, 270 160, 290 175 C 265 190, 195 190, 170 175 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...inkDrawTransition, delay: 0.5 }}
            style={{ strokeWidth: 1.8 }}
          />
          {/* Torso Silhouette in complete equilibrium */}
          <motion.path
            d="M 230 68 C 218 68, 214 74, 214 84 C 214 96, 222 108, 205 130 C 195 145, 185 165, 185 175 L 275 175 C 275 165, 265 145, 255 130 C 238 108, 246 96, 246 84 C 246 74, 242 68, 230 68 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.95 }}
            transition={{ ...inkDrawTransition, delay: 0.6 }}
            style={{ strokeWidth: 1.6 }}
          />

          {/* 4. Radiant Golden Core Particle (The Luminous Mind / Pabhassara Citta) */}
          <motion.circle
            cx="230"
            cy="110"
            r="4"
            fill="currentColor"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={pulseGlow}
          />

          {/* Symmetrical Radiating Vector Ray Points */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 230 + Math.cos(rad) * 12;
            const y1 = 110 + Math.sin(rad) * 12;
            const x2 = 230 + Math.cos(rad) * 26;
            const y2 = 110 + Math.sin(rad) * 26;
            return (
              <motion.line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1, opacity: 0.75 }}
                transition={{ delay: 0.9 + i * 0.05, duration: 0.8 }}
              />
            );
          })}
        </svg>

        {/* Floating Telemetry Badge */}
        <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 px-2 py-0.5 bg-white/90 dark:bg-black/90 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-600 dark:text-zinc-300">
          <span className="playing-dot w-1.5 h-1.5" />
          <span>STAGE 03 · RADIANT SAMĀDHI</span>
        </div>

        <div className="absolute top-2 right-2.5 text-[8px] font-mono text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">
          SINGLE-POINTED FOCUS ✦
        </div>
      </div>

      {/* Editorial Telemetry Footer */}
      <div className="pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[9px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span>JHĀNIC FACTOR: EKAGGATĀ & PĪTI-SUKHA</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>STABILITY: ABSOLUTE STILLNESS</span>
        </div>
        <span className="text-zinc-400">PLATE 03/05</span>
      </div>
    </div>
  );
}

/* =========================================================================
   STAGE 04: DECONSTRUCTION & DISSOLUTION (BHANGA-ÑĀṆA)
   Style: Architectural Calligraphic Ink Study (Dissolving Quantum Particle Grid,
   Vibrational Wave Packets, Anattā Deconstruction, Zero Solid Boundary)
   ========================================================================= */
export function CartoonDissolutionMonk({ className = 'w-full', id = 'ink-stage-04', onInteract }: AnimationProps) {
  const [replayKey, setReplayKey] = useState(0);

  const handleReInk = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplayKey(k => k + 1);
    onInteract?.('reink');
  };

  return (
    <div
      id={id}
      className={`relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-3 sm:p-4 space-y-3 transition-colors ${className}`}
    >
      {/* Architectural Header Bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-500" />
          <span className="font-medium tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
            Fig. 04 · Dissolution
          </span>
          <span className="text-zinc-500 hidden sm:inline">| BHANGA-ÑĀṆA & ANATTĀ</span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReInk}
            className="px-2 py-0.5 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors cursor-pointer"
            title="Re-ink SVG animation"
          >
            <RotateCw className="w-2.5 h-2.5" />
            <span>RE-INK</span>
          </button>
        </div>
      </div>

      {/* SVG Calligraphic Ink Canvas */}
      <div
        onClick={() => onInteract?.('chime-high')}
        className="w-full aspect-[16/9] max-h-[260px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5 cursor-pointer group"
      >
        {/* Subtle Architectural Blueprint Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Technical Coordinate Crosshairs */}
        <div className="absolute top-2 left-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [SOFTENING · CHANGE IS CLEARER]
        </div>
        <div className="absolute bottom-2 right-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [RUPA / NAMA → RAPID PARTICULATE DISSOLUTION]
        </div>

        <svg
          key={replayKey}
          viewBox="0 0 460 220"
          className="w-full h-full stroke-black dark:stroke-white fill-none text-black dark:text-white select-none"
          style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
        >
          {/* 1. Ghosted Silhouette Deconstructed Into Dashed Wave Packets */}
          <motion.path
            d="M 230 60 C 220 60, 214 68, 214 78 C 214 92, 202 118, 190 142 C 180 162, 172 178, 170 185 L 290 185 C 288 178, 280 162, 270 142 C 258 118, 246 92, 246 78 C 246 68, 240 60, 230 60 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ ...inkDrawTransition, delay: 0.2 }}
            strokeDasharray="4 6"
            style={{ strokeWidth: 1.2 }}
          />

          {/* 2. Fluid Wavelets of Impermanence (Rippling Across The Field) */}
          {[40, 75, 110, 145, 180].map((y, idx) => (
            <motion.path
              key={idx}
              d={`M 60 ${y} Q 130 ${y - 12}, 230 ${y} T 400 ${y}`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.35 + idx * 0.08 }}
              transition={{ duration: 1.8, delay: 0.3 + idx * 0.15 }}
              strokeDasharray="3 4"
            />
          ))}

          {/* 3. Dispersed Particulate Field (Kalāpas / Energetic Quantum Dots) */}
          {Array.from({ length: 32 }).map((_, i) => {
            const angle = (i / 32) * Math.PI * 2;
            const dist = 30 + (i % 5) * 22;
            const cx = 230 + Math.cos(angle) * dist * 1.4;
            const cy = 110 + Math.sin(angle) * dist * 0.7;

            return (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r={i % 3 === 0 ? 2 : 1.2}
                fill="currentColor"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.9, 0.3],
                }}
                transition={{
                  duration: 2.4 + (i % 4) * 0.5,
                  repeat: Infinity,
                  delay: (i * 0.07) % 2,
                }}
              />
            );
          })}

          {/* 4. Central Dissolution Matrix Ring */}
          <motion.circle
            cx="230"
            cy="110"
            r="80"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 8"
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '230px 110px', opacity: 0.4 }}
          />
        </svg>

        {/* Floating Telemetry Badge */}
        <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 px-2 py-0.5 bg-white/90 dark:bg-black/90 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-600 dark:text-zinc-300">
          <span className="playing-dot w-1.5 h-1.5" />
          <span>STAGE 04 · ANICCA & BHANGA</span>
        </div>

        <div className="absolute top-2 right-2.5 text-[8px] font-mono text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">
          PARTICULATE DISSOLUTION ✦
        </div>
      </div>

      {/* Editorial Telemetry Footer */}
      <div className="pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[9px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span>INSIGHT: SENSATION WITHOUT SUBSTRATE</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>PHENOMENA: CONTINUOUS ARISAL & FLUX</span>
        </div>
        <span className="text-zinc-400">PLATE 04/05</span>
      </div>
    </div>
  );
}

/* =========================================================================
   STAGE 05: GREAT AWAKENING & INTEGRATED EVERYDAY MIND
   Style: Architectural Calligraphic Ink Study (Ten Bulls Step 10: Entering the
   Marketplace With Open Hands, Radiant Mettā Field, Full Complete Ensō)
   ========================================================================= */
export function CartoonAwakeningMonk({ className = 'w-full', id = 'ink-stage-05', onInteract }: AnimationProps) {
  const [replayKey, setReplayKey] = useState(0);

  const handleReInk = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplayKey(k => k + 1);
    onInteract?.('reink');
  };

  return (
    <div
      id={id}
      className={`relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] p-3 sm:p-4 space-y-3 transition-colors ${className}`}
    >
      {/* Architectural Header Bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500" />
          <span className="font-medium tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
            Fig. 05 · Integration
          </span>
          <span className="text-zinc-500 hidden sm:inline">| TEN BULLS · EVERYDAY MIND</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[9px] text-zinc-500 hidden md:inline font-mono">[UNOBSTRUCTED COMPASSION]</span>
          <button
            onClick={handleReInk}
            className="px-2 py-0.5 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors cursor-pointer"
            title="Re-ink SVG animation"
          >
            <RotateCw className="w-2.5 h-2.5" />
            <span>RE-INK</span>
          </button>
        </div>
      </div>

      {/* SVG Calligraphic Ink Canvas */}
      <div
        onClick={() => onInteract?.('gong')}
        className="w-full aspect-[16/9] max-h-[260px] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5 cursor-pointer group"
      >
        {/* Subtle Architectural Blueprint Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Technical Coordinate Crosshairs */}
        <div className="absolute top-2 left-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [ORDINARY MIND IS THE WAY · SANKHĀR’UPEKKHĀ]
        </div>
        <div className="absolute bottom-2 right-2.5 font-mono text-[8px] text-zinc-400 select-none">
          [ENTER THE MARKETPLACE WITH HELPING HANDS]
        </div>

        <svg
          key={replayKey}
          viewBox="0 0 460 220"
          className="w-full h-full stroke-black dark:stroke-white fill-none text-black dark:text-white select-none"
          style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }}
        >
          {/* 1. Ground Path of Ordinary World */}
          <motion.path
            d="M 40 185 L 420 185"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 1.2 }}
            strokeDasharray="4 4"
          />

          {/* 2. The Great Complete Master Ensō of Liberation */}
          <motion.path
            d="M 280 40 C 370 35, 425 100, 415 155 C 405 200, 330 215, 250 200 C 170 185, 140 120, 165 70 C 185 30, 240 38, 285 40"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 2.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ strokeWidth: 2.2 }}
          />

          {/* 3. The Walking Master Figure (Entering Marketplace With Helping Hands) */}
          {/* Robe and Stride Lines */}
          <motion.path
            d="M 245 185 C 242 160, 235 130, 228 105 C 224 88, 226 76, 218 64 C 212 56, 202 54, 196 60 C 190 66, 192 78, 198 88 C 190 105, 178 135, 172 160 C 168 175, 162 185, 160 185"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...inkDrawTransition, delay: 0.5 }}
            style={{ strokeWidth: 1.8 }}
          />
          {/* Open Joyful Head Silhouette */}
          <motion.path
            d="M 202 56 C 196 48, 188 50, 184 58 C 180 66, 184 74, 190 78"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ ...inkDrawTransition, delay: 0.7 }}
          />
          {/* Open Welcoming Outstretched Arm Carrying Wine Gourd / Staff of Compassion */}
          <motion.path
            d="M 224 95 Q 260 110, 275 125"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ ...inkDrawTransition, delay: 0.8 }}
            style={{ strokeWidth: 1.6 }}
          />
          <motion.path
            d="M 275 125 C 285 132, 290 145, 282 152 C 275 158, 268 145, 275 125 Z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ ...inkDrawTransition, delay: 0.9 }}
          />

          {/* 4. Infinite Radiant Mettā Compassion Waves */}
          {[
            { cx: 230, cy: 110, r: 40 },
            { cx: 230, cy: 110, r: 75 },
            { cx: 230, cy: 110, r: 110 },
          ].map((c, i) => (
            <motion.circle
              key={i}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 5"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.2, 0.45, 0.2],
              }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.8 }}
            />
          ))}

          {/* 5. Heart Essence / Wisdom Dot */}
          <motion.circle
            cx="210"
            cy="95"
            r="3.5"
            fill="currentColor"
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
            transition={pulseGlow}
          />
        </svg>

        {/* Floating Telemetry Badge */}
        <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 px-2 py-0.5 bg-white/90 dark:bg-black/90 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-600 dark:text-zinc-300">
          <span className="playing-dot w-1.5 h-1.5" />
          <span>STAGE 05 · EVERYDAY MIND LIBERATION</span>
        </div>

        <div className="absolute top-2 right-2.5 text-[8px] font-mono text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">
          COMPASSIONATE RETURN ✦
        </div>
      </div>

      {/* Editorial Telemetry Footer */}
      <div className="pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[9px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span>CANON: TEN BULLS VERSE 10 (ENTER MARKETPLACE)</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>ORIENTATION: UNBOUNDED METTĀ</span>
        </div>
        <span className="text-zinc-400">PLATE 05/05</span>
      </div>
    </div>
  );
}


/* =========================================================================
   MODULE FIGURES + PRACTICE SIT CARTOONS
   Same ink language as the five monk plates. Compact mode for the sit UI.
   ========================================================================= */
function ModuleFigureFrame({
  id,
  label,
  hint,
  className = 'w-full',
  compact = false,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  className?: string;
  compact?: boolean;
  children: React.ReactNode;
}) {
  const [replayKey, setReplayKey] = useState(0);
  return (
    <div
      id={id}
      className={`relative border border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0D] ${
        compact ? 'p-2 space-y-1.5' : 'p-3 sm:p-4 space-y-3'
      } transition-colors ${className}`}
    >
      {!compact && (
        <div className="flex items-center justify-between pb-2.5 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-zinc-400 dark:bg-zinc-500" />
            <span className="font-medium tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
              {label}
            </span>
            <span className="text-zinc-500 hidden sm:inline">{hint}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setReplayKey((k) => k + 1);
            }}
            className="px-2 py-0.5 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[9px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1 transition-colors cursor-pointer"
            title="Re-ink"
          >
            <RotateCw className="w-2.5 h-2.5" />
            <span>RE-INK</span>
          </button>
        </div>
      )}
      <div
        className={`w-full aspect-[16/9] flex items-center justify-center relative overflow-hidden bg-[#FDFDFD] dark:bg-[#070709] border border-black/5 dark:border-white/5 ${
          compact ? 'max-h-[180px]' : 'max-h-[220px]'
        }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
        <svg
          key={replayKey}
          viewBox="0 0 460 220"
          className="w-full h-full stroke-black dark:stroke-white fill-none text-black dark:text-white select-none"
          style={{ strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }}
        >
          {children}
        </svg>
      </div>
    </div>
  );
}

function inkOrStatic(reduceMotion?: boolean) {
  if (reduceMotion) {
    return { initial: false as const, animate: { pathLength: 1, opacity: 0.9 } };
  }
  return {
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 0.95 },
  };
}

/** Breath sit — seated figure; belly/chest rise with the pacer. */
export function CartoonBreathSit({
  className = 'w-full',
  id = 'ink-module-breath',
  reduceMotion = false,
  breathingPhase = 'inhale',
  phaseDurationMs,
  compact = false,
  stepId,
}: AnimationProps) {
  const expanding = breathingPhase === 'inhale' || breathingPhase === 'hold';
  const bellyScale = reduceMotion ? 1 : expanding ? 1.14 : 0.90;
  const chestScale = reduceMotion ? 1 : expanding ? 1.07 : 0.95;
  const phaseSec =
    (phaseDurationMs ?? (breathingPhase === 'hold' || breathingPhase === 'rest' ? 1500 : 3800)) / 1000;
  // Light pose hints: early sit → abdomen note → open field
  const pose: 'sit' | 'abdomen' | 'open' =
    stepId && /step-1-([89]|10)/.test(stepId)
      ? 'open'
      : stepId && /step-1-[4-7]/.test(stepId)
        ? 'abdomen'
        : 'sit';

  const draw = inkOrStatic(reduceMotion);

  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Breath"
      hint="| Seat · Belly · Field"
    >
      <motion.path
        d="M 40 190 L 420 190"
        {...(reduceMotion
          ? { initial: false, animate: { pathLength: 1, opacity: 0.22 } }
          : { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 0.22 } })}
        transition={{ duration: reduceMotion ? 0 : 1.1, ease: 'easeOut' }}
        strokeDasharray="4 4"
      />
      <motion.path
        d="M 175 190 C 195 182, 265 182, 285 190"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.12 }}
        style={{ strokeWidth: 2 }}
      />
      {/* Robe / seat */}
      <motion.path
        d="M 278 188 C 270 158, 262 132, 252 108 C 246 90, 248 78, 236 68 C 226 60, 214 62, 208 74 C 200 92, 188 122, 178 150 C 170 170, 168 184, 172 190 Z"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.28 }}
        style={{ strokeWidth: 1.7 }}
      />
      <motion.circle
        cx="224"
        cy="58"
        r="14"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.45 }}
      />
      {/* Hands */}
      <motion.path
        d="M 210 148 C 220 142, 236 142, 246 148"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.55 }}
      />
      {/* Chest oval */}
      <motion.ellipse
        cx="224"
        cy="108"
        rx="22"
        ry="14"
        animate={{ scaleX: chestScale, scaleY: chestScale, opacity: pose === 'open' ? 0.35 : 0.55 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: phaseSec, ease: [0.37, 0, 0.63, 1] }
        }
        style={{ transformOrigin: '224px 108px' }}
      />
      {/* Belly oval — primary pacer link */}
      <motion.ellipse
        cx="224"
        cy={pose === 'abdomen' ? 138 : 142}
        rx="26"
        ry="18"
        animate={{
          scaleX: bellyScale,
          scaleY: bellyScale,
          opacity: pose === 'sit' ? 0.45 : 0.75,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: phaseSec, ease: [0.37, 0, 0.63, 1] }
        }
        style={{ transformOrigin: '224px 142px', strokeWidth: 1.6 }}
      />
      {pose === 'open' && (
        <motion.circle
          cx="224"
          cy="120"
          r="70"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={
            reduceMotion
              ? { pathLength: 1, opacity: 0.28 }
              : { pathLength: 1, opacity: [0.15, 0.32, 0.15] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 5.5, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
          }
        />
      )}
    </ModuleFigureFrame>
  );
}

/** Mind sit — thought-cloud appears and fades. */
export function CartoonMindCloud({
  className = 'w-full',
  id = 'ink-module-mind',
  reduceMotion = false,
  compact = false,
  breathingPhase = 'inhale',
  phaseDurationMs,
}: AnimationProps) {
  const draw = inkOrStatic(reduceMotion);
  const cloudDissolving = breathingPhase === 'exhale' || breathingPhase === 'rest';
  const cycleSec = (phaseDurationMs ?? 4000) / 1000;
  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Mind"
      hint="| Thought · Fade"
    >
      <motion.path
        d="M 40 190 L 420 190"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 1.0 }}
        strokeDasharray="4 4"
      />
      <motion.path
        d="M 190 190 C 205 184, 255 184, 270 190"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.1 }}
        style={{ strokeWidth: 2 }}
      />
      <motion.path
        d="M 262 188 C 256 160, 250 138, 242 118 C 236 102, 238 90, 228 82 C 220 76, 210 78, 206 88 C 200 104, 192 128, 184 152 C 178 168, 176 182, 180 188 Z"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.25 }}
        style={{ strokeWidth: 1.6 }}
      />
      <motion.circle
        cx="220"
        cy="72"
        r="12"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.4 }}
      />
      {/* Thought cloud cluster */}
      {[
        { cx: 320, cy: 70, rx: 28, ry: 16, delay: 0.5 },
        { cx: 348, cy: 58, rx: 18, ry: 12, delay: 0.65 },
        { cx: 300, cy: 55, rx: 14, ry: 10, delay: 0.8 },
      ].map((c) => (
        <motion.ellipse
          key={`${c.cx}-${c.cy}`}
          cx={c.cx}
          cy={c.cy}
          rx={c.rx}
          ry={c.ry}
          initial={reduceMotion ? false : { opacity: 0, pathLength: 0 }}
          animate={
            reduceMotion
              ? { opacity: 0.45, pathLength: 1 }
              : { opacity: cloudDissolving ? [0.4, 0.15] : [0.15, 0.6], pathLength: 1 }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: cycleSec,
                  delay: c.delay * 0.3,
                  ease: [0.37, 0, 0.63, 1],
                }
          }
        />
      ))}
      {/* Soft link from head to cloud */}
      <motion.path
        d="M 232 70 Q 270 50, 300 58"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={
          reduceMotion
            ? { pathLength: 1, opacity: 0.3 }
            : { pathLength: 1, opacity: [0.15, 0.4, 0.15] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 4.2, delay: 0.6, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
        }
        strokeDasharray="3 4"
      />
    </ModuleFigureFrame>
  );
}

/** History / lineage — two quiet lamps (Zen · Myanmar). */
export function CartoonHistoryLamps({
  className = 'w-full',
  id = 'ink-module-history',
  reduceMotion = false,
  compact = false,
}: AnimationProps) {
  const draw = inkOrStatic(reduceMotion);
  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Lineage"
      hint="| Two lamps"
    >
      <motion.path
        d="M 40 190 L 420 190"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 1.0 }}
        strokeDasharray="4 4"
      />
      {/* Left lamp — Zen */}
      <motion.path
        d="M 130 190 L 130 120"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.15 }}
        style={{ strokeWidth: 1.5 }}
      />
      <motion.path
        d="M 112 120 C 112 100, 148 100, 148 120 Z"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.3 }}
      />
      <motion.path
        d="M 122 100 Q 130 78, 138 100"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.45 }}
      />
      <motion.circle
        cx="130"
        cy="88"
        r="6"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={
          reduceMotion
            ? { opacity: 0.55 }
            : { opacity: [0.35, 0.75, 0.35] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 3.8, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
        }
        className="fill-black/25 dark:fill-white/25"
      />
      {/* Right lamp — Myanmar */}
      <motion.path
        d="M 330 190 L 330 120"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.2 }}
        style={{ strokeWidth: 1.5 }}
      />
      <motion.path
        d="M 312 120 C 312 100, 348 100, 348 120 Z"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.35 }}
      />
      <motion.path
        d="M 322 100 Q 330 78, 338 100"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.5 }}
      />
      <motion.circle
        cx="330"
        cy="88"
        r="6"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={
          reduceMotion
            ? { opacity: 0.55 }
            : { opacity: [0.35, 0.75, 0.35] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 3.8, delay: 0.4, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
        }
        className="fill-black/25 dark:fill-white/25"
      />
      {/* Quiet bridge between lamps */}
      <motion.path
        d="M 150 150 Q 230 130, 310 150"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.35 }}
        transition={{ duration: reduceMotion ? 0 : 1.8, delay: reduceMotion ? 0 : 0.55 }}
        strokeDasharray="3 5"
      />
      {/* Two simple seated marks under each lamp */}
      <motion.path
        d="M 118 188 C 122 170, 138 170, 142 188"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.6 }}
      />
      <motion.path
        d="M 318 188 C 322 170, 338 170, 342 188"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.7 }}
      />
    </ModuleFigureFrame>
  );
}

export function CartoonBodyScan({
  className = 'w-full',
  id = 'ink-module-body',
  reduceMotion = false,
  compact = false,
  stepId,
}: AnimationProps) {
  const draw = inkOrStatic(reduceMotion);
  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Body"
      hint="| Seat · Scan · Field"
    >
      <motion.path
        d="M 40 190 L 420 190"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.22 }}
        transition={{ duration: reduceMotion ? 0 : 1.1, ease: 'easeOut' }}
        strokeDasharray="4 4"
      />
      <motion.path
        d="M 175 190 C 195 182, 265 182, 285 190"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.15 }}
        style={{ strokeWidth: 2 }}
      />
      <motion.path
        d="M 278 188 C 270 158, 262 132, 252 108 C 246 90, 248 78, 236 68 C 226 60, 214 62, 208 74 C 200 92, 188 122, 178 150 C 170 170, 168 184, 172 190 Z"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.3 }}
        style={{ strokeWidth: 1.7 }}
      />
      <motion.circle
        cx="224"
        cy="58"
        r="14"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.5 }}
      />
      <motion.path
        d="M 210 128 C 220 122, 236 122, 246 128"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.6 }}
      />
      {/* Vertical scan axis */}
      <motion.path
        d="M 224 48 L 224 178"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 1.4, delay: reduceMotion ? 0 : 0.5 }}
        strokeDasharray="2 4"
      />
      {[58, 90, 120, 150].map((y, i) => {
        const isHighlight =
          (i === 0 && stepId === 'step-4-4') ||
          ((i === 1 || i === 2) && stepId === 'step-4-5') ||
          (i === 2 && stepId === 'step-4-6') ||
          (i === 3 && stepId === 'step-4-7') ||
          (stepId === 'step-4-8' || stepId === 'step-4-10');

        return (
          <motion.circle
            key={y}
            cx="224"
            cy={y}
            r={6 + i * 2}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
            animate={
              reduceMotion
                ? { opacity: isHighlight ? 0.6 : 0.25, scale: 1 }
                : {
                    opacity: isHighlight ? [0.4, 0.85, 0.4] : [0.12, 0.4, 0.12],
                    scale: isHighlight ? [0.95, 1.15, 0.95] : [0.9, 1.04, 0.9],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 2.8,
                    delay: 0.4 + i * 0.2,
                    repeat: Infinity,
                    ease: [0.4, 0, 0.2, 1],
                  }
            }
          />
        );
      })}
    </ModuleFigureFrame>
  );
}

export function CartoonMettaRadiance({
  className = 'w-full',
  id = 'ink-module-metta',
  reduceMotion = false,
  compact = false,
}: AnimationProps) {
  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Mettā"
      hint="| Circles of friendliness"
    >
      {/* Quiet seated mark at center */}
      <motion.path
        d="M 215 150 C 220 138, 240 138, 245 150"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: reduceMotion ? 0 : 1.2, delay: reduceMotion ? 0 : 0.1 }}
      />
      <motion.circle
        cx="230"
        cy="112"
        r="10"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: reduceMotion ? 0 : 0.8 }}
        className="fill-black/20 dark:fill-white/20"
      />
      {[28, 52, 78, 108].map((r, i) => (
        <motion.circle
          key={r}
          cx="230"
          cy="112"
          r={r}
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 - i * 0.08 }}
          transition={{
            duration: reduceMotion ? 0 : 2.0,
            delay: reduceMotion ? 0 : 0.2 + i * 0.18,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      ))}
      <motion.circle
        cx="230"
        cy="112"
        r="96"
        initial={reduceMotion ? false : { scale: 0.86, opacity: 0.15 }}
        animate={
          reduceMotion
            ? { scale: 1, opacity: 0.2 }
            : { scale: [0.92, 1.04, 0.92], opacity: [0.12, 0.28, 0.12] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 5.5, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
        }
        style={{ transformOrigin: '230px 112px' }}
      />
    </ModuleFigureFrame>
  );
}

export function CartoonHearingField({
  className = 'w-full',
  id = 'ink-module-sound',
  reduceMotion = false,
  compact = false,
}: AnimationProps) {
  const draw = inkOrStatic(reduceMotion);
  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Hearing"
      hint="| Concentric listening"
    >
      <motion.path
        d="M 70 112 L 150 112"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.35 }}
        transition={{ duration: reduceMotion ? 0 : 1.2, delay: reduceMotion ? 0 : 0.2 }}
        strokeDasharray="3 4"
      />
      <motion.path
        d="M 132 78 C 118 92, 118 132, 132 146"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.15 }}
        style={{ strokeWidth: 1.8 }}
      />
      <motion.path
        d="M 148 62 C 122 84, 122 140, 148 162"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.3 }}
      />
      {[40, 70, 100, 130].map((r, i) => (
        <motion.circle
          key={r}
          cx="230"
          cy="112"
          r={r}
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={
            reduceMotion
              ? { pathLength: 1, opacity: 0.45 - i * 0.07 }
              : {
                  pathLength: 1,
                  opacity: [0.2, 0.5 - i * 0.08, 0.2],
                }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 3.6,
                  delay: 0.25 + i * 0.16,
                  repeat: Infinity,
                  ease: [0.4, 0, 0.2, 1],
                }
          }
        />
      ))}
      <motion.circle
        cx="230"
        cy="112"
        r="4"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={
          reduceMotion
            ? { opacity: 0.7 }
            : { opacity: [0.4, 0.9, 0.4] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 3.6, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }
        }
        className="fill-black/30 dark:fill-white/30"
      />
    </ModuleFigureFrame>
  );
}

/** Walking study — mindful step, shashu posture, lift/move/drop trajectory. */
export function CartoonWalkingStudy({
  className = 'w-full',
  id = 'ink-module-walking',
  reduceMotion = false,
  compact = false,
  breathingPhase = 'inhale',
  phaseDurationMs,
}: AnimationProps) {
  const draw = inkOrStatic(reduceMotion);
  const isExhaling = breathingPhase === 'exhale' || breathingPhase === 'rest';
  const paceSec = (phaseDurationMs ?? 3000) / 1000;

  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Walking"
      hint="| Kinhin · Caṅkama · Six-phase stride"
    >
      {/* 1. Ground Datum Pathway */}
      <motion.path
        d="M 30 185 L 430 185"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 1.2, ease: 'easeOut' }}
        strokeDasharray="4 4"
      />

      {/* Pathway Metric Ticks */}
      {[100, 180, 260, 340].map((x) => (
        <motion.path
          key={x}
          d={`M ${x} 181 L ${x} 189`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        />
      ))}

      {/* 2. Walking Silhouette: Upright Posture with Hands in Shashu */}
      {/* Head */}
      <motion.circle
        cx="210"
        cy="52"
        r="13"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.2 }}
      />

      {/* Robe / Torso in Upright Motion */}
      <motion.path
        d="M 218 65 C 228 78, 230 100, 226 128 C 222 148, 218 166, 216 182"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.3 }}
        style={{ strokeWidth: 1.8 }}
      />
      <motion.path
        d="M 204 65 C 196 82, 192 108, 194 136 C 196 156, 198 172, 196 184"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.35 }}
        style={{ strokeWidth: 1.6 }}
      />

      {/* Shashu Mudrā (Hands Folded Over Sternum) */}
      <motion.path
        d="M 198 100 C 208 94, 218 94, 224 100"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.45 }}
        style={{ strokeWidth: 1.8 }}
      />
      <motion.ellipse
        cx="212"
        cy="104"
        rx="8"
        ry="5"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.5 }}
      />

      {/* 3. Kinetic Trajectory Arc: Lift → Move → Drop */}
      <motion.path
        d="M 200 185 C 215 152, 255 152, 275 185"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: 1,
          opacity: isExhaling ? 0.85 : 0.4,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: paceSec, repeat: Infinity, repeatType: 'reverse', ease: [0.37, 0, 0.63, 1] }
        }
        style={{ strokeWidth: 1.4 }}
        strokeDasharray="3 3"
      />

      {/* Leading Foot Contact Plate */}
      <motion.path
        d="M 265 185 L 285 185"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.6 }}
        style={{ strokeWidth: 2 }}
      />

      {/* Trailing Foot Stability Plate */}
      <motion.path
        d="M 188 185 L 206 185"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.65 }}
        style={{ strokeWidth: 2 }}
      />

      {/* Intention / Phassa Indicator Dots */}
      {[
        { cx: 202, cy: 172, label: 'LIFT' },
        { cx: 238, cy: 154, label: 'MOVE' },
        { cx: 274, cy: 172, label: 'DROP' },
      ].map((pt, i) => (
        <g key={pt.label}>
          <motion.circle
            cx={pt.cx}
            cy={pt.cy}
            r="3"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={
              reduceMotion
                ? { opacity: 0.6 }
                : { opacity: [0.2, 0.8, 0.2] }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 2.4, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="fill-black/30 dark:fill-white/30"
          />
        </g>
      ))}
    </ModuleFigureFrame>
  );
}

/** Emptiness study — ungraspable open ground, dissolving form, radiant Ensō horizon. */
export function CartoonEmptinessStudy({
  className = 'w-full',
  id = 'ink-module-emptiness',
  reduceMotion = false,
  compact = false,
  breathingPhase = 'inhale',
  phaseDurationMs,
}: AnimationProps) {
  const draw = inkOrStatic(reduceMotion);
  const isExpanding = breathingPhase === 'inhale' || breathingPhase === 'hold';
  const paceSec = (phaseDurationMs ?? 4000) / 1000;

  return (
    <ModuleFigureFrame
      id={id}
      className={className}
      compact={compact}
      label="Fig. · Emptiness"
      hint="| Śūnyatā · Suññatā · Luminous Openness"
    >
      {/* 1. Ground Datum Line */}
      <motion.path
        d="M 60 185 L 400 185"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 1.2, ease: 'easeOut' }}
        strokeDasharray="4 4"
      />

      {/* 2. Concentric Radiating Open Horizons (Boundless Space) */}
      {[50, 85, 120].map((r, i) => (
        <motion.circle
          key={r}
          cx="230"
          cy="115"
          r={r}
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={
            reduceMotion
              ? { pathLength: 1, opacity: 0.35 - i * 0.08 }
              : {
                  pathLength: 1,
                  opacity: isExpanding ? 0.45 - i * 0.08 : 0.2 - i * 0.04,
                  scale: isExpanding ? 1.04 : 0.96,
                }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: paceSec,
                  delay: i * 0.15,
                  ease: [0.37, 0, 0.63, 1],
                }
          }
          style={{ strokeWidth: 1, strokeDasharray: i === 1 ? '6 4' : '3 3', transformOrigin: '230px 115px' }}
        />
      ))}

      {/* 3. Seated Transparent Silhouette (Form Dissolving into Emptiness) */}
      {/* Lotus Base */}
      <motion.path
        d="M 180 185 C 200 178, 260 178, 280 185"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.15 }}
        style={{ strokeWidth: 1.6 }}
      />

      {/* Torso Outline */}
      <motion.path
        d="M 272 184 C 265 158, 258 136, 250 114 C 244 98, 246 88, 238 78 C 230 70, 222 72, 218 82 C 212 98, 204 124, 196 148 C 190 166, 188 178, 192 184"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.3 }}
        style={{ strokeWidth: 1.4 }}
        strokeDasharray="5 3"
      />

      {/* Head Outline (Clear Sky) */}
      <motion.circle
        cx="228"
        cy="66"
        r="13"
        {...draw}
        transition={{ ...inkDrawTransition, delay: reduceMotion ? 0 : 0.45 }}
        style={{ strokeWidth: 1.4 }}
      />

      {/* Central Luminous Dot: Unconditioned Stillness */}
      <motion.circle
        cx="228"
        cy="115"
        r="3.5"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={
          reduceMotion
            ? { opacity: 0.8 }
            : { opacity: [0.4, 0.95, 0.4] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className="fill-black/40 dark:fill-white/40"
      />

      {/* Dynamic Floating Radiance Particles */}
      {[
        { cx: 160, cy: 80 },
        { cx: 300, cy: 80 },
        { cx: 140, cy: 130 },
        { cx: 320, cy: 130 },
      ].map((pt, i) => (
        <motion.circle
          key={i}
          cx={pt.cx}
          cy={pt.cy}
          r="1.5"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={
            reduceMotion
              ? { opacity: 0.4 }
              : { opacity: [0.1, 0.6, 0.1] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 3.6, delay: i * 0.5, repeat: Infinity, ease: 'easeInOut' }
          }
          className="fill-black/30 dark:fill-white/30"
        />
      ))}
    </ModuleFigureFrame>
  );
}

/** Single helper for practice start, practice after Start, and study module cards. */
export function PracticeSitCartoon({
  moduleId,
  breathingPhase = 'inhale',
  breathingPace,
  phaseDurationMs,
  reduceMotion = false,
  compact = false,
  stepId,
  className = 'w-full',
}: {
  moduleId: string;
  breathingPhase?: 'inhale' | 'hold' | 'exhale' | 'rest';
  breathingPace?: BreathingPace;
  phaseDurationMs?: number;
  reduceMotion?: boolean;
  compact?: boolean;
  stepId?: string;
  className?: string;
}) {
  const shared = { className, reduceMotion, compact, breathingPhase, breathingPace, phaseDurationMs, stepId };
  switch (moduleId) {
    case 'module-breath':
      return <CartoonBreathSit {...shared} />;
    case 'module-mind':
      return <CartoonMindCloud {...shared} />;
    case 'module-history':
      return <CartoonHistoryLamps {...shared} />;
    case 'module-body':
      return <CartoonBodyScan {...shared} />;
    case 'module-metta':
      return <CartoonMettaRadiance {...shared} />;
    case 'module-sound':
      return <CartoonHearingField {...shared} />;
    case 'module-walking':
      return <CartoonWalkingStudy {...shared} />;
    case 'module-emptiness':
      return <CartoonEmptinessStudy {...shared} />;
    default:
      return <CartoonBreathSit {...shared} />;
  }
}

/* =========================================================================
   COMPATIBILITY ALIASES FOR BLUEPRINT MODE & ZEN/THERAVADA SECTIONS
   ========================================================================= */
export const ZenSettlingAnimation = CartoonSettlingMonk;
export const ZenObservingAnimation = CartoonObservingMonk;
export const ZenBeingAnimation = CartoonSamadhiMonk;
export const TheravadaConcentrationAnimation = CartoonSamadhiMonk;
export const TheravadaDeconstructionAnimation = CartoonDissolutionMonk;
export const TheravadaInsightAnimation = CartoonAwakeningMonk;

/* =========================================================================
   Interactive stage guide — quiet studio voice
   ========================================================================= */
interface InteractiveCartoonStudioProps {
  currentStage?: number;
  tradition?: 'zen' | 'theravada';
  onPlayChime?: (type: string) => void;
  className?: string;
}

export function InteractiveCartoonStudio({
  currentStage = 1,
  tradition = 'zen',
  onPlayChime,
  className = '',
}: InteractiveCartoonStudioProps) {
  const [selectedPose, setSelectedPose] = useState<number>(currentStage);
  const [message, setMessage] = useState<string>(
    'Stage 1 — Settle. Follow the gentle rise of the belly.'
  );

  const handleStageSelect = (stage: number) => {
    setSelectedPose(stage);
    if (stage === 1) {
      setMessage('Stage 1 — Settle. Restless thoughts soften with the breath.');
      onPlayChime?.('bowl-432');
    } else if (stage === 2) {
      setMessage('Stage 2 — Watch. Sensations and thoughts rise and fade like ink in water.');
      onPlayChime?.('kyeezee');
    } else if (stage === 3) {
      setMessage('Stage 3 — Stillness. Posture steady; attention gathers without strain.');
      onPlayChime?.('bowl-432');
    } else if (stage === 4) {
      setMessage('Stage 4 — Soften. Form feels less solid — change is easier to see.');
      onPlayChime?.('chime-high');
    } else {
      setMessage('Stage 5 — Return. Open hands; ordinary life again.');
      onPlayChime?.('gong');
    }
  };

  // tradition reserved for future filter parity with Study
  void tradition;

  return (
    <div
      className={`p-4 sm:p-5 bg-white dark:bg-[#070709] border border-black/10 dark:border-white/10 space-y-4 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-black/10 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-black text-white dark:bg-white dark:text-black font-mono font-bold text-xs flex items-center justify-center">
            0{selectedPose}
          </div>
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-black dark:text-white flex items-center gap-2">
              <span>Ink stages</span>
              <span className="text-[9px] font-normal px-1.5 py-0.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400">
                Five stages
              </span>
            </h4>
            <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
              Quiet linework for the practice timeline
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 font-mono text-[10px]">
          {[1, 2, 3, 4, 5].map((st) => (
            <button
              key={st}
              onClick={() => handleStageSelect(st)}
              className={`px-2.5 py-1.5 flex items-center gap-1 border transition-all cursor-pointer ${
                selectedPose === st
                  ? 'bg-black text-white dark:bg-white dark:text-black font-bold border-black dark:border-white shadow-xs'
                  : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:border-black/30'
              }`}
            >
              <span>STAGE</span>
              <span>0{st}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        {selectedPose === 1 && (
          <CartoonSettlingMonk onInteract={() => onPlayChime?.('pop-thought')} />
        )}
        {selectedPose === 2 && (
          <CartoonObservingMonk onInteract={() => onPlayChime?.('kyeezee')} />
        )}
        {selectedPose === 3 && (
          <CartoonSamadhiMonk onInteract={() => onPlayChime?.('bowl-432')} />
        )}
        {selectedPose === 4 && (
          <CartoonDissolutionMonk onInteract={() => onPlayChime?.('chime-high')} />
        )}
        {selectedPose === 5 && (
          <CartoonAwakeningMonk onInteract={() => onPlayChime?.('gong')} />
        )}
      </div>

      <div className="p-3 bg-zinc-50 dark:bg-[#0A0A0D] border border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span className="text-[11px] leading-relaxed">{message}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-[10px]">
          <button
            onClick={() => onPlayChime?.('bowl-432')}
            className="px-2.5 py-1 bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 hover:border-black dark:hover:border-white flex items-center gap-1.5 uppercase transition-colors cursor-pointer text-zinc-800 dark:text-zinc-200"
          >
            <Bell className="w-3 h-3 text-amber-500" />
            <span>CHIME</span>
          </button>
          <button
            onClick={() => handleStageSelect(selectedPose >= 5 ? 1 : selectedPose + 1)}
            className="px-3 py-1 bg-black text-white dark:bg-white dark:text-black font-semibold uppercase hover:opacity-90 transition-opacity cursor-pointer"
          >
            NEXT →
          </button>
        </div>
      </div>
    </div>
  );
}

export const ProgressionAnimations = {
  CartoonSettlingMonk,
  CartoonObservingMonk,
  CartoonSamadhiMonk,
  CartoonDissolutionMonk,
  CartoonAwakeningMonk,
  ZenSettlingAnimation,
  ZenObservingAnimation,
  ZenBeingAnimation,
  TheravadaConcentrationAnimation,
  TheravadaDeconstructionAnimation,
  TheravadaInsightAnimation,
  InteractiveCartoonStudio,
  CartoonBreathSit,
  CartoonMindCloud,
  CartoonHistoryLamps,
  CartoonBodyScan,
  CartoonMettaRadiance,
  CartoonHearingField,
  PracticeSitCartoon,
};

export default ProgressionAnimations;
