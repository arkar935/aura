'use client';

import React, { useEffect, useRef, useCallback } from 'react';

interface InteractiveHeroCanvasProps {
  isDark?: boolean;
  className?: string;
}

/**
 * InteractiveHeroCanvas
 * Renders an architectural, high-contrast procedural FFT & Lissajous harmonic orbit
 * in matte ink style on canvas. Responds smoothly to cursor hover and motion velocity.
 */
export function InteractiveHeroCanvas({
  isDark = false,
  className = '',
}: InteractiveHeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number; isHovered: boolean }>({
    x: 0.5,
    y: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    isHovered: false,
  });

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      mouseRef.current.targetX = nx;
      mouseRef.current.targetY = ny;
      mouseRef.current.isHovered = true;
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    mouseRef.current.isHovered = false;
    mouseRef.current.targetX = 0.5;
    mouseRef.current.targetY = 0.5;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;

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

    const render = () => {
      animId = requestAnimationFrame(render);
      time += 0.015;

      if (width <= 0 || height <= 0) return;

      // Smooth mouse interpolation (exponential dampening)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Background Tone
      ctx.fillStyle = isDark ? '#070709' : '#F9F9F8';
      ctx.fillRect(0, 0, width, height);

      // Subtle Precision Crosshairs & Coordinate Grid
      const gridCols = 8;
      const gridRows = 6;
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)';
      ctx.lineWidth = 0.5;

      for (let c = 1; c < gridCols; c++) {
        const gx = (c / gridCols) * width;
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }

      for (let r = 1; r < gridRows; r++) {
        const gy = (r / gridRows) * height;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Center Lissajous & FFT Orbit Calculations
      const centerX = width / 2;
      const centerY = height / 2;
      const radiusX = Math.min(width, height) * 0.38 * (0.85 + mx * 0.3);
      const radiusY = Math.min(width, height) * 0.38 * (0.85 + my * 0.3);

      // Harmonic frequencies based on cursor
      const freqA = 3 + Math.floor(mx * 3);
      const freqB = 2 + Math.floor(my * 3);
      const phaseDelta = time * 0.6 + (mx - 0.5) * 2;

      // Draw Orbit Matrix (Lissajous ink strand)
      ctx.beginPath();
      const orbitSteps = 240;
      for (let i = 0; i <= orbitSteps; i++) {
        const theta = (i / orbitSteps) * Math.PI * 2;
        const x = centerX + Math.sin(theta * freqA + phaseDelta) * radiusX;
        const y = centerY + Math.cos(theta * freqB) * radiusY;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(10, 10, 10, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Secondary Waveform: Procedural Logarithmic FFT Spline
      ctx.beginPath();
      const wavePoints = 72;
      const waveBaseY = height * 0.78;

      ctx.moveTo(0, waveBaseY);
      for (let p = 0; p <= wavePoints; p++) {
        const wx = (p / wavePoints) * width;
        const norm = p / wavePoints;

        // Sub-bass peak at left + harmonic ripples
        const f0Peak = Math.exp(-Math.pow((norm - 0.12) / 0.06, 2)) * 32 * (1 + (1 - my) * 0.8);
        const a0Peak = Math.exp(-Math.pow((norm - 0.22) / 0.05, 2)) * 20 * (1 + mx * 0.6);
        const highHarmonics = Math.sin(norm * 18 + time * 2) * Math.cos(norm * 9 - time) * 6 * (1 - norm);
        const cursorInfluence = Math.exp(-Math.pow((norm - mx) / 0.15, 2)) * 14 * Math.sin(time * 3);

        const wy = waveBaseY - (f0Peak + a0Peak + highHarmonics + cursorInfluence);

        if (p === 0) {
          ctx.moveTo(wx, wy);
        } else {
          ctx.lineTo(wx, wy);
        }
      }
      ctx.strokeStyle = isDark ? '#ffffff' : '#0a0a0a';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Telemetry nodes & resonant crosshairs at F0 and A0
      const f0X = 0.12 * width;
      const f0Y = waveBaseY - 32 * (1 + (1 - my) * 0.8);
      ctx.beginPath();
      ctx.arc(f0X, f0Y, 3, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#ffffff' : '#0a0a0a';
      ctx.fill();

      // F0 coordinate line
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(f0X, f0Y);
      ctx.lineTo(f0X, height - 6);
      ctx.stroke();

      // Text Coordinate Badges
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(10, 10, 10, 0.7)';
      ctx.textAlign = 'center';
      ctx.fillText('F0 · 43.6Hz', f0X, height - 10);

      // Top-right coordinate display
      ctx.textAlign = 'right';
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(10, 10, 10, 0.45)';
      ctx.fillText(
        `X:${(mx * 100).toFixed(1)}% Y:${(my * 100).toFixed(1)}% | HARMONIC:${freqA}:${freqB}`,
        width - 12,
        18
      );

      // Outer Hairline Border
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0, 0, width, height);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, [isDark]);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full h-full min-h-[300px] select-none cursor-crosshair ${className}`}
    >
      <canvas ref={canvasRef} role="img" aria-label="Aura harmonic orbit preview" className="block w-full h-full" />
    </div>
  );
}
