'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { GranularEngineParams } from '@/lib/audio/types';

interface UseGranularEngineProps {
  engine: AudioEngine | null;
}

export function useGranularEngine({ engine }: UseGranularEngineProps) {
  const [params, setParams] = useState<GranularEngineParams>({
    grainSize: 0.22, // 220ms
    density: 28,     // 28 grains/sec
    pitchJitter: 0.15, // ±15% detuning
    volume: 0.55,
  });

  const engineRef = useRef(engine);
  useEffect(() => {
    engineRef.current = engine;
  }, [engine]);

  const setGrainSize = useCallback((sizeSeconds: number) => {
    const clamped = Math.max(0.05, Math.min(0.60, sizeSeconds));
    setParams(prev => ({ ...prev, grainSize: clamped }));
    engineRef.current?.setGranularGrainSize(clamped);
  }, []);

  const setDensity = useCallback((densityHz: number) => {
    const clamped = Math.max(5, Math.min(60, densityHz));
    setParams(prev => ({ ...prev, density: clamped }));
    engineRef.current?.setGranularDensity(clamped);
  }, []);

  const setPitchJitter = useCallback((jitter: number) => {
    const clamped = Math.max(0, Math.min(0.5, jitter));
    setParams(prev => ({ ...prev, pitchJitter: clamped }));
    engineRef.current?.setGranularPitchJitter(clamped);
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setParams(prev => ({ ...prev, volume: clamped }));
    engineRef.current?.setGranularVolume(clamped);
  }, []);

  return {
    params,
    setGrainSize,
    setDensity,
    setPitchJitter,
    setVolume,
  };
}
