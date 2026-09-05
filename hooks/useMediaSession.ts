'use client';

import { useEffect } from 'react';

interface UseMediaSessionOptions {
  title?: string;
  artist: string;
  isPlaying: boolean;
  onPlay: () => void | Promise<void>;
  onPause: () => void;
  /** Optional: resume AudioContext when lock-screen Play is pressed. */
  resumeAudioContext?: () => void | Promise<void>;
  enabled?: boolean;
}

/**
 * Wire lock-screen / headset media controls to Aura play/pause.
 * Fails quietly when Media Session is unavailable.
 * Artwork + position state help iOS Control Center keep Aura actionable
 * while backgrounded (app-switch / lock).
 */
export function useMediaSession({
  title = 'Aura',
  artist,
  isPlaying,
  onPlay,
  onPause,
  resumeAudioContext,
  enabled = true,
}: UseMediaSessionOptions): void {
  useEffect(() => {
    if (!enabled || typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
      return;
    }

    const origin = typeof window !== 'undefined' ? window.location.origin : '';

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist,
        album: 'Aura',
        artwork: [
          { src: `${origin}/icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${origin}/icon-512.png`, sizes: '512x512', type: 'image/png' },
        ],
      });
    } catch {
      // ignore
    }

    try {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    } catch {
      // ignore
    }

    try {
      if (isPlaying && typeof navigator.mediaSession.setPositionState === 'function') {
        // Finite duration — Safari rejects Infinity. Long session is enough.
        navigator.mediaSession.setPositionState({
          duration: 8 * 60 * 60,
          playbackRate: 1,
          position: 0,
        });
      }
    } catch {
      // ignore
    }

    const handlePlay = () => {
      void (async () => {
        try {
          await resumeAudioContext?.();
        } catch {
          // ignore
        }
        await onPlay();
      })();
    };
    const handlePause = () => {
      onPause();
    };

    try {
      navigator.mediaSession.setActionHandler('play', handlePlay);
      navigator.mediaSession.setActionHandler('pause', handlePause);
      navigator.mediaSession.setActionHandler('stop', handlePause);
    } catch {
      // ignore
    }

    return () => {
      try {
        navigator.mediaSession.setActionHandler('play', null);
        navigator.mediaSession.setActionHandler('pause', null);
        navigator.mediaSession.setActionHandler('stop', null);
      } catch {
        // ignore
      }
    };
  }, [title, artist, isPlaying, onPlay, onPause, resumeAudioContext, enabled]);
}
