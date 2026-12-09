/* Service worker: aplikace funguje offline po prvním načtení (jen při hostingu přes http/https). */
const CACHE = 'dp-ostrov-v1-1';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const put = r => { if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; };
  if (u.origin === self.location.origin) {
    e.respondWith(fetch(e.request).then(put).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
  } else if (['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(u.hostname)) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(put)));
  }
});
