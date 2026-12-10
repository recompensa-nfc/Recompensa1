const C="recompensas-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin!==location.origin&&u.hostname!=="www.gstatic.com")return;
  e.respondWith(fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html",{ignoreSearch:true}))));
});
