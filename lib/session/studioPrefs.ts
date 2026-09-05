/**
 * Quiet studio preferences (adaptive + field width + favorites) — local only.
 */

import { SOUNDSCAPE_MODES, SoundscapeMode } from '@/lib/audio/types';

const KEY = 'aura.studioPrefs.v1';

export interface StudioPrefs {
  adaptiveEnabled: boolean;
  spatialFieldWidth: number;
  /** Pinned modes float to the top of ModeSwitcher / tracker chips. */
  favoriteModes: SoundscapeMode[];
}

const DEFAULTS: StudioPrefs = {
  adaptiveEnabled: false,
  spatialFieldWidth: 0.5,
  favoriteModes: [],
};

function sanitizeFavorites(raw: unknown): SoundscapeMode[] {
  if (!Array.isArray(raw)) return [];
  const allowed = new Set<string>(SOUNDSCAPE_MODES);
  const out: SoundscapeMode[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && allowed.has(item) && !out.includes(item as SoundscapeMode)) {
      out.push(item as SoundscapeMode);
    }
  }
  return out.slice(0, SOUNDSCAPE_MODES.length);
}

export function loadStudioPrefs(): StudioPrefs {
  if (typeof window === 'undefined') return { ...DEFAULTS, favoriteModes: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS, favoriteModes: [] };
    const parsed = JSON.parse(raw) as Partial<StudioPrefs>;
    return {
      adaptiveEnabled: typeof parsed.adaptiveEnabled === 'boolean'
        ? parsed.adaptiveEnabled
        : DEFAULTS.adaptiveEnabled,
      spatialFieldWidth:
        typeof parsed.spatialFieldWidth === 'number'
          ? Math.max(0, Math.min(1, parsed.spatialFieldWidth))
          : DEFAULTS.spatialFieldWidth,
      favoriteModes: sanitizeFavorites(parsed.favoriteModes),
    };
  } catch {
    return { ...DEFAULTS, favoriteModes: [] };
  }
}

export function saveStudioPrefs(prefs: StudioPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        ...prefs,
        favoriteModes: sanitizeFavorites(prefs.favoriteModes),
      })
    );
  } catch {
    // ignore quota
  }
}

/** Favorites first (stable within each group), then the rest of SOUNDSCAPE_MODES order. */
export function sortModesWithFavorites(
  favorites: readonly SoundscapeMode[],
  modes: readonly SoundscapeMode[] = SOUNDSCAPE_MODES
): SoundscapeMode[] {
  const favSet = new Set(favorites);
  const head = modes.filter(m => favSet.has(m));
  const tail = modes.filter(m => !favSet.has(m));
  return [...head, ...tail];
}
