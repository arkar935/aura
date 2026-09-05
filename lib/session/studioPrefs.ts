/**
 * Quiet studio preferences (adaptive + field width) — local only.
 */

const KEY = 'aura.studioPrefs.v1';

export interface StudioPrefs {
  adaptiveEnabled: boolean;
  spatialFieldWidth: number;
}

const DEFAULTS: StudioPrefs = {
  adaptiveEnabled: false,
  spatialFieldWidth: 0.5,
};

export function loadStudioPrefs(): StudioPrefs {
  if (typeof window === 'undefined') return { ...DEFAULTS };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw) as Partial<StudioPrefs>;
    return {
      adaptiveEnabled: typeof parsed.adaptiveEnabled === 'boolean'
        ? parsed.adaptiveEnabled
        : DEFAULTS.adaptiveEnabled,
      spatialFieldWidth:
        typeof parsed.spatialFieldWidth === 'number'
          ? Math.max(0, Math.min(1, parsed.spatialFieldWidth))
          : DEFAULTS.spatialFieldWidth,
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveStudioPrefs(prefs: StudioPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    // ignore quota
  }
}
