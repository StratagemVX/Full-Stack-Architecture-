// Only the public course assets are eligible. Never cache API calls or learner data.
const cacheName='course-static-2d2e5957998a'
const files=/*assets*/["/", "/JetBrains-LICENSE.txt", "/Lucide-LICENSE.txt", "/app.js", "/architecture.css", "/architecture.js", "/assessment.js", "/atlas.js", "/build.css", "/build.js", "/course.js", "/desk.js", "/experiments.js", "/fieldwork.js", "/guide.html", "/icons.js", "/independent.js", "/index.html", "/industry.css", "/industry.js", "/journeys.js", "/lab.css", "/models.js", "/mono.woff2", "/oncall.js", "/pathway.js", "/plan.css", "/plan.js", "/preferences.js", "/primer.css", "/primer.js", "/repair.css", "/repair.js", "/runner.js", "/shopnest.zip", "/simulations.js", "/site.css", "/stack.svg", "/stage.js", "/storage.js", "/studio.js", "/visuals.js", "/workshop.css", "/workshop.js", "/workspace.js"]/*end*/
const allowed=new Set(files.map(path=>new URL(path,self.location.origin).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('course-static-')&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!allowed.has(req.url)||req.headers.has('range'))return
 event.respondWith((async()=>{
  try{
   const response=await fetch(req)
   if(response.ok)return response
   if(response.status<500)return response
   return (await caches.match(req,{cacheName}))||response
  }catch{
   return (await caches.match(req,{cacheName}))||Response.error()
  }
 })())
})

