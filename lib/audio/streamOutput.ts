/**
 * iOS / standalone: play Web Audio graph via HTMLAudioElement.srcObject.
 *
 * AudioContext.createMediaStreamDestination() → <audio srcObject=stream>.
 * Safari treats this as real media playback (app-switch / Control Center),
 * which is stronger than silent keep-alive alone. Desktop keeps speakers on
 * AudioContext.destination and does not use this path.
 */

let streamEl: HTMLAudioElement | null = null;
let wantPlaying = false;
let attachedStream: MediaStream | null = null;

function ensureElement(): HTMLAudioElement {
  if (streamEl) return streamEl;

  const el = document.createElement('audio');
  el.loop = false; // live MediaStream — loop N/A
  el.preload = 'auto';
  el.volume = 1;
  el.muted = false;
  el.autoplay = false;
  el.setAttribute('playsinline', 'true');
  el.setAttribute('webkit-playsinline', 'true');
  el.setAttribute('aria-hidden', 'true');
  (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
  // Keep off-layout but in the document — some iOS builds ignore detached Audio()
  el.style.cssText =
    'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-99px;bottom:0;';
  if (typeof document !== 'undefined' && document.body) {
    document.body.appendChild(el);
  }

  streamEl = el;
  return el;
}

function kickPlay(el: HTMLAudioElement): void {
  try {
    const playResult = el.play();
    if (playResult !== undefined) {
      void playResult.catch(() => {
        // Gesture lost / autoplay — reviveStreamOutput may retry later
      });
    }
  } catch {
    // ignore
  }
}

/**
 * Call synchronously from the Play user-gesture path (before awaits).
 * Requires a live MediaStream from AudioContext.createMediaStreamDestination().
 */
export function startStreamOutput(stream: MediaStream): void {
  wantPlaying = true;
  if (typeof window === 'undefined') return;
  const el = ensureElement();
  if (attachedStream !== stream) {
    el.srcObject = stream;
    attachedStream = stream;
  }
  el.muted = false;
  el.volume = 1;
  kickPlay(el);
}

export function stopStreamOutput(): void {
  wantPlaying = false;
  if (!streamEl) return;
  try {
    streamEl.pause();
    // Keep srcObject attached so revive can re-play without reassign race
  } catch {
    // ignore
  }
}

/** Re-kick after pageshow / visibility if user still wants playback. */
export function reviveStreamOutput(): void {
  if (!wantPlaying || !streamEl || !attachedStream) return;
  streamEl.muted = false;
  streamEl.volume = 1;
  if (streamEl.srcObject !== attachedStream) {
    streamEl.srcObject = attachedStream;
  }
  kickPlay(streamEl);
}

export function isStreamOutputWanted(): boolean {
  return wantPlaying;
}

export function disposeStreamOutput(): void {
  wantPlaying = false;
  attachedStream = null;
  if (!streamEl) return;
  try {
    streamEl.pause();
    streamEl.srcObject = null;
    streamEl.remove();
  } catch {
    // ignore
  }
  streamEl = null;
}
