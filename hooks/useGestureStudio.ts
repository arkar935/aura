'use client';

import { useEffect, useRef } from 'react';

function lightHaptic(): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(12);
    }
  } catch {
    // fail quietly
  }
}

interface GestureStudioOpts {
  enabled?: boolean;
  onShakeToggle: () => void;
  /** Attach long-press cycle to an element (Mode dock). */
  longPressTarget: HTMLElement | null;
  onLongPressCycle: () => void;
}

/**
 * PWA gesture studio: shake-to-pause/play + long-press Mode cycle.
 * Permissions / sensors fail quietly.
 */
export function useGestureStudio({
  enabled = true,
  onShakeToggle,
  longPressTarget,
  onLongPressCycle,
}: GestureStudioOpts) {
  const shakeCooldown = useRef(0);
  const onShakeRef = useRef(onShakeToggle);
  const onLongRef = useRef(onLongPressCycle);
  useEffect(() => {
    onShakeRef.current = onShakeToggle;
    onLongRef.current = onLongPressCycle;
  }, [onShakeToggle, onLongPressCycle]);

  // Shake via DeviceMotion
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let lastX = 0;
    let lastY = 0;
    let lastZ = 0;
    let lastT = 0;

    const onMotion = (ev: DeviceMotionEvent) => {
      const a = ev.accelerationIncludingGravity;
      if (!a || a.x == null || a.y == null || a.z == null) return;
      const t = Date.now();
      if (lastT > 0) {
        const dt = Math.max(16, t - lastT);
        const dx = a.x - lastX;
        const dy = a.y - lastY;
        const dz = a.z - lastZ;
        const speed = (Math.abs(dx) + Math.abs(dy) + Math.abs(dz)) / dt * 1000;
        if (speed > 1600 && t - shakeCooldown.current > 1400) {
          shakeCooldown.current = t;
          lightHaptic();
          onShakeRef.current();
        }
      }
      lastX = a.x;
      lastY = a.y;
      lastZ = a.z;
      lastT = t;
    };

    const subscribe = () => {
      window.addEventListener('devicemotion', onMotion, { passive: true });
    };

    // iOS 13+ permission (fail quietly if denied / unavailable)
    const DM = DeviceMotionEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (typeof DM.requestPermission === 'function') {
      // Do not prompt aggressively — only listen if already granted via prior gesture.
      // Soft attempt; ignore rejection.
      void DM.requestPermission()
        .then(state => {
          if (state === 'granted') subscribe();
        })
        .catch(() => {
          // fail quietly
        });
    } else {
      subscribe();
    }

    return () => {
      window.removeEventListener('devicemotion', onMotion);
    };
  }, [enabled]);

  // Long-press on Mode dock
  useEffect(() => {
    if (!enabled || !longPressTarget) return;
    let timer: number | null = null;
    let fired = false;

    const clear = () => {
      if (timer != null) {
        window.clearTimeout(timer);
        timer = null;
      }
    };

    const onStart = (e: Event) => {
      fired = false;
      clear();
      timer = window.setTimeout(() => {
        fired = true;
        lightHaptic();
        onLongRef.current();
      }, 520);
      // Avoid text selection / callout on long press
      if (e.cancelable && e.type === 'touchstart') {
        // don't preventDefault here — keeps click for short tap
      }
    };

    const onEnd = (e: Event) => {
      clear();
      if (fired) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    longPressTarget.addEventListener('touchstart', onStart, { passive: true });
    longPressTarget.addEventListener('mousedown', onStart);
    longPressTarget.addEventListener('touchend', onEnd);
    longPressTarget.addEventListener('mouseup', onEnd);
    longPressTarget.addEventListener('touchcancel', clear);
    longPressTarget.addEventListener('mouseleave', clear);
    longPressTarget.addEventListener('contextmenu', e => {
      if (fired) e.preventDefault();
    });

    return () => {
      clear();
      longPressTarget.removeEventListener('touchstart', onStart);
      longPressTarget.removeEventListener('mousedown', onStart);
      longPressTarget.removeEventListener('touchend', onEnd);
      longPressTarget.removeEventListener('mouseup', onEnd);
      longPressTarget.removeEventListener('touchcancel', clear);
      longPressTarget.removeEventListener('mouseleave', clear);
    };
  }, [enabled, longPressTarget]);
}

export { lightHaptic };
