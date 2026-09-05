'use client';

import { useEffect } from 'react';

interface UseMediaSessionOptions {
  title?: string;
  artist: string;
  isPlaying: boolean;
  onPlay: () => void | Promise<void>;
  onPause: () => void;
  enabled?: boolean;
}

/**
 * Wire lock-screen / headset media controls to Aura play/pause.
 * Fails quietly when Media Session is unavailable.
 */
export function useMediaSession({
  title = 'Aura',
  artist,
  isPlaying,
  onPlay,
  onPause,
  enabled = true,
}: UseMediaSessionOptions): void {
  useEffect(() => {
    if (!enabled || typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
      return;
    }

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist,
        album: 'Aura',
      });
    } catch {
      // ignore
    }

    try {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    } catch {
      // ignore
    }

    const handlePlay = () => {
      void onPlay();
    };
    const handlePause = () => {
      onPause();
    };

    try {
      navigator.mediaSession.setActionHandler('play', handlePlay);
      navigator.mediaSession.setActionHandler('pause', handlePause);
    } catch {
      // ignore
    }

    return () => {
      try {
        navigator.mediaSession.setActionHandler('play', null);
        navigator.mediaSession.setActionHandler('pause', null);
      } catch {
        // ignore
      }
    };
  }, [title, artist, isPlaying, onPlay, onPause, enabled]);
}
