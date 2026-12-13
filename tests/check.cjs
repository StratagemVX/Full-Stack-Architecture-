async function smokeProduction(){
 const {spawn}=require('node:child_process')
 const driver=spawn('chromedriver',['--port=9515'],{stdio:'inherit'})
 driver.on('error',e=>console.log('PROD_DRIVER',e.message))
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 const send=async(path,data)=>{
  const r=await fetch('http://127.0.0.1:9515/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(42000)})
  const d=(await r.json()).value
  if(!r.ok)throw Error(d.message)
  return d
 }
 try{
  await wait(1000)
  const {sessionId}=await send('session',{capabilities:{alwaysMatch:{browserName:'chrome','goog:chromeOptions':{args:['--headless','--disable-gpu']}}}})
  const act=(p,d)=>send('session/'+sessionId+'/'+p,d)
  await act('url',{url:'https://full-stack-architecture.vercel.app/#/studio/desk/sync'})
  const exe=script=>act('execute/sync',{script,args:[]})
  await wait(700)
  console.log('PROD_START',await exe('const b=document.querySelector(".offlineF button");b.click();return b.textContent'))
  for(let i=0;i<50;i++){
   await wait(500)
   const status=await exe('return document.querySelector(".offlineF [role=status]").textContent')
   if(!status.includes('Downloading')){console.log('PROD_RESULT',status);break}
  }
  console.log('PROD_CACHE',await exe('return caches.keys().then(async ks=>Promise.all(ks.map(async k=>[k,(await (await caches.open(k)).keys()).length])))'))
  await act('goog/cdp/execute',{cmd:'Network.emulateNetworkConditions',params:{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0}})
  console.log('PROD_CHECK',await exe('return Promise.all(["/","/index.html","/app.js"].map(async u=>[u,await fetch(u).then(r=>r.status,()=>0),(await caches.match(u))?.headers.get("vary")]))'))
  await act('refresh',{}).catch(e=>console.warn('PROD_REFRESH',e.message))
  await wait(1800)
  const summary=async()=>console.log('PROD_VIEW',await exe('return [location.href,document.title,document.body.innerText.slice(0,160),!!navigator.serviceWorker?.controller]'))
  await summary()
  console.log('PROD_OFFLINE',await exe('return document.querySelector(".offlineF [role=status]")?.textContent'))
  await act('url',{url:'https://full-stack-architecture.vercel.app/index.html'}).catch(e=>console.warn('PROD_INDEX',e.message))
  await wait(500)
  await summary()
  await fetch('http://127.0.0.1:9515/session/'+sessionId,{method:'DELETE'})
 }finally{driver.kill()}
}
if(process.argv.includes('--check-production'))smokeProduction().catch(e=>{console.warn('PROD_ERR',e.message);process.exitCode=1})
