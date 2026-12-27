const C='taschengeld-2',F=['./','manifest.webmanifest','gabarito.woff2','figtree.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('taschengeld-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Erst Internet (damit Updates ankommen), sonst oder nach 2,5 s die gespeicherte Kopie
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const kopie=()=>caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true});
  const netz=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request.mode==='navigate'?'./':e.request,r.clone())}return r});
  e.waitUntil(netz.catch(()=>{}));
  const spaet=new Promise(f=>setTimeout(f,2500)).then(kopie).then(r=>r||netz);
  e.respondWith(Promise.race([netz,spaet]).catch(async()=>await kopie()||Response.error()));
});
