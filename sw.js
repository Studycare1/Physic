// Minimal Service Worker — network-first, no caching issues
const CACHE = 'studycare-v1';

self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  // Let browser handle requests normally — no aggressive caching
  // This avoids stale content issues
});
