const CACHE_NAME = 'studycare-physics-v1';
const urlsToCache = ['./Chapterwise.html','./questions.js','./ai_questions.js','./firebase-config.js','./manifest.json','./logo.svg'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => Promise.all(urlsToCache.map(u => cache.add(u).catch(() => {}))))
    .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('firebase') || event.request.url.includes('googleapis') || event.request.url.includes('gstatic')) return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      const fetchPromise = fetch(event.request).then(resp => {
        if (resp.ok) { const clone = resp.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone)); }
        return resp;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
