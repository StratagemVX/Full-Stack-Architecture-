// Fresh Chrome profile and the same content policies as the deployed workshop.
const fs=require('node:fs'),os=require('node:os'),http=require('node:http'),path=require('node:path')
const {spawn}=require('node:child_process')
async function probe(){
 const checks=[],q=s=>document.querySelector(s)
 const assert=(value,name)=>{if(!value)throw Error(name);checks.push(name)}
 const until=async f=>{
  for(let i=0;i<180;i++){
   if(f())return
   await new Promise(done=>setTimeout(done,50))
  }
  throw Error('Control did not become ready')
 }
 const click=async()=>{
  const b=q('#controlsW button')
  b.click()
  await until(()=>!b.disabled)
 }
 const visit=async id=>{
  location.hash='/studio/workshop/'+id
  await until(()=>q('.navA [aria-current="page"]')?.hash===location.hash)
 }
 let failure
 try{
  await until(()=>q('#codeI'))
  await click()
  assert(q('#reportI .yesI')&&document.querySelectorAll('#reportI .noI').length===4,'starter feedback')
  const code=[
   'function solve(x){if(!Number.isInteger(x.qty)||x.qty<1)return "invalid";if(x.qty>x.stock)return "sold out";return x.qty*x.catalogPrice}',
   'function solve(x){return !x.reader?401:x.reader===x.owner&&x.campus===x.loanCampus?200:404}',
   'function solve(rows){let best;for(const r of rows)if(!best||r.seq>best.seq)best=r;return best?.metres??null}',
   'function solve(a){return a.sort((x,y)=>x-y)[Math.ceil(.95*a.length)-1]??null}'
  ]
  for(const [i,source] of code.entries()){
   q('#taskI').value=i;q('#taskI').onchange()
   q('#codeI').value=source;q('#codeI').oninput()
   await click()
   assert(document.querySelectorAll('#reportI .yesI').length===independent.labs[i].cases.length,'challenge '+i)
  }
  assert(q('.previewI').getAttribute('sandbox')===''&&new DOMParser().parseFromString(q('.previewI').srcdoc,'text/html').querySelector('h2')?.textContent==='240','inert preview')
  const result=await independent.execute('function solve(){return [typeof document,typeof localStorage, self.origin]}',[0])
  assert(result.results?.[0].value.join() === 'undefined,undefined,null','opaque worker')
  const limit=await independent.execute('function solve(){return new Promise(()=>{})}',[0])
  assert(limit.error?.includes('Time limit'),'timeout')
  await visit('inventory')
  for(const index of [1,2,0]){
   const menu=q('#controlsW select')
   menu.selectedIndex=index;menu.onchange()
   await click()
   if(index===2)assert(q('.traceI').textContent.includes('Pending · 6After rollback · 2'),'pending and restored counts')
  }
  assert(q('#controlsW [role]').textContent.includes('Verified.')&&q('#stockI tbody td:nth-child(2)').textContent==='1','rollback verified')
  await visit('monitor')
  for(const id of [42,42,42,99]){q('#controlsW select').value=id;await click()}
  q('#outputW button:last-child').click()
  assert(q('#statsI').textContent.includes('1 non-200')&&q('#seriesI').textContent.includes('lab;dur=')&&q('#outputW [role]').textContent.includes('Correct'),'timing and request evidence')
  await visit('privacy')
  for(const p of independent.policies){
   const buttons=[...document.querySelectorAll('#controlsW button')]
   buttons.find(b=>b.textContent===p[3]).click()
   if(!q('#outputW [role]').textContent.includes('Try again'))throw Error('Missing feedback')
   buttons.find(b=>b.textContent===p[2]).click()
   q('#outputW button')?.click()
  }
  assert(q('#doneW').textContent==='4','four workshop passes')
  await visit('editor')
  assert(q('#codeI').value===code[0],'retained draft')
  const openDesk=async id=>{
   location.hash='/studio/desk/'+id
   await until(()=>q('.desk .navA [aria-current]')?.hash===location.hash)
  }
  await openDesk('project')
  const runDesk=async()=>{
   const b=q('#rightD .goA')
   b.click();await until(()=>!b.disabled)
  }
  await runDesk()
  assert(document.querySelectorAll('#casesD .noI').length===2,'project detects broken limit')
  const source=q('#leftD textarea')
  source.value=source.value.replace('// TODO:', 'if(n>catalog.limit)return {status:409,error:"Over limit"} //')
  source.oninput();await runDesk()
  assert(document.querySelectorAll('#casesD .yesI').length>=10&&!q('#casesD .noI'),'project repair')
  assert(desk.fresh(0),'verified code matches current version')
  source.value+='\n// Edited';source.oninput()
  assert(!desk.fresh(0),'edits invalidate project verification')
  await openDesk('review')
  const note=q('#proofD textarea');note.value='A customer buys 2 books';note.oninput()
  assert(q('#rightD [role]').textContent.includes('0 / 7'),'short evidence rejected')
  note.value='Given a book with 3 copies\nWhen a borrower checks out one copy\nThen 2 copies remain';note.oninput()
  assert(q('#rightD [role]').textContent.includes('1 / 7'),'targeted project review')
  await openDesk('diagnose')
  const [scenario,repair]=document.querySelectorAll('#leftD select'),[fault,apply]=document.querySelectorAll('#leftD button')
  for(const [i,k] of ['index','key','compat'].entries()){
   scenario.selectedIndex=i;scenario.onchange()
   fault.click();await until(()=>!fault.disabled)
   assert(q('#tracesD').textContent.includes('Fault reproduced'),'reproduce '+k)
   repair.value=k;apply.click();await until(()=>!apply.disabled)
   assert(q('#tracesD').textContent.includes('Recovered'),'verify '+k)
  }
  await openDesk('study')
  const consent=q('#leftD input')
  assert(q('#tasksD button').disabled,'study starts private')
  consent.click();q('#tasksD button').click()
  const outcome=q('#tasksD select')
  outcome.selectedIndex=3;outcome.onchange()
  assert(!q('#rightD button').disabled,'voluntary study outcome')
  await openDesk('sync')
  const payload=desk.snapshot()
  payload.marks.workshop.review=true
  const input=q('#rightD input')
  const transfer=new DataTransfer()
  transfer.items.add(new File([JSON.stringify(payload)],'progress.json'))
  input.files=transfer.files
  await input.onchange()
  q('#rightD button:last-of-type').click()
  assert(read('workshop',{}).review&&read('workshop',{}).editor,'merge two devices')
  // Two browser profiles use independent files. Exercise the same directory API via a temporary storage directory.
  const dir=await navigator.storage.getDirectory()
  const writer=await (await dir.getFileHandle('course-'+crypto.randomUUID()+'.json',{create:true})).createWritable()
  payload.marks.workshop.release=true
  await writer.write(JSON.stringify(payload));await writer.close()
  window.showDirectoryPicker=async()=>dir
  const [connect,,off]=q('#leftD').querySelectorAll('button')
  connect.disabled=false
  await connect.onclick()
  assert(read('workshop',{}).release&&q('#syncStatus').textContent.includes('Synced at'),'connected folder merge')
  off.click()
  assert(matchMedia('(prefers-reduced-motion: reduce)').matches,'reduced motion enabled')
  const route=async(hash,selector)=>{
   location.hash=hash
   await until(()=>q(selector)&&path.join('/')===hash.slice(2))
  }
  await route('#/workspace','.createX')
  window.scrollTo(0,235)
  await until(()=>history.state?.readingEntry&&window.scrollY>0)
  const listY=window.scrollY
  await route('#/workspace/demo0','#runX')
  assert(window.scrollY===0,'new workspace starts at top')
  history.back()
  await until(()=>q('.createX')&&Math.abs(window.scrollY-listY)<=1)
  assert(path.join('/')==='workspace','Back restores workspace list position')
  history.forward()
  await until(()=>q('#runX')&&window.scrollY===0)
  assert(path.join('/')==='workspace/demo0','Forward restores app lab')
  await route('#/plan','.metersP')
  assert(document.querySelectorAll('.weeksP details').length===8,'eight week plan')
  await route('#/plan/level','.planP form')
  for(const input of document.querySelectorAll('.planP input[value="1"]'))input.click()
  q('.planP form .goA').click()
  assert(read('placement',{}).result==='6 / 6','placement saved')
  await route('#/plan/exam/1','.sortP li')
  for(const el of document.querySelectorAll('.planP input[type=radio][value="1"],.planP input[type=checkbox][value="2"],.planP input[type=checkbox][value="3"]'))el.click()
  const amount=q('.planP input[type=number]')
  amount.value=amount.closest('label').textContent.match(/\d+/g).map(Number).reduce((a,b)=>a+b)
  for(const [i,text] of plan.orders[0].slice(1).entries()){
   const index=[...document.querySelectorAll('.sortP span')].findIndex(el=>el.textContent===text)
   for(let j=index;j>i;j--)q('.sortP').children[j].querySelector('button').click()
  }
  q('.planP form .goA').click()
  assert(read('exams',{})[1]?.passed&&!plan.mastered(modules[1]),'exam alone cannot confer mastery')
  await route(href(firstLesson,2),'.quiz input')
  q('.quiz input').value='17';q('.quiz button').click()
  assert(plan.due().includes(firstLesson)&&q('.coachF[open]'),'incorrect answer scheduled and simpler example shown')
  q('.quiz input').value='12';q('.quiz button').click()
  assert(!plan.due().includes(firstLesson),'retry cleared')
  await route(href(firstLesson,4),'.quiz .pickP')
  for(const el of document.querySelectorAll('.quiz input[value$="-0"]'))el.click()
  q('.quiz button').click()
  assert(scores[firstLesson.id+1],'result and reason checked')
  q('.toolsP').click()
  q('#pinP').click()
  q('.supportP textarea').value='<test>Private';q('.supportP textarea').oninput()
  q('#info').close()
  await route('#/plan/saved','.privateP')
  assert(q('.privateP').textContent==='<test>Private'&&read('savedLessons',{})[firstLesson.id],'escaped notebook and bookmark')
  await route('#/trace/study-cpu-instructions/1','.traceX')
  const reg=q('.traceX input');reg.value=13;reg.oninput()
  assert(q('.inspectX').textContent.includes('18 in register'),'register input changes output')
  q('.flowX button').click()
  assert(q('.inspectX').textContent.includes('Pending'),'scrub to earlier state')
  await route('#/workspace/demo0','#runX')
  const runApp=async name=>{
   const btn=q(name);btn.click();await until(()=>!btn.disabled)
  }
  await runApp('#runX')
  assert(JSON.parse(q('#dbX').textContent).stock===5&&q('iframe[title="App preview"]').srcdoc.includes('200 · 5'),'client, service and saved data')
  const flow=q('#traceX input')
  flow.value=2;flow.oninput()
  assert(q('#traceX pre').textContent.includes('before')&&q('#traceX details pre').textContent.includes('async function transaction'),'inspect database transaction code')
  flow.value=1;flow.oninput()
  assert(q('#traceX summary').textContent.includes('api.js')&&q('#traceX details pre').textContent.includes('db.stock'),'inspect API source')
  q('#valueX input').value=10
  await runApp('#runX')
  assert(q('#alertX').textContent.includes('409')&&JSON.parse(q('#dbX').textContent).stock===5,'insufficient stock rolls back')
  q('#reqX').value=JSON.stringify({method:'POST',path:'/api/stock',body:{value:1},role:'guest'})
  await runApp('#sendX')
  assert(JSON.parse(q('#resX').textContent).status===403,'simulated guest access')
  await runApp('#testX')
  assert(q('#alertX').textContent.includes('12 / 12')&&JSON.parse(q('#dbX').textContent).stock===5,'test isolation')
  q('#pathL').open=true
  assert(q('#practiceL select').options.length===20,'20 project stages')
  q('#practiceL textarea').value='Test the stock rule';q('#practiceL textarea').oninput()
  q('#nextL').click();q('#prevL').click()
  assert(q('#practiceL textarea').value==='Test the stock rule','stage notes retained')
  q('#protocolL').open=true;q('#sendL').click();q('#forwardL').click()
  assert(q('#resultL').textContent.includes('Filter'),'API playback')
  const scenarios=q('#protocolL select')
  for(let i=0;i<9;i++){
   scenarios.selectedIndex=i;scenarios.onchange()
   q('#sendL').click()
   const n=q('#stepsL').children.length
   assert(n>=3&&n<=10,'scenario '+i)
   for(let j=1;j<n;j++)q('#forwardL').click()
   if(!q('#forwardL').disabled||q('#routeL').hidden||q('#routeL').textContent.includes('undefined'))throw Error('Incorrect final frame '+i)
   q('#backL').click()
  }
  q('#checkpointL').open=true;q('#saveDataL').click()
  assert(JSON.parse(q('#snapshotL').textContent).stock===5,'data checkpoint saved')
  q('#reviewL').open=true
  await runApp('#qualityRunL')
  assert(q('#qualityL h3')?.textContent.includes('8 / 8'),'release checks '+q('#qualityL').textContent.slice(0,500))
  q('#ticketL button').click()
  assert(q('#ticketL h3')&&!q('#qualityL h3'),'change invalidates old results')
  await runApp('#qualityRunL')
  assert(q('#qualityL h3')?.textContent.includes('8 / 9'),'unchanged handler fails change request')
  q('#cmdX input').value='git commit -m check'
  q('#cmdX').requestSubmit()
  assert(read('workspaces',{}).demo0.history.length===1,'local commit retained')
  await route('#/workspace/task0','#testX')
  await runApp('#testX')
  assert(q('#alertX').textContent.includes('0 / 10')&&JSON.parse(q('#dbX').textContent).stock===8,'blank assignment is separate')
  await route('#/workspace','.createX')
  q('[data-blank-l="1"]').click()
  await until(()=>q('#initX'))
  assert(q('#filesX').options.length===0&&q('#practiceL select').options.length===20,'unscaffolded delivery brief')
  await route('#/workspace','.createX')
  q('.createX form input').value='Test from scratch'
  q('.createX form').requestSubmit()
  await until(()=>q('#initX'))
  assert(q('#filesX').options.length===0,'empty workspace')
  q('#initX').click()
  q('#addX input').value='lib/math.js';q('#addX').requestSubmit()
  const src=q('.sourceX textarea')
  src.value='function double(n){return n*2}';src.oninput()
  const write=(name,body)=>{
   q('#filesX').value=name;q('#filesX').onchange()
   const current=q('.sourceX textarea');current.value=body;current.oninput()
  }
  write('dependencies.json','["lib/math.js"]')
  write('api.js','function handle(req,db){db.total=double(req.body.value);return {status:200,body:db.total}}')
  write('client.js','function request(value){return {body:{value}}} function display(reply){return reply.body}')
  q('#manageL').open=true
  q('#findL').value='function double';q('#findL').oninput()
  q('#matchesL button').click()
  assert(q('#filesX').value==='lib/math.js'&&q('#tabsL').children.length>1,'multi-file search and tabs')
  q('#nameL').value='lib/twice.js';q('#moveL').click()
  assert(q('#filesX').value==='lib/twice.js'&&read('workspaces',{})[path[1]].files['dependencies.json'].includes('twice.js'),'rename updates dependencies')
  q('#valueX input').value=4;await runApp('#runX')
  assert(JSON.parse(q('#dbX').textContent).total===8,'independent app with local helper')
  await route('#/industry/release','#replicasI')
  const advance=()=>q('#pipelineI button').click()
  advance()
  assert(q('#releaseStatusI').textContent.includes('Blocked'),'capacity gate')
  q('#replicasI').value=3;q('#replicasI').onchange()
  q('#schemaI').selectedIndex=1;q('#schemaI').onchange()
  advance()
  assert(q('#releaseStatusI').textContent.includes('2 of 120'),'canary sample')
  q('#pipelineI button:nth-child(2)').click()
  assert(q('#releaseStatusI').textContent.includes('Stopped'),'unsafe promotion blocked')
  advance();advance();advance()
  assert(q('#pipelineI a'),'restore and verify')
  await route('#/industry/health','#budgetI')
  q('#budgetI input').value=2;q('#budgetI').requestSubmit()
  assert(q('#answerI a'),'error budget verified')
  await route('#/workspace/task0','#testX')
  const fixture=workspace.create(0)
  write('api.js',fixture.files['api.js'])
  write('tests.json',fixture.files['tests.json'])
  await runApp('#testX')
  assert(q('#reportX a'),'assignment evidence created')
  await route('#/industry/portfolio','#subjectI')
  await until(()=>q('#coachI').textContent.includes('Tests passed'))
  assert(q('#coachI button').disabled,'incomplete capstone blocked')
  const reviewer=q('#readI'),data=industry.packet(0,'')
  data.evidence[0].answer='<img src=x>'
  const dt=new DataTransfer()
  dt.items.add(new File([JSON.stringify(data)],'review.json',{type:'application/json'}))
  reviewer.files=dt.files;await reviewer.onchange()
  assert(q('#peerI').textContent.includes('<img src=x>')&&!q('#peerI img'),'peer answers rendered as text')
  await route('#/workspace/task0','#testX')
  write('api.js',fixture.files['api.js']+'\n// changed')
  await route('#/industry/portfolio','#subjectI')
  await until(()=>q('#coachI').textContent.includes('Unverified'))
  assert(q('#coachI button').disabled,'changed source invalidates test evidence')
  let inspected=0
  for(const l of lessons.filter(x=>x.visual&&visuals.picture(x).includes('workedD'))){
   q('#courseDrawer').append(q('#coursePanel'))
   lessonPage(l,3)
   const graphic=q('.workedD')
   if(graphic.getAnimations({subtree:true}).length||!graphic.querySelector('svg[aria-label]')||!graphic.textContent.trim())throw Error('Reduced motion failed for '+l.id)
   inspected++
  }
  assert(inspected===14,'14 static equivalents')
 }catch(e){failure=String(e.stack).slice(0,340)+' '+q('main').innerText.slice(-420)}
 await fetch('/result',{method:'POST',body:JSON.stringify({checks,failure})})
}
async function run(){
 const {default:lab}=await import('../api/lab.mjs')
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'workshop-test-'))
 let finish,proc,alarm,err='',phase='Chrome startup'
 const started=Date.now()
 const result=new Promise(resolve=>finish=resolve)
 const server=http.createServer((req,res)=>{
  for(const h of require('../vercel.json').headers[0].headers)res.setHeader(h.key,h.value)
  if(req.url.startsWith('/api/lab'))return lab(req,res)
  if(req.url==='/probe.js'&&phase==='Chrome startup'){
   // Cold browser startup on shared runners can consume the entire interaction budget.
   console.log('Chrome ready after',Date.now()-started,'ms')
   clearTimeout(alarm)
   phase='workshop checks'
   alarm=setTimeout(()=>finish(''),60000)
  }
  if(req.url==='/result'){
   let data=''
   req.on('data',c=>data+=c)
   req.on('end',()=>{res.end();finish(data)})
   return
  }
  const name=req.url==='/'?'index.html':req.url.slice(1)
  const type={js:'text/javascript',html:'text/html',css:'text/css',woff2:'font/woff2',svg:'image/svg+xml'}[name.split('.').pop()]
  if(!type||!/^[-A-Za-z0-9_]+\.[a-z0-9]+$/.test(name)){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type',type)
  if(name==='probe.js')return res.end('('+probe.toString()+')()')
  if(!fs.existsSync('dist/'+name)){res.writeHead(404);res.end();return}
  const data=fs.readFileSync('dist/'+name)
  res.end(name==='index.html'?data.toString().replace('</body>','<script src="probe.js"></script></body>'):data)
 })
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  proc=spawn(process.env.CHROME_BIN||'google-chrome',['--headless','--force-prefers-reduced-motion','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/#/studio/workshop/editor'])
  proc.stderr.on('data',c=>err=(err+c).slice(-800))
  proc.once('error',e=>{err=String(e);finish('')})
  proc.once('close',()=>finish(''))
  alarm=setTimeout(()=>finish(''),90000)
  const data=await result
  if(!data)throw Error(phase+' stopped or timed out after '+(Date.now()-started)+' ms. '+err)
  console.log('PRACTICE_PROBE',data)
  if(JSON.parse(data).failure)process.exitCode=1
 }finally{
  clearTimeout(alarm)
  if(proc?.pid&&proc.exitCode===null&&proc.signalCode===null)await new Promise(done=>{proc.once('close',done);proc.kill()})
  server.close();server.closeAllConnections()
  fs.rmSync(profile,{recursive:true,force:true,maxRetries:4})
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})
