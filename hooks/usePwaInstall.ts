'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

const IOS_DISMISS_KEY = 'aura_ios_install_dismissed';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(display-mode: standalone)').matches) return true;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return nav.standalone === true;
}

function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return ios && !('MSStream' in window);
}

const hintListeners = new Set<() => void>();

function emitHint() {
  hintListeners.forEach((listener) => listener());
}

function subscribeStandalone(onChange: () => void) {
  if (typeof window === 'undefined') return () => undefined;
  const media = window.matchMedia('(display-mode: standalone)');
  media.addEventListener('change', onChange);
  window.addEventListener('appinstalled', onChange);
  return () => {
    media.removeEventListener('change', onChange);
    window.removeEventListener('appinstalled', onChange);
  };
}

function subscribeIosHint(onChange: () => void) {
  hintListeners.add(onChange);
  return () => {
    hintListeners.delete(onChange);
  };
}

function getIosHint(): boolean {
  if (typeof window === 'undefined') return false;
  if (isStandalone()) return false;
  if (!isIosDevice()) return false;
  try {
    return window.localStorage.getItem(IOS_DISMISS_KEY) !== '1';
  } catch {
    return true;
  }
}

export function usePwaInstall() {
  const installed = useSyncExternalStore(subscribeStandalone, isStandalone, () => false);
  const showIosHintRaw = useSyncExternalStore(subscribeIosHint, getIosHint, () => false);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferred(null);
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferred) return;
    await deferred.prompt();
    try {
      await deferred.userChoice;
    } catch {
      /* ignore */
    }
    setDeferred(null);
  }, [deferred]);

  const dismissIos = useCallback(() => {
    try {
      window.localStorage.setItem(IOS_DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
    emitHint();
  }, []);

  return {
    canInstall: Boolean(deferred) && !installed,
    installed,
    showIosHint: showIosHintRaw && !installed && !deferred,
    promptInstall,
    dismissIos,
  };
}
