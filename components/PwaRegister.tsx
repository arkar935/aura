'use client';

import { useEffect } from 'react';

const SW_URL = '/sw.js';
const CACHE_PREFIX = 'aura-shell';

function isLocalhost(): boolean {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1';
}

async function unregisterAuraWorkers() {
  if (!('serviceWorker' in navigator)) return;
  const regs = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    regs.map(async (reg) => {
      const script =
        reg.active?.scriptURL ||
        reg.waiting?.scriptURL ||
        reg.installing?.scriptURL ||
        '';
      if (script.endsWith(SW_URL) || script.includes('/sw.js')) {
        await reg.unregister();
      }
    })
  );
  if ('caches' in window) {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX)).map((key) => caches.delete(key)));
  }
}

export function PwaRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    const skip = process.env.NODE_ENV !== 'production' || isLocalhost();
    if (skip) {
      void unregisterAuraWorkers();
      return;
    }

    void navigator.serviceWorker.register(SW_URL, { scope: '/' }).catch(() => undefined);
  }, []);

  return null;
}
