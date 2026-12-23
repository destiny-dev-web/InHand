const CACHE='inhand-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Fresh from the network first, saved copy only when offline. Database requests are never saved.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/admin'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
