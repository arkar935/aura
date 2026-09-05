'use client';

import { useEffect } from 'react';

/** Mount Analytics / Speed Insights after hydration via inject (no RSC bailout digests). */
export function VercelInsights() {
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [{ inject }, { injectSpeedInsights }] = await Promise.all([
          import('@vercel/analytics'),
          import('@vercel/speed-insights'),
        ]);
        if (cancelled) return;
        inject();
        injectSpeedInsights();
      } catch {
        // Ignore analytics failures.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
