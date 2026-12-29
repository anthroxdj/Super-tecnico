self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
self.addEventListener('install',e=>{e.waitUntil(caches.open('st-v1').then(c=>c.addAll(['./','./index.html','./manifest.json','./icone-192.png','./icone-512.png'])))});
