const version='within-v1'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll([
  './','index.html','style.css','app.js','icons.js','questions.js','logo.svg',
  'lake.webp','grain.png','dm-sans.woff2','fraunces.woff2','manifest.webmanifest','192.png','512.png'
])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('within-')&&k!==version).map(k=>caches.delete(k)))))
self.onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))
