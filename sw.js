const C="mibalance-036ecfff",F=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("mibalance-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method==="GET"&&e.request.url.startsWith(self.location.origin))e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
self.addEventListener("push",e=>e.waitUntil((async()=>{
 let body="Tienes un pago próximo. Abre la app para verlo.";
 try{const r=await(await caches.open("mb-avisos")).match("avisos.json"),a=await r.json(),d=new Date(),t=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const hoy=a.items.filter(x=>x.d===t).map(x=>x.t);
  if(a.test&&Date.now()-a.test<120000)body="Prueba correcta: los avisos funcionan.";else if(hoy.length)body=hoy.join(" · ")}catch(x){}
 await self.registration.showNotification("Mi Balance",{body,icon:"icon-192.png",tag:"mibalance"})})()));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(w=>w.length?w[0].focus():clients.openWindow("./")))});
