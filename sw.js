const CACHE_NAME = 'tw-bird-pro-v1';
const ASSETS = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k !== CACHE_NAME && k !== 'tw-bird-real-audio-v1').map((k) => caches.delete(k))
  )));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('inaturalist.org') || e.request.url.includes('amazonaws.com')) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const clone = res.clone();
      caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
