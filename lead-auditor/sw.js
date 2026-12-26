const V='auditor-3',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','arabic-400.woff2','arabic-700.woff2','latin-400.woff2','latin-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('auditor-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Daily English clears every cache on this origin when it updates, so missing files are fetched and stored again.
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 const k=e.request.mode=='navigate'?'./':e.request;
 e.respondWith(caches.open(V).then(async c=>{const r=await c.match(k,{ignoreSearch:true});if(r)return r;const n=await fetch(e.request);if(n.ok){c.put(k,n.clone());if(k=='./')e.waitUntil(c.addAll(F.map(u=>new Request(u,{cache:'reload'}))).catch(()=>{}))}return n}))});
