'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActiveTrackerSession,
  TrackerHistoryEntry,
  TrackerLane,
  TrackerPersisted,
  TRACKER_HISTORY_CAP,
  computeElapsedMs,
  computeInsights,
  computeTrackRecord,
  loadTrackerStore,
  newSessionId,
  saveTrackerStore,
} from '@/lib/tracker/store';
import { useLocalNotify } from '@/hooks/useLocalNotify';

export interface UseTimeTrackerOptions {
  goalCompleteTitle: string;
  goalCompleteBody: (lane: TrackerLane, minutes: number) => string;
}

export type LogFilter = 'all' | TrackerLane;

export function useTimeTracker(opts: UseTimeTrackerOptions) {
  const [store, setStore] = useState<TrackerPersisted>(() => loadTrackerStore());
  const [now, setNow] = useState(() =>
    typeof Date !== 'undefined' ? Date.now() : 0
  );
  /** Quiet optional note attached on next Stop & save */
  const [sessionNote, setSessionNote] = useState('');

  const notifyApi = useLocalNotify(store.notifyEnabled);
  const isRunning = store.active?.runningSince != null;

  const optsRef = useRef(opts);
  const notifyRef = useRef(notifyApi);
  const storeSnapshot = useRef(store);

  // Keep refs in sync via layout-safe effect (not during render assignment)
  useEffect(() => {
    optsRef.current = opts;
    notifyRef.current = notifyApi;
    storeSnapshot.current = store;
  }, [opts, notifyApi, store]);

  useEffect(() => {
    saveTrackerStore(store);
  }, [store]);

  // Tick + goal notify inside the interval (no setState-in-effect cascade)
  useEffect(() => {
    if (!isRunning) return;

    const id = window.setInterval(() => {
      const ts = Date.now();
      setNow(ts);

      const active = storeSnapshot.current.active;
      if (!active || active.goalMs == null || active.goalNotified) return;
      if (active.runningSince == null) return;
      const elapsed = computeElapsedMs(active, ts);
      if (elapsed < active.goalMs) return;

      const mins = Math.round(active.goalMs / 60000);
      const { goalCompleteTitle, goalCompleteBody } = optsRef.current;

      setStore(prev => {
        if (!prev.active || prev.active.goalNotified) return prev;
        if (prev.active.id !== active.id) return prev;
        return {
          ...prev,
          active: { ...prev.active, goalNotified: true },
        };
      });

      notifyRef.current.notify(goalCompleteTitle, {
        body: goalCompleteBody(active.lane, mins),
        tag: `aura-tracker-goal-${active.id}`,
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [isRunning]);

  // Visibility / focus self-heal
  useEffect(() => {
    const heal = () => {
      setNow(Date.now());
      setStore(loadTrackerStore());
    };
    const onVis = () => {
      if (document.visibilityState === 'visible') heal();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('focus', heal);
    window.addEventListener('pageshow', heal);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('focus', heal);
      window.removeEventListener('pageshow', heal);
    };
  }, []);

  const elapsedMs = store.active ? computeElapsedMs(store.active, now) : 0;

  const patch = useCallback((fn: (prev: TrackerPersisted) => TrackerPersisted) => {
    setStore(prev => fn(prev));
  }, []);

  const setLane = useCallback(
    (lane: TrackerLane) => {
      patch(prev => {
        if (prev.active) return prev;
        return { ...prev, preferredLane: lane };
      });
    },
    [patch]
  );

  const setGoalMs = useCallback(
    (goalMs: number | null) => {
      patch(prev => {
        if (prev.active) {
          const elapsed = computeElapsedMs(prev.active);
          return {
            ...prev,
            preferredGoalMs: goalMs,
            active: {
              ...prev.active,
              goalMs,
              goalNotified: goalMs != null && elapsed >= goalMs,
            },
          };
        }
        return { ...prev, preferredGoalMs: goalMs };
      });
    },
    [patch]
  );

  const start = useCallback(() => {
    setSessionNote('');
    patch(prev => {
      if (prev.active) return prev;
      const nowTs = Date.now();
      const active: ActiveTrackerSession = {
        id: newSessionId(),
        lane: prev.preferredLane,
        goalMs: prev.preferredGoalMs,
        runningSince: nowTs,
        elapsedMsAtPause: 0,
        sessionStartedAt: nowTs,
        goalNotified: false,
      };
      return { ...prev, active };
    });
    setNow(Date.now());
  }, [patch]);

  const pause = useCallback(() => {
    patch(prev => {
      if (!prev.active || prev.active.runningSince == null) return prev;
      const elapsed = computeElapsedMs(prev.active, Date.now());
      return {
        ...prev,
        active: {
          ...prev.active,
          runningSince: null,
          elapsedMsAtPause: elapsed,
        },
      };
    });
    setNow(Date.now());
  }, [patch]);

  const resume = useCallback(() => {
    patch(prev => {
      if (!prev.active || prev.active.runningSince != null) return prev;
      return {
        ...prev,
        active: {
          ...prev.active,
          runningSince: Date.now(),
        },
      };
    });
    setNow(Date.now());
  }, [patch]);

  const stopAndSave = useCallback(() => {
    const note = sessionNote.trim().slice(0, 160);
    patch(prev => {
      if (!prev.active) return prev;
      const endedAt = Date.now();
      const durationMs = computeElapsedMs(prev.active, endedAt);
      const history: TrackerHistoryEntry[] =
        durationMs >= 1000
          ? [
              {
                id: prev.active.id,
                lane: prev.active.lane,
                startedAt: prev.active.sessionStartedAt,
                endedAt,
                durationMs,
                goalMs: prev.active.goalMs,
                ...(note ? { note } : {}),
              },
              ...prev.history,
            ].slice(0, TRACKER_HISTORY_CAP)
          : prev.history;
      return {
        ...prev,
        active: null,
        history,
        preferredLane: prev.active.lane,
        preferredGoalMs: prev.active.goalMs,
      };
    });
    setSessionNote('');
    setNow(Date.now());
  }, [patch, sessionNote]);

  const clearHistory = useCallback(() => {
    patch(prev => ({ ...prev, history: [] }));
  }, [patch]);

  const exportHistoryJson = useCallback(() => {
    if (typeof window === 'undefined') return;
    const payload = {
      exportedAt: new Date().toISOString(),
      v: store.v,
      history: store.history,
      record: computeTrackRecord(store.history, Date.now()),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aura-tracker-logs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [store.history, store.v]);

  const enableNotifications = useCallback(async () => {
    const result = await notifyApi.requestPermission();
    const ok = result === 'granted';
    patch(prev => ({ ...prev, notifyEnabled: ok }));
    return result;
  }, [notifyApi, patch]);

  const disableNotifications = useCallback(() => {
    patch(prev => ({ ...prev, notifyEnabled: false }));
  }, [patch]);

  const insights = useMemo(
    () => computeInsights(store.history, store.active, now),
    [store.history, store.active, now]
  );

  const record = useMemo(
    () => computeTrackRecord(store.history, now),
    [store.history, now]
  );

  const history = store.history;

  const progress =
    store.active?.goalMs && store.active.goalMs > 0
      ? Math.min(1, elapsedMs / store.active.goalMs)
      : null;

  return {
    hydrated: true,
    lane: store.active?.lane ?? store.preferredLane,
    goalMs: store.active?.goalMs ?? store.preferredGoalMs,
    active: store.active,
    isRunning: !!isRunning,
    isPaused: !!store.active && store.active.runningSince == null,
    isIdle: !store.active,
    elapsedMs,
    progress,
    insights,
    record,
    history,
    sessionNote,
    setSessionNote,
    notifyEnabled: store.notifyEnabled,
    notifyPermission: notifyApi.permission,
    notifySupported: notifyApi.supported,
    setLane,
    setGoalMs,
    start,
    pause,
    resume,
    stopAndSave,
    clearHistory,
    exportHistoryJson,
    enableNotifications,
    disableNotifications,
  };
}
