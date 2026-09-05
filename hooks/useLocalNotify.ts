'use client';

import { useCallback, useState } from 'react';

export type NotifyPermission = NotificationPermission | 'unsupported';

/**
 * Browser local Notification helper (user-gesture permission).
 * Honest: iOS Safari / PWA local notifications are limited or unavailable;
 * no push server / FCM.
 */
export function useLocalNotify(enabled: boolean) {
  const [permission, setPermission] = useState<NotifyPermission>(() => {
    if (typeof window === 'undefined' || typeof Notification === 'undefined') {
      return 'unsupported';
    }
    return Notification.permission;
  });

  const refresh = useCallback(() => {
    if (typeof window === 'undefined' || typeof Notification === 'undefined') {
      setPermission('unsupported');
      return 'unsupported' as NotifyPermission;
    }
    const p = Notification.permission;
    setPermission(p);
    return p as NotifyPermission;
  }, []);

  /** Must be called from a user gesture (first Enable). */
  const requestPermission = useCallback(async (): Promise<NotifyPermission> => {
    if (typeof window === 'undefined' || typeof Notification === 'undefined') {
      setPermission('unsupported');
      return 'unsupported';
    }
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result;
    } catch {
      setPermission(Notification.permission);
      return Notification.permission;
    }
  }, []);

  const notify = useCallback(
    (title: string, options?: { body?: string; tag?: string }) => {
      if (!enabled) return false;
      if (typeof window === 'undefined' || typeof Notification === 'undefined') return false;
      if (Notification.permission !== 'granted') return false;
      try {
        const n = new Notification(title, {
          body: options?.body,
          tag: options?.tag ?? 'aura-timer',
          silent: false,
        });
        // Auto-close after a quiet beat so toasts do not linger forever
        window.setTimeout(() => {
          try {
            n.close();
          } catch {
            // ignore
          }
        }, 8000);
        return true;
      } catch {
        return false;
      }
    },
    [enabled]
  );

  return {
    permission,
    supported: permission !== 'unsupported',
    requestPermission,
    notify,
    refresh,
  };
}

/** Imperative one-shot for non-hook call sites (e.g. focus interval). */
export function showLocalNotification(
  title: string,
  body?: string,
  tag = 'aura-timer'
): boolean {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') return false;
  if (Notification.permission !== 'granted') return false;
  try {
    const n = new Notification(title, { body, tag, silent: false });
    window.setTimeout(() => {
      try {
        n.close();
      } catch {
        // ignore
      }
    }, 8000);
    return true;
  } catch {
    return false;
  }
}
