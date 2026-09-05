/**
 * Local Working / Personal time tracker.
 * Wall-clock self-heal so kill / refresh / background do not lose elapsed time.
 * No account, no server.
 */

export type TrackerLane = 'working' | 'personal';

export const TRACKER_STORAGE_KEY = 'aura_time_tracker';
export const TRACKER_VERSION = 1 as const;
export const TRACKER_HISTORY_CAP = 40;

export const GOAL_PRESETS_MS = [
  25 * 60 * 1000,
  50 * 60 * 1000,
  90 * 60 * 1000,
] as const;

export interface ActiveTrackerSession {
  id: string;
  lane: TrackerLane;
  /** Soft goal; null = open-ended */
  goalMs: number | null;
  /** Wall clock when the current running segment began; null while paused */
  runningSince: number | null;
  /** Elapsed ms accumulated at last pause (or 0 at fresh start) */
  elapsedMsAtPause: number;
  /** Session wall start (first Start) for history */
  sessionStartedAt: number;
  /** Goal notify already fired for this session */
  goalNotified: boolean;
}

export interface TrackerHistoryEntry {
  id: string;
  lane: TrackerLane;
  startedAt: number;
  endedAt: number;
  durationMs: number;
  goalMs: number | null;
}

export interface TrackerPersisted {
  v: typeof TRACKER_VERSION;
  active: ActiveTrackerSession | null;
  history: TrackerHistoryEntry[];
  /** User opted into local notifications */
  notifyEnabled: boolean;
  preferredLane: TrackerLane;
  preferredGoalMs: number | null;
}

const DEFAULT_STORE: TrackerPersisted = {
  v: TRACKER_VERSION,
  active: null,
  history: [],
  notifyEnabled: false,
  preferredLane: 'working',
  preferredGoalMs: GOAL_PRESETS_MS[0],
};

function isLane(v: unknown): v is TrackerLane {
  return v === 'working' || v === 'personal';
}

function finiteNum(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

function healActive(raw: unknown): ActiveTrackerSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  if (typeof o.id !== 'string' || !o.id) return null;
  if (!isLane(o.lane)) return null;
  const goalMs =
    o.goalMs === null || o.goalMs === undefined
      ? null
      : finiteNum(o.goalMs);
  if (o.goalMs !== null && o.goalMs !== undefined && goalMs === null) return null;
  if (goalMs !== null && goalMs < 0) return null;

  const runningSince =
    o.runningSince === null || o.runningSince === undefined
      ? null
      : finiteNum(o.runningSince);
  if (o.runningSince !== null && o.runningSince !== undefined && runningSince === null) {
    return null;
  }

  const elapsedMsAtPause = finiteNum(o.elapsedMsAtPause) ?? 0;
  if (elapsedMsAtPause < 0) return null;

  const sessionStartedAt = finiteNum(o.sessionStartedAt) ?? runningSince ?? Date.now();
  const goalNotified = o.goalNotified === true;

  return {
    id: o.id,
    lane: o.lane,
    goalMs,
    runningSince,
    elapsedMsAtPause,
    sessionStartedAt,
    goalNotified,
  };
}

function healHistory(raw: unknown): TrackerHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  const out: TrackerHistoryEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const o = item as Record<string, unknown>;
    if (typeof o.id !== 'string' || !o.id) continue;
    if (!isLane(o.lane)) continue;
    const startedAt = finiteNum(o.startedAt);
    const endedAt = finiteNum(o.endedAt);
    const durationMs = finiteNum(o.durationMs);
    if (startedAt === null || endedAt === null || durationMs === null) continue;
    if (durationMs < 0 || endedAt < startedAt) continue;
    const goalMs =
      o.goalMs === null || o.goalMs === undefined
        ? null
        : finiteNum(o.goalMs);
    out.push({
      id: o.id,
      lane: o.lane,
      startedAt,
      endedAt,
      durationMs,
      goalMs,
    });
    if (out.length >= TRACKER_HISTORY_CAP) break;
  }
  return out;
}

/** Load + heal corrupted / partial JSON safely. */
export function loadTrackerStore(): TrackerPersisted {
  if (typeof window === 'undefined') return { ...DEFAULT_STORE, history: [] };
  try {
    const raw = localStorage.getItem(TRACKER_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STORE, history: [] };
    const parsed = JSON.parse(raw) as Partial<TrackerPersisted>;
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_STORE, history: [] };
    }
    return {
      v: TRACKER_VERSION,
      active: healActive(parsed.active),
      history: healHistory(parsed.history),
      notifyEnabled: parsed.notifyEnabled === true,
      preferredLane: isLane(parsed.preferredLane) ? parsed.preferredLane : 'working',
      preferredGoalMs:
        parsed.preferredGoalMs === null || parsed.preferredGoalMs === undefined
          ? GOAL_PRESETS_MS[0]
          : finiteNum(parsed.preferredGoalMs) ?? GOAL_PRESETS_MS[0],
    };
  } catch {
    return { ...DEFAULT_STORE, history: [] };
  }
}

export function saveTrackerStore(store: TrackerPersisted): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: TrackerPersisted = {
      v: TRACKER_VERSION,
      active: store.active,
      history: store.history.slice(0, TRACKER_HISTORY_CAP),
      notifyEnabled: store.notifyEnabled,
      preferredLane: store.preferredLane,
      preferredGoalMs: store.preferredGoalMs,
    };
    localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Quota / private mode — fail quietly
  }
}

/** Wall-clock elapsed for an active session. */
export function computeElapsedMs(active: ActiveTrackerSession, now = Date.now()): number {
  if (active.runningSince != null) {
    return Math.max(0, active.elapsedMsAtPause + (now - active.runningSince));
  }
  return Math.max(0, active.elapsedMsAtPause);
}

export function formatElapsed(ms: number): string {
  const totalSec = Math.floor(Math.max(0, ms) / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

export function formatCompactDuration(ms: number): string {
  const totalMin = Math.floor(Math.max(0, ms) / 60000);
  if (totalMin < 60) return `${totalMin}m`;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function startOfLocalDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function startOfLocalWeek(ts: number): number {
  const d = new Date(ts);
  const day = d.getDay(); // 0 Sun
  const diff = day === 0 ? 6 : day - 1; // Monday-start week
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - diff);
  return d.getTime();
}

export interface LaneTotals {
  working: number;
  personal: number;
}

/** Sum history (+ optional live active) for today / this week. */
export function computeInsights(
  history: TrackerHistoryEntry[],
  active: ActiveTrackerSession | null,
  now = Date.now()
): { today: LaneTotals; week: LaneTotals } {
  const todayStart = startOfLocalDay(now);
  const weekStart = startOfLocalWeek(now);
  const today: LaneTotals = { working: 0, personal: 0 };
  const week: LaneTotals = { working: 0, personal: 0 };

  for (const entry of history) {
    if (entry.endedAt >= todayStart) {
      today[entry.lane] += entry.durationMs;
    }
    if (entry.endedAt >= weekStart) {
      week[entry.lane] += entry.durationMs;
    }
  }

  if (active) {
    const live = computeElapsedMs(active, now);
    if (active.sessionStartedAt >= todayStart || now >= todayStart) {
      today[active.lane] += live;
    }
    if (active.sessionStartedAt >= weekStart || now >= weekStart) {
      week[active.lane] += live;
    }
  }

  return { today, week };
}

export function newSessionId(): string {
  return `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
