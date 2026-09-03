'use client';

import React, { useMemo, useState, useRef } from 'react';
import {
  generate24HourEnergyCurve,
  getRealtimeTelemetry,
  BioSchedule,
  EnergyPoint,
  RealtimeTelemetry,
  parseTimeToMinutes,
} from '@/lib/bio/energyCurve';
import { SoundscapeMode } from '@/lib/audio/types';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useTheme } from '@/lib/theme/ThemeContext';
import {
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Settings2,
  Sparkles,
  Clock,
  Zap,
} from 'lucide-react';

interface EnergyCurveGraphProps {
  schedule: BioSchedule;
  onOpenSettings: () => void;
  onApplyRecommendedMode?: (mode: SoundscapeMode) => void;
  currentMode: SoundscapeMode;
  telemetry?: RealtimeTelemetry;
  currentTime?: Date;
}

export function EnergyCurveGraph({
  schedule,
  onOpenSettings,
  onApplyRecommendedMode,
  currentMode,
  telemetry: externalTelemetry,
  currentTime,
}: EnergyCurveGraphProps) {
  const { t, isBurmese } = useLanguage();
  const { isDark } = useTheme();
  const [hoveredPoint, setHoveredPoint] = useState<EnergyPoint | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Generate 24h curve points
  const points = useMemo(() => {
    return generate24HourEnergyCurve(schedule.wakeTime, schedule.bedTime, 6);
  }, [schedule.wakeTime, schedule.bedTime]);

  // Current real-time telemetry
  const telemetry = useMemo(() => {
    if (externalTelemetry) return externalTelemetry;
    return getRealtimeTelemetry(schedule, currentTime || new Date());
  }, [externalTelemetry, schedule, currentTime]);

  // SVG Coordinates setup
  const width = 1000;
  const height = 180;
  const paddingX = 24;
  const paddingY = 24;
  const plotWidth = width - paddingX * 2;
  const plotHeight = height - paddingY * 2;

  const getX = React.useCallback((minute: number) => paddingX + (minute / 1440) * plotWidth, [paddingX, plotWidth]);
  const getY = React.useCallback((energy: number) => paddingY + (1 - energy / 100) * plotHeight, [paddingY, plotHeight]);

  // Build smooth Bézier SVG Path
  const { pathD, areaD } = useMemo(() => {
    if (points.length === 0) return { pathD: '', areaD: '' };

    const first = points[0];
    let d = `M ${getX(first.minuteOfDay)} ${getY(first.energy)}`;

    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i === 0 ? 0 : i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2 >= points.length ? points.length - 1 : i + 2];

      const x1 = getX(p1.minuteOfDay);
      const y1 = getY(p1.energy);
      const x2 = getX(p2.minuteOfDay);
      const y2 = getY(p2.energy);

      const cp1x = x1 + (getX(p2.minuteOfDay) - getX(p0.minuteOfDay)) / 6;
      const cp1y = y1 + (getY(p2.energy) - getY(p0.energy)) / 6;
      const cp2x = x2 - (getX(p3.minuteOfDay) - getX(p1.minuteOfDay)) / 6;
      const cp2y = y2 - (getY(p3.energy) - getY(p1.energy)) / 6;

      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${x2.toFixed(2)} ${y2.toFixed(2)}`;
    }

    const last = points[points.length - 1];
    const baselineY = paddingY + plotHeight;
    const area = `${d} L ${getX(last.minuteOfDay)} ${baselineY} L ${getX(first.minuteOfDay)} ${baselineY} Z`;

    return { pathD: d, areaD: area };
  }, [points, getX, getY, paddingY, plotHeight]);

  const currentMinute = telemetry.currentMinute;
  const currentX = getX(currentMinute);
  const currentY = getY(telemetry.energy);

  const wakeMin = parseTimeToMinutes(schedule.wakeTime);
  const bedMin = parseTimeToMinutes(schedule.bedTime);
  const wakeX = getX(wakeMin);
  const bedX = getX(bedMin);

  const timeMarkers = [0, 180, 360, 540, 720, 900, 1080, 1260, 1440];

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const svgX = (clientX / rect.width) * width;
    const clampedX = Math.max(paddingX, Math.min(width - paddingX, svgX));
    const minute = ((clampedX - paddingX) / plotWidth) * 1440;

    let closest = points[0];
    let minDiff = Infinity;
    for (const p of points) {
      const diff = Math.abs(p.minuteOfDay - minute);
      if (diff < minDiff) {
        minDiff = diff;
        closest = p;
      }
    }
    setHoveredPoint(closest);
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-950/80 border border-zinc-200 dark:border-white/10 p-4 sm:p-6 text-[#0a0a0a] dark:text-white shadow-sm transition-all duration-300">
      {/* 1. Header & Live Telemetry Metrics */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-black/5 dark:border-white/5">
        {/* Left: Circadian State & Mode Recommendation */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 flex items-center justify-center text-black dark:text-white">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                  {t.circadian.biologicalClock}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400">
                  {telemetry.chronotype.split(' ')[0]}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-light text-black dark:text-white flex items-center gap-2">
                {telemetry.currentPhase}
              </h3>
            </div>
          </div>

          <div className="hidden sm:block h-6 w-px bg-black/10 dark:bg-white/10 mx-1" />

          <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-md hidden md:block">
            {telemetry.currentPhaseDesc}
          </p>
        </div>

        {/* Right: Dynamic Telemetry Badges & Settings Button */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Energy Score Pill */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900/90 border border-black/10 dark:border-white/10 font-mono text-xs">
            <Zap className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-300" />
            <span className="text-zinc-500 dark:text-zinc-400">{t.circadian.energy}:</span>
            <span className="text-black dark:text-white font-semibold text-sm">{Math.round(telemetry.energy)}%</span>
            <span className="flex items-center text-[11px] text-zinc-700 dark:text-zinc-300 font-bold ml-0.5">
              {telemetry.trendAngle === '↗' && <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 inline" />}
              {telemetry.trendAngle === '↘' && <ArrowDownRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 inline" />}
              {telemetry.trendAngle === '→' && <Minus className="w-3.5 h-3.5 text-zinc-400 inline" />}
              <span className={telemetry.trend === 'Rising' ? 'text-emerald-600 dark:text-emerald-400' : telemetry.trend === 'Falling' ? 'text-amber-600 dark:text-amber-400' : 'text-zinc-500'}>
                {telemetry.trend}
              </span>
            </span>
          </div>

          {/* Next Phase Countdown */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900/90 border border-black/10 dark:border-white/10 font-mono text-xs text-zinc-700 dark:text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
            <span>{t.circadian.nextPhase}: <strong className="text-black dark:text-white font-normal">{telemetry.nextPhaseName}</strong> in <strong className="text-black dark:text-white">{telemetry.minutesToNextPhase}m</strong></span>
          </div>

          {/* Recommended Mode Quick-Tune */}
          {onApplyRecommendedMode && (
            <button
              onClick={() => onApplyRecommendedMode(telemetry.recommendedMode)}
              className={`min-h-[44px] sm:min-h-0 flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs transition-all border ${
                currentMode === telemetry.recommendedMode
                  ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white font-semibold shadow-sm'
                  : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-300 dark:hover:text-white border-black/10 dark:border-white/10'
              }`}
              title={`${t.circadian.recommendedMode}: ${telemetry.recommendedMode.toUpperCase()}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{telemetry.recommendedMode.toUpperCase()}</span>
            </button>
          )}

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            title={t.circadian.personalizeSchedule}
            className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 p-2 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white border border-black/10 dark:border-white/10 transition-colors flex items-center justify-center"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Interactive SVG Curved Line Graph */}
      <div className="relative w-full mt-3 select-none">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            <linearGradient id="energyFillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? '#ffffff' : '#0a0a0a'} stopOpacity={isDark ? '0.22' : '0.12'} />
              <stop offset="60%" stopColor={isDark ? '#ffffff' : '#0a0a0a'} stopOpacity={isDark ? '0.05' : '0.03'} />
              <stop offset="100%" stopColor={isDark ? '#ffffff' : '#0a0a0a'} stopOpacity="0.0" />
            </linearGradient>

            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation={isDark ? '3' : '1'} result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Horizontal Reference Grid Lines */}
          {[25, 50, 75].map(lvl => {
            const y = getY(lvl);
            return (
              <g key={lvl} opacity={isDark ? '0.15' : '0.25'}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke={isDark ? '#ffffff' : '#0a0a0a'}
                  strokeDasharray="3 4"
                  strokeWidth="0.8"
                />
                <text
                  x={width - paddingX + 6}
                  y={y + 3}
                  fill={isDark ? '#ffffff' : '#0a0a0a'}
                  fontSize="9"
                  fontFamily="monospace"
                  textAnchor="start"
                  opacity="0.6"
                >
                  {lvl}%
                </text>
              </g>
            );
          })}

          {/* Vertical Time Division Guidelines */}
          {timeMarkers.map(min => {
            const x = getX(min);
            return (
              <line
                key={min}
                x1={x}
                y1={paddingY}
                x2={x}
                y2={height - paddingY}
                stroke={isDark ? '#ffffff' : '#0a0a0a'}
                strokeOpacity={isDark ? '0.08' : '0.08'}
                strokeWidth="1"
              />
            );
          })}

          {/* Wake Time Marker */}
          <g>
            <line
              x1={wakeX}
              y1={paddingY - 8}
              x2={wakeX}
              y2={height - paddingY}
              stroke={isDark ? '#ffffff' : '#0a0a0a'}
              strokeOpacity="0.3"
              strokeDasharray="2 3"
              strokeWidth="1.2"
            />
            <circle cx={wakeX} cy={paddingY - 6} r="2.5" fill={isDark ? '#ffffff' : '#0a0a0a'} />
            <text
              x={wakeX}
              y={paddingY - 12}
              fill={isDark ? '#a1a1aa' : '#52525b'}
              fontSize="9"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {isBurmese ? 'နိုး' : 'WAKE'} {schedule.wakeTime}
            </text>
          </g>

          {/* Bed Time Marker */}
          <g>
            <line
              x1={bedX}
              y1={paddingY - 8}
              x2={bedX}
              y2={height - paddingY}
              stroke={isDark ? '#ffffff' : '#0a0a0a'}
              strokeOpacity="0.3"
              strokeDasharray="2 3"
              strokeWidth="1.2"
            />
            <circle cx={bedX} cy={paddingY - 6} r="2.5" fill={isDark ? '#ffffff' : '#0a0a0a'} />
            <text
              x={bedX}
              y={paddingY - 12}
              fill={isDark ? '#a1a1aa' : '#52525b'}
              fontSize="9"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {isBurmese ? 'အိပ်' : 'BED'} {schedule.bedTime}
            </text>
          </g>

          {/* Area under curve */}
          <path d={areaD} fill="url(#energyFillGrad)" />

          {/* Mathematical Curve Line */}
          <path
            d={pathD}
            fill="none"
            stroke={isDark ? '#ffffff' : '#0a0a0a'}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
          />

          {/* Live "NOW" Indicator Line & Pulse Point */}
          <g>
            <line
              x1={currentX}
              y1={paddingY}
              x2={currentX}
              y2={height - paddingY}
              stroke={isDark ? '#ffffff' : '#0a0a0a'}
              strokeWidth="1.2"
              strokeDasharray="2 2"
              strokeOpacity="0.6"
            />

            <circle
              cx={currentX}
              cy={currentY}
              r="8"
              fill={isDark ? '#ffffff' : '#0a0a0a'}
              fillOpacity="0.15"
              className="animate-ping"
            />
            <circle
              cx={currentX}
              cy={currentY}
              r="5"
              fill={isDark ? '#000000' : '#ffffff'}
              stroke={isDark ? '#ffffff' : '#0a0a0a'}
              strokeWidth="2"
            />
            <circle cx={currentX} cy={currentY} r="2" fill={isDark ? '#ffffff' : '#0a0a0a'} />

            {/* NOW Badge Tag */}
            <g transform={`translate(${Math.max(paddingX + 20, Math.min(width - paddingX - 20, currentX))}, ${Math.max(paddingY + 12, currentY - 16)})`}>
              <rect
                x="-18"
                y="-10"
                width="36"
                height="16"
                fill={isDark ? '#ffffff' : '#0a0a0a'}
                fillOpacity="0.95"
              />
              <text
                x="0"
                y="1.5"
                fill={isDark ? '#000000' : '#ffffff'}
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
                textAnchor="middle"
              >
                NOW
              </text>
            </g>
          </g>

          {/* Hover Crosshair & Tooltip Indicator */}
          {hoveredPoint && (
            <g>
              <line
                x1={getX(hoveredPoint.minuteOfDay)}
                y1={paddingY}
                x2={getX(hoveredPoint.minuteOfDay)}
                y2={height - paddingY}
                stroke={isDark ? '#a1a1aa' : '#71717a'}
                strokeWidth="1"
                strokeDasharray="2 2"
                strokeOpacity="0.8"
              />
              <circle
                cx={getX(hoveredPoint.minuteOfDay)}
                cy={getY(hoveredPoint.energy)}
                r="4.5"
                fill={isDark ? '#ffffff' : '#0a0a0a'}
                stroke={isDark ? '#000000' : '#ffffff'}
                strokeWidth="1.5"
              />

              <g
                transform={`translate(${Math.max(
                  70,
                  Math.min(width - 70, getX(hoveredPoint.minuteOfDay))
                )}, ${Math.max(paddingY + 30, getY(hoveredPoint.energy) - 34)})`}
              >
                <rect
                  x="-60"
                  y="-18"
                  width="120"
                  height="34"
                  fill={isDark ? '#09090b' : '#ffffff'}
                  stroke={isDark ? '#3f3f46' : '#d4d4d8'}
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="-4"
                  fill={isDark ? '#ffffff' : '#0a0a0a'}
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {hoveredPoint.timeString} · {Math.round(hoveredPoint.energy)}%
                </text>
                <text
                  x="0"
                  y="9"
                  fill={isDark ? '#a1a1aa' : '#71717a'}
                  fontSize="8.5"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  {hoveredPoint.phase}
                </text>
              </g>
            </g>
          )}
        </svg>

        {/* Horizontal Time Axis Labels */}
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-1 px-3">
          <span>00:00</span>
          <span>03:00</span>
          <span>06:00</span>
          <span>09:00</span>
          <span>12:00</span>
          <span>15:00</span>
          <span>18:00</span>
          <span>21:00</span>
          <span>24:00</span>
        </div>
      </div>
    </div>
  );
}
