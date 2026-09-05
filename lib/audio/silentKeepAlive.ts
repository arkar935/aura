/**
 * Best-effort iOS / standalone-PWA audio keep-alive.
 *
 * Safari often suspends pure Web Audio when the user switches apps.
 * A looping silent HTMLMediaElement, started in the same user gesture as
 * Play, keeps the page in the media-playback category and helps Media
 * Session stay actionable. Digital silence (PCM zeros) — not audible noise.
 *
 * On iOS we also route the real soundscape through MediaElement srcObject
 * (see streamOutput.ts). This silent element remains a secondary hedge.
 *
 * Honest limit: neither path guarantees Web Audio keeps rendering while
 * fully backgrounded; see README "iPhone PWA / background audio".
 */

let audioEl: HTMLAudioElement | null = null;
let wantPlaying = false;
let silentSrc: string | null = null;

function buildSilentWavDataUri(durationSec = 1, sampleRate = 8000): string {
  const numSamples = Math.floor(sampleRate * durationSec);
  const dataSize = numSamples * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);
  // sample bytes already zero = digital silence

  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]!);
  return `data:audio/wav;base64,${btoa(binary)}`;
}

function ensureElement(): HTMLAudioElement {
  if (audioEl) return audioEl;
  if (!silentSrc) silentSrc = buildSilentWavDataUri();

  const el = document.createElement('audio');
  el.loop = true;
  el.preload = 'auto';
  el.volume = 1; // silence is silence; volume 0 can be optimized away on iOS
  el.muted = false;
  el.setAttribute('playsinline', 'true');
  el.setAttribute('webkit-playsinline', 'true');
  el.setAttribute('aria-hidden', 'true');
  (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
  el.src = silentSrc;
  // Detached Audio() is flaky on some iOS builds — keep in document, off-layout
  el.style.cssText =
    'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-99px;bottom:0;';
  if (typeof document !== 'undefined' && document.body) {
    document.body.appendChild(el);
  }
  try {
    el.load();
  } catch {
    // ignore
  }
  audioEl = el;
  return el;
}

function kickPlay(el: HTMLAudioElement): void {
  try {
    el.muted = false;
    el.volume = 1;
    if (!el.src && silentSrc) el.src = silentSrc;
    const playResult = el.play();
    if (playResult !== undefined) {
      void playResult.catch(() => {
        // Autoplay / gesture lost — reviveSilentKeepAlive may retry later
      });
    }
  } catch {
    // ignore
  }
}

/** Call synchronously from the Play user-gesture path (before awaits). */
export function startSilentKeepAlive(): void {
  wantPlaying = true;
  if (typeof window === 'undefined') return;
  const el = ensureElement();
  kickPlay(el);
}

export function stopSilentKeepAlive(): void {
  wantPlaying = false;
  if (!audioEl) return;
  try {
    audioEl.pause();
    audioEl.currentTime = 0;
  } catch {
    // ignore
  }
}

/** Re-kick the MediaElement if the user still wants playback (after resume/pageshow). */
export function reviveSilentKeepAlive(): void {
  if (!wantPlaying) return;
  startSilentKeepAlive();
}

export function isSilentKeepAliveWanted(): boolean {
  return wantPlaying;
}
