const VERSION='dev-trade-static-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(['/','/styles.css','/ai.css','/app.js','/manifest.json','/icon.svg']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request)));});
