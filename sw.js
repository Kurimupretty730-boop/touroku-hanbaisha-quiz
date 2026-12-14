const C='touroku720-v17-kumamoto-r7',A=['./','./index.html','./style.css','./data.js','./app.js','./manifest.webmanifest'];self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{cacheName:C}))));
// build: history-subtle-v14
