// 인터넷이 되면 새 버전을, 안 되면 저장해 둔 화면을 보여준다
const C='kidcheck-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png','manifest.json'])));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));}return r;}).catch(()=>caches.match(e.request).then(m=>m||Response.error())));});
