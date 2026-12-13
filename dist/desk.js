// Optional project workspace. Import only additive course milestones, never a runnable draft.
const desk=(()=>{
const pages=[
 ['project','Build a project','Create a working app with an editable client, service, catalog and tests.'],
 ['deploy','Cloud deployment','Deploy a preview on your own Vercel project and verify the release.'],
 ['diagnose','Debug production','Inspect traces and query plans. Change one factor and test the repair.'],
 ['review','Project review','Get a practice plan, check project evidence and prepare for peer feedback.'],
 ['sync','Sync progress','Merge milestones between devices without transferring private drafts.'],
 ['study','Learner test','Run an independent first-use session and export voluntary feedback.']
]
const route=id=>'#/studio/desk/'+id
const links=pages.map(([id,name,desc])=>[route(id).slice(2),name,desc,'terminal'])
const earned=read('milestones',{})
function pass(id){earned[id]=true;save('milestones',earned)}
const exportFile=(name,data,type='text/plain')=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([data],{type}))
 link.download=name
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
const milestoneKeys=['completed','scores','practice','visitedSteps','pathChecks','shopWins','levels','workshop','builds','checks','tries','transfer','assisted','milestones']
const combine=(key,a,b)=>{
 if(key==='completed')return [...new Set([...a,...b])].sort()
 const merged={...a,...b}
 if(key==='builds')for(const k of Object.keys(a))if(a[k]==='verified')merged[k]='verified'
 return merged
}
// Bookmarks may be removed. Exam scores describe the latest attempt, not the highest.
function mergeStudy(a={},b={}){
 const result={...a}
 for(const [k,v] of Object.entries(b)){
  const old=result[k]
  // At a timestamp tie prefer removal or the lower score. Both orders converge.
  if(!old||old[0]<v[0]||(old[0]===v[0]&&+v[1]<+old[1]))result[k]=v
 }
 return Object.fromEntries(Object.entries(result).sort(([a],[b])=>a<b?-1:a>b?1:0))
}
function studyData(){
 const entries=read('studyUpdates',{})
 for(const id of Object.keys(read('savedLessons',{})))entries['pin-'+id]??=[0,true]
 for(const [id,result] of Object.entries(read('exams',{})))entries['exam-'+id]??=[0,result.score]
 return mergeStudy({},entries)
}
function projectStudy(study){
 const savedLessons={},exams={}
 for(const [k,[,v]] of Object.entries(study)){
  if(k.startsWith('pin-')){if(v)savedLessons[k.slice(4)]=true}
  else exams[k.slice(5)]={score:v,passed:v===5}
 }
 return {savedLessons,exams,studyUpdates:study}
}
function track(k,value){
 if(!enabled()){storageWarning();return}
 try{
  const study=studyData()
  study[k]=[Math.max(Date.now(),(study[k]?.[0]||0)+1),value]
  const state=projectStudy(study)
  learner.batch(Object.entries(state).map(([key,v])=>[learner.key(key),JSON.stringify(v)]))
  plan.restore(state)
 }catch{storageWarning()}
}
function snapshot(){
 return {format:'stack-marks-1',marks:Object.fromEntries(milestoneKeys.map(k=>[k,read(k,k==='completed'?[]:{})])),study:studyData()}
}
function parseData(text){
 if(text.length>450000)throw Error('File exceeds the 450 KB limit.')
 const doc=JSON.parse(text)
 if(doc?.format!=='stack-marks-1'||!doc.marks)throw Error('Choose a Full Stack Architecture progress export.')
 const marks={}
 for(const k of milestoneKeys){
  const raw=doc.marks[k],checked=validState(k,raw,null)
  if(!checked||JSON.stringify(raw)!==JSON.stringify(checked)||Object.keys(checked).length>4200)throw Error('Invalid progress entries in '+k+'.')
  marks[k]=checked
 }
 const study=doc.study===undefined?{}:validState('studyUpdates',doc.study,null)
 if(!study||JSON.stringify(study)!==JSON.stringify(doc.study??{}))throw Error('Invalid study information')
 return {format:doc.format,marks,study}
}
function merge(a,b){
 return {format:a.format,marks:Object.fromEntries(milestoneKeys.map(k=>[k,combine(k,a.marks[k],b.marks[k])])),study:mergeStudy(a.study,b.study)}
}

function enabled(){
 try{return localStorage.getItem('stack-disabled')!=='1'}catch{return false}
}
let folder=null,interval=0,busy=false,notice='',refresh=false
function updateStatus(){
 const label=$('#syncStatus')
 if(label)label.textContent=notice
 const apply=$('#applySync')
 if(apply)apply.hidden=!refresh
 const state=$('#syncState')
 if(state)state.textContent=folder?'Connected · '+folder.name:'Disconnected'
}
function accept(doc){
 if(!enabled())throw Error('Enable saving in Privacy & use first.')
 const prior=snapshot(),combined=merge(prior,doc)
 const incoming=milestoneKeys.filter(k=>JSON.stringify(prior.marks[k])!==JSON.stringify(combined.marks[k]))
 const state=projectStudy(combined.study)
 const writes=incoming.map(k=>[learner.key(k),JSON.stringify(combined.marks[k])])
 const changed=JSON.stringify(prior.study)!==JSON.stringify(combined.study)
 if(changed)for(const [k,v] of Object.entries(state))writes.push([learner.key(k),JSON.stringify(v)])
 learner.batch(writes)
 if(changed)plan.restore(state)
 if(incoming.length)refresh=true
 return combined
}
function prefix(){return learner.id?'learner-'+learner.id+'-':'course-'}
async function readFile(handle){
 const f=await handle.getFile()
 if(f.size>950000)throw Error('Oversized file')
 return parseData(await learner.open(await f.text()))
}
async function sync(){
 if(!folder||busy)return
 busy=true
 const active=folder
 try{
  if(!enabled())throw Error('Saving disabled')
  let doc=snapshot(),n=0
  for await(const item of active.values()){
   if(item.kind!=='file'||!item.name.startsWith(prefix())||!/^([a-f0-9-]{36})\.json$/.test(item.name.slice(prefix().length)))continue
   if(++n>24)throw Error('Too many devices')
   if(item.name===prefix()+localStorage.getItem(learner.key('device'))+'.json'&&(await item.getFile()).size===0)continue
   doc=merge(doc,await readFile(item))
  }
  if(folder!==active)return
  const outgoing=JSON.stringify(accept(doc))
  const device=localStorage.getItem(learner.key('device'))||crypto.randomUUID()
  if(!/^[a-f0-9-]{36}$/.test(device))throw Error('Invalid device')
  localStorage.setItem(learner.key('device'),device)
  if(!enabled()||active!==folder)return
  const target=await active.getFileHandle(prefix()+device+'.json',{create:true})
  const raw=await (await target.getFile()).text()
  if((!raw||await learner.open(raw)!==outgoing)&&active===folder&&enabled()){
   const payload=await learner.seal(JSON.parse(outgoing))
   if(active!==folder||!enabled())return
   const writer=await target.createWritable()
   try{await writer.write(payload);await writer.close()}catch(error){await writer.abort().catch(()=>{});throw error}
  }
  notice='Synced at '+new Date().toLocaleTimeString()+'. '+(refresh?'Reload to display incoming achievements.':'Your achievements are up to date.')
 }catch{notice='Sync paused. Check folder access, progress files and browser storage. Reconnect to try again.';disconnect()}
 finally{busy=false;updateStatus()}
}
if(typeof window!=='undefined')window.addEventListener('online',()=>{if(folder)sync()})
function disconnect(){clearInterval(interval);folder=null;updateStatus()}
function offline(panel){
 panel.insertAdjacentHTML('beforeend','<div class="offlineF"><h3>Offline lessons</h3><p>Keep the public course files in this browser for offline use. Live labs and hosted deployments still require an internet connection. Reconnect to sync progress.</p><button type="button" disabled>Save lessons offline</button><p role="status"></p></div>')
 const area=panel.querySelector('.offlineF'),button=area.querySelector('button'),status=area.querySelector('[role]')
 if(!('serviceWorker' in navigator)||!globalThis.caches){status.textContent='Offline installation is unavailable here.';return}
 let active=false
 function display(ready){
  active=ready;button.disabled=false
  button.textContent=ready?'Remove offline files':'Save lessons offline'
  status.textContent=ready?'Offline copy installed. Browser storage limits apply.':'No offline copy installed.'
 }
 const fail=()=>{button.disabled=false;status.textContent='Could not change offline files. Check connectivity and storage, then retry.'}
 navigator.serviceWorker.getRegistration('/').then(r=>display(!!r?.active?.scriptURL.endsWith('/offline.js'))).catch(fail)
 button.onclick=async()=>{
  button.disabled=true
  try{
   if(active){
    const r=await navigator.serviceWorker.getRegistration('/')
    if(r?.active?.scriptURL.endsWith('/offline.js'))await r.unregister()
    for(const k of await caches.keys())if(k.startsWith('course-static-'))await caches.delete(k)
    display(false)
    return
   }
   status.textContent='Downloading the course…'
   const registration=await navigator.serviceWorker.register('/offline.js',{updateViaCache:'none'})
   const worker=registration.installing||registration.waiting||registration.active
   if(!worker)throw Error()
   const change=()=>{
    if(worker.state==='activated')display(true)
    if(worker.state==='redundant')fail()
   }
   worker.addEventListener('statechange',change)
   change()
  }catch{fail()}
 }
}


function account(root){
 const panel=document.createElement('section')
 panel.className='profileF panel'
 root.querySelector('.workGrid').before(panel)
 const logged=!!learner.id
 panel.innerHTML='<small>OPTIONAL / LEARNER PROFILES</small><h2>'+(logged?'Profile '+learner.id.slice(0,8):'Learning as a guest')+'</h2>'+
 '<p>'+(logged?'Your transfers below use encrypted files. On a new device, open the same profile with your recovery code, then connect the same folder or merge your backup.':'Keep guest progress separate or start a profile for encrypted transfers. To move progress, use a private synced folder or transfer a file. No email account is required.')+'</p>'+
 '<details><summary>What is saved?</summary><p>Profiles are separate on this browser. Local course data remains readable on this device. The recovery code unlocks encrypted transfers and stays in this tab’s session until sign-out. Keep the code separate from the files. You need both to recover your progress. There is no central reset service.</p></details>'+
 (logged?'<button id="signoutF">Return to guest</button>':'<div class="controlsA"><button id="createF">Create profile</button><button id="loginF">Open existing profile</button></div><div id="recoverF"></div>')+
 '<p id="profileStateF" role="status"></p>'
 const status=panel.querySelector('[role]')
 offline(panel)
 if(logged){
  $('#signoutF').onclick=()=>{
   disconnect()
   sessionStorage.removeItem('course-profile')
   location.reload()
  }
  return
 }
 if(!enabled()||!globalThis.crypto?.subtle){
  status.textContent='Profiles need a secure browser with saving enabled.'
  panel.querySelectorAll('.controlsA button').forEach(b=>b.disabled=true)
  return
 }
 const container=$('#recoverF')
 async function prompt(create){
  const code=create?await learner.generate():''
  container.innerHTML='<form><label>'+(create?'Save this private recovery code':'Enter your recovery code')+'<input type="'+(create?'text':'password')+'" autocomplete="off" spellcheck="false" maxlength="100" required '+(create?'readonly':'')+'></label>'+
   (create?'<button type="button" id="copyF">Copy recovery code</button><label><input required type="checkbox"> I saved the code somewhere private.</label><label><input type="checkbox" id="guestF" checked> Copy guest milestones, bookmarks and exam results. Guest work stays here.</label>':'')+
   '<button class="goA">'+(create?'Start profile':'Open profile')+'</button></form>'
  const input=container.querySelector('input')
  input.value=code;input.focus()
  if(create)$('#copyF').onclick=async()=>{
   try{await navigator.clipboard.writeText(code);status.textContent='Copied. Save the code in a password manager.'}
   catch{input.select();status.textContent='Copy the selected code manually.'}
  }
  container.querySelector('form').onsubmit=async e=>{
   e.preventDefault()
   try{
    if(!enabled())throw Error()
    const profile=await learner.verify(input.value)
    disconnect()
    if(create&&container.querySelector('#guestF').checked){
     const doc=snapshot()
     learner.batch(Object.entries({...doc.marks,...projectStudy(doc.study)}).map(([k,v])=>[learner.key(k,profile.id),JSON.stringify(v)]))
    }
    sessionStorage.setItem('course-profile',JSON.stringify(profile))
    location.reload()
   }catch{status.textContent='Check your full code and available browser storage. No sign-in completed.'}
  }
 }
 $('#createF').onclick=()=>prompt(true)
 $('#loginF').onclick=()=>prompt(false)
}

function devices(a,b){
 account($('main'))
 a.innerHTML='<small>01 / AUTOMATIC · DESKTOP</small><h2>Use a synced folder</h2><p>Choose the same dedicated private folder in your cloud drive on each computer. Your drive app must already sync that folder. Each browser writes its own progress file and merges the others every 20 seconds while this tab stays open.</p><p>Connect once per visit. Finish syncing before you close the tab. Only connect your own devices. Disconnect both devices before deleting synced files. Resetting local data does not erase cloud copies.</p><div class="controlsA"><button class="goA">Connect folder</button><button>Sync now</button><button>Disconnect</button></div><p id="syncState"></p><p id="syncStatus" role="status"></p><button hidden id="applySync">Reload merged progress</button>'
 b.innerHTML='<small>02 / ANY DEVICE</small><h2>Transfer a progress file</h2><p>Download the file, transfer it privately, then open it here on the other device. Repeat in reverse to bring back new progress.</p><button>Download progress</button><label>Choose progress file<input type="file" accept=".json,application/json"></label><p role="status"></p><button disabled>Merge achievements</button><h3>What travels?</h3><p>Lesson completion, visited steps, quiz milestones, achievements and challenge passes are combined. Your drafts, inventory, theme, comments and current position stay on this device. Bookmarks and the latest module exam results also sync. Most recent edits win, including bookmark removals. Keep device clocks accurate. '+(learner.id?'Transfers are encrypted for this profile.':'Guest files contain readable progress.')+' A merge keeps earlier achievements.</p><a href="guide.html">Privacy &amp; use ↗</a>'
 const [connect,now,off]=a.querySelectorAll('button')
 const [download,combineButton]=b.querySelectorAll('button'),file=b.querySelector('input'),msg=b.querySelector('[role]')
 let pending
 if(!window.showDirectoryPicker){connect.disabled=now.disabled=off.disabled=true;notice='This browser supports file transfer. Use a desktop browser with directory access for automatic sync.'}
 if(!enabled()){notice='Enable saving in Privacy & use and reload this tab to sync.';connect.disabled=download.disabled=file.disabled=true}
 connect.onclick=async()=>{
  try{
   const handle=await window.showDirectoryPicker({mode:'readwrite'})
   disconnect();folder=handle;interval=setInterval(sync,20000);await sync()
  }catch{notice='No new folder connected.';updateStatus()}
 }
 off.onclick=()=>{notice='Disconnected. Files stay in your folder.';disconnect()}
 now.onclick=()=>{if(!folder){notice='Connect a folder first.';updateStatus()}else sync()}
 $('#applySync').onclick=()=>location.reload()
 download.onclick=async()=>{
  try{exportFile(learner.id?'progress-'+learner.id.slice(0,8)+'.json':'full-stack-progress.json',await learner.seal(snapshot()),'application/json')}
  catch{msg.textContent='Could not create the backup.'}
 }
 file.onchange=async()=>{
  pending=null;combineButton.disabled=true
  const chosen=file.files[0]
  if(!chosen)return
  try{
   if(chosen.size>950000)throw Error()
   const doc=parseData(await learner.open(await chosen.text()))
   if(chosen!==file.files[0])return
   pending=doc;combineButton.disabled=false
   msg.textContent=doc.marks.completed.length+' completed lessons · '+Object.keys(doc.marks.workshop).length+' workshop passes · '+Object.keys(projectStudy(doc.study).savedLessons).length+' bookmarks · '+Object.keys(projectStudy(doc.study).exams).length+' exam results. Merge with this device?'
  }catch{msg.textContent='Invalid file or wrong learner profile. Nothing changed.'}
 }
 combineButton.onclick=()=>{
  try{accept(pending);combineButton.disabled=true;msg.textContent=refresh?'Merged. Reload to display your progress.':'Merged. Bookmarks and exams are up to date.';updateStatus()}
  catch{msg.textContent='Could not finish saving. Check storage and retry.'}
 }
 updateStatus()
}
let clean=()=>{}
function leave(){clean();clean=()=>{}}
function render(value){
 const i=Math.max(0,pages.findIndex(p=>p[0]===value))
 const root=$('main')
 root.className='architect workshop desk'
 root.innerHTML='<div class="lineA"><a href="#/studio">← Engineering labs</a><small>PROJECT STUDIO / '+(i+1)+' OF 6</small></div><h1>'+pages[i][1]+'</h1><nav class="navA" aria-label="Project studio">'+pages.map(([id,label],j)=>'<a href="'+route(id)+'" '+(i===j?'aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav><p>'+pages[i][2]+'</p><p><a href="#/workspace">Build a new app or choose one of 37 labs →</a></p><div class="workGrid"><section class="panel" id="leftD"></section><section class="panel" id="rightD"></section></div>'
 if(i<4)root.querySelector('.workGrid').insertAdjacentHTML('beforebegin','<div class="prepP">Before you start · '+['<a href="#/studio/workshop/editor">Try the code editor</a>','<a href="#/studio/desk/project">Pass your local project tests</a>','<a href="#/studio/workshop/monitor">Read a monitoring trace</a>','<a href="#/learn/32">Prepare your design evidence</a>'][i]+'</div>')
 ;[project,deploy,diagnose,review,devices,study][i]($('#leftD'),$('#rightD'))
}
const bundle={
 "api/quote.mjs": "import {randomUUID} from 'node:crypto'\nimport {quote, catalog} from '../service.mjs'\nexport default async function handle(req,res){\n res.setHeader('Cache-Control','no-store')\n res.setHeader('Content-Type','application/json')\n const send=(status,body)=>{res.statusCode=status;res.end(JSON.stringify(body))}\n try{\n  // Public, read-only quote checks for the course. No cookies or account data.\n  if(req.method==='GET'){\n   res.setHeader('Access-Control-Allow-Origin','https://full-stack-architecture.vercel.app')\n   const args=new URL(req.url,'https://example.invalid').searchParams\n   const challenge=args.get('challenge')\n   if(!/^[a-f0-9-]{36}$/.test(challenge||''))return send(400,{error:'Missing practice challenge'})\n   const qty=Number(args.get('qty'))\n   const result=await quote({qty},catalog)\n   return send(result.status,{...result,qty,challenge,requestId:randomUUID(),release:catalog.release})\n  }\n  if(req.method!=='POST')return send(405,{error:'POST required'})\n  const input=typeof req.body==='string'?JSON.parse(req.body):req.body\n  const result=await quote({qty:input?.qty},catalog)\n  send(result.status,{...result,requestId:randomUUID(),release:catalog.release})\n }catch{send(500,{error:'Check the service logs.'})}\n}\n",
 "client.js": "const ui=document.querySelector('form')\nconst out=document.querySelector('output'),receipt=document.querySelector('#receipt')\nlet version=0,request\nfunction clearQuote(){\n version++\n request?.abort()\n out.textContent='Ready'\n receipt.textContent=''\n}\nui.elements.qty.addEventListener('input',clearQuote)\nui.onsubmit=async e=>{\n e.preventDefault()\n clearQuote()\n const id=version,qty=ui.elements.qty.valueAsNumber\n request=new AbortController()\n out.textContent='Requesting a quote…'\n try{\n  const r=await fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({qty}),signal:request.signal})\n  const reply=await r.json()\n  if(id!==version)return\n  if(reply.status!==r.status)throw Error('Unexpected status')\n  const message=await present({...reply})\n  if(id!==version)return\n  receipt.textContent=JSON.stringify({qty,status:r.status,release:reply.release,requestId:reply.requestId,total:reply.total},null,2)\n  out.textContent=message\n }catch{\n  if(id===version)out.textContent='No usable response. Check the network and service.'\n }\n}\n",
 "server.mjs": "import {createServer} from 'node:http'\nimport {readFile} from 'node:fs/promises'\nimport handle from './api/quote.mjs'\nconst assets=new Map([['/','text/html'],['/app.js','text/javascript'],['/present.mjs','text/javascript'],['/style.css','text/css']])\ncreateServer(async(req,res)=>{\n if(req.url.startsWith('/api/quote?')&&req.method==='GET')return handle(req,res)\n if(req.url==='/api/quote'){\n  try{\n   let data=''\n   for await(const chunk of req){data+=chunk;if(data.length>2048)throw Error()}\n   req.body=JSON.parse(data||'{}')\n   return handle(req,res)\n  }catch{res.writeHead(400);res.end();return}\n }\n if(!assets.has(req.url)){res.writeHead(404);res.end();return}\n res.setHeader('Content-Type',assets.get(req.url)+'; charset=utf-8')\n res.end(await readFile('public'+(req.url==='/'?'/index.html':req.url)))\n}).listen(3138,'127.0.0.1',()=>console.log('Open http://127.0.0.1:3138/'))",
 "vercel.json": "{\n  \"framework\": null,\n  \"outputDirectory\": \"public\"\n}",
 "README.md": "# Quote service\n\nReview the source before running it. Only use your own trusted work and fictional data. The service calculates prices without charging money or reserving inventory.\n\n1. With Node 24, open a terminal in this extracted directory. Run `node --test test.mjs`, then `node server.mjs`. Open http://127.0.0.1:3138/ and enter a quantity. Stop with Ctrl+C.\n2. Edit the layout in public/index.html and public/style.css, presentation in public/present.mjs and public/app.js, prices and business rules in service.mjs, and response handling in api/quote.mjs. Restart the server after changing server code.\n3. On a separate Vercel project, use `vercel deploy` for a preview. Check the destination project, visibility and usage costs. Keep the public directory as the output. No external credentials belong in these files.\n4. Inspect the Network panel for POST /api/quote. Check the total for one unit and verify an over-limit order returns 409. Record the two response receipts. Change the release and price in service.mjs, adjust the expected total in the tests and run them again. Make a second preview, compare and rehearse restoring the previous build on your practice project.\n5. This app uses read-only catalog data. For a follow-up, add a transaction-backed reservation and a test for simultaneous claims. Never depend on serverless process memory to store orders."
}
// Uncompressed ZIP with a central directory and CRC-32 for each UTF-8 text entry.
function archive(files){
 const encoder=new TextEncoder(),parts=[],directory=[]
 let start=0,size=0
 const header=(...pairs)=>{
  const bytes=new Uint8Array(pairs.reduce((sum,p)=>sum+p[0],0)),v=new DataView(bytes.buffer)
  let i=0
  for(const [n,x] of pairs){v[n===2?'setUint16':'setUint32'](i,x,true);i+=n}
  return bytes
 }
 for(const [key,value] of Object.entries(files)){
  const name=encoder.encode(key),data=encoder.encode(value)
  let crc=-1
  for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const common=[[2,20],[2,2048],[2,0],[2,0],[2,33],[4,~crc],[4,data.length],[4,data.length],[2,name.length],[2,0]]
  const item=header([4,0x04034b50],...common)
  const central=header([4,0x02014b50],[2,20],...common,[2,0],[2,0],[2,0],[4,0],[4,start])
  parts.push(item,name,data);directory.push(central,name)
  start+=item.length+name.length+data.length;size+=central.length+name.length
 }
 const count=Object.keys(files).length
 return new Blob([...parts,...directory,header([4,0x06054b50],[2,0],[2,0],[2,count],[2,count],[4,size],[4,start],[2,0])],{type:'application/zip'})
}
const names=['Bookshop','Courier','Tickets']
const filenames=['card.html','style.css','present.js','quote.js','catalog.json']
const initial=i=>[
 '<article>\n  <small>'+names[i]+'</small>\n  <h2>{{result}}</h2>\n</article>',
 'article {padding:20px; border-radius:12px; background:'+['#c6e5dc','#e0d3f3','#ffe4aa'][i]+'; color:#20221f; font:16px monospace;}\nh2 {margin:10px 0}',
 'function present(reply) {\n  if (reply.status === 200) return "₹" + reply.total\n  return reply.error\n}',
 'function quote(input, catalog) {\n  const n = input.qty\n  if (!Number.isInteger(n) || n < 1) {\n    return {status:400, error:"Enter a whole positive quantity"}\n  }\n  // TODO: reject quantities over catalog.limit with 409\n  return {status:200, total:n * catalog.price + '+['catalog.fee','Math.ceil(n / 2) * catalog.fee','(n >= 3 ? 0 : catalog.fee)'][i]+' }\n}',
 JSON.stringify({price:[250,70,120][i],fee:[0,40,10][i],limit:[3,8,5][i],release:'v1'},null,2)
]
function catalogData(fields){
 const {price,fee,limit,release}=JSON.parse(fields[4])
 if(![price,fee,limit].every(n=>Number.isInteger(n)&&n>=0&&n<=100000)||limit<1||price<1||typeof release!=='string'||!/^v[1-9]\d{0,4}$/.test(release))throw Error('Use whole numbers up to 100000, positive price and limit, non-negative fee and a release like v1.')
 return {price,fee,limit,release}
}
function expected(qty,c,project=0){
 if(!Number.isInteger(qty)||qty<1)return [qty,400]
 if(qty>c.limit)return [qty,409]
 const fees=[c.fee,Math.ceil(qty/2)*c.fee,qty>=3?0:c.fee]
 return [qty,200,qty*c.price+fees[project]]
}
function suite(c,project=0){
 const range=Array.from({length:Math.min(c.limit,10)},(_,i)=>i+1)
 return [...new Set([...range,Math.ceil(c.limit/2),c.limit-1,c.limit,0,-1,1.5,c.limit+1,c.limit+10,'2',null])].map(qty=>expected(qty,c,project))
}
function mismatch(row,object){
 const [,status,total]=row,r=object?.response
 if(r?.status!==status)return 'Expected HTTP '+status
 if(status===200&&r.total!==total)return 'Expected a total of ₹'+total
 if(status!==200&&(typeof r.error!=='string'||!r.error.trim()||r.total!=null))return 'Return a helpful error with no total.'
 const expectedText=status===200?'₹'+total:r.error
 if(object.label!==expectedText)return 'Show the customer exactly '+expectedText+'.'
 return ''
}
function checkedMarkup(markup){
 if(markup.split('{{result}}').length!==2||/<[^>]*\{\{result\}\}/.test(markup))throw Error('Use one {{result}} as visible text in the card.')
 if(typeof document.createElement!=='function')return markup
 const safe=independent.cleanCard(markup,'{{result}}')
 if(safe.split('{{result}}').length!==2)throw Error('Place {{result}} in a paragraph or a heading.')
 return safe
}
function packageFiles(fields,project=0){
 const [raw,css,present,quote]=fields,c=catalogData(fields)
 const markup=checkedMarkup(raw)
 const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Quote service</title><link rel="stylesheet" href="/style.css"><body><main><h1>Get a quote</h1><form><label>Quantity <input name="qty" type="number" step="any" required value="1"></label> <button>Calculate</button></form>'+markup.replace('{{result}}','<output aria-live="polite">Ready</output>')+'<h2>Request receipt</h2><pre id="receipt"></pre></main><script src="/app.js" type="module"></script></body></html>'
 const {'client.js':client,...other}=bundle
 const tests="import assert from 'node:assert/strict'\nimport {quote,catalog} from './service.mjs'\nimport {present} from './public/present.mjs'\n"+mismatch.toString()+"\nfor(const row of "+JSON.stringify(suite(c,project))+"){\n const response=await quote({qty:row[0]},{...catalog})\n const label=await present({...response})\n assert.equal(mismatch(row,{response,label}),'','quantity '+row[0]+' · '+mismatch(row,{response,label}))\n}\n"
 return {...other,'public/index.html':html,'public/style.css':'body{font:16px system-ui;max-width:42rem;margin:4vh auto;padding:1rem}input,button{padding:.7rem;margin-bottom:1rem}pre{white-space:pre-wrap;overflow-wrap:anywhere}\n'+css.replaceAll('<',''),'public/app.js':"import {present} from './present.mjs'\n"+client,'public/present.mjs':present+'\nexport {present}\n','service.mjs':'const catalog = '+JSON.stringify(c)+'\n'+quote+'\nexport {quote,catalog}\n','test.mjs':tests}
}
const verified=read('verifiedDrafts',{})
function fresh(i){
 const fields=drafts[i]||initial(i)
 return verified[i]===JSON.stringify(fields)
}
function stamp(i,value){
 if(value)verified[i]=JSON.stringify(drafts[i]||initial(i))
 else delete verified[i]
 save('verifiedDrafts',verified)
}
const rules=['Add one fixed fee per order.','Each pair of parcels shares one fee. Round up for an odd parcel.','Waive the booking fee for groups of three or more.']

const drafts=read('projects',{})
function project(a,b){
 a.innerHTML='<small>01 / WORKSPACE</small><h2>Build a quote service</h2><p>Start with the Bookshop. The browser sends a quantity. The service looks up the price, checks the limit and returns a quote. No money moves.</p><label>Project<select>'+names.map(n=>'<option>'+n+'</option>').join('')+'</select></label><div class="controlsA filesD"></div><label><span id="fileD"></span><textarea rows="13" maxlength="3300" spellcheck="false"></textarea></label><p id="helpD"></p><div class="controlsA"><button>Reset this file</button><button>Download project ZIP</button></div><p class="noteW">Only run and deploy code you understand. Drafts stay in this browser when saving is enabled. Use fictional data. Only basic text elements and classes are retained in the card. Test the downloaded files before deployment.</p>'
 b.innerHTML='<small>02 / RUN AND INSPECT</small><h2>Test the contract</h2><p id="ruleD"></p><p>Run the starter first. Fix the failing test in quote.js. Then change the fee in catalog.json and compare the total.</p><label>Quantity<input type="number" step="any" value="2" required></label><div class="controlsA"><button class="goA">Run project</button><button disabled>Stop</button></div><p role="status"></p><div class="journeyD"></div><iframe class="previewI" title="Quote card preview" sandbox=""></iframe><details><summary>Request and response</summary><pre></pre></details><div id="casesD"></div><details><summary>Need a hint?</summary><p>Before returning the total, check whether n is greater than catalog.limit. For that branch return {status:409, error:"Over limit"}. HTTP 409 means the request conflicts with the available supply.</p></details><p>Preview runs the client and service functions locally with a restricted card. The ZIP includes a runnable form, HTTP endpoint, Node server and tests. The catalog is read-only.</p><a href="'+route('deploy')+'">Deploy this project →</a>'
 const menu=a.querySelector('select'),code=a.querySelector('textarea'),input=b.querySelector('input'),msg=b.querySelector('[role]'),report=$('#casesD'),flow=b.querySelector('.journeyD')
 const [reset,download]=a.querySelectorAll('button'),[run,cancel]=b.querySelectorAll('button')
 let index=0,selected=3,fields
 const hints=['Use one {{result}} inside a text element. Basic headings, paragraphs, article and classes work in preview.','Style the card with ordinary CSS. Use readable contrast.','Return the customer-facing message for the response.','Return a status and a total or error. Use the catalog price.','Change price, fixed fee, quantity limit and release. Use v1, v2 and so on.']
 const preview=text=>independent.preview(b.querySelector('iframe'),fields[0],fields[1],text)
 function show(i){
  selected=i;code.value=fields[i];$('#fileD').textContent=filenames[i];$('#helpD').textContent=hints[i]
  a.querySelectorAll('.filesD button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 }
 filenames.forEach((name,j)=>{
  const el=document.createElement('button');el.textContent=name;el.onclick=()=>show(j);a.querySelector('.filesD').append(el)
 })
 function invalidate(){
  report.replaceChildren();msg.textContent='Run to check this version.';flow.replaceChildren();preview('Ready');b.querySelector('pre').textContent=''
 }
 menu.onchange=()=>{index=menu.selectedIndex;fields=drafts[index]||initial(index);show(3);invalidate();$('#ruleD').textContent=rules[index]+' On success show ₹ followed by the total. On failure display the error text.';if(fresh(index))msg.textContent='This version passed its last run.'}
 code.oninput=()=>{fields[selected]=code.value;drafts[index]=fields;stamp(index,false);save('projects',drafts);invalidate()}
 input.oninput=invalidate
 reset.onclick=()=>{if(confirm('Restore the starter for '+filenames[selected]+'?')){code.value=initial(index)[selected];code.oninput()}}
 download.onclick=()=>{
  try{
   const files=packageFiles(fields,index)
   exportFile(names[index].toLowerCase()+'.zip',archive(files),'application/zip')
   msg.textContent='Source exported. Review the files and run node --test test.mjs before deploying.'
  }catch(e){msg.textContent=e.message}
 }
 cancel.onclick=()=>independent.leave()
 run.onclick=async()=>{
  if(!input.reportValidity())return
  try{checkedMarkup(fields[0])}catch(e){msg.textContent=e.message;return}
  let c
  try{c=catalogData(fields)}catch(e){msg.textContent='Check catalog.json. '+e.message;return}
  const qty=input.valueAsNumber,cases=suite(c,index)
  stamp(index,false)
  const source='const quoteFn=(()=>{'+fields[3]+'\nreturn quote})();\nconst viewFn=(()=>{'+fields[2]+'\nreturn present})();\nasync function solve(data){const response=await quoteFn({qty:data.qty},data.catalog);return {response,label:await viewFn({...response})}}'
  menu.disabled=run.disabled=reset.disabled=code.disabled=input.disabled=true;cancel.disabled=false
  msg.textContent='Testing…';report.replaceChildren()
  const payload=await independent.execute(source,[qty,...cases.map(row=>row[0])].map(n=>({qty:n,catalog:c})))
  if(!a.isConnected)return
  menu.disabled=run.disabled=reset.disabled=code.disabled=input.disabled=false;cancel.disabled=true
  if(!Array.isArray(payload?.results)||payload.results.length!==cases.length+1||!payload.results[0]?.value?.response){msg.textContent=String(payload?.error||payload?.results?.[0]?.error||'Check both functions.');return}
  const first=payload.results[0].value
  preview(String(first.label))
  b.querySelector('pre').textContent=JSON.stringify({request:{qty},response:first.response},null,2)
  drawFlow(flow,['Send '+qty,'Check limit '+c.limit,'HTTP '+String(first.response.status),String(first.label)])
  let count=0
  const customError=mismatch(expected(qty,c,index),first)
  cases.forEach(([n,status,total],i)=>{
   const item=payload.results[i+1],r=item?.value?.response
   const issue=mismatch([n,status,total],item?.value),ok=!issue
   const el=document.createElement('p')
   el.className='checkI '+(ok?'yesI':'noI')
   el.textContent=(ok?'Passed':'Retry')+' · quantity '+JSON.stringify(n)+' · expected '+status+(total==null?' with an error message':' / ₹'+total)+' · got '+(item?.error||JSON.stringify(r)||'no response')+(issue?' · '+issue:'')
   if(ok)count++
   report.append(el)
  })
  const verifiedNow=count===cases.length&&!customError
  msg.textContent=count+' / '+cases.length+' checks passed. '+(customError?'Your input · '+customError:verifiedNow?'Current version verified. Test the ZIP next.':'Compare the first mismatch with quote.js and present.js.')
  if(verifiedNow){stamp(index,true);pass('project-'+index)}
 }
 menu.onchange()
}
function drawFlow(node,steps){
 node.replaceChildren()
 steps.forEach((text,i)=>{const p=document.createElement('span');p.textContent=text;p.style.setProperty('--n',i);node.append(p)})
}
function proof(input,c){
 const [ok,bad]=input
 const id=x=>typeof x?.requestId==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(x.requestId)
 if(!id(ok)||!id(bad)||ok.requestId===bad.requestId)return 'Use two distinct request receipts.'
 if(ok.release!==c.release||bad.release!==c.release)return 'Check the project and release number in both receipts.'
 if(ok.qty!==1||ok.status!==200||ok.total!==c.price+c.fee)return 'Repeat the one-unit test and check the catalog price plus fee.'
 if(bad.qty!==c.limit+1||bad.status!==409)return 'The second request should exceed the limit by one and return 409.'
 return ''
}
function liveTarget(text){
 const url=new URL(text.trim())
 if(url.protocol!=='https:'||url.username||url.password||url.port||url.search||url.hash||url.pathname!=='/'||!(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\.vercel\.app$/i.test(url.hostname)))throw Error('Enter the root HTTPS URL of your public Vercel project.')
 return url.origin
}
async function verifyLive(origin,c,index,signal){
 const seen=new Set()
 for(const qty of [...new Set([1,Math.min(3,c.limit),c.limit+1,0])]){
  const challenge=crypto.randomUUID(),[,status,total]=expected(qty,c,index)
  const result=await fetch(liveTarget(origin)+'/api/quote?qty='+qty+'&challenge='+challenge,{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',signal})
  const body=await result.json()
  if(body.challenge!==challenge||result.status!==status||body.status!==status||body.qty!==qty||body.release!==c.release||body.total!==total||(status!==200&&!body.error)||!body.requestId||seen.has(body.requestId))throw Error('Response mismatch at quantity '+qty+'. Check the release and catalog.')
  seen.add(body.requestId)
 }
 return seen.size
}
function deploymentCheck(b,menu,getConfig){
 const box=document.createElement('section')
 box.innerHTML='<h3>Confirm a live release</h3><p>Use your own public practice deployment built with the latest starter or ZIP. This sends up to four fictional, read-only quote requests directly from your browser. No credentials. A pass confirms the observed endpoint behavior only.</p><label>Deployment URL<input type="url" placeholder="https://your-project.vercel.app" maxlength="160"></label><button class="goA">Verify live quotes</button><p role="status"></p>'
 b.append(box)
 const button=box.querySelector('button'),field=box.querySelector('input'),status=box.querySelector('[role]')
 let request
 clean=()=>request?.abort()
 field.oninput=()=>status.textContent=''
 menu.addEventListener('change',field.oninput)
 button.onclick=async()=>{
  const c=getConfig(),index=Math.max(0,menu.selectedIndex-1)
  if(!c){status.textContent='Fix your catalog first.';return}
  let origin
  try{origin=liveTarget(field.value)}catch{status.textContent='Use a public HTTPS project URL ending in .vercel.app without a path or credentials.';return}
  request=new AbortController()
  const abort=setTimeout(()=>request.abort(),18000)
  field.disabled=button.disabled=menu.disabled=true;status.textContent='Checking your release…'
  try{
   const count=await verifyLive(origin,c,index,request.signal)
   if(!b.isConnected)return
   pass('live-'+menu.selectedIndex+'-'+c.release)
   status.textContent='Verified '+count+' live responses for '+c.release+'. Retest after any new deployment.'
  }catch(e){status.textContent=e.message?.startsWith('Response mismatch')?e.message:'No verification. Check that the latest quote API is public, reachable and allows the course origin.'}
  finally{clearTimeout(abort);field.disabled=button.disabled=menu.disabled=false}
 }
}

function deploy(a,b){
 a.innerHTML='<small>01 / REAL CLOUD EXERCISE</small><h2>Ship two versions</h2><p>A preview is a separate hosted copy for testing. Use a new practice project you own. Check visibility, limits and costs before uploading. Never include client records, secrets or payment details.</p><article class="traceD"><h3>Browser route · Bookshop</h3><p>Start with the <a href="https://github.com/StratagemVX/Full-Stack-Architecture-/tree/main/examples/bookshop" target="_blank" rel="noopener">tested v1 source</a>. The setup link opens Vercel. Continuing there can create a repository and a hosted project in your accounts. Only the example files are included.</p><a class="goA" href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FStratagemVX%2FFull-Stack-Architecture-%2Ftree%2Fmain%2Fexamples%2Fbookshop" target="_blank" rel="noopener">Set up Bookshop on Vercel ↗</a><p>Open your hosted page. Submit quantities 1 and 4. For the starter, expect ₹250 and a 409. To try v2, edit the fee and release in service.mjs on a new branch in your copy. Update expected totals in test.mjs, inspect the preview and compare the two releases.</p></article><h3>CLI route · Your edited project</h3><ol><li>In <a href="'+route('project')+'">Build a project</a>, fix the starter and download its ZIP. Review your files, extract them and open a terminal in that folder.</li><li>With Node 24, run the tests and start your local service.<pre>node --test test.mjs\nnode server.mjs</pre>Visit http://127.0.0.1:3138/ and try one unit. Stop with Ctrl+C.</li><li>With the <a href="https://vercel.com/docs/cli" target="_blank" rel="noopener">Vercel CLI</a>, sign in on your own device. Run the following in that folder.<pre>vercel login\nvercel deploy</pre>Choose a new project for the first preview. Keep public as the output directory. Open the preview URL returned by the CLI.</li><li>Use the receipt checker here. Save the URL privately. Change the fee and release to v2, test, then deploy to the same project. Keep its .vercel folder when updating source files.</li></ol><details><summary>Practice promotion and recovery</summary><p>Only in your disposable project, promote the checked v1 preview, then v2. Replace each placeholder with the corresponding deployment URL.</p><pre>vercel promote V1_URL\nvercel promote V2_URL\nvercel rollback V1_URL</pre><p>Check the release at the production URL after each change. Time the recovery. Retest both orders, compare totals and remove the practice project when finished. If a command is unavailable on your plan, use the project dashboard to restore the earlier working deployment.</p><a href="https://vercel.com/docs/cli/rollback">Rollback guide ↗</a></details>'
 b.innerHTML='<small>02 / DEPLOYMENT EVIDENCE</small><h2>Check a preview</h2><label>Project<select><option>Bookshop · hosted starter</option>'+names.map(n=>'<option>'+n+' · my draft</option>').join('')+'</select></label><p id="deployGoal"></p><div class="journeyD"></div><p>Use the form on your deployed site. Copy only the two JSON receipts into these boxes. Inspect each POST in the Network panel and find its request ID in the response.</p><label>One unit<textarea rows="6" maxlength="800"></textarea></label><label>Above the limit<textarea rows="6" maxlength="800"></textarea></label><button class="goA">Check receipts</button><p role="status"></p><p class="noteW">This compares pasted evidence with your catalog locally. It cannot independently authenticate a deployment. No hosting access is granted to the course.</p><a href="'+route('diagnose')+'">Investigate a broken release →</a>'
 const menu=b.querySelector('select'),goal=$('#deployGoal'),msg=b.querySelector('[role]'),inputs=[...b.querySelectorAll('textarea')]
 let c
 menu.onchange=()=>{
  msg.textContent='';inputs.forEach(t=>t.value='')
  try{c=catalogData(menu.selectedIndex===0?initial(0):drafts[menu.selectedIndex-1]||initial(menu.selectedIndex-1));goal.textContent='Test '+c.release+' with quantities 1 and '+(c.limit+1)+'. Expected total for one unit is ₹'+(c.price+c.fee)+'.'}
  catch{c=null;goal.textContent='Fix catalog.json in the project first.'}
 }
 menu.onchange()
 deploymentCheck(b,menu,()=>c)
 drawFlow(b.querySelector('.journeyD'),['Source ZIP','Preview URL','POST','Receipt'])
 b.querySelector('button').onclick=()=>{
  if(!c)return
  try{
   const issue=proof(inputs.map(el=>JSON.parse(el.value)),c)
   msg.textContent=issue||'Both receipts match. Now check recovery with the previous release.'
   if(!issue)msg.textContent='Practice receipts match. Use the live check below to verify a deployment.'
  }catch{msg.textContent='Paste one complete JSON object in each box.'}
 }
}
const incidents=[
 ['index','Slow parcel lookup','Find parcel 712 by label. The database should search by label without scanning every row.','Compare SCAN with SEARCH in the SQLite plan. A matching index can narrow the lookup. Building it also costs time and storage.'],
 ['retry','Two orders for one click','A response vanished after a successful write. The client retries the same operation. Only one order for two units should exist.','Look for two inserts with reference r-17. Enforce uniqueness on the operation ID. Real systems also validate payload consistency and replay a stored receipt.'],
 ['contract','Missing total after release','Older responses contain price. New ones use unitPrice. Two units must display ₹500 with either response.','Read both response shapes during migration. Track old clients before removing support for the earlier field.']
]
function diagnose(a,b){
 a.innerHTML='<small>01 / INCIDENT ROOM</small><h2>Find the cause</h2><label>Incident<select>'+incidents.map(x=>'<option>'+x[1]+'</option>').join('')+'</select></label><p id="goalD"></p><button class="goA">Reproduce incident</button><label>Change one factor<select disabled><option value="key">Deduplicate by request ID</option><option value="compat">Accept both price fields</option><option value="index">Index the parcel label</option></select></label><div class="controlsA"><button disabled>Test repair</button><button disabled>Replay baseline</button></div><p role="status"></p><details><summary>How to read the result</summary><p></p></details><p class="noteW">Every run sends an incident and configuration choice to the course API. It executes real operations on isolated fixtures. A span times one operation. Timing varies, so verify the plan and result as well.</p>'
 b.innerHTML='<small>02 / TRACE COMPARISON</small><h2>Before and after</h2><p>Reproduce a failure to capture its request ID, timed operations and database or client evidence.</p><div id="tracesD"></div><a href="'+route('review')+'">Review your evidence →</a>'
 const [menu,patch]=a.querySelectorAll('select'),[start,fix,replay]=a.querySelectorAll('button'),msg=a.querySelector('[role]'),traces=$('#tracesD')
 let baseline,request
 clean=()=>request?.abort()
 menu.onchange=()=>{
  const row=incidents[menu.selectedIndex]
  baseline=null;traces.replaceChildren();msg.textContent=''
  $('#goalD').textContent=row[2];a.querySelector('details p').textContent=row[3]
  fix.disabled=patch.disabled=replay.disabled=true
 }
 function show(data,title){
  const article=document.createElement('article')
  article.className='traceD'
  const h=document.createElement('h3');h.textContent=title+' · '+(data.healthy?'Recovered':'Fault reproduced')
  const p=document.createElement('p')
  p.textContent='Request '+data.id+' · '+data.elapsed+' ms round trip'
  const details=document.createElement('pre');details.textContent=data.plan.join('\n')+'\nResult '+JSON.stringify(data.result)
  article.append(h,p)
  const sum=data.spans.reduce((s,r)=>s+r.ms,0)||1
  for(const span of data.spans){
   const label=document.createElement('div')
   label.textContent=span.name+' · '+span.ms+' ms'
   const bar=document.createElement('i');bar.style.width=100*span.ms/sum+'%';label.append(bar);article.append(label)
  }
  article.append(details);traces.append(article)
 }
 async function run(mode){
  const incident=incidents[menu.selectedIndex][0],change=mode==='test'?patch.value:'baseline'
  request=new AbortController()
  const timer=setTimeout(()=>request.abort(),15000)
  const begin=performance.now()
  msg.textContent='Collecting trace…';start.disabled=fix.disabled=menu.disabled=patch.disabled=replay.disabled=true
  try{
   const r=await fetch('/api/lab',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'diagnostic',incident,change}),signal:request.signal})
   const data=await r.json()
   if(!a.isConnected)return
   if(!r.ok||!data.spans)throw Error()
   data.elapsed=Math.round(performance.now()-begin);data.id=r.headers.get('x-request-id')
   traces.replaceChildren()
   if(mode==='start')baseline=data
   show(baseline,'Original')
   if(mode!=='start')show(data,mode==='test'?patch.selectedOptions[0].textContent:'Baseline replay')
   if(data.healthy&&mode==='test'){
    pass('debug-'+incident)
    msg.textContent='Recovered. '+incidents[menu.selectedIndex][3]+' Replay the baseline to confirm the difference.'
   }else msg.textContent=mode==='test'?'The failure remains. Read the evidence and change one factor.':'Failure captured. Inspect the trace before testing a change.'
  }catch{msg.textContent='Unable to collect a trace. Check your connection and try again.'}
  finally{clearTimeout(timer);menu.disabled=start.disabled=false;fix.disabled=patch.disabled=replay.disabled=!baseline}
 }
 menu.selectedIndex=Math.max(0,incidents.findIndex(row=>row[0]===path[3]));menu.onchange();start.onclick=()=>run('start');fix.onclick=()=>run('test');replay.onclick=()=>run('baseline')
}
// Mechanical checks are deliberately narrow. No prose is automatically approved.
const criteria=[
 ['Acceptance test','Use Given, When and Then on separate lines. Include a measurable expected outcome.',t=>['given','when','then'].every(k=>new RegExp('^'+k+'\\s+.{12,}$','im').test(t))&&/^then .*\d/im.test(t)],
 ['Data ownership','Describe a record, its owner and a denied read. Include the reason access was denied.',t=>/^record .{8,}$/im.test(t)&&/^owner .{6,}$/im.test(t)&&/^denied .{14,}$/im.test(t)],
 ['Request trace','Give two trace lines such as GET /loans/7 200 R7. Use separate IDs for a success and a denial.',t=>{
  const rows=[...t.matchAll(/^(?:GET|POST|PATCH|PUT|DELETE) \/\S* (\d{3}) ([\w-]+)$/gm)]
  return rows.some(a=>/^2/.test(a[1])&&rows.some(b=>['401','403','404'].includes(b[1])&&a[2]!==b[2]))
 }],
 ['Competing operations','Give the starting count, two attempts and the final count on lines beginning Start, First, Second and Final. Include the observed result for each attempt.',t=>/^Start .*\d/im.test(t)&&/^Final .*\d/im.test(t)&&/^First .{9,}\d/im.test(t)&&/^Second .{9,}\d/im.test(t)],
 ['Load measurement','Enter observed durations in ms on one line like Times 12, 18, 21. Add separate lines for p95 21 ms and Errors 1/3, using your sample count.',t=>{
  const raw=/^Times ((?:\d+\.?\d*,\s*){2,99}\d+\.?\d*)$/im.exec(t),p=/^p95 (\d+\.?\d*) ms$/im.exec(t),e=/^Errors (\d+)\/(\d+)$/im.exec(t)
  if(!raw||!p||!e)return false
  const times=raw[1].split(',').map(Number).sort((a,b)=>a-b)
  return times.every(Number.isFinite)&&times.length===+e[2]&&+e[1]<=times.length&&times[Math.ceil(times.length*.95)-1]===+p[1]
 }],
 ['Recovery record','Start with Rollback v2 to v1 in 45 s using your actual versions. Add separate Trigger and Verified lines with the observed change.',t=>{
  const r=/^Rollback (v\d+) to (v\d+) in ([1-9]\d*) s$/im.exec(t)
  return r&&r[1]!==r[2]&&/^Trigger .{12,}$/im.test(t)&&/^Verified .{12,}$/im.test(t)
 }],
 ['Peer follow-up','On separate lines describe the Feedback, Change and Retest. Ask the reviewer to confirm the retest independently.',t=>['feedback','change','retest'].every(k=>new RegExp('^'+k+'\\s+.{18,}$','im').test(t))]
]

function review(a,b){
 const choices=[['Equipment lending','portfolio','What if two students request the last camera?'],['ShopNest','shopProof','What if the checkout response disappears after a commit?'],['Courier','deliveryProof','What if an old GPS event arrives after delivery?']]
 a.innerHTML='<small>COACH / LOCAL RULES</small><h2>Your next steps</h2><p>Based on saved attempts and workshop checks. This is automated guidance. A human reviewer must verify the actual implementation.</p><div id="planD"></div><h3>Review a project</h3><label>Evidence from lesson 32<select>'+choices.map(([name])=>'<option>'+name+'</option>').join('')+'</select></label><p id="caseD"></p><p>Use fictional data. Edit here or in <a href="#/learn/32">lesson 32</a>. Both use the same saved record.</p><div id="proofD"></div>'
 b.innerHTML='<small>REVIEW / EVIDENCE</small><h2>What needs support?</h2><p>These prompts check for common evidence in English. They cannot verify your measurements or decide whether you are job-ready.</p><p role="status"></p><div id="reviewD"></div><button>Download review packet</button><p>Check the file for private data. Share it yourself with a willing reviewer. Ask them to try a case you did not predict, cite the failing test, and request a second demonstration after the fix.</p>'
 const plan=$('#planD'),pending=workshop.recommend().pending[0],wins=read('workshop',{})
 const suggest=(label,url)=>{
  const link=document.createElement('a');link.className='nextD';link.href=url;link.textContent=label+' →';plan.append(link)
 }
 if(pending)suggest('Revisit '+pending.name+'. '+(pending.rule||pending.question||'Explain the result before retrying.'),href(pending,0))
 if(!Object.keys(read('pathChecks',{})).length)suggest('Start with the difference between a screen and a service','#/learn/1')
 if(!wins.requests)suggest('Trace your first HTTP request','#/studio/workshop/requests')
 if(!wins.inventory)suggest('Prove a failed transfer did not change stock','#/studio/workshop/inventory')
 if(!names.some((_,i)=>fresh(i)))suggest('Repair a project and rerun the checks',route('project'))
 const remaining=incidents.find(([key])=>!earned['debug-'+key])
 if(remaining)suggest('Practise diagnosis · '+remaining[1],route('diagnose')+'/'+remaining[0])
 if(!plan.children.length)suggest('Rehearse a rollback on a new release',route('deploy'))
 const selector=a.querySelector('select'),details=$('#reviewD'),msg=b.querySelector('[role]')
 const boxes=criteria.map(([title,help])=>{
  const label=document.createElement('label'),input=document.createElement('textarea')
  label.textContent=title;input.rows=5;input.maxLength=8000;const tip=document.createElement("small");tip.textContent=help;label.append(tip)
  label.append(input);$('#proofD').append(label)
  return input
 })
 const records=choices.map(row=>read(row[1],{}))
 function update(){
  let n=0;details.replaceChildren()
  criteria.forEach(([title,help,test],i)=>{
   const el=document.createElement('p'),found=test(boxes[i].value)
   el.className='checkI '+(found?'yesI':'noI')
   if(found)n++
   el.textContent=title+' · '+(found?'Format checked. Human verification pending.':help)
   details.append(el)
  })
  msg.textContent=n+' / 7 formats checked. No grade assigned.'
 }
 selector.onchange=()=>{
  $('#caseD').textContent=choices[selector.selectedIndex][2]
  boxes.forEach((box,i)=>box.value=records[selector.selectedIndex][i]||'')
  update()
 }
 boxes.forEach((box,i)=>box.oninput=()=>{
  const n=selector.selectedIndex
  records[n][i]=box.value;save(choices[n][1],records[n]);update()
 })
 b.querySelector('button').onclick=()=>{
  const [title,,prompt]=choices[selector.selectedIndex]
  exportFile('project-review.txt',[title,prompt,...boxes.map((box,i)=>criteria[i][0]+'\n'+(box.value||'Evidence pending')+'\n'+details.children[i].textContent),'Peer notes\nUnexpected case tried\nObserved result\nRequested change\nSecond review and test result'].join('\n\n'))
 }
 selector.onchange()
}
const tasks=[
 ['Find the first lesson and describe what the computer does.'],
 ['Find an example of a click and reply. Explain which computer answers the request.'],
 ['Find the e-commerce project. Pause its animation and predict the next step.'],
 ['Reserve two units, try a failed transfer and show what remains. Explain why.']
]
function study(a,b){
 a.innerHTML='<small>VOLUNTARY / FIRST VISIT</small><h2>Try the course without hints</h2><p>For a first-time learner using a fresh browser profile. Read each task, start its timer and explore the course in a new tab. Come back to record what happened. You can stop at any time.</p><p>Use no names or personal details. These notes remain in this tab until you leave or download them. The course tab uses its usual <a href="guide.html" target="_blank" rel="noopener">saving settings</a>.</p><label class="consentD"><input type="checkbox"> I want to try these tasks and record my experience.</label><div id="tasksD"></div>'
 b.innerHTML='<small>SESSION NOTES</small><h2>What was confusing?</h2><p>Record the first obstacle even if you figured it out later. Include the button you expected and what actually happened.</p><label>Input method<select><option>Keyboard</option><option>Touch</option><option>Mouse</option><option>Screen reader</option><option>Other</option></select></label><label>What would you change?<textarea maxlength="1400" rows="5"></textarea></label><p role="status"></p><button disabled>Download session notes</button><p>Nothing is sent automatically. Read the file before sharing it privately with the course owner. A blocked task is useful feedback.</p>'
 const consent=a.querySelector('input'),saveButton=b.querySelector('button'),status=b.querySelector('[role]')
 const rows=tasks.map(([task],i)=>{
  const box=document.createElement('article');box.className='traceD'
  box.innerHTML='<h3>'+(i+1)+' · '+esc(task)+'</h3><button disabled>Start task</button> <a hidden target="_blank" rel="noopener" href="#/learn">Open course ↗</a><label>Outcome<select disabled><option>Not attempted</option><option>Independent</option><option>Needed help</option><option>Blocked</option></select></label><label>What happened?<textarea rows="2" maxlength="900" disabled></textarea></label><p></p>'
  $('#tasksD').append(box)
  const start=box.querySelector('button'),select=box.querySelector('select'),note=box.querySelector('textarea'),text=box.querySelector('p')
  let begin,seconds
  start.onclick=()=>{
   start.disabled=true;begin=performance.now();select.disabled=note.disabled=false
   box.querySelector('a').hidden=false;text.textContent='Timer started. Open the course and return to choose an outcome.'
  }
  select.onchange=()=>{
   if(select.selectedIndex){
    seconds??=Math.round((performance.now()-begin)/1000)
    text.textContent=seconds+' s to first outcome.'
   }
   update()
  }
  return {start,select,note,box,get begun(){return begin!==undefined},report:()=>({task,outcome:select.value,seconds,notes:note.value})}
 })
 function update(){
  const n=rows.filter(r=>r.select.selectedIndex).length
  status.textContent=n+' of 4 outcomes recorded.'
  saveButton.disabled=!consent.checked||!n
  rows.forEach(r=>{
   r.start.disabled=!consent.checked||r.begun
   r.select.disabled=r.note.disabled=!consent.checked||!r.begun
   r.box.querySelector('a').hidden=r.select.disabled
  })
 }
 consent.onchange=update
 saveButton.onclick=()=>exportFile('learner-session.json',JSON.stringify({format:'first-visit-1',input:b.querySelector('select').value,tasks:rows.map(r=>r.report()),feedback:b.querySelector('textarea').value},null,2),'application/json')
}
return {track,mergeStudy,projectStudy,checkedMarkup,expected,mismatch,verifyLive,liveTarget,fresh,render,leave,links,additive:k=>milestoneKeys.includes(k),combine,snapshot,merge,parseData,accept,archive,initial,packageFiles,proof,suite,criteria}
})()
