const CACHE_NAME = 'studycare-physics-auto';
const STATIC_ASSETS = ['./manifest.json', './logo.svg'];
const NETWORK_FIRST = ['./Chapterwise.html', './questions.js', './ai_questions.js', './firebase-config.js', './studycare_admin.html'];

// Install — pre-cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return Promise.all(STATIC_ASSETS.map(u => cache.add(u).catch(() => {})));
    }).then(() => self.skipWaiting())
  );
});

// Activate — clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch — network-first for app files, cache-first for static
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = event.request.url;

  // Don't cache: Firebase APIs, Google Fonts, CDN scripts
  if (
    url.includes('firebaseio.com') ||
    url.includes('firebasedatabase.app') ||
    url.includes('googleapis.com') ||
    url.includes('gstatic.com') ||
    url.includes('cdn.tailwindcss.com') ||
    url.includes('google.com')
  ) {
    return; // Let browser handle directly
  }

  // Network-first for HTML/JS — always fresh when online
  const isAppFile = NETWORK_FIRST.some(f => url.includes(f));
  if (isAppFile) {
    event.respondWith(
      fetch(event.request)
        .then(resp => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => {
          // Offline fallback to cache
          return caches.match(event.request);
        })
    );
    return;
  }

  // Cache-first for everything else
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
    })
  );
});

// Handle SKIP_WAITING message (for update notification)
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
