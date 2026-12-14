const V='tr-2r-mxmufw32';const LISTA=['./',...["./assets/index-CfvG_Gro.css","./assets/Mapa-a6kZMJSm.css","./assets/index-edE4sRYB.js","./assets/Mapa-Bbq6S_4R.js"]];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(LISTA)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put('./',c));return x}).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(r).then(x=>x||fetch(r)))});