const V='tecla-v32';
const CORE=['./','index.html','data/catalog.js','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const fresh=/\/$|index\.html$|catalog\.js$|manifest\.webmanifest$/.test(u.pathname);
  const save=res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res};
  e.respondWith(fresh?fetch(r).then(save).catch(()=>caches.match(r)):caches.match(r).then(m=>m||fetch(r).then(save)))});
