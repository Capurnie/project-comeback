const CACHE='project-comeback-web-v10';
const SHELL=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./splashscreen.png','./level-girls.png','./mission-board.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)));self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('project-comeback-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
if(req.mode==='navigate'){event.respondWith(fetch(req,{cache:'no-store'}).then(res=>{if(res.ok){const copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put('./index.html',copy)));}return res;}).catch(()=>caches.match('./index.html')));return;}
event.respondWith(fetch(req).catch(()=>caches.match(req)));});
