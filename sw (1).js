const C="tocaclub-v2";
const PRECACHE=["./","index.html","manifest.json","icon-192.png","favicon-64.png","logo-tocaclub.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRECACHE).catch(()=>{})));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const NO_CACHE=["googleapis.com","firebaseio.com","firestore","identitytoolkit","securetoken","google-analytics"];
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(NO_CACHE.some(d=>u.hostname.includes(d)))return; // nunca cachear APIs de Firebase
  if(u.origin!==location.origin&&u.hostname!=="www.gstatic.com"&&u.hostname!=="cdn.jsdelivr.net"&&u.hostname!=="fonts.googleapis.com"&&u.hostname!=="fonts.gstatic.com")return;
  e.respondWith(fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html",{ignoreSearch:true}))));
});
