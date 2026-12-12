const root=self.registration.scope, prefix='forma-cad/'+root+'/', cacheName=prefix+'28b28fc0d12459'
const files=['index.html','install.js','manifest.webmanifest','icon-192.png','icon-512.png','mask-512.png'].map(n=>new URL(n,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName)
 await c.addAll(files.map(u=>new Request(u,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const n of await caches.keys())if(n.startsWith(prefix)&&n!==cacheName)await caches.delete(n)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url);u.search='';u.hash=''
 const key=u.href===root?files[0]:u.href
 if(files.includes(key))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(e.request)))
})
self.addEventListener('message',e=>{
 if(e.data==='check')e.waitUntil((async()=>{let c=await caches.open(cacheName);e.ports[0].postMessage((await Promise.all(files.map(k=>c.match(k)))).every(Boolean))})())
})
