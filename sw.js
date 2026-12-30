/* Lets the portal be installed as an app. It always asks for the newest page first,
   and only uses the saved copy when there is no internet. Orders are never saved here. */
const CACHE = 'jbe-portal';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.origin + u.pathname;
  e.respondWith(fetch(r).then(x => {
    if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(key, c))); }
    return x;
  }).catch(async () => (await caches.match(key)) || Response.error()));
});
