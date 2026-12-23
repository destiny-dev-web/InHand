const CACHE='inhand-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Fresh from the network first, saved copy only when offline. Database requests are never saved.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/admin'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus():clients.openWindow('/')))});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};e.waitUntil(self.registration.showNotification(d.title||'InHand',{body:d.body||'',tag:d.tag,icon:'/icon-192.png',badge:'/icon-192.png',vibrate:[400,200,400,200,400]}))});
