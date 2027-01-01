// Hardy Here: the app moved from the root of the site to /app/.
// This file sits where the old service worker of the app lived, so a browser
// that still has that old worker fetches this file as its update. It removes
// only the old caches of this app and the old registration, then reloads the
// page, so the visitor sees the landing page instead of the cached old app.
// No page registers this file, and it handles no requests.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const prefix = 'workbox-precache-v2-' + self.location.origin + '/';
      for (const key of await caches.keys()) {
        if (key === prefix || key.startsWith('hardyhere-')) {
          await caches.delete(key);
        }
      }
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: 'window' });
      for (const client of windows) {
        if (typeof client.navigate === 'function') {
          client.navigate(client.url).catch(() => {});
        }
      }
    })(),
  );
});
