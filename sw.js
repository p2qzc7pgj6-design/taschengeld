// Bei jeder Aenderung an der App eine neue Nummer vergeben, sonst kommt sie nicht auf dem Handy an
const C='taschengeld-71c706b3',F=['./','manifest.webmanifest','figtree.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('taschengeld-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Gespeicherte Kopie zuerst: die App startet sofort und ohne Internet
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
