const key='still-signal-v31-sessions'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./icon.png','./small.png','./app.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('still-signal-v20-wisteria'),caches.delete('still-signal-v30-radio1'),caches.delete('still-signal-v30-radio2')]))
self.onfetch=e=>{
 let u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 let c=await caches.open(key),r=await c.match(e.request)
 if(r)return r
 let res=await fetch(e.request)
 if(res.ok&&/\/(key\d\d|[a-z]+[0-9]\.pcm)$/.test(u.pathname))try{await c.put(e.request,res.clone())}catch{}
 return res
 })())
}
