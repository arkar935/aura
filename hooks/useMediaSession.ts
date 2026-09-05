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
 * Artwork helps iOS Control Center / lock screen show Aura as the active source.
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
