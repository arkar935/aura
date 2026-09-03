/** Shared motion for ENGINE overlays and chrome. Spatial motion only; no bounce. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const;

/** Overlay enter/exit — 200ms */
export const DURATION_OVERLAY = 0.2;
/** Chrome dim / mode crossfade */
export const DURATION_CHROME = 0.2;
/** Breathing pacer alignment */
export const DURATION_BREATH = 4;

export const overlayTransition = {
  duration: DURATION_OVERLAY,
  ease: EASE_OUT,
} as const;

export const fadeTransition = {
  duration: DURATION_OVERLAY,
  ease: EASE_IN_OUT,
} as const;

export const overlaySheet = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
  transition: overlayTransition,
} as const;

export const overlayFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: overlayTransition,
} as const;
