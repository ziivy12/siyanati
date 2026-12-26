// يفتح الموقع دون اتصال: ملفات الواجهة من الشبكة أولًا ثم النسخة المحفوظة، والصور والمجسّمات من المحفوظ أولًا.
const V='siyanati-2',SHELL=['./','css/app.css','js/app.js','js/catalog.js','js/plan.js','js/store.js','js/icons.js','js/car3d.js','fonts/alexandria-ar.woff2','fonts/alexandria-la.woff2','img/pano-night-s.webp','img/icon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('siyanati-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const big=/\.(webp|glb|woff2|png|jpg)$/.test(u.pathname);
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r});
  e.respondWith(big?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
