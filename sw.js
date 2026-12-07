const scope = self.registration.scope;
const prefix = 'kartifex-impressao:' + scope + ':';
const cacheName = prefix + 'v3-profiles';
const files = ['index.html', 'app.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const absolute = file => new URL(file, scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(files.map(file => new Request(absolute(file), {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const url = request.mode === 'navigate' ? absolute('index.html') : request.url;
    return await cache.match(url, {ignoreSearch: true}) || Response.error();
  })());
});
