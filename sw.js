// Minimal Service Worker — network-first, no aggressive caching
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  // Let browser handle requests normally
});
