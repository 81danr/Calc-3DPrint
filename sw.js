const cacheName='kartifex-impressao-v1';
const assets=['./','./index.html','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(cacheName);await cache.addAll(assets);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('kartifex-impressao-')&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{if(event.request.method==='GET'&&new URL(event.request.url).origin===self.location.origin)event.respondWith((async()=>{const cache=await caches.open(cacheName);return await cache.match(event.request)||(event.request.mode==='navigate'?await cache.match('./index.html'):null)||fetch(event.request)})())});
