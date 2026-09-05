'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { SoundscapeMode, VisualizerMode, WeatherTextureType } from '@/lib/audio/types';
import { useTheme } from '@/lib/theme/ThemeContext';
import { FrequencySpectrumView } from './FrequencySpectrumView';
import { BarChart2 } from 'lucide-react';
import { useDocumentHidden } from '@/hooks/useDocumentHidden';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface GenerativeCanvasProps {
  engine: AudioEngine | null;
  mode: SoundscapeMode;
  visualizerMode: VisualizerMode;
  weatherTexture?: WeatherTextureType;
  isPlaying: boolean;
  breathingGuide: boolean;
  breathingPhase: 'inhale' | 'hold' | 'exhale' | 'rest';
  binauralBeatFreq: number;
  showSpectrum?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  angle: number;
  speed: number;
  radius: number;
}

interface Raindrop {
  x: number; // 0..1
  y: number; // 0..1
  speed: number; // vertical fall speed
  length: number; // visual streak length
  depth: number; // 0.2 (distant) to 1.0 (foreground)
  thickness: number;
  alpha: number;
  swayOffset: number;
}

interface SplashRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  depth: number;
}

interface ElectricSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface LightningBranch {
  segments: Array<{ x1: number; y1: number; x2: number; y2: number; width: number }>;
  forks: Array<{ x1: number; y1: number; x2: number; y2: number; width: number }>;
  alpha: number;
}

// Pure Canvas Drawing Routines - Theme-Adaptive

function drawLissajousOrbits(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number,
  energy: number,
  currentMode: SoundscapeMode,
  beatFreq: number,
  isDark: boolean
) {
  const numCurves = currentMode === 'sleep' ? 3 : 5;
  const baseRadius = size * (currentMode === 'sleep' ? 0.26 : 0.32);
  const speedMultiplier = currentMode === 'focus' ? 1.3 : currentMode === 'sleep' ? 0.5 : 0.9;
  const freqA = currentMode === 'focus' ? 3 : currentMode === 'flow' ? 4 : 2;
  const freqB = currentMode === 'focus' ? 2 : currentMode === 'flow' ? 3 : 1;

  for (let c = 0; c < numCurves; c++) {
    const curveOffset = (c / numCurves) * Math.PI * 2;
    const curvePhase = t * speedMultiplier + curveOffset;
    const radius = baseRadius * (0.6 + c * 0.15 + energy * 0.25);

    ctx.beginPath();
    const points = 240;
    for (let i = 0; i <= points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const waveMod = Math.sin(angle * (freqA + 2) + curvePhase) * (energy * 25);
      const beatWobble = Math.cos(angle * 5 + t * (beatFreq * 0.2)) * (currentMode === 'focus' ? 6 : 3);

      const x = cx + Math.sin(angle * freqA + curvePhase) * (radius + waveMod + beatWobble);
      const y = cy + Math.cos(angle * freqB + curvePhase * 0.8) * (radius * 0.85 + waveMod - beatWobble);

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.closePath();
    const alpha = 0.15 + (1 - c / numCurves) * (0.35 + energy * 0.4);
    ctx.strokeStyle = isDark ? `rgba(255, 255, 255, ${alpha})` : `rgba(10, 10, 10, ${alpha * 1.1})`;
    ctx.lineWidth = c === 0 ? (isDark ? 1.8 : 2.0) : 1.0;
    ctx.stroke();

    // Orbiting vertex nodes
    const nodeAngle = curvePhase * 1.5;
    const nx = cx + Math.sin(nodeAngle * freqA + curvePhase) * radius;
    const ny = cy + Math.cos(nodeAngle * freqB + curvePhase * 0.8) * (radius * 0.85);

    ctx.beginPath();
    ctx.arc(nx, ny, 2.5 + energy * 3, 0, Math.PI * 2);
    ctx.fillStyle = isDark ? `rgba(255, 255, 255, ${alpha * 1.4})` : `rgba(10, 10, 10, ${alpha * 1.5})`;
    ctx.fill();
  }
}

function drawHarmonicRings(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number,
  energy: number,
  currentMode: SoundscapeMode,
  isDark: boolean
) {
  const numRings = currentMode === 'sleep' ? 6 : 9;
  const maxRadius = size * 0.42;

  for (let r = 1; r <= numRings; r++) {
    const ringFraction = r / numRings;
    const baseR = maxRadius * ringFraction;
    const ringTime = t * (currentMode === 'focus' ? 1.2 : 0.7) - r * 0.25;

    ctx.beginPath();
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const theta = (i / steps) * Math.PI * 2;
      const harmonic = Math.sin(theta * (r % 3 === 0 ? 6 : 4) + ringTime) * (energy * 18 * ringFraction);
      const radius = baseR + harmonic + Math.sin(t * 1.5 + r) * 4;

      const x = cx + Math.cos(theta) * radius;
      const y = cy + Math.sin(theta) * radius;

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();

    const alpha = (1 - ringFraction * 0.6) * (0.12 + energy * 0.35);
    ctx.strokeStyle = isDark ? `rgba(255, 255, 255, ${alpha})` : `rgba(10, 10, 10, ${alpha * 1.1})`;
    ctx.lineWidth = r === 1 ? 2.0 : 1.1;
    ctx.stroke();
  }
}

function drawParticleFlow(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  t: number,
  energy: number,
  currentMode: SoundscapeMode,
  particles: Particle[],
  isDark: boolean
) {
  const speedMult = currentMode === 'focus' ? 1.6 : currentMode === 'sleep' ? 0.4 : 1.0;
  const maxDist = Math.min(w, h) * 0.45;

  particles.forEach(p => {
    p.angle += p.speed * 0.015 * speedMult;
    const r = p.radius * maxDist * (1 + energy * 0.3);

    const targetX = cx + Math.cos(p.angle) * r;
    const targetY = cy + Math.sin(p.angle) * (r * 0.75);

    p.x += (targetX - p.x) * 0.08;
    p.y += (targetY - p.y) * 0.08;

    const alpha = p.baseAlpha * (0.4 + energy * 0.8);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (1 + energy * 0.5), 0, Math.PI * 2);
    ctx.fillStyle = isDark ? `rgba(255, 255, 255, ${alpha})` : `rgba(10, 10, 10, ${alpha * 1.2})`;
    ctx.fill();
  });

  // Connecting filaments
  for (let i = 0; i < particles.length; i += 4) {
    const p1 = particles[i];
    for (let j = i + 1; j < particles.length; j += 6) {
      const p2 = particles[j];
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 70) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        const filamentAlpha = (1 - dist / 70) * (isDark ? 0.15 : 0.2) * (0.5 + energy);
        ctx.strokeStyle = isDark ? `rgba(255, 255, 255, ${filamentAlpha})` : `rgba(10, 10, 10, ${filamentAlpha})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
    }
  }
}

function drawNebulaPulse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  t: number,
  energy: number,
  _currentMode: SoundscapeMode,
  isDark: boolean
) {
  const rings = 5;
  const maxRadius = size * 0.45;

  for (let i = 0; i < rings; i++) {
    const ringPhase = (t * 0.3 + i * (Math.PI * 2 / rings)) % (Math.PI * 2);
    const radius = maxRadius * (ringPhase / (Math.PI * 2));
    const alpha = (1 - radius / maxRadius) * (0.15 + energy * 0.35);

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    if (isDark) {
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.6})`);
      grad.addColorStop(0.7, `rgba(255, 255, 255, ${alpha * 0.15})`);
      grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
    } else {
      grad.addColorStop(0, `rgba(10, 10, 10, ${alpha * 0.6})`);
      grad.addColorStop(0.7, `rgba(10, 10, 10, ${alpha * 0.15})`);
      grad.addColorStop(1, 'rgba(250, 250, 250, 0)');
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = isDark ? `rgba(255, 255, 255, ${alpha * 0.4})` : `rgba(10, 10, 10, ${alpha * 0.4})`;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }
}

function drawBreathingGuideCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  _t: number,
  phase: 'inhale' | 'hold' | 'exhale' | 'rest',
  isDark: boolean
) {
  let scale = 1;
  if (phase === 'inhale') scale = 1.35;
  else if (phase === 'hold') scale = 1.35;
  else if (phase === 'exhale') scale = 0.85;
  else scale = 0.85;

  const baseRadius = size * 0.16 * scale;

  ctx.save();
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.arc(cx, cy, baseRadius, 0, Math.PI * 2);
  ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(10, 10, 10, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  ctx.font = '500 11px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(10, 10, 10, 0.6)';
  ctx.fillText(phase.toUpperCase(), cx, cy + 4);
}

// Procedural Lightning Branch Generator
function generateLightning(width: number, height: number): LightningBranch {
  const startX = width * (0.2 + Math.random() * 0.6);
  const startY = 0;
  const endX = startX + (Math.random() - 0.5) * (width * 0.35);
  const endY = height * (0.35 + Math.random() * 0.25);

  const segments: Array<{ x1: number; y1: number; x2: number; y2: number; width: number }> = [];
  const forks: Array<{ x1: number; y1: number; x2: number; y2: number; width: number }> = [];

  let curX = startX;
  let curY = startY;
  const numSteps = 7 + Math.floor(Math.random() * 5);
  const stepY = (endY - startY) / numSteps;

  for (let s = 0; s < numSteps; s++) {
    const nextY = curY + stepY;
    const nextX = curX + (Math.random() - 0.5) * (width * 0.08);
    const branchWidth = Math.max(1, 2.5 - (s / numSteps) * 1.8);

    segments.push({
      x1: curX,
      y1: curY,
      x2: nextX,
      y2: nextY,
      width: branchWidth,
    });

    // Occasional small side fork
    if (s > 2 && Math.random() > 0.55) {
      const forkEndX = nextX + (Math.random() - 0.5) * (width * 0.12);
      const forkEndY = nextY + stepY * (0.8 + Math.random() * 0.6);
      forks.push({
        x1: nextX,
        y1: nextY,
        x2: forkEndX,
        y2: forkEndY,
        width: branchWidth * 0.5,
      });
    }

    curX = nextX;
    curY = nextY;
  }

  return { segments, forks, alpha: 1.0 };
}

export function GenerativeCanvas({
  engine,
  mode,
  visualizerMode,
  weatherTexture = 'none',
  isPlaying,
  breathingGuide,
  breathingPhase,
  binauralBeatFreq,
  showSpectrum: _showSpectrum = true,
}: GenerativeCanvasProps) {
  const { isDark } = useTheme();
  const tabHidden = useDocumentHidden();
  const reduceMotion = usePrefersReducedMotion();
  const pauseViz = tabHidden || reduceMotion;
  const [isSpectrumOpen, setIsSpectrumOpen] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const freqDataRef = useRef<Uint8Array<ArrayBuffer>>(new Uint8Array(256));
  const timeDataRef = useRef<Uint8Array<ArrayBuffer>>(new Uint8Array(256));

  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const particlesRef = useRef<Particle[]>([]);

  // Weather Texture State Refs
  const raindropsRef = useRef<Raindrop[]>([]);
  const ripplesRef = useRef<SplashRipple[]>([]);
  const sparksRef = useRef<ElectricSpark[]>([]);
  const lightningRef = useRef<LightningBranch | null>(null);
  const flashAlphaRef = useRef<number>(0);
  const nextFlashTimeRef = useRef<number>(4.0); // seconds until next ambient lightning

  // Initialize Particles
  useEffect(() => {
    const count = 120;
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.001,
        vy: (Math.random() - 0.5) * 0.001,
        size: Math.random() * 2 + 0.8,
        alpha: Math.random() * 0.6 + 0.2,
        baseAlpha: Math.random() * 0.5 + 0.2,
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1),
        radius: Math.random() * 0.4 + 0.05,
      });
    }
    particlesRef.current = particles;
  }, []);

  // Initialize Weather Texture Pools
  useEffect(() => {
    // Raindrops (160 layered particles)
    const dropCount = 160;
    const drops: Raindrop[] = [];
    for (let i = 0; i < dropCount; i++) {
      const depth = 0.25 + Math.random() * 0.75; // 0.25 (distant) to 1.0 (foreground)
      drops.push({
        x: Math.random(),
        y: Math.random(),
        speed: 0.012 + depth * 0.024,
        length: 10 + depth * 22,
        depth,
        thickness: 0.6 + depth * 0.9,
        alpha: 0.15 + depth * 0.45,
        swayOffset: Math.random() * Math.PI * 2,
      });
    }
    raindropsRef.current = drops;

    // Pre-allocated Ripples
    ripplesRef.current = [];

    // Electric Sparks for thunder mode (40 particles)
    const sparkCount = 40;
    const sparks: ElectricSpark[] = [];
    for (let i = 0; i < sparkCount; i++) {
      sparks.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0015,
        vy: -(0.0005 + Math.random() * 0.0015),
        size: 0.8 + Math.random() * 1.8,
        alpha: 0.2 + Math.random() * 0.6,
        life: Math.random() * 100,
        maxLife: 80 + Math.random() * 60,
      });
    }
    sparksRef.current = sparks;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;
    let smoothedEnergy = 0.15;
    let lastFlashClock = 0;

    const handleResize = () => {
      if (!container || !canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      mouseRef.current.targetX = (clientX - rect.left) / rect.width;
      mouseRef.current.targetY = (clientY - rect.top) / rect.height;
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove);

    const render = () => {
      time += pauseViz ? 0 : 0.012;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      let currentAudioEnergy = 0;
      if (engine && isPlaying) {
        engine.getAudioData(freqDataRef.current, timeDataRef.current);
        let sum = 0;
        for (let i = 0; i < 64; i++) {
          sum += freqDataRef.current[i];
        }
        currentAudioEnergy = sum / (64 * 255);
      } else {
        currentAudioEnergy = 0.03 + Math.sin(time * 0.8) * 0.015;
      }

      smoothedEnergy += (currentAudioEnergy - smoothedEnergy) * 0.1;

      // Clear Canvas matching active theme
      ctx.fillStyle = isDark ? '#050505' : '#fafafa';
      ctx.fillRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const minDim = Math.min(width, height);
      const mouseOffsetX = (mouseRef.current.x - 0.5) * 60;
      const mouseOffsetY = (mouseRef.current.y - 0.5) * 60;

      // Handle Distant Thunder Flashes if in thunder mode
      const isWeatherActive = weatherTexture !== 'none';
      const isThunderActive = weatherTexture === 'thunder';

      if (isThunderActive) {
        // Flash countdown logic
        if (time - lastFlashClock > nextFlashTimeRef.current) {
          lastFlashClock = time;
          nextFlashTimeRef.current = 4.5 + Math.random() * 6.5; // Next flash in 4.5 - 11s
          flashAlphaRef.current = 0.35 + Math.random() * 0.35;
          lightningRef.current = generateLightning(width, height);
        } else if (isPlaying && currentAudioEnergy > 0.45 && Math.random() > 0.94) {
          // Acoustic transient reactive flash
          flashAlphaRef.current = Math.min(0.65, flashAlphaRef.current + 0.35);
          if (!lightningRef.current) {
            lightningRef.current = generateLightning(width, height);
          }
        }

        // Decay flash intensity
        if (flashAlphaRef.current > 0.005) {
          flashAlphaRef.current *= 0.88;
        } else {
          flashAlphaRef.current = 0;
          lightningRef.current = null;
        }
      } else {
        flashAlphaRef.current = 0;
        lightningRef.current = null;
      }

      // Draw subtle background ambient radial aura
      const auraGradient = ctx.createRadialGradient(
        centerX + mouseOffsetX * 0.5,
        centerY + mouseOffsetY * 0.5,
        0,
        centerX,
        centerY,
        minDim * 0.75
      );
      const auraAlpha = isPlaying ? 0.04 + smoothedEnergy * 0.08 : 0.02;
      if (isDark) {
        auraGradient.addColorStop(0, `rgba(255, 255, 255, ${auraAlpha})`);
        auraGradient.addColorStop(0.6, `rgba(255, 255, 255, ${auraAlpha * 0.2})`);
        auraGradient.addColorStop(1, 'rgba(5, 5, 5, 0)');
      } else {
        auraGradient.addColorStop(0, `rgba(10, 10, 10, ${auraAlpha * 0.8})`);
        auraGradient.addColorStop(0.6, `rgba(10, 10, 10, ${auraAlpha * 0.15})`);
        auraGradient.addColorStop(1, 'rgba(250, 250, 250, 0)');
      }
      ctx.fillStyle = auraGradient;
      ctx.fillRect(0, 0, width, height);

      // Atmospheric Thunder Sheet Lightning Glow (Backdrop)
      if (flashAlphaRef.current > 0.01) {
        const fAlpha = flashAlphaRef.current;
        if (isDark) {
          ctx.fillStyle = `rgba(215, 235, 255, ${fAlpha * 0.22})`;
        } else {
          ctx.fillStyle = `rgba(120, 140, 175, ${fAlpha * 0.18})`;
        }
        ctx.fillRect(0, 0, width, height);

        // Distant Lightning Filament
        if (lightningRef.current) {
          const lgt = lightningRef.current;
          ctx.save();
          ctx.strokeStyle = isDark
            ? `rgba(240, 248, 255, ${fAlpha * 0.85})`
            : `rgba(40, 60, 90, ${fAlpha * 0.8})`;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          // Draw main segments
          lgt.segments.forEach(seg => {
            ctx.beginPath();
            ctx.lineWidth = seg.width;
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.stroke();
          });

          // Draw side forks
          lgt.forks.forEach(fork => {
            ctx.beginPath();
            ctx.lineWidth = fork.width;
            ctx.moveTo(fork.x1, fork.y1);
            ctx.lineTo(fork.x2, fork.y2);
            ctx.stroke();
          });
          ctx.restore();
        }
      }

      // Render Dynamic Weather Texture - Background Layer (Distant Rain Drops: depth <= 0.55)
      const windAngle = ((mouseRef.current.x - 0.5) * 35 * Math.PI) / 180;
      const windDrift = Math.tan(windAngle);

      if (isWeatherActive) {
        const speedBoost = 1 + smoothedEnergy * 0.4;
        const drops = raindropsRef.current;

        drops.forEach(drop => {
          // Update drop position
          drop.y += drop.speed * speedBoost;
          drop.x += (windDrift * drop.speed * 0.6 * speedBoost) / (width / height || 1);

          // Wrap around top or respawn
          if (drop.y > 1.0) {
            // Trigger splash ripple at floor
            if (drop.depth > 0.45 && ripplesRef.current.length < 35 && Math.random() > 0.4) {
              ripplesRef.current.push({
                x: drop.x * width,
                y: height * (0.92 + Math.random() * 0.07),
                radius: 1,
                maxRadius: 6 + drop.depth * 10,
                alpha: 0.35 * drop.alpha,
                depth: drop.depth,
              });
            }
            drop.y = -0.05;
            drop.x = Math.random();
          }
          if (drop.x < -0.1) drop.x = 1.1;
          if (drop.x > 1.1) drop.x = -0.1;

          // Only render background distant drops in this pass
          if (drop.depth <= 0.55) {
            const px = drop.x * width;
            const py = drop.y * height;
            const slantX = windDrift * drop.length;

            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px + slantX, py + drop.length);
            const dropAlpha = drop.alpha * (isDark ? 0.35 : 0.45);
            ctx.strokeStyle = isDark
              ? `rgba(220, 235, 255, ${dropAlpha})`
              : `rgba(50, 65, 80, ${dropAlpha})`;
            ctx.lineWidth = drop.thickness;
            ctx.stroke();
          }
        });
      }

      // Render Primary Visualizer Algorithm
      switch (visualizerMode) {
        case 'lissajous':
          drawLissajousOrbits(
            ctx,
            centerX + mouseOffsetX,
            centerY + mouseOffsetY,
            minDim,
            time,
            smoothedEnergy,
            mode,
            binauralBeatFreq,
            isDark
          );
          break;
        case 'harmonic_rings':
          drawHarmonicRings(
            ctx,
            centerX + mouseOffsetX,
            centerY + mouseOffsetY,
            minDim,
            time,
            smoothedEnergy,
            mode,
            isDark
          );
          break;
        case 'particle_flow':
          drawParticleFlow(
            ctx,
            width,
            height,
            centerX,
            centerY,
            time,
            smoothedEnergy,
            mode,
            particlesRef.current,
            isDark
          );
          break;
        case 'nebula_pulse':
          drawNebulaPulse(
            ctx,
            centerX + mouseOffsetX,
            centerY + mouseOffsetY,
            minDim,
            time,
            smoothedEnergy,
            mode,
            isDark
          );
          break;
      }

      // Render Dynamic Weather Texture - Foreground Layer (Foreground Rain, Splashes, & Ionized Sparks)
      if (isWeatherActive) {
        const drops = raindropsRef.current;

        // Foreground Rain Streaks (depth > 0.55)
        drops.forEach(drop => {
          if (drop.depth > 0.55) {
            const px = drop.x * width;
            const py = drop.y * height;
            const slantX = windDrift * drop.length;

            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px + slantX, py + drop.length);
            const dropAlpha = drop.alpha * (0.6 + smoothedEnergy * 0.4);
            ctx.strokeStyle = isDark
              ? `rgba(220, 238, 255, ${dropAlpha})`
              : `rgba(35, 50, 65, ${dropAlpha * 1.15})`;
            ctx.lineWidth = drop.thickness;
            ctx.stroke();
          }
        });

        // Floor Perspective Splash Ripples
        const ripples = ripplesRef.current;
        for (let r = ripples.length - 1; r >= 0; r--) {
          const rip = ripples[r];
          rip.radius += 0.45;
          rip.alpha *= 0.93;

          if (rip.alpha < 0.01 || rip.radius >= rip.maxRadius) {
            ripples.splice(r, 1);
            continue;
          }

          ctx.beginPath();
          // Flattened ellipse for 3D ground perspective
          ctx.ellipse(rip.x, rip.y, rip.radius, rip.radius * 0.32, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? `rgba(220, 240, 255, ${rip.alpha})`
            : `rgba(40, 55, 70, ${rip.alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }

        // Thunder Mode Ionized Electric Sparks
        if (isThunderActive) {
          const sparks = sparksRef.current;
          sparks.forEach(sp => {
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.life += 1;

            if (sp.life >= sp.maxLife || sp.y < 0.05) {
              sp.x = Math.random();
              sp.y = 0.85 + Math.random() * 0.15;
              sp.life = 0;
            }

            const sparkProgress = sp.life / sp.maxLife;
            const sparkAlpha = Math.sin(sparkProgress * Math.PI) * sp.alpha * (0.5 + smoothedEnergy * 0.8);
            const px = sp.x * width;
            const py = sp.y * height;

            ctx.beginPath();
            ctx.arc(px, py, sp.size * (1 + (flashAlphaRef.current > 0.1 ? 1 : 0)), 0, Math.PI * 2);
            ctx.fillStyle = isDark
              ? `rgba(180, 220, 255, ${sparkAlpha})`
              : `rgba(50, 75, 110, ${sparkAlpha * 1.2})`;
            ctx.fill();
          });
        }
      }

      if (breathingGuide && isPlaying) {
        drawBreathingGuideCircle(ctx, centerX, centerY, minDim, time, breathingPhase, isDark);
      }

      if (!pauseViz) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
    };
  }, [
    engine,
    mode,
    visualizerMode,
    weatherTexture,
    isPlaying,
    breathingGuide,
    breathingPhase,
    binauralBeatFreq,
    isDark,
    pauseViz,
  ]);

  const { t } = useLanguage();

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[380px] flex items-center justify-center select-none overflow-hidden bg-[#fafafa] dark:bg-[#050505] transition-colors duration-300"
    >
      <canvas ref={canvasRef} role="img" aria-label="Aura soundscape visualizer" className="block w-full h-full pointer-events-none" />

      {isSpectrumOpen ? (
        <div className="fixed bottom-24 md:bottom-28 right-4 z-40 pointer-events-auto w-72 sm:w-96 md:w-[440px] max-w-[calc(100vw-2rem)]">
          <FrequencySpectrumView
            engine={engine}
            isPlaying={isPlaying}
            mode={mode}
            isDark={isDark}
            defaultExpanded={false}
            onClose={() => setIsSpectrumOpen(false)}
          />
        </div>
      ) : (
        <button
          onClick={() => setIsSpectrumOpen(true)}
          title={t.chrome.spectrum}
          className="fixed bottom-24 md:bottom-28 right-4 z-40 pointer-events-auto px-2.5 py-1 bg-white/95 dark:bg-[#070709]/95 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-black/15 dark:border-white/15 text-xs text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5 shadow-md transition-colors"
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span>{t.chrome.spectrum}</span>
        </button>
      )}
    </div>
  );
}
