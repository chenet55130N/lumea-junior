const CACHE = 'lumea-junior-hd-v2-3-avatars-1';
const PREFIX = 'lumea-junior-';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./avatars-v23.webp'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin||!req.url.startsWith(self.registration.scope))return;
  if(req.mode==='navigate') {event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(new URL('./index.html',self.registration.scope),copy)));}return response;}).catch(()=>caches.match(new URL('./index.html',self.registration.scope))));return;}
  event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
