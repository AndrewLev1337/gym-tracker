const id='gym-tracker-v1', files=['./','./index.html','./manifest.webmanifest','./icon.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(id).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const key of await caches.keys())if(key.startsWith('gym-tracker-v')&&key!==id)await caches.delete(key)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
let u=new URL(e.request.url)
if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
u.search=''
if(!files.some(f=>new URL(f,self.registration.scope).href===u.href))return
e.respondWith((async()=>{const c=await caches.open(id)
try{const r=await fetch(e.request);if(r.ok){await c.put(u.href,r.clone()).catch(()=>{});return r}return await c.match(u.href)||r}
catch{return await c.match(u.href)||Response.error()}})())
})
