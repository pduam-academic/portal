/* PDUAM Mobile Read-Only PWA Service Worker
 * Strictly scoped to /mobile/ — NEVER intercepts or caches root desktop pages.
 * Uses Network-First for the app shell so updates show immediately when online,
 * while falling back to the cached shell when offline in low-signal exam halls.
 * API responses are cached in IndexedDB (not here) with a visible Last Synced timestamp.
 */
const CACHE_NAME = 'pduam-mobile-shell-v1';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json'
];
const OPTIONAL_ICONS = [
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL_ASSETS);
    // Optional icons: ignore failures if user hasn't copied icons yet
    await Promise.allSettled(OPTIONAL_ICONS.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (res && res.ok) await cache.put(url, res);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith('pduam-mobile-shell-') && k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Safety guard: strictly handle only same-origin requests inside /mobile/
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith('/mobile/')) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const networkResp = await fetch(req, { cache: 'no-store' });
      if (networkResp && networkResp.ok) {
        cache.put(req, networkResp.clone());
      }
      return networkResp;
    } catch (_) {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      if (req.mode === 'navigate') {
        const shell = await cache.match('./index.html') || await cache.match('./');
        if (shell) return shell;
      }
      return new Response('Offline — please reconnect once to cache PDUAM Quick View.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
