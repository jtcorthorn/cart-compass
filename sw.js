const cacheName='cart-compass-v2'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./app.webmanifest','./icon-192.png','./icon-512.png'])))
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(url.origin!==self.location.origin||e.request.method!=='GET')return
 url.hash=''
 if(url.href===self.registration.scope+'index.html')url.pathname=url.pathname.slice(0,-10)
 e.respondWith(fetch(e.request).catch(async()=>await (await caches.open(cacheName)).match(url.href)||Response.error()))
}

self.onactivate=e=>e.waitUntil(caches.delete('cart-compass-v1').then(()=>self.clients.claim()))
