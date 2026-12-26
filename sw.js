// csGauge service worker: keeps an offline copy of the app.
// Online, it always fetches the latest files first, so edits show up without a version bump.
const C = 'csgauge-v1';
const CORE = ['./', 'manifest.webmanifest', 'brand/icon-192.png', 'brand/icon-512.png', 'brand/apple-touch-icon.png'];

self.addEventListener('install', e =>
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));

// Only this app's old caches: other projects share the same github.io address.
self.addEventListener('activate', e =>
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('csgauge-') && n !== C).map(n => caches.delete(n))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    try {
      const res = await fetch(e.request, { cache: 'no-cache' });
      if (res.ok) e.waitUntil(c.put(e.request, res.clone()));
      return res;
    } catch (err) {
      const hit = await c.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
