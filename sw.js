self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((r) => r || fetch(e.request).then((resp) => {
      return caches.open('tapalka-v18').then((c) => { c.put(e.request, resp.clone()); return resp; });
    }).catch(() => caches.match('./index.html')))
  );
});
