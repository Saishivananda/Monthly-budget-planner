const CACHE_NAME = 'budget-planner-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first so Supabase and live updates always stay fresh
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});