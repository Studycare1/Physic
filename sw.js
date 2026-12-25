// Studycare Physics — Service Worker
// Strategy: Network-first for everything (always fresh content when online)
// Offline: falls back to cache if available

const CACHE_NAME = 'studycare-accountancy-v3';
const CORE_FILES = ['./Chapterwise.html', './questions.js', './ai_questions.js', './firebase-config.js', './manifest.json', './logo.svg'];

// Install — cache core files
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return Promise.all(
        CORE_FILES.map(url => cache.add(url).catch(err => console.log('Cache miss:', url)))
      );
    }).then(() => self.skipWaiting())
  );
});

// Activate — clean old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch — network-first, fallback to cache
self.addEventListener('fetch', e => {
  const url = e.request.url;
  
  // Skip non-GET
  if (e.request.method !== 'GET') return;
  
  // Skip Firebase, Google APIs, CDNs
  if (
    url.includes('firebaseio.com') ||
    url.includes('firebasedatabase.app') ||
    url.includes('googleapis.com') ||
    url.includes('gstatic.com') ||
    url.includes('cdn.tailwindcss.com') ||
    url.includes('ipapi.co') ||
    url.includes('ipify.org')
  ) {
    return;
  }
  
  // Network-first strategy
  e.respondWith(
    fetch(e.request)
      .then(response => {
        // Cache successful responses
        if (response && response.ok) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(e.request, responseClone).catch(() => {});
          });
        }
        return response;
      })
      .catch(() => {
        // Offline fallback
        return caches.match(e.request).then(cached => {
          if (cached) return cached;
          // If HTML request fails and no cache, return offline page
          if (e.request.headers.get('accept')?.includes('text/html')) {
            return new Response(
              '<h1>You are offline</h1><p>Please check your internet connection and try again.</p>',
              { status: 503, headers: { 'Content-Type': 'text/html' } }
            );
          }
        });
      })
  );
});

// Message handler — skip waiting
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
