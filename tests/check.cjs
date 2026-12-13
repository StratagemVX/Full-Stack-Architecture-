const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync('dist/index.html','utf8')
const files = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(f=>!f.startsWith('https:')&&!f.startsWith('#'))
const env = vm.createContext({window:{addEventListener(){}},document:{addEventListener(){}},matchMedia:()=>({matches:false})})
for(const file of files){
  const data = fs.readFileSync('dist/'+file)
  assert(data.length>0,file)
  if(file.endsWith('.js')){
    // Run classic scripts in HTML order, skipping only the initial DOM render.
    vm.runInContext(data.toString().replace(/^navigate\(\)$/m,''),env,{filename:file})
  }
}
const {modules,lessons,projects,journeys}=vm.runInContext('({modules,lessons,projects,journeys})',env)
assert.equal(modules.length,39)
assert.equal(lessons.length,252)
assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length)
for(const l of lessons) assert(l.steps.length,l.name)
assert.equal(projects.length,37)
assert.equal(journeys.length,projects.length)
let count=0
for(const [i,p] of journeys.entries()){
  assert.equal(p.name,projects[i][0])
  for(const s of p.steps){
    count++
    const context=p.name+' / '+s.title
    assert(s.body && s.route && s.title && s.screen && s.tag,context)
    assert.equal(s.coords.length,s.nodes.length)
    for(const [j,key] of [...s.nodes].entries()){
      assert(p.actors[key],context)
      assert(s.coords[j].every(Number.isFinite),context)
    }
    for(const hop of s.route.split(' ')){
      assert.match(hop,/^[a-z][<>!~][a-z]$/,context)
      assert(s.nodes.includes(hop[0]) && s.nodes.includes(hop[2]),context+' '+hop)
    }
  }
}
assert.equal(count,525)
console.log('Passed:',modules.length,'modules,',lessons.length,'lessons,',projects.length,'projects,',count,'steps')

// Exercise the persisted data boundary without writing browser state.
const memory=new Map()
env.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)}
const run=expr=>vm.runInContext(expr,env)
const checkSaved=(key,value,expected)=>{
 memory.set('stack-'+key,JSON.stringify(value))
 assert.equal(JSON.stringify(run("read('"+key+"',null)")),JSON.stringify(expected))
}
checkSaved('last','#/request-journey/4','#/request-journey/4')
for(const bad of [null,{},'https://invalid.example/','#/unknown/1','#/request-journey/999','#/request-journey/0'])checkSaved('last',bad,null)
checkSaved('completed',{},null)
checkSaved('completed',['request-journey','unknown','request-journey'],['request-journey'])
checkSaved('dark','true',null)
checkSaved('scores',{good:true,bad:'true'},{good:true})
checkSaved('inventory',[[42,3]],[[42,3]])
checkSaved('inventory',[[42,3],[42,1]],null)
checkSaved('inventory',[[42,-1]],null)
checkSaved('editor',{'0':['text','{}','html','css'],'1':['invalid']},{'0':['text','{}','html','css']})
memory.set('stack-dark','malformed')
assert.equal(run("read('dark',false)"),false)
memory.set('unrelated','keep')
memory.set('stack-disabled','1')
run("save('dark',true)")
assert.equal(memory.get('stack-dark'),'malformed')
run('forgetCourse(localStorage)')
assert.deepEqual([...memory.keys()],['unrelated','stack-disabled'])
env.localStorage={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}
assert.equal(run("read('dark',false)"),false)
run("save('dark',true)")
for(const [num,max,index] of [['100',100,99],['51',50,0],['3',50,2],['-1',50,0],['n/a',50,0],['9'.repeat(400),50,0]]){
 env.value=num
 assert.equal(run('exerciseIndex(value,'+max+')'),index)
}
for(const rate of [0.25,0.5,1,1.5,2]){
 run('changeSpeed('+rate+')')
 assert.equal(run('playbackRate'),rate)
 assert(run('board()').includes('value="'+rate+'" selected'))
}
run('changeSpeed(-1)')
assert.equal(run('playbackRate'),2)
for(const lesson of lessons)for(const s of lesson.steps){
 assert(s.body && s.title && s.tip,lesson.id)
 for(const hop of s.route.split(/[ +]/).filter(Boolean)){
  assert(s.nodes.includes(hop[0])&&s.nodes.includes(hop[2]),lesson.id+' '+hop)
 }
}
const htmlFiles=['index.html','guide.html','404.html']
for(const name of htmlFiles){
 const doc=fs.readFileSync('dist/'+name,'utf8')
 for(const [,asset] of doc.matchAll(/(?:href|src)="(?!https:|#)([^"]+)"/g))assert(fs.existsSync('dist/'+asset),asset)
}
const policies=JSON.parse(fs.readFileSync('vercel.json')).headers[0].headers
assert(policies.find(x=>x.key==='Content-Security-Policy').value.includes("script-src 'self'"))
assert(!/\sonchange="/.test(fs.readFileSync('dist/studio.js','utf8')))
console.log('Passed: storage recovery, lab bounds, speed selection, lesson routes, document assets and header configuration')
const academy=run('academy')
assert.equal(academy.units.length,20)
for(const [i,u] of academy.units.entries()){
 assert.equal(academy.check(i,u[4])[0],false,'starter '+i)
 assert.equal(academy.check(i,u[5])[0],true,'solution '+i)
 assert.equal(u[6].split('|').length,3)
 assert.equal(u[7].split('|').length,3)
}
for(const l of lessons){
 assert.match(academy.bridge(l),/#\/build\/(?:[1-9]|1\d|20)"/)
 if(l.labels)assert.equal(l.steps[5].body,l.variation)
}
for(const [i,s] of [[5,'500'],[5,'alert(1)'],[6,academy.units[6][5].replace('shop.css','.')],[10,'qty > 0 && qty <= 3'],[11,'POST /orders\n{"id":42,"qty":"2"}'],[12,'SELECT * FROM products WHERE id = 42'],[15,'0,422\n1,201\n3,201\n4,201'],[19,academy.units[19][5].replace('409','201')]])assert(!academy.check(i,s)[0])
console.log('Passed: 20 ShopNest labs, counterexamples, alternative examples and learning links')
for(const [input,expected] of [['GET /orders','POST'],['POST /orders\n{','braces'],['POST /orders\n{"id":42,"qty":4}','only three'],['POST /orders\n{"id":42,"qty":0}','positive']]){
 const [ok,output]=academy.check(11,input)
 assert.equal(ok,false)
 assert(academy.guidance(11,output,'').includes(expected))
}

// Independent project workbench
const ax=run('architecture')
assert.equal(ax.rows.length,30)
for(const row of ax.rows){
 assert.equal(row.length,9)
 assert(modules[+row[1]])
 assert.equal(row[3].split(',').length,3)
 assert.equal(row[4].split('~').length,3)
 assert.notEqual(row[7],row[8])
}
const sample=ax.blank()
assert(ax.audit(sample).errors.length>0)
sample.nodes=[[0,10,0],[8,180,0],[9,340,0]]
sample.edges=[[0,1],[1,2]]
assert.equal(ax.audit(sample).errors.length,0)
assert.equal(ax.audit(sample).path.join(),'0,1,2')
assert(ax.audit({...sample,edges:[[0,2],[1,2]]}).errors.length)
assert(ax.audit({...sample,edges:[[0,1],[1,0]]}).errors.length)
assert.equal(ax.clean({...sample,nodes:[[400,0,0]]}).nodes.length,0)
assert.equal(ax.clean({...sample,edges:[[0,77]]}).edges.length,0)
assert.equal(ax.clean({...sample,traffic:-1}).traffic,1000)
assert.equal(ax.response(sample,0,0)[0],201)
assert.equal(ax.response(sample,1,0)[0],403)
assert.equal(ax.response(sample,2,0)[0],401)
assert.equal(ax.response(sample,0,1)[0],422)
assert.equal(ax.response(sample,0,3)[0],200)
assert.equal(ax.response(sample,0,4)[0],429)
assert.equal(ax.metrics(sample).cost,2700)
assert.equal(ax.metrics({...sample,traffic:1200,incident:1}).short,20)
assert.equal(ax.metrics({...sample,db:50,hit:50}).short,0)
assert.equal(ax.metrics({...sample,db:50,hit:50,incident:3}).short,50)
for(let i=0;i<16;i++)assert(Number.isFinite(ax.metrics({...sample,incident:i}).served))
assert.equal(ax.grade(sample).reduce((s,r)=>s+r[1],0),100)
assert(ax.score(sample)<100)
const complete=ax.clean({...sample,...Object.fromEntries('name goal users scope stack front back schema access test release scale recover watch notes'.split(' ').map(k=>[k,'Sample coverage check for '+k])),apiTest:true,denied:true,rehearsed:true})
assert.equal(ax.score(complete),100)
assert(ax.score({...complete,back:complete.front})<100)
const exportsA=ax.documents(complete)
assert.equal(Object.keys(exportsA).length,14)
assert.equal(ax.score(ax.clean(JSON.parse(exportsA['design.json']))),100)
assert(JSON.parse(exportsA['API-SPECIFICATION.yaml']).paths['/orders'].post.responses[201])
assert.equal(run('fixes.length'),projects.length)
for(const p of journeys)assert(p.steps.every(s=>s.title&&s.tag&&s.payload&&s.body&&!s.body.includes('undefined')))
console.log('Passed: architecture levels, routes, incidents, grading and blueprint round trip')
assert.equal(ax.decisions.length,16)
for(const row of ax.decisions){assert.equal(row.length,7);assert(ax.rows[+row[6]])}
assert.equal(ax.evidence.length,30)
for(const row of ax.evidence)assert.equal(row.length,3)
for(let i=0;i<journeys.length;i++){
 const notes=ax.caseNotes(i)
 assert.equal(notes.length,20)
 for(const [title,note] of notes)assert(note&&!note.includes('undefined'),i+' '+title)
}
assert(ax.audit({...sample,nodes:[...sample.nodes,[5,40,60],[10,180,60]],edges:[...sample.edges,[3,4]]}).errors.length)
console.log('Passed: 16 comparisons, 30 data traces, 740 project checkpoints and disconnected graph detection')

const {pathway,primer,visuals}=run('({pathway,primer,visuals})')
assert.equal(pathway.chapters.length,32)
assert.equal(new Set(pathway.chapters.map(c=>c[0])).size,32)
for(const row of pathway.chapters){
 assert.equal(row.length,9,row[0])
 const target=row[8]
 assert(/^architect\/(level\/([0-9]|[12][0-9])|plan|compare|data|canvas|ops|review)$/.test(target) ||
 /^projects\/(1|18)\/1$/.test(target)||lessons.some(l=>l.id+'/1'===target),target)
}
for(const [mapped,all] of [[pathway.orderedModules,modules],[pathway.referenceOrder,lessons]]){
 assert.equal(mapped.length,all.length)
 assert(all.every(x=>mapped.includes(x)))
}
const examples=lessons.filter(l=>l.visual)
assert.equal(examples.length,216)
assert.equal(new Set(examples.map(l=>JSON.stringify(l.visual))).size,216)
assert.equal(new Set(examples.map(l=>l.visual.mode)).size,13)
for(const l of lessons){
 assert(l.meaning&&l.variation,l.name)
 for(const s of l.steps){
  for(const key of ['tip','title','body'])assert(s[key]&&!/\bundefined\b/.test(s[key]),l.id+' '+key)
 }
 if(!l.visual)continue
 for(const mask of [true,false])assert.doesNotMatch(visuals.picture(l,mask),/undefined|NaN|Infinity/,l.id)
 assert(!primer.complete(l,{[l.id+2]:true}))
 assert(primer.complete(l,{[l.id+2]:true,[l.id+1]:true,[l.id+0]:true}))
 assert.notEqual(l.questions[2][1],l.variation)
 assert.notEqual(l.questions[1][1],l.why)
 assert(l.questions.every(q=>q.length===3&&q.every(Boolean)))
 for(const q of l.questions)assert.equal(new Set(q.slice(1)).size,2,l.id)
}
console.log('Passed: 32 chapters, full reference coverage, 216 worked displays, 13 diagram types and quiz gates')

assert.equal(new Set(pathway.tasks).size,32)
assert(html.includes('id="courseDrawer"')&&html.includes('id="coursePanel"'))
assert.equal(run('openFolders.has(modules.indexOf(pathway.orderedModules[0]))'),true)
const layout=run(`(()=>{
 const viewport=wideCourse.matches, priorPage=page, priorCollapsed=courseCollapsed
 try{
  page='Learn'
  wideCourse.matches=true
  const desktop=coursePinned()
  wideCourse.matches=false
  const mobile=coursePinned()
  wideCourse.matches=true
  page='Architect'
  const lab=coursePinned()
  return [desktop,mobile,lab]
 }finally{wideCourse.matches=viewport;page=priorPage;courseCollapsed=priorCollapsed}
})()`)
assert.deepEqual([...layout],[true,false,false])
console.log('Passed: desktop course column, mobile drawer mode and first folder')
// A returning visitor with a later bookmark should still start at Computer basics.
assert.equal(run("startRoute"),'#/study-cpu-instructions/1')
run(`(()=>{
 const original=lastRoute
 try {
  for(const saved of [pathway.referenceOrder[30],pathway.orderedModules[30].items[0],lessons[0]]){
   lastRoute=href(saved,1)
   for(const entry of ['','#','#/','#content','#learn','#/learn','#/learn/']){
    if(learnDestination(entry)!==startRoute)throw Error('Wrong entry for '+entry)
   }
   if(lastRoute!==href(saved,1)||learnDestination(lastRoute)!==lastRoute)throw Error('Resume lost')
  }
 }finally{lastRoute=original}
})()`)
for(const l of lessons)for(let i=1;i<=l.steps.length;i++){
 const url='#/'+l.id+'/'+i
 assert.equal(run('learnDestination('+JSON.stringify(url)+')'),url)
}
assert.equal(run("learnDestination('#/roadmap')"),'#/roadmap')
for(let i=1;i<=32;i++)assert.equal(run("learnDestination('#/learn/"+i+"')"),'#/learn/'+i)
assert.equal(run("(()=>{const prev=page;page='Roadmap';const pinned=coursePinned();page=prev;return pinned})()"),false)
console.log('Passed: Learn opens a reference, Roadmap stays separate and guided links survive')



const models=run('simulations')
for(const id of [...models.special,...Object.keys(models.examples)]){
 assert(lessons.some(l=>l.id===id),id)
 const ex=models.examples[id]
 if(!ex)continue
 const variants=ex.options.map((o,i)=>ex.compute(typeof o==='number'?o:i))
 assert(variants.every(v=>v.length>=2&&v.every(f=>f.note&&Object.keys(f.data).length)),id)
 assert(new Set(variants.map(v=>JSON.stringify(v))).size>=2,id)
}
console.log('Verified all simulation links and model variants')

const checks=run('diagramChecks.cases')
assert.equal(checks.size,36)
for(const l of lessons.filter(l=>!l.labels)){
 const row=checks.get(l.id)
 assert(row&&row.length===4&&row.every(Boolean)&&row[1]!==row[2],l.id)
}
assert.equal(run('guidedPractice.traces.length'),32)
assert(run('guidedPractice.traces.every(row=>row.length===4&&row.every(Boolean))'))
assert(run("guidedPractice.labs.length===32&&guidedPractice.labs.every(id=>id==='-'||simulations.available(id))"))
assert.equal(run('projectLab.fixtures.length'),37)
assert.equal(run('new Set(projectLab.fixtures.map(([,v,q])=>q(v))).size'),37)
assert.equal(run("validState('builds',{0:'verified'},{} )[0]"),'verified')
assert.equal(run("validState('portfolio',{0:'Draft'},{} )[0]"),'Draft')
console.log('Passed: final diagram cases, project-specific challenges, saved drafts and guided traces')

assert.equal(run('workshop.links.length'),11)
assert.equal(run('independent.metrics(Array.from({length:20},(_,i)=>({time:i+1,status:200}))).p95'),19)
run('workshop.attempt(firstLesson,0,false);workshop.attempt(firstLesson,1,false);workshop.attempt(firstLesson,1,true)')
assert.equal(run('workshop.recommend().pending[0]===firstLesson'),true)
run('workshop.attempt(firstLesson,0,true)')
assert.equal(run('workshop.recommend().pending.length'),0)
const desk=run('desk')
assert.equal(desk.links.length,6)
assert(run('plan.cases.length===39&&plan.cases.every((r,i)=>+r[0]===i&&r.length===7&&new Set(r.slice(2,6)).size===4)'))
assert(run('new Set(plan.cases.map(r=>r[1])).size===39'))
assert(run("pathway.chapters.every((c,i)=>!plan.intro(i,c[1]).includes('undefined'))"))
assert(run("question(firstLesson,0).includes('type=\"number\"')&&question(firstLesson,1).includes('checkbox')"))
assert.equal(run("validState('historyList',[{id:firstLesson.id,i:0},{id:'bad',i:0},{id:firstLesson.id,i:99}],[]).length"),1)
assert.equal(run("Object.keys(validState('exams',{1:{score:4,passed:true}},{})).length"),0)
assert(desk.mismatch([2,200,490],{response:{status:200,total:490},label:'₹250'}))
assert(desk.mismatch([4,409],{response:{status:409,total:1,error:'No'},label:'No'}))
assert.equal(desk.mismatch([2,200,490],{response:{status:200,total:490},label:'₹490'}),'')
require('node:child_process').execFileSync(process.execPath,['tests/level.cjs'],{stdio:'inherit'})
assert.equal(examples.filter(l=>visuals.picture(l).includes('workedD')).length,14)
for(const row of examples)assert(!visuals.picture(row,true).includes('workedD'))
const seed=desk.snapshot(),remote=JSON.parse(JSON.stringify(seed))
remote.marks.completed.push('request-journey')
remote.marks.builds[3]=true
seed.marks.builds[3]='verified'
remote.marks.scores['demo-result']=true
const full=desk.merge(seed,desk.parseData(JSON.stringify(remote)))
assert.equal(full.marks.builds[3],'verified')
assert.deepEqual(desk.merge(full,remote),full)
assert.throws(()=>desk.parseData('{}'))
assert.throws(()=>desk.parseData(JSON.stringify({...seed,marks:{...seed.marks,completed:['invalid']}})))
assert(!('editor' in full.marks||'projects' in full.marks||'portfolio' in full.marks))
assert.equal(desk.proof([{release:'v1',requestId:'11111111-1111-4111-8111-111111111111',qty:1,status:200,total:250},{release:'v1',requestId:'22222222-2222-4222-8222-222222222222',qty:4,status:409}],JSON.parse(desk.initial(0)[4])),'')
env.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)}
memory.delete('stack-disabled')
desk.accept(full)
run("save('scores',{newer:true})")
assert.deepEqual(JSON.parse(memory.get('stack-scores')),{'demo-result':true,newer:true})
env.Blob=Blob;env.TextEncoder=TextEncoder;env.DataView=DataView
const temp=fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'studio-'))
try{
 for(let j=0;j<3;j++){
  const fields=desk.initial(j)
  fields[3]=fields[3].replace('// TODO:', 'if(n>catalog.limit)return {status:409,error:"Over limit"} //')
  const files=desk.packageFiles(fields,j)
  const pack=desk.archive(files)
  assert(pack.size>2000)
  const root=temp+'/'+j
  fs.mkdirSync(root)
  for(const [file,contents] of Object.entries(files)){
   const target=root+'/'+file
   fs.mkdirSync(require('node:path').dirname(target),{recursive:true})
   fs.writeFileSync(target,contents)
  }
  require('node:child_process').execFileSync(process.execPath,['--test','test.mjs'],{cwd:root})
  if(process.env.STUDIO_TEST_ZIPS)pack.arrayBuffer().then(data=>fs.writeFileSync('/tmp/course-archive-'+j+'.zip',Buffer.from(data)))
 }
}finally{fs.rmSync(temp,{recursive:true,force:true})}
console.log('Passed: sync merge, file boundaries, release evidence, animations and three exported projects')

if(Number(process.versions.node.split('.')[0])>=24){
 require('node:child_process').execFileSync(process.execPath,['--test','tests/live.mjs','capstone/test.mjs','delivery/test.mjs','shopnest/test.mjs','examples/bookshop/test.mjs'],{stdio:'inherit'})
}
require('./industry.cjs')
require('node:child_process').execFileSync(process.execPath,['tests/foundation.cjs'],{stdio:'inherit'})
require('node:child_process').execFileSync(process.execPath,['tests/workspace.cjs'],{stdio:'inherit'})
if(process.env.GITHUB_ACTIONS==='true'||process.env.CHROME_BIN){
 require('node:child_process').execFileSync(process.execPath,['tests/browser.cjs'],{stdio:'inherit'})
 require('node:child_process').execFileSync(process.execPath,['tests/profiles.cjs'],{stdio:'inherit'})
 require('./motion.cjs')
}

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
  await act('refresh',{})
  await wait(1200)
  const result=await exe('return document.querySelector(".offlineF [role=status]")?.textContent')
  console.log('PROD_OFFLINE',result)
  if(!result?.includes("Offline copy installed"))throw Error("Failed offline refresh")
  await act('url',{url:'https://full-stack-architecture.vercel.app/index.html#/trace/study-cqrs/1'})
  await wait(800)
  const lesson=await exe('return document.querySelector("main")?.innerText.includes("CQRS")')
  console.log('PROD_LESSON',lesson)
  if(!lesson)throw Error("Lesson failed during outage")
  await fetch('http://127.0.0.1:9515/session/'+sessionId,{method:'DELETE'})
 }finally{driver.kill()}
}
if(process.env.GITHUB_ACTIONS==='true')smokeProduction().catch(e=>{console.error('PROD_ERR',e.message);process.exitCode=1})
