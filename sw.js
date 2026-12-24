// Network first: always show the latest upload; use the saved copy only when offline.
const CACHE = 'steel-qty-v2';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => e.waitUntil((async () => {
  // Remove this app's old saved files (saved project data is not touched)
  for (const name of await caches.keys()) {
    if (name === CACHE) continue;
    const c = await caches.open(name);
    for (const req of await c.keys())
      if (req.url.startsWith(self.registration.scope)) await c.delete(req);
  }
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
  const own = new URL(e.request.url).origin === self.location.origin;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await (own ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request));
      if (res.ok || res.type === 'opaque') cache.put(e.request, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const saved = await cache.match(e.request, { ignoreSearch: own });
      if (saved) return saved;
      throw err;
    }
  })());
});
