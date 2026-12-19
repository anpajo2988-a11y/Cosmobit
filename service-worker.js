/* COSMOBIT - service worker: guarda la app para usarla sin conexión.
   Si actualizas algún archivo, cambia el número de VERSION para que los teléfonos descarguen la versión nueva. */
const VERSION='cosmobit-v1';
const ARCHIVOS=['./','./index.html','./style.css','./script.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>Promise.allSettled(ARCHIVOS.map(u=>c.add(u)))).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(res=>{
    if(res&&res.ok){const copia=res.clone();caches.open(VERSION).then(x=>x.put(r,copia))}
    return res;
  }).catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error())));
});
