// Guarda la app en el teléfono para abrirla sin internet. Suba el número al publicar cambios.
const V='remisiones-0.4.0',F=['./','index.html','jspdf.umd.min.js','tesseract.min.js','manifest.json','icon-192.png','icon-512.png'],
 L=['worker.min.js','tesseract-core-simd-lstm.js','tesseract-core-simd-lstm.wasm','spa.traineddata.gz'];
const R=f=>new Request(f,{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(F.map(R));await c.addAll(L.map(R)).catch(()=>{})}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('remisiones-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const g=()=>caches.match(q,{ignoreSearch:true});
 // La página busca primero la versión nueva; sin internet o si tarda, usa la guardada
 if(q.mode==='navigate')e.respondWith(Promise.race([fetch(q,{cache:'no-cache'}).then(r=>r.ok?r:Promise.reject()),new Promise((_,n)=>setTimeout(n,3000))]).catch(async()=>await g()||fetch(q)));
 else e.respondWith(g().then(r=>r||fetch(q)))});
