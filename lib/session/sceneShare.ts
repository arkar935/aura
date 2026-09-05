/**
 * Scene share cards — mode + mix blueprint + optional tracker lane in URL.
 * Prefers #scene=… (hash stays client-side). Falls back to reading #mix=.
 */

import { SoundEngineState, SoundscapePresetBlueprint } from '@/lib/audio/types';
import { TrackerLane } from '@/lib/tracker/store';
import {
  decodeMixPayload,
  encodeMixPayload,
  slimBlueprintForShare,
} from '@/lib/session/mixShare';
import { parseBlueprintToState } from '@/lib/audio/presets';

export interface SceneSharePayload {
  v: 1;
  mix: ReturnType<typeof slimBlueprintForShare>;
  lane?: TrackerLane;
}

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

export function encodeScenePayload(
  state: SoundEngineState,
  lane?: TrackerLane | null
): string {
  const body: SceneSharePayload = {
    v: 1,
    mix: slimBlueprintForShare(state),
  };
  if (lane === 'working' || lane === 'personal') {
    body.lane = lane;
  }
  return utf8ToBase64Url(JSON.stringify(body));
}

export function decodeScenePayload(payload: string): {
  state: Partial<SoundEngineState> | null;
  lane?: TrackerLane;
} {
  try {
    const json = base64UrlToUtf8(payload);
    const parsed = JSON.parse(json) as SceneSharePayload | Partial<SoundscapePresetBlueprint>;
    if (parsed && typeof parsed === 'object' && 'v' in parsed && (parsed as SceneSharePayload).v === 1) {
      const scene = parsed as SceneSharePayload;
      const state = parseBlueprintToState(scene.mix as Partial<SoundscapePresetBlueprint>);
      const lane =
        scene.lane === 'working' || scene.lane === 'personal' ? scene.lane : undefined;
      return { state, lane };
    }
    // Legacy mix-shaped payload inside scene param
    const state = parseBlueprintToState(parsed as Partial<SoundscapePresetBlueprint>);
    return { state };
  } catch {
    return { state: null };
  }
}

function extractParam(queryLike: string, key: string): string | null {
  if (!queryLike) return null;
  const parts = queryLike.split('&');
  for (const part of parts) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    if (decodeURIComponent(part.slice(0, eq)) === key) {
      return part.slice(eq + 1);
    }
  }
  return null;
}

export function readSceneFromLocation(
  hash: string = typeof window !== 'undefined' ? window.location.hash : '',
  search: string = typeof window !== 'undefined' ? window.location.search : ''
): { state: Partial<SoundEngineState> | null; lane?: TrackerLane } {
  const h = hash.startsWith('#') ? hash.slice(1) : hash;
  const s = search.startsWith('?') ? search.slice(1) : search;

  const sceneHash = extractParam(h, 'scene');
  if (sceneHash) return decodeScenePayload(sceneHash);
  const sceneQuery = extractParam(s, 'scene');
  if (sceneQuery) return decodeScenePayload(sceneQuery);

  // Backward-compatible mix links
  const mixHash = extractParam(h, 'mix');
  if (mixHash) return { state: decodeMixPayload(mixHash) };
  const mixQuery = extractParam(s, 'mix');
  if (mixQuery) return { state: decodeMixPayload(mixQuery) };

  return { state: null };
}

export function buildSceneShareUrl(
  state: SoundEngineState,
  lane?: TrackerLane | null,
  replaceCurrent = true
): string {
  const payload = encodeScenePayload(state, lane);
  const hash = `#scene=${payload}`;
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

export interface SceneShareCopyOpts {
  /** Localized mode name for clipboard card text. */
  modeLabel?: string;
  /** Localized lane label (Working / Personal). */
  laneLabel?: string;
}

function buildSceneClipboardText(
  url: string,
  state: SoundEngineState,
  lane?: TrackerLane | null,
  opts?: SceneShareCopyOpts
): string {
  const modeName = (opts?.modeLabel ?? state.mode).trim() || state.mode;
  const laneName =
    lane === 'working' || lane === 'personal'
      ? (opts?.laneLabel ?? lane).trim()
      : '';
  if (laneName) {
    return `Aura · ${modeName} · ${laneName}\n${url}`;
  }
  return `Aura · ${modeName}\n${url}`;
}

export async function copySceneShareLink(
  state: SoundEngineState,
  lane?: TrackerLane | null,
  opts?: SceneShareCopyOpts
): Promise<boolean> {
  try {
    const url = buildSceneShareUrl(state, lane, true);
    await navigator.clipboard.writeText(buildSceneClipboardText(url, state, lane, opts));
    return true;
  } catch {
    // Fallback: still try mix-only link encoding
    try {
      const mix = encodeMixPayload(state);
      const url = `${window.location.origin}${window.location.pathname}${window.location.search}#mix=${mix}`;
      await navigator.clipboard.writeText(buildSceneClipboardText(url, state, lane, opts));
      return true;
    } catch {
      return false;
    }
  }
}
