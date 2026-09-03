/* Aura app-shell service worker.
 * Caches HTML navigations, icons, and /_next/static/media fonts.
 * Never caches /_next JS/CSS chunks (avoids stale ChunkLoadError).
 * Does not intercept audio, worklets, wasm, or blob URLs.
 */
const CACHE = 'aura-shell-v1';
const PRECACHE = ['/', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).catch(() => undefined)
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.protocol === 'blob:' || url.protocol === 'data:') return;

  const dest = req.destination;
  if (dest === 'audio' || dest === 'audioworklet' || dest === 'worklet') return;
  if (url.pathname.endsWith('.wasm')) return;

  const isNextAsset = url.pathname.startsWith('/_next/');
  const isScriptOrStyle =
    dest === 'script' ||
    dest === 'style' ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css');

  if (isNextAsset && isScriptOrStyle) return;

  if (req.mode === 'navigate' || dest === 'document') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('/')))
    );
    return;
  }

  const isIcon =
    url.pathname === '/icon-192.png' ||
    url.pathname === '/icon-512.png' ||
    url.pathname === '/icon-192-maskable.png' ||
    url.pathname === '/icon-512-maskable.png' ||
    url.pathname === '/apple-touch-icon.png';
  const isFont = url.pathname.startsWith('/_next/static/media');

  if (!isIcon && !isFont) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
