// 保存分を優先（圏外でも動く）。差し替えは画面の「更新する」で行う
const C="mado-app",F=["./","index.html","data.js","app.js","manifest.json","icon.png","leaflet.js","leaflet.css","track.js","nippo.js","photos.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.cache==="reload"||u.pathname.endsWith("version.json"))return;if(/(upload|thumb)\.wikimedia\.org$/.test(u.hostname)){e.respondWith(caches.match(e.request.url,{cacheName:"mado-img"}).then(r=>r||fetch(e.request)));return}
 e.respondWith(caches.match(e.request,{cacheName:C}).then(r=>r||fetch(e.request).catch(()=>caches.match(e.request,{cacheName:C,ignoreSearch:true}))))});
