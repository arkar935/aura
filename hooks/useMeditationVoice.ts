'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { AudioEngine } from '@/lib/audio/AudioEngine';

interface UseMeditationVoiceProps {
  engine: AudioEngine | null;
  language: 'en' | 'my';
}

export function useMeditationVoice({ engine, language }: UseMeditationVoiceProps) {
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [voiceVolume, setVoiceVolumeState] = useState<number>(0.90);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  const engineRef = useRef(engine);
  const voiceEnabledRef = useRef(voiceEnabled);
  const voiceVolumeRef = useRef(voiceVolume);
  const isSpeakingRef = useRef(isSpeaking);

  useEffect(() => {
    engineRef.current = engine;
  }, [engine]);

  useEffect(() => {
    voiceEnabledRef.current = voiceEnabled;
  }, [voiceEnabled]);

  useEffect(() => {
    voiceVolumeRef.current = voiceVolume;
  }, [voiceVolume]);

  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  // Load synthesis voices on mount
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        setAvailableVoices(voices);
      }
    };

    updateVoices();
    window.speechSynthesis.addEventListener('voiceschanged', updateVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Duck audio helper
  const duckAudio = useCallback((isDucked: boolean) => {
    if (engineRef.current) {
      engineRef.current.setMasterDucked(isDucked, 0.60, 1.0);
    }
  }, []);

  // Stop speaking and cancel ongoing speech
  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    duckAudio(false);
  }, [duckAudio]);

  // Voice lookup matching language preference
  const selectBestVoice = useCallback((lang: 'en' | 'my'): SpeechSynthesisVoice | null => {
    if (availableVoices.length === 0) return null;

    if (lang === 'my') {
      // Find Burmese voices
      const burmeseVoice = availableVoices.find(
        v => v.lang.toLowerCase().startsWith('my') || v.name.toLowerCase().includes('burmese') || v.name.toLowerCase().includes('myanmar')
      );
      if (burmeseVoice) return burmeseVoice;
    }

    // English voice selection: prioritize natural, soothing voices
    const enVoices = availableVoices.filter(v => v.lang.toLowerCase().startsWith('en'));
    const preferredNames = ['samantha', 'daniel', 'serena', 'karen', 'oliver', 'google us english', 'natural', 'george'];

    for (const name of preferredNames) {
      const match = enVoices.find(v => v.name.toLowerCase().includes(name));
      if (match) return match;
    }

    return enVoices[0] || availableVoices[0] || null;
  }, [availableVoices]);

  // Speak raw text with parameters and ducking
  const speakText = useCallback((text: string, overrideLang?: 'en' | 'my') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!voiceEnabledRef.current || !text.trim()) return;

    const targetLang = overrideLang || language;

    // Gracefully cancel any current speech
    window.speechSynthesis.cancel();

    // Clean text of bracketed technical terms or markdown quotes for natural speech
    const cleanText = text
      .replace(/\[.*?\]/g, '')
      .replace(/[“”"']/g, '')
      .replace(/\/\/.*/g, '')
      .trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.75; // Slow, contemplative pacing
    utterance.pitch = 0.90; // Resonant, deep meditative pitch
    utterance.volume = voiceVolumeRef.current;
    utterance.lang = targetLang === 'my' ? 'my-MM' : 'en-US';

    const voice = selectBestVoice(targetLang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      duckAudio(true); // Duck background music by 40% with 1.0s transition
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      duckAudio(false); // Smoothly restore background music
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      duckAudio(false);
    };

    // Speak utterance
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
      duckAudio(false);
    }
  }, [language, selectBestVoice, duckAudio]);

  // Helper to speak a full meditation step
  const speakStep = useCallback((title: string, instruction: string, subtext?: string, overrideLang?: 'en' | 'my') => {
    const combinedSpeech = `${title}. ${instruction}.${subtext ? ` ${subtext}` : ''}`;
    speakText(combinedSpeech, overrideLang);
  }, [speakText]);

  const toggleVoiceEnabled = useCallback(() => {
    setVoiceEnabled(prev => {
      const next = !prev;
      if (!next) {
        stopSpeaking();
      }
      return next;
    });
  }, [stopSpeaking]);

  const setVoiceVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVoiceVolumeState(clamped);
  }, []);

  return {
    voiceEnabled,
    voiceVolume,
    isSpeaking,
    availableVoices,
    speakText,
    speakStep,
    stopSpeaking,
    toggleVoiceEnabled,
    setVoiceVolume,
    setVoiceEnabled,
  };
}
