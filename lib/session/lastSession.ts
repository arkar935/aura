/**
 * Quiet local last-session memory (no account).
 * Persists mode, mixer snapshot, sit module, and sit length.
 * Never stores recordings or blobs.
 */

import {
  SoundEngineState,
  SoundscapeMode,
  SoundscapePresetBlueprint,
} from '@/lib/audio/types';
import { exportPresetAsBlueprint, parseBlueprintToState } from '@/lib/audio/presets';

export const LAST_SESSION_KEY = 'aura_last_session';
export const LAST_SESSION_VERSION = 1;

export interface LastSessionV1 {
  v: typeof LAST_SESSION_VERSION;
  mode: SoundscapeMode;
  /** Mixer snapshot compatible with parseBlueprintToState / loadBlueprint */
  mix: SoundscapePresetBlueprint;
  sitModuleId: string;
  targetSessionMinutes: number | null;
  updatedAt: string;
}

export type LastSession = LastSessionV1;

const VALID_MODES: SoundscapeMode[] = ['focus', 'relax', 'sleep', 'flow', 'abyss'];

let debounceTimer: ReturnType<typeof setTimeout> | null = null;

export function getLastSession(): LastSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LAST_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LastSessionV1>;
    if (!parsed || parsed.v !== LAST_SESSION_VERSION) return null;
    if (!parsed.mode || !VALID_MODES.includes(parsed.mode)) return null;
    if (!parsed.mix || typeof parsed.mix !== 'object') return null;
    if (typeof parsed.sitModuleId !== 'string' || !parsed.sitModuleId) return null;
    const minutes =
      parsed.targetSessionMinutes === null || parsed.targetSessionMinutes === undefined
        ? null
        : typeof parsed.targetSessionMinutes === 'number'
          ? parsed.targetSessionMinutes
          : null;
    return {
      v: LAST_SESSION_VERSION,
      mode: parsed.mode,
      mix: parsed.mix as SoundscapePresetBlueprint,
      sitModuleId: parsed.sitModuleId,
      targetSessionMinutes: minutes,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function setLastSession(input: {
  mode: SoundscapeMode;
  state: SoundEngineState;
  sitModuleId: string;
  targetSessionMinutes: number | null;
}): void {
  if (typeof window === 'undefined') return;
  try {
    const mix = exportPresetAsBlueprint(input.state, `Aura · ${input.mode}`);
    const payload: LastSessionV1 = {
      v: LAST_SESSION_VERSION,
      mode: input.mode,
      mix,
      sitModuleId: input.sitModuleId,
      targetSessionMinutes: input.targetSessionMinutes,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(LAST_SESSION_KEY, JSON.stringify(payload));
  } catch {
    // Quota or private mode — fail quietly
  }
}

/** Debounced write so mixer sliders do not thrash localStorage. */
export function scheduleSaveLastSession(
  input: {
    mode: SoundscapeMode;
    state: SoundEngineState;
    sitModuleId: string;
    targetSessionMinutes: number | null;
  },
  delayMs = 700
): void {
  if (typeof window === 'undefined') return;
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    setLastSession(input);
  }, delayMs);
}

export function clearLastSession(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(LAST_SESSION_KEY);
  } catch {
    // ignore
  }
}

/** Apply stored mix → Partial engine state for loadBlueprint. */
export function lastSessionMixToState(session: LastSession): Partial<SoundEngineState> | null {
  return parseBlueprintToState(session.mix);
}

const SIT_SHORT: Record<string, { en: string; my: string }> = {
  'module-breath': { en: 'Breath', my: 'အသက်ရှူ' },
  'module-mind': { en: 'Mind', my: 'စိတ်' },
  'module-history': { en: 'Lineage', my: 'မျိုးဆက်' },
  'module-body': { en: 'Body', my: 'ကိုယ်' },
  'module-metta': { en: 'Metta', my: 'မေတ္တာ' },
  'module-sound': { en: 'Sound', my: 'အသံ' },
};

export function shortSitLabel(moduleId: string, language: 'en' | 'my'): string {
  return SIT_SHORT[moduleId]?.[language] ?? (language === 'my' ? 'ထိုင်မှု' : 'Sit');
}

export function formatContinueLabel(
  modeName: string,
  sitModuleId: string,
  language: 'en' | 'my',
  continueWord: string
): string {
  const sit = shortSitLabel(sitModuleId, language);
  return `${continueWord} · ${modeName} · ${sit}`;
}
