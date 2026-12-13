// Disposable Chromium / Firefox sessions. No cloud drive, account or real profile.
const fs=require('node:fs'),http=require('node:http'),os=require('node:os'),path=require('node:path')
const {spawn,spawnSync}=require('node:child_process')
async function probe(){
 const q=s=>document.querySelector(s)
 const check=(condition,label)=>{if(!condition)throw Error(label)}
 const wait=async(fn,label)=>{
  for(let n=0;n<180;n++){
   if(fn())return
   await new Promise(resolve=>setTimeout(resolve,50))
  }
  throw Error(label)
 }
 const done=msg=>fetch('/finish',{method:'POST',body:msg})
 try{
  const phase=sessionStorage.getItem('test-phase')
  if(!phase){
   desk.track('pin-'+firstLesson.id,true)
   desk.track('exam-1',5)
   q('#createF').click()
   await wait(()=>q('#guestF'),'no recovery prompt')
   sessionStorage.setItem('test-recovery',q('#recoverF input').value)
   sessionStorage.setItem('test-phase','profile')
   q('#recoverF input[type=checkbox]').checked=true
   q('#recoverF form').requestSubmit()
   return
  }
  if(phase==='profile'){
   check(learner.id&&q('#signoutF'),'failed to start profile')
   check(read('savedLessons',{})[firstLesson.id],'bookmark migration')
   check(read('exams',{})[1].score===5,'exam migration')
   desk.track('exam-1',2)
   sessionStorage.setItem('test-backup',await learner.seal(desk.snapshot()))
   sessionStorage.setItem('test-phase','guest')
   q('#signoutF').click()
   return
  }
  if(phase==='guest'){
   check(!learner.id&&read('exams',{})[1].score===5,'guest isolation')
   // Restore on a browser with no stored copy of the profile.
   for(const k of Object.keys(localStorage))if(k.startsWith('stack-user-'))localStorage.removeItem(k)
   q('#loginF').click()
   q('#recoverF input').value=sessionStorage.getItem('test-recovery')
   sessionStorage.setItem('test-phase','recover')
   q('#recoverF form').requestSubmit()
   return
  }
  if(phase==='recover'){
   check(learner.id&&!read('exams',{})[1],'clean recovery target')
   const file=q('#rightD input'),data=new DataTransfer()
   data.items.add(new File([sessionStorage.getItem('test-backup')],'progress.json',{type:'application/json'}))
   file.files=data.files
   await file.onchange()
   q('#rightD button:last-of-type').click()
   check(read('exams',{})[1]?.score===2,'recover exam')
   check(read('savedLessons',{})[firstLesson.id],'recover bookmark')
   const btn=q('.offlineF button')
   await wait(()=>!btn.disabled,'offline button unavailable')
   btn.click()
   await wait(()=>btn.textContent.includes('Remove offline')&&navigator.serviceWorker.controller,'offline install '+q('.offlineF [role]').textContent)
   await fetch('/simulate-outage',{method:'POST'})
   check((await fetch('/experiments.js')).ok,'offline public asset')
   check((await fetch('/api/probe')).status===503,'API must not be cached')
   sessionStorage.setItem('test-phase','offline-entry')
   location.replace('/#/studio/desk/sync')
   return
  }
  check(location.pathname==='/'&&location.hash==='#/studio/desk/sync','offline deep link')
  const btn=q('.offlineF button')
  await wait(()=>btn?.textContent.includes('Remove offline'),'offline page did not start')
  if(phase==='offline-entry'){
   sessionStorage.setItem('test-phase','offline-reload')
   location.reload()
   return
  }
  check(phase==='offline-reload','reload state')
  await fetch('/restore',{method:'POST'})
  btn.click()
  await wait(()=>!btn.disabled,'offline removal')
  check(!(await caches.keys()).some(k=>k.startsWith('course-static-')),'cache not removed')
  location.hash='#/trace/study-cqrs/1'
  await wait(()=>q('#inspectF'),'experiment route')
  q('#inspectF').click()
  q('#largerF').click()
  check(q('#focusF output').textContent==='125%','zoom')
  q('#advanceF').click();q('#advanceF').click()
  check(q('#focusF .drawX').textContent.includes('New order visible'),'CQRS result')
  q('#rewindF').click()
  check(q('#seekX').value==='1','rewind')
  q('#info').close()
  location.hash='#/plan/terms'
  await wait(()=>q('#wordF'),'glossary route')
  q('#wordF').value='ACID';q('#wordF').oninput()
  check(q('#resultsF').textContent.includes('Atomicity'),'glossary')
  await done('ok')
 }catch(e){await done('failed: '+String(e.message).slice(0,160))}
}
async function run(bin,firefox){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'profile-ci-'))
 let offline=false,finish,child,alarm
 const result=new Promise(resolve=>finish=resolve)
 const server=http.createServer((req,res)=>{
  for(const h of require('../vercel.json').headers[0].headers)res.setHeader(h.key,h.value)
  if(req.url==='/finish'){
   let data=''
   req.on('data',c=>data+=c)
   req.on('end',()=>{res.end();finish(data)})
   return
  }
  if(req.url==='/simulate-outage'||req.url==='/restore'){offline=req.url!=='/restore';res.end();return}
  if(offline&&req.url!=='/profile-probe.js'){res.writeHead(503);res.end();return}
  const name=req.url==='/'?'index.html':req.url.slice(1)
  const type={js:'text/javascript',html:'text/html',woff2:'font/woff2',css:'text/css',svg:'image/svg+xml',zip:'application/zip',txt:'text/plain'}[name.split('.').pop()]
  if(!type||!/^[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(name)){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type',type)
  if(name==='profile-probe.js')return res.end('('+probe.toString()+')()')
  if(name==='test.html'||req.url==='/')return res.end(fs.readFileSync('dist/index.html','utf8').replace('</body>','<script src="profile-probe.js"></script></body>'))
  if(!fs.existsSync('dist/'+name)){res.writeHead(404);res.end();return}
  res.end(fs.readFileSync('dist/'+name))
 })
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const url='http://127.0.0.1:'+server.address().port+'/test.html#/studio/desk/sync'
  const flags=firefox?['--headless','--no-remote','--profile',tmp]:['--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+tmp]
  child=spawn(bin,[...flags,url],{stdio:'ignore'})
  child.once('error',e=>finish(e.message))
  child.once('close',n=>finish('browser closed '+n))
  alarm=setTimeout(()=>finish('timed out'),42000)
  const outcome=await result
  console.log('PROFILE_PROBE',bin,outcome)
  if(outcome!=='ok')throw Error(outcome)
 }finally{
  clearTimeout(alarm)
  if(child?.pid&&child.exitCode===null&&child.signalCode===null)await new Promise(resolve=>{child.once('close',resolve);child.kill()})
  server.close();server.closeAllConnections()
  fs.rmSync(tmp,{recursive:true,force:true,maxRetries:5})
 }
}
async function browsers(){
 await run(process.env.CHROME_BIN||'google-chrome',false)
 const firefox=process.env.FIREFOX_BIN||'firefox'
 if(spawnSync(firefox,['--version'],{timeout:5000}).status===0)await run(firefox,true)
 else console.log('Firefox unavailable on this runner')
}
browsers().catch(e=>{console.error(e);process.exitCode=1})
