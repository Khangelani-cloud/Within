const version='within-v2'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll([
  './','index.html','style.css','app.js','icons.js','questions.js','logo.svg',
  'lake.webp','grain.png','dm-sans.woff2','fraunces.woff2','manifest.webmanifest','192.png','512.png','maskable.png'
])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('within-')&&k!==version).map(k=>caches.delete(k)))))
self.onfetch = event => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== location.origin) return
  event.respondWith(caches.open(version).then(async cache => {
    const hit = await cache.match(event.request, {ignoreSearch:true})
    return hit || fetch(event.request)
  }))
}
