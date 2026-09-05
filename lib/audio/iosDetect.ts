/**
 * Detect iPhone / iPad / iPod (incl. iPadOS desktop UA).
 * Used to choose MediaElement stream output vs direct AudioContext.destination.
 */
export function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const ios =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return ios && !('MSStream' in window);
}

/** Prefer MediaElement(srcObject) speakers path on iOS (Safari / standalone PWA). */
export function needsMediaElementOutput(): boolean {
  return isIosDevice();
}
