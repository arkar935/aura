'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { AudioEngine } from '@/lib/audio/AudioEngine';

interface UseMeditationVoiceProps {
  engine: AudioEngine | null;
  language: 'en' | 'my';
}

export function useMeditationVoice({ engine, language }: UseMeditationVoiceProps) {
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [voiceVolume, setVoiceVolumeState] = useState<number>(0.85);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string | null>(null);

  const engineRef = useRef(engine);
  const voiceEnabledRef = useRef(voiceEnabled);
  const voiceVolumeRef = useRef(voiceVolume);
  const isSpeakingRef = useRef(isSpeaking);
  const selectedVoiceURIRef = useRef(selectedVoiceURI);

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

  useEffect(() => {
    selectedVoiceURIRef.current = selectedVoiceURI;
  }, [selectedVoiceURI]);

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

  // Check if Burmese voice exists in browser
  const hasBurmeseVoice = availableVoices.some(
    v => v.lang.toLowerCase().startsWith('my') || v.name.toLowerCase().includes('burmese') || v.name.toLowerCase().includes('myanmar')
  );

  // Voice lookup matching language preference
  const selectBestVoice = useCallback((lang: 'en' | 'my'): SpeechSynthesisVoice | null => {
    if (availableVoices.length === 0) return null;

    if (selectedVoiceURIRef.current) {
      const chosen = availableVoices.find(v => v.voiceURI === selectedVoiceURIRef.current);
      if (chosen) return chosen;
    }

    if (lang === 'my') {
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

  // Clean name helper for UI
  const formatVoiceName = useCallback((voice: SpeechSynthesisVoice): string => {
    return voice.name
      .replace(/\s*\(.*?\)\s*/g, ' ')
      .replace(/Microsoft\s*/i, '')
      .replace(/Google\s*/i, '')
      .replace(/Apple\s*/i, '')
      .trim();
  }, []);

  // Filtered voices for current language
  const languageVoices = availableVoices.filter(v => {
    if (language === 'my') {
      return v.lang.toLowerCase().startsWith('my') || v.name.toLowerCase().includes('burmese') || v.name.toLowerCase().includes('myanmar');
    }
    return v.lang.toLowerCase().startsWith('en');
  });

  // Speak raw text with parameters and ducking
  const speakText = useCallback((text: string, overrideLang?: 'en' | 'my') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!voiceEnabledRef.current || !text.trim()) return;

    const targetLang = overrideLang || language;

    // Gracefully cancel any current speech
    window.speechSynthesis.cancel();

    // Clean text of bracketed technical terms, parenthetical technical phrases, or markdown quotes for natural speech
    const cleanText = text
      .replace(/\[.*?\]/g, '')
      .replace(/\(.*?\)/g, '')
      .replace(/[“”"']/g, '')
      .replace(/\/\/.*/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    // Pacing: 0.80 for English (quiet, contemplative), 0.84 for Burmese
    utterance.rate = targetLang === 'my' ? 0.84 : 0.80;
    utterance.pitch = targetLang === 'my' ? 0.95 : 0.92;
    utterance.volume = voiceVolumeRef.current;
    utterance.lang = targetLang === 'my' ? 'my-MM' : 'en-US';

    const voice = selectBestVoice(targetLang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      duckAudio(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      duckAudio(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      duckAudio(false);
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
      duckAudio(false);
    }
  }, [language, selectBestVoice, duckAudio]);

  // Helper to speak a meditation step — speaks title and instruction for quiet studio poise
  const speakStep = useCallback((title: string, instruction: string, _subtext?: string, overrideLang?: 'en' | 'my') => {
    // Keep guidance focused on the core action: title + instruction
    const combinedSpeech = `${title}. ${instruction}`;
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
    languageVoices,
    hasBurmeseVoice,
    selectedVoiceURI,
    setSelectedVoiceURI,
    formatVoiceName,
    speakText,
    speakStep,
    stopSpeaking,
    toggleVoiceEnabled,
    setVoiceVolume,
    setVoiceEnabled,
  };
}
