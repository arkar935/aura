/**
 * Share a mix as a URL hash (#mix=…) — no server round-trip.
 * JSON → UTF-8 → base64url. Name/timestamp dropped to keep links short.
 */

import { SoundEngineState, SoundscapePresetBlueprint } from '@/lib/audio/types';
import { exportPresetAsBlueprint, parseBlueprintToState } from '@/lib/audio/presets';

function utf8ToBase64Url(json: string): string {
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(payload: string): string {
  const padded = payload + '==='.slice((payload.length + 3) % 4);
  const b64 = padded.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/** Slim blueprint for the URL (drops name + timestamp). */
export function slimBlueprintForShare(state: SoundEngineState): Omit<
  SoundscapePresetBlueprint,
  'name' | 'timestamp'
> & { version: string } {
  const full = exportPresetAsBlueprint(state, '');
  const { name: _n, timestamp: _t, ...slim } = full;
  return slim;
}

export function encodeMixPayload(state: SoundEngineState): string {
  return utf8ToBase64Url(JSON.stringify(slimBlueprintForShare(state)));
}

export function decodeMixPayload(payload: string): Partial<SoundEngineState> | null {
  try {
    const json = base64UrlToUtf8(payload);
    const parsed = JSON.parse(json) as Partial<SoundscapePresetBlueprint>;
    return parseBlueprintToState(parsed);
  } catch {
    return null;
  }
}

/**
 * Read mix from location.hash (#mix=…) or search (?mix=…).
 * Hash is preferred so the payload never hits the server.
 */
export function readMixFromLocation(
  hash: string = typeof window !== 'undefined' ? window.location.hash : '',
  search: string = typeof window !== 'undefined' ? window.location.search : ''
): Partial<SoundEngineState> | null {
  const fromHash = extractMixParam(hash.startsWith('#') ? hash.slice(1) : hash);
  if (fromHash) return decodeMixPayload(fromHash);

  const fromQuery = extractMixParam(search.startsWith('?') ? search.slice(1) : search);
  if (fromQuery) return decodeMixPayload(fromQuery);

  return null;
}

function extractMixParam(queryLike: string): string | null {
  if (!queryLike) return null;
  // Support both mix=… and lone key forms; also &mix= in multi-param hashes
  const parts = queryLike.split('&');
  for (const part of parts) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = decodeURIComponent(part.slice(0, eq));
    if (key === 'mix') {
      return part.slice(eq + 1); // keep payload raw (already base64url)
    }
  }
  return null;
}

export function hasMixInLocation(
  hash: string = typeof window !== 'undefined' ? window.location.hash : '',
  search: string = typeof window !== 'undefined' ? window.location.search : ''
): boolean {
  return Boolean(
    extractMixParam(hash.startsWith('#') ? hash.slice(1) : hash) ||
      extractMixParam(search.startsWith('?') ? search.slice(1) : search)
  );
}

/** Build absolute share URL with #mix= payload; optionally replaceState current tab. */
export function buildMixShareUrl(state: SoundEngineState, replaceCurrent = true): string {
  const payload = encodeMixPayload(state);
  const hash = `#mix=${payload}`;
  if (typeof window === 'undefined') return hash;

  const url = `${window.location.origin}${window.location.pathname}${window.location.search}${hash}`;
  if (replaceCurrent) {
    try {
      window.history.replaceState(null, '', hash);
    } catch {
      // ignore
    }
  }
  return url;
}

export async function copyMixShareLink(state: SoundEngineState): Promise<boolean> {
  try {
    const url = buildMixShareUrl(state, true);
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    return false;
  }
}
