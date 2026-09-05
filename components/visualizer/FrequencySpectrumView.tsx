'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { SoundscapeMode } from '@/lib/audio/types';
import { Activity, BarChart2, ChevronDown, ChevronUp, Layers, X } from 'lucide-react';
import { useDocumentHidden } from '@/hooks/useDocumentHidden';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface FrequencySpectrumViewProps {
  engine: AudioEngine | null;
  isPlaying: boolean;
  mode: SoundscapeMode;
  isDark?: boolean;
  className?: string;
  defaultExpanded?: boolean;
  onClose?: () => void;
}

interface FrequencyMarker {
  freq: number;
  label: string;
  subLabel?: string;
  isSubBassAnchor?: boolean;
}

const FREQ_MARKERS: FrequencyMarker[] = [
  { freq: 20, label: '20 Hz' },
  { freq: 43.65, label: '44 Hz' },
  { freq: 55.0, label: '55 Hz' },
  { freq: 100, label: '100 Hz' },
  { freq: 250, label: '250 Hz' },
  { freq: 1000, label: '1 kHz' },
  { freq: 4000, label: '4 kHz' },
  { freq: 10000, label: '10 kHz' },
];

export function FrequencySpectrumView({
  engine,
  isPlaying,
  mode,
  isDark = true,
  className = '',
  defaultExpanded = false,
  onClose,
}: FrequencySpectrumViewProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tabHidden = useDocumentHidden();
  const reduceMotion = usePrefersReducedMotion();
  const pauseViz = tabHidden || reduceMotion;
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);
  const [peakFreq, setPeakFreq] = useState<number>(mode === 'abyss' ? 43.6 : 180);
  const [subBassDb, setSubBassDb] = useState<number>(-48);
  const [spectralFlux, setSpectralFlux] = useState<number>(0);

  // Peak hold buffer for phosphor decay effect
  const peakHoldRef = useRef<Float32Array | null>(null);
  const prevFreqRef = useRef<Uint8Array | null>(null);

  // Frequency mapping constants (Logarithmic 20Hz - 20,000Hz)
  const minFreq = 16;
  const maxFreq = 16000;
  const logMin = Math.log10(minFreq);
  const logMax = Math.log10(maxFreq);
  const logRange = logMax - logMin;

  const getXForFreq = useCallback(
    (freq: number, width: number): number => {
      const clamped = Math.max(minFreq, Math.min(maxFreq, freq));
      const normalized = (Math.log10(clamped) - logMin) / logRange;
      return normalized * width;
    },
    [logMin, logRange]
  );

  const getFreqForX = useCallback(
    (x: number, width: number): number => {
      const normalized = Math.max(0, Math.min(1, x / width));
      return Math.pow(10, logMin + normalized * logRange);
    },
    [logMin, logRange]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const handleResize = () => {
      if (!container || !canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      if (width <= 0 || height <= 0) return;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    // Data buffers
    const numBins = 256;
    const freqData = new Uint8Array(numBins);
    if (!peakHoldRef.current || peakHoldRef.current.length !== numBins) {
      peakHoldRef.current = new Float32Array(numBins);
    }
    if (!prevFreqRef.current || prevFreqRef.current.length !== numBins) {
      prevFreqRef.current = new Uint8Array(numBins);
    }

    let frameCount = 0;

    const render = () => {
      if (!pauseViz) {
        animationFrameId = requestAnimationFrame(render);
      }
      frameCount++;

      if (width <= 0 || height <= 0) return;

      const analyser = engine?.getAnalyser();
      const sampleRate = engine?.getSampleRate() || 44100;
      const binWidthHz = (sampleRate / 2) / numBins;

      let maxBinVal = 0;
      let maxBinIdx = 0;
      let subBassSum = 0;
      let subBassCount = 0;
      let fluxSum = 0;

      if (analyser && isPlaying) {
        analyser.getByteFrequencyData(freqData);

        for (let i = 0; i < numBins; i++) {
          const val = freqData[i];
          const binFreq = i * binWidthHz;

          // Track peak
          if (val > maxBinVal) {
            maxBinVal = val;
            maxBinIdx = i;
          }

          // Sub-bass energy (20Hz to 120Hz)
          if (binFreq >= 20 && binFreq <= 120) {
            subBassSum += val;
            subBassCount++;
          }

          // Spectral flux calculation (rate of spectral change)
          if (prevFreqRef.current) {
            const diff = Math.max(0, val - prevFreqRef.current[i]);
            fluxSum += diff;
            prevFreqRef.current[i] = val;
          }
        }
      } else {
        // Subtle simulated idle noise floor
        const idleTime = frameCount * 0.03;
        for (let i = 0; i < numBins; i++) {
          const binFreq = i * binWidthHz;
          let sim = Math.sin(idleTime + i * 0.1) * 3 + 2;
          if (mode === 'abyss' && binFreq < 120) {
            sim += Math.sin(idleTime * 0.5 + i * 0.4) * 8 + 8;
          }
          freqData[i] = Math.max(0, Math.min(255, sim));
        }
      }

      // Update telemetry state every 6 frames to keep React renders light
      if (frameCount % 6 === 0) {
        const peakCalculatedFreq = Math.round(maxBinIdx * binWidthHz);
        setPeakFreq(maxBinVal > 15 ? peakCalculatedFreq : (mode === 'abyss' ? 43.6 : 0));

        const avgSubVal = subBassCount > 0 ? subBassSum / subBassCount : 0;
        const subDb = avgSubVal > 0 ? Math.round(20 * Math.log10(avgSubVal / 255)) : -48;
        setSubBassDb(subDb);

        const fluxNormalized = Math.min(100, Math.round((fluxSum / (numBins * 255)) * 1000));
        setSpectralFlux(fluxNormalized);
      }

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Background subtle dark tone with grid
      ctx.fillStyle = isDark ? 'rgba(6, 6, 9, 0.88)' : 'rgba(250, 250, 252, 0.92)';
      ctx.fillRect(0, 0, width, height);

      // Draw dB Reference Grid Lines
      const dbLevels = [0, -12, -24, -36, -48];
      ctx.lineWidth = 0.5;
      ctx.setLineDash([2, 4]);

      dbLevels.forEach((db, idx) => {
        const y = Math.floor((idx / (dbLevels.length - 1)) * (height - 24)) + 12;
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(0, 0, 0, 0.08)';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();

        if (isExpanded) {
          ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.35)';
          ctx.font = '8px monospace';
          ctx.textAlign = 'right';
          ctx.fillText(`${db}dB`, width - 4, y - 2);
        }
      });
      ctx.setLineDash([]);

      // Highlight Sub-Bass & Abyss Mode Entrainment Band (20Hz - 120Hz)
      const subBassStartX = getXForFreq(20, width);
      const subBassEndX = getXForFreq(120, width);
      const subBassWidth = subBassEndX - subBassStartX;

      if (mode === 'abyss' || isExpanded) {
        const subGradient = ctx.createLinearGradient(subBassStartX, 0, subBassEndX, 0);
        if (mode === 'abyss') {
          subGradient.addColorStop(0, isDark ? 'rgba(99, 102, 241, 0.04)' : 'rgba(79, 70, 229, 0.06)');
          subGradient.addColorStop(0.5, isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(14, 165, 233, 0.12)');
          subGradient.addColorStop(1, isDark ? 'rgba(99, 102, 241, 0.02)' : 'rgba(79, 70, 229, 0.04)');
        } else {
          subGradient.addColorStop(0, isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)');
          subGradient.addColorStop(1, isDark ? 'rgba(255, 255, 255, 0.01)' : 'rgba(0, 0, 0, 0.01)');
        }
        ctx.fillStyle = subGradient;
        ctx.fillRect(subBassStartX, 0, subBassWidth, height);

        // Sub-bass band delimiter vertical line
        ctx.strokeStyle = mode === 'abyss'
          ? (isDark ? 'rgba(56, 189, 248, 0.3)' : 'rgba(14, 165, 233, 0.4)')
          : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)');
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(subBassEndX, 0);
        ctx.lineTo(subBassEndX, height);
        ctx.stroke();
      }

      // Draw Key Frequency Anchors & Labels
      FREQ_MARKERS.forEach(marker => {
        const markerX = getXForFreq(marker.freq, width);
        if (markerX < 0 || markerX > width) return;

        const isAbyssAnchor = mode === 'abyss' && marker.isSubBassAnchor;

        // Vertical tick line
        ctx.beginPath();
        ctx.moveTo(markerX, 0);
        ctx.lineTo(markerX, height - (isExpanded ? 16 : 8));
        ctx.strokeStyle = isAbyssAnchor
          ? (isDark ? 'rgba(56, 189, 248, 0.4)' : 'rgba(14, 165, 233, 0.5)')
          : (isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)');
        ctx.lineWidth = isAbyssAnchor ? 1.2 : 0.6;
        ctx.stroke();

        // Marker label at bottom
        if (isExpanded) {
          ctx.font = isAbyssAnchor ? 'bold 8.5px monospace' : '8px monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = isAbyssAnchor
            ? (isDark ? 'rgba(56, 189, 248, 0.95)' : 'rgba(14, 165, 233, 0.95)')
            : (isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.45)');
          ctx.fillText(marker.label, markerX, height - 4);
        }
      });

      // Sample FFT Data onto Logarithmic Curve
      const curvePoints: Array<{ x: number; y: number; val: number }> = [];
      const numSamples = Math.min(width, 180);

      for (let s = 0; s <= numSamples; s++) {
        const sampleX = (s / numSamples) * width;
        const sampleFreq = getFreqForX(sampleX, width);
        const binIndex = Math.min(numBins - 1, Math.floor(sampleFreq / binWidthHz));
        const nextBinIndex = Math.min(numBins - 1, binIndex + 1);
        const binFraction = (sampleFreq % binWidthHz) / binWidthHz;

        // Linear interpolation between adjacent FFT bins
        const v0 = freqData[binIndex];
        const v1 = freqData[nextBinIndex];
        const interpolatedVal = v0 + (v1 - v0) * binFraction;

        // Scale to canvas height
        const normalizedVal = interpolatedVal / 255;
        const sampleY = height - 12 - normalizedVal * (height - 20);

        curvePoints.push({ x: sampleX, y: sampleY, val: interpolatedVal });
      }

      // Draw Gradient Fill under Spectrum Curve
      if (curvePoints.length > 1) {
        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(curvePoints[0].x, curvePoints[0].y);

        for (let i = 1; i < curvePoints.length - 1; i++) {
          const xc = (curvePoints[i].x + curvePoints[i + 1].x) / 2;
          const yc = (curvePoints[i].y + curvePoints[i + 1].y) / 2;
          ctx.quadraticCurveTo(curvePoints[i].x, curvePoints[i].y, xc, yc);
        }

        const lastPt = curvePoints[curvePoints.length - 1];
        ctx.lineTo(lastPt.x, lastPt.y);
        ctx.lineTo(width, height);
        ctx.closePath();

        const spectrumGradient = ctx.createLinearGradient(0, 0, 0, height);
        if (mode === 'abyss') {
          spectrumGradient.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(14, 165, 233, 0.4)');
          spectrumGradient.addColorStop(0.3, isDark ? 'rgba(99, 102, 241, 0.25)' : 'rgba(79, 70, 229, 0.2)');
          spectrumGradient.addColorStop(0.8, isDark ? 'rgba(30, 41, 59, 0.15)' : 'rgba(226, 232, 240, 0.3)');
          spectrumGradient.addColorStop(1, isDark ? 'rgba(6, 6, 9, 0.0)' : 'rgba(255, 255, 255, 0.0)');
        } else {
          spectrumGradient.addColorStop(0, isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(10, 10, 10, 0.3)');
          spectrumGradient.addColorStop(0.5, isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(10, 10, 10, 0.12)');
          spectrumGradient.addColorStop(1, isDark ? 'rgba(5, 5, 5, 0.0)' : 'rgba(250, 250, 250, 0.0)');
        }
        ctx.fillStyle = spectrumGradient;
        ctx.fill();

        // Draw High-Precision Main Spline Curve
        ctx.beginPath();
        ctx.moveTo(curvePoints[0].x, curvePoints[0].y);

        for (let i = 1; i < curvePoints.length - 1; i++) {
          const xc = (curvePoints[i].x + curvePoints[i + 1].x) / 2;
          const yc = (curvePoints[i].y + curvePoints[i + 1].y) / 2;
          ctx.quadraticCurveTo(curvePoints[i].x, curvePoints[i].y, xc, yc);
        }
        ctx.lineTo(lastPt.x, lastPt.y);

        ctx.strokeStyle = mode === 'abyss'
          ? (isDark ? '#38bdf8' : '#0284c7')
          : (isDark ? '#ffffff' : '#0a0a0a');
        ctx.lineWidth = mode === 'abyss' ? 1.8 : 1.4;
        ctx.stroke();
      }

      // Phosphorescent Peak Hold Particles / Markers
      if (peakHoldRef.current && isExpanded) {
        const peakHold = peakHoldRef.current;
        for (let i = 0; i < numBins; i += 4) {
          const currentVal = freqData[i];
          if (currentVal >= peakHold[i]) {
            peakHold[i] = currentVal;
          } else {
            // Decay peak hold gradually
            peakHold[i] = Math.max(0, peakHold[i] - 0.7);
          }

          if (peakHold[i] > 10) {
            const peakFreq = i * binWidthHz;
            const px = getXForFreq(peakFreq, width);
            const py = height - 12 - (peakHold[i] / 255) * (height - 20);

            ctx.beginPath();
            ctx.arc(px, py, 1.2, 0, Math.PI * 2);
            ctx.fillStyle = mode === 'abyss'
              ? (isDark ? 'rgba(56, 189, 248, 0.7)' : 'rgba(14, 165, 233, 0.7)')
              : (isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(10, 10, 10, 0.5)');
            ctx.fill();
          }
        }
      }

      // Draw Abyss Mode Specific Sub-Bass Resonant Rings & Harmonic Reticle
      if (mode === 'abyss' && isPlaying) {
        const f0X = getXForFreq(43.65, width);
        const a0X = getXForFreq(55.0, width);

        // F0 Beacon (43.65 Hz)
        const f0Y = height - 12 - (freqData[Math.floor(43.65 / binWidthHz)] / 255) * (height - 20);
        ctx.beginPath();
        ctx.arc(f0X, f0Y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.fill();

        // Pulse ring around F0
        const pulseSize = 4 + Math.sin(frameCount * 0.1) * 3;
        ctx.beginPath();
        ctx.arc(f0X, f0Y, pulseSize, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.4)' : 'rgba(14, 165, 233, 0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // A0 Beacon (55.0 Hz)
        const a0Y = height - 12 - (freqData[Math.floor(55.0 / binWidthHz)] / 255) * (height - 20);
        ctx.beginPath();
        ctx.arc(a0X, a0Y, 3, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? '#818cf8' : '#4f46e5';
        ctx.fill();
      }

      // Outer Hairline Border
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0, 0, width, height);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [engine, isPlaying, mode, isDark, isExpanded, getXForFreq, getFreqForX, pauseViz]);

  return (
    <div
      id="frequency-spectrum-view"
      className={`relative font-mono select-none transition-all duration-300 ${className}`}
    >
      {/* Container Box */}
      <div className="relative w-full overflow-hidden border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#070709]/95 backdrop-blur-md shadow-lg">
        {/* Header Telemetry Toolbar */}
        <div className="w-full px-3 py-1.5 flex items-center justify-between border-b border-black/10 dark:border-white/10 text-[10px] text-zinc-600 dark:text-zinc-400 bg-zinc-50/80 dark:bg-black/40">
          {/* Left: Engine & Mode Status */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <BarChart2 className="w-3 h-3 text-black dark:text-white" />
              <span className="font-medium text-black dark:text-white">
                {t.chrome.spectrum}
              </span>
            </div>

            <span className="text-zinc-400 dark:text-zinc-600">/</span>

            {mode === 'abyss' ? (
              <div className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                <Layers className="w-2.5 h-2.5" />
                <span>Abyss</span>
              </div>
            ) : (
              <span className="text-zinc-500">{mode}</span>
            )}
          </div>

          {/* Right: Telemetry Badges & Collapse Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Peak Frequency Readout */}
            <div className="hidden sm:flex items-center gap-1">
              <span className="text-zinc-500 uppercase">PEAK:</span>
              <span className="font-semibold text-black dark:text-white">
                {peakFreq > 0 ? `${peakFreq} Hz` : '---'}
              </span>
            </div>

            {/* Sub-Bass dB Readout */}
            <div className="flex items-center gap-1">
              <span className="text-zinc-500 uppercase">SUB:</span>
              <span
                className={`font-semibold ${
                  subBassDb > -20
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-black dark:text-white'
                }`}
              >
                {subBassDb > -48 ? `${subBassDb} dB` : '-inf'}
              </span>
            </div>

            {/* Flux Activity Pulse */}
            {isPlaying && (
              <div className="hidden md:flex items-center gap-1">
                <Activity className="w-2.5 h-2.5 text-emerald-500" />
                <span className="text-[9px] text-zinc-500">FLUX: {spectralFlux}%</span>
              </div>
            )}

            {/* Expand / Minimize Toggle Button */}
            <button
              id="toggle-spectrum-expand"
              onClick={() => setIsExpanded(prev => !prev)}
              title={isExpanded ? 'Minimize Spectrum (Compact)' : 'Expand Spectrum (Full FFT)'}
              className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors flex items-center gap-0.5 ml-1 border border-black/5 dark:border-white/5"
            >
              {isExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Close Button if onClose is provided */}
            {onClose && (
              <button
                id="close-spectrum"
                onClick={onClose}
                title={t.common.close}
                className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors flex items-center ml-1 border border-black/5 dark:border-white/5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Live Canvas Stage */}
        <div
          ref={containerRef}
          className={`w-full relative transition-all duration-300 ${
            isExpanded ? 'h-32 sm:h-44' : 'h-16 sm:h-20'
          }`}
        >
          <canvas ref={canvasRef} className="block w-full h-full" role="img" aria-label="Frequency spectrum" />
        </div>
      </div>
    </div>
  );
}
