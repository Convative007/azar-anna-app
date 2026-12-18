// Keeps the app working offline on set. Bump the version when files change.
const C='azar-anna-v4';
const FILES=['./','./index.html','./sky.jpg','./poster.jpg','./icon.png','./fonts/alfa-slab-one.woff2','./fonts/courier-prime-latin-400-normal.woff2','./fonts/courier-prime-latin-700-normal.woff2','./fonts/courier-prime-latin-400-italic.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET' || new URL(e.request.url).origin!==location.origin) return; // live sync data is never cached
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)); return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));});
