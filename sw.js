/* Opens the app without internet. The page is fetched fresh when there is a connection. */
const NAME = 'liyaqati-v1', FILES = ['./', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('liyaqati-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  if (r.mode === 'navigate') e.respondWith(fetch(r).then(x => { if (x.ok) { const y = x.clone(); caches.open(NAME).then(c => c.put('./', y)); } return x; }).catch(() => caches.match('./')));
  else e.respondWith(caches.match(r).then(x => x || fetch(r)));
});
