'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Keep the screen awake while sound is playing or a sit is running.
 * Re-requests on visibilitychange. Fails quietly if unsupported / denied.
 * Returns { held } when a Wake Lock sentinel is actually held (and `active`).
 */
export function useWakeLock(active: boolean): { held: boolean } {
  const lockRef = useRef<WakeLockSentinel | null>(null);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) {
      return;
    }

    let cancelled = false;

    const release = async () => {
      const current = lockRef.current;
      lockRef.current = null;
      if (!current) {
        if (!cancelled) setHeld(false);
        return;
      }
      try {
        await current.release();
      } catch {
        // ignore
      }
      if (!cancelled) setHeld(false);
    };

    const request = async () => {
      if (cancelled || !active) return;
      if (document.visibilityState !== 'visible') return;
      try {
        // Release prior sentinel before re-requesting
        const prior = lockRef.current;
        lockRef.current = null;
        if (prior) {
          try {
            await prior.release();
          } catch {
            // ignore
          }
        }
        if (cancelled || !active) {
          if (!cancelled) setHeld(false);
          return;
        }
        const sentinel = await navigator.wakeLock.request('screen');
        if (cancelled || !active) {
          try {
            await sentinel.release();
          } catch {
            // ignore
          }
          if (!cancelled) setHeld(false);
          return;
        }
        lockRef.current = sentinel;
        setHeld(true);
        sentinel.addEventListener('release', () => {
          if (lockRef.current === sentinel) {
            lockRef.current = null;
            setHeld(false);
          }
        });
      } catch {
        // Browser refused — fail quietly
        if (!cancelled) setHeld(false);
      }
    };

    if (active) {
      void request();
    } else {
      void release();
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible' && active) {
        void request();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibility);
      void release();
    };
  }, [active]);

  // Hide chip immediately when paused / inactive even if release is in flight
  return { held: active && held };
}
