// Only the public course assets are eligible. Never cache API calls or learner data.
const cacheName='course-static-e6947dff2654'
const files=/*assets*/["/", "/JetBrains-LICENSE.txt", "/Lucide-LICENSE.txt", "/app.js", "/architecture.css", "/architecture.js", "/assessment.js", "/atlas.js", "/build.css", "/build.js", "/course.js", "/desk.js", "/experiments.js", "/fieldwork.js", "/guide.html", "/icons.js", "/independent.js", "/index.html", "/industry.css", "/industry.js", "/journeys.js", "/lab.css", "/models.js", "/mono.woff2", "/oncall.js", "/pathway.js", "/plan.css", "/plan.js", "/practice.css", "/practice.js", "/preferences.js", "/primer.css", "/primer.js", "/repair.css", "/repair.js", "/runner.js", "/service-kit.js", "/shopnest.zip", "/simulations.js", "/site.css", "/stack.svg", "/stage.js", "/storage.js", "/studio.js", "/visuals.js", "/workshop.css", "/workshop.js", "/workspace.js"]/*end*/
const allowed=new Set(files.map(path=>new URL(path,self.location.origin).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 // Limit concurrent requests on mobile networks and retry a transient failure.
 const pending=files.slice()
 const download=async()=>{
  while(pending.length){
   const path=pending.shift()
   try{await cache.add(new Request(path,{cache:'reload'}))}
   catch(error){
    if(error.name==='QuotaExceededError')throw error
    await new Promise(resolve=>setTimeout(resolve,500))
    await cache.add(new Request(path,{cache:'reload'}))
   }
  }
 }
 const results=await Promise.allSettled(Array.from({length:6},download))
 const failure=results.find(result=>result.status==='rejected')
 if(failure){
  if(!self.registration.active)await caches.delete(cacheName)
  throw failure.reason
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('course-static-')&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 // A browser can include the client-side lesson route on navigation requests.
 const asset=req.url.split('#',1)[0]
 if(req.method!=='GET'||!allowed.has(asset)||req.headers.has('range'))return
 event.respondWith((async()=>{
  try{
   const response=await fetch(req)
   if(response.ok)return response
   if(response.status<500)return response
   return (await caches.match(asset,{cacheName}))||response
  }catch{
   return (await caches.match(asset,{cacheName}))||Response.error()
  }
 })())
})

