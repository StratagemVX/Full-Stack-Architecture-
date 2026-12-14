// Each lab is a small, deterministic service. Its reference functions also drive the independent contract tests.
const workspace=(()=>{
const domains=[
 ['stock',8,'Units ordered',3,10,(s,x)=>x<=s,(s,x)=>s-x,'Reserve a complete order only if enough units remain.'],
 ['sequence',18,'Courier update number',21,17,(s,x)=>x>s,(s,x)=>x,'Update the map only when the new sequence is greater than the saved one.'],
 ['freeDrivers',3,'Rides in group',2,5,(s,x)=>x<=s,(s,x)=>s-x,'Assign one free driver to each ride in a group or leave the whole group waiting.'],
 ['lastMessage',40,'Room message sequence',41,43,(s,x)=>x===s+1,(s,x)=>x,'Accept just the next message. Reject repeats and gaps.'],
 ['cursor',20,'Next page size',5,25,(s,x)=>x<=10,(s,x)=>s+x,'Move the feed cursor by the page size. Cap each request at ten posts by rejecting larger pages.'],
 ['bufferSeconds',4,'Bandwidth in Mb/s',12,2,(s,x)=>x>=6,(s,x)=>s+3,'Queue a three-second segment at 6 Mb/s only if the connection can keep up.'],
 ['lesson',5,'Lesson completed',6,9,(s,x)=>x===s+1,(s,x)=>x,'Advance a sequential course by one checkpoint. Reject skipped or repeated lessons.'],
 ['balance',500,'Transfer in credits',80,501,(s,x)=>x<=s,(s,x)=>s-x,'Debit one demo account without overdrawing it. Use fictional credits.'],
 ['visits',2,'Assigned clinic ID',7,8,(s,x)=>x===7,(s,x)=>s+1,'Record a visit only for assigned clinic 7. Use fictional records.'],
 ['merged',2,'Required checks passed',6,4,(s,x)=>x===6,(s,x)=>s+1,'Merge one request only when all six required checks pass.'],
 ['uploadedMB',8,'Next chunk in MB',4,6,(s,x)=>x<=4&&s+x<=20,(s,x)=>s+x,'Append chunks of at most 4 MB without exceeding the 20 MB file size.'],
 ['tokensLeft',900,'Prompt tokens',300,850,(s,x)=>x+100<=s,(s,x)=>s-x-100,'Budget the prompt and exactly 100 response tokens. Refuse if they cannot both fit.'],
 ['enrolled',17,'Students joining',2,7,(s,x)=>s+x<=22,(s,x)=>s+x,'Enrol the group only if it fits the classroom capacity of 22.'],
 ['lastKey',30,'New numeric alias',35,20,(s,x)=>x>s,(s,x)=>x,'Use monotonically increasing aliases. All aliases at or below the current key are reserved.'],
 ['seatsFree',9,'Seats to hold',3,6,(s,x)=>x<=4&&x<=s,(s,x)=>s-x,'Hold no more than four seats per customer request and prevent overselling.'],
 ['revision',12,'Revision being edited',12,11,(s,x)=>x===s,(s,x)=>s+1,'Publish an edit only against the current revision. Advance the revision once.'],
 ['freshReports',5,'Age in minutes',4,9,(s,x)=>x<=5,(s,x)=>s+1,'Count weather samples no older than five minutes.'],
 ['characters',26,'Characters removed',5,30,(s,x)=>x<=s,(s,x)=>s-x,'Remove a suffix only when that many characters exist in the current document.'],
 ['secondsPlayed',90,'Playback seconds',15,120,(s,x)=>s+x<=180,(s,x)=>s+x,'Record playback without advancing beyond the 180-second track.'],
 ['binUnits',28,'Cases of four removed',3,8,(s,x)=>4*x<=s,(s,x)=>s-4*x,'Convert cases to four individual units each. Reject insufficient stock.'],
 ['freeFrom',30,'Start minute',35,25,(s,x)=>x>=s&&x<=55,(s,x)=>x+25,'Schedule a 25-minute visit starting at or after freeFrom and ending by minute 80.'],
 ['approved',800,'Receipt amount',250,275,(s,x)=>x===250,(s,x)=>s+x,'Only post a receipt matching the verified amount of 250.'],
 ['images',14,'Image size in MB',6,16,(s,x)=>x<=10,(s,x)=>s+1,'Accept one photo up to 10 MB and increment the image count.'],
 ['quota',100,'Recipients',30,140,(s,x)=>x<=s,(s,x)=>s-x,'Consume one delivery credit for every recipient. Reject a batch larger than the quota.'],
 ['latestQuery',9,'Response sequence',10,7,(s,x)=>x>=s,(s,x)=>x,'Keep the newest search result. Allow a refresh with the same query ID.'],
 ['wallet',900,'Amount before 2 credit fee',150,899,(s,x)=>x+2<=s,(s,x)=>s-x-2,'Charge a two-credit fee as part of a successful debit. Reject an insufficient balance.'],
 ['nextCheckIn',7,'Checkout day',10,6,(s,x)=>x>s&&x<=s+14,(s,x)=>x,'Book from the next available day for 1 to 14 nights. Checkout becomes the next available date.'],
 ['applications',4,'Submission day',18,26,(s,x)=>x<=20,(s,x)=>s+1,'Add one application through the end of day 20.'],
 ['sent',50,'Email batch size',12,55,(s,x)=>x<=25&&s+x<=100,(s,x)=>s+x,'Respect both the 25-message batch limit and the daily cap of 100.'],
 ['submitted',18,'Server receipt time in seconds',59,60,(s,x)=>x<60,(s,x)=>s+1,'Accept an exam answer strictly before second 60.'],
 ['seatsUsed',12,'Invitations',4,10,(s,x)=>s+x<=20,(s,x)=>s+x,'Keep this workspace within its 20-seat subscription.'],
 ['version',11,'Board version',11,10,(s,x)=>x===s,(s,x)=>s+1,'Apply one move to the current version. Reject stale moves.'],
 ['temperature',20,'Sensor reading in °C',24,86,(s,x)=>x<=60,(s,x)=>x,'Accept sample readings from 1 to 60 degrees and replace the last value.'],
 ['hub',5,'Next checkpoint',6,8,(s,x)=>x===s+1,(s,x)=>x,'Require the next numbered hub. Leave gaps for manual reconciliation.'],
 ['payout',0,'Sale amount',500,45,(s,x)=>x>=50,(s,x)=>s+x-50,'Add net proceeds after a fixed 50 fee. Refuse sales below the fee.'],
 ['unassigned',12,'Tickets claimed',2,7,(s,x)=>x<=3&&x<=s,(s,x)=>s-x,'Assign up to three available tickets per request.'],
 ['unique',82,'New distinct visits',7,101,(s,x)=>x<=100,(s,x)=>s+x,'Ingest a pre-deduplicated batch of at most 100 visits.']
]
const json=v=>JSON.stringify(v,null,2)
const route=i=>'/api/'+domains[i][0]
const labName=i=>journeys[i].name
const record=(field,value)=>({[field]:value})
function service(i,blank=false){
 const [key,,,,,allow,update]=domains[i]
 return 'function handle(req, db, env) {\n'+(blank?'  // Implement your own handler here.\n  return {status:501, body:"Pending"}':
 '  if (req.role !== "member") return {status:403, body:"Members only"}\n  if (req.method !== "POST" || req.path !== "'+route(i)+'")\n    return {status:404, body:"Unknown route"}\n  const x = req.body.value\n  if (!Number.isInteger(x) || x < 1) return {status:422, body:"Invalid input"}\n  const s = db.'+key+'\n  if (!(' +allow.toString().split('=>')[1]+')) return {status:409, body:"Rule blocked"}\n  db.'+key+' = '+update.toString().split('=>')[1]+'\n  return {status:200, body:db.'+key+'}')+'\n}'
}
function checkCase(i,x,role='member',method='POST',seed=domains[i][1]){
 const [field,,,,,allow,update]=domains[i],req={method,path:route(i),role,body:{value:x}}
 const status=role!=='member'?403:method!=='POST'?404:!Number.isInteger(x)||x<1?422:!allow(seed,x)?409:200
 const after=status===200?update(seed,x):seed
 return {req,seed:record(field,seed),status,...(status===200?{body:after}:{}),after:record(field,after)}
}
function checks(i){
 const [,s,,a,b]=domains[i]
 return [checkCase(i,a),checkCase(i,b),checkCase(i,a,'guest'),checkCase(i,0),checkCase(i,a,'member','GET'),checkCase(i,a+1),checkCase(i,1),checkCase(i,2.5),checkCase(i,a,'member','POST',s+1),checkCase(i,Math.ceil((a+b)/2))]
}
const baseFiles=['api.js','client.js','card.html','style.css','seed.json','config.json','tests.json','dependencies.json']
const snippets={
 money:'function money(value){return "₹"+Number(value).toFixed(2)}',
 percent:'function percent(part,total){return total?100*part/total:0}',
 clamp:'function clamp(value,min,max){return Math.max(min,Math.min(max,value))}'
}
function start(i,blank=false){
 const [field,seed]=domains[i]
 return {'api.js':service(i,blank),
 'client.js':'function request(value, role) {\n  return {method:"POST", path:"'+route(i)+'", role, body:{value}}\n}\nfunction display(reply) {\n  return reply.status + " · " + JSON.stringify(reply.body)\n}',
 'card.html':'<article><small>'+labName(i)+'</small><h2>{{result}}</h2></article>',
 'style.css':'article { background:#e1edcc; color:#222; padding:18px; border-radius:12px; font:15px monospace }',
 'seed.json':json(record(field,seed)),'config.json':json({release:'v1'}),
 'tests.json':json(blank?[]:checks(i).slice(0,2)),'dependencies.json':'[]'}
}
const safeName=s=>typeof s==='string'&&s.length<=72&&/^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*(?:\.(js|html|css|json|txt|md))?$/.test(s)&&!s.split('/').some(p=>['__proto__','constructor','prototype','.git'].includes(p))
const dict=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
function validFiles(files){
 return dict(files)&&Object.keys(files).length<=30&&!Object.keys(files).some(k=>Object.keys(files).some(n=>n.startsWith(k+'/')))&&Object.entries(files).every(([p,v])=>safeName(p)&&typeof v==='string'&&v.length<=12000)&&JSON.stringify(files).length<60000
}
function valid(v){
 return dict(v)&&projectPractice.valid(v.practice)&&typeof v.name==='string'&&v.name.trim().length&&v.name.length<=50&&Number.isInteger(v.lab)&&v.lab>=-1&&v.lab<37&&typeof v.goal==='boolean'&&validFiles(v.files)&&dict(v.db)&&json(v.db).length<8000&&Array.isArray(v.history)&&v.history.length<=10&&v.history.every(h=>h&&typeof h.title==='string'&&h.title.length<100&&Number.isSafeInteger(h.time)&&h.time>0&&validFiles(h.files))&&Array.isArray(v.folders)&&v.folders.length<=20&&v.folders.every(safeName)
}
function create(i=-1,goal=false,name=''){
 const files=i<0?{}:start(i,goal)
 return {name:name||(i<0?'My app':labName(i)+(goal?' · Assignment':' · Demo')),lab:i,goal,files,folders:[],history:[],db:JSON.parse(files['seed.json']||'{}')}
}
const parse=(files,p,type)=>{
 let value
 try{value=JSON.parse(files[p])}catch{throw Error('Check JSON in '+p)}
 if(type==='list'?!Array.isArray(value):!dict(value))throw Error('Expected '+(type==='list'?'a list':'an object')+' in '+p)
 return value
}
function code(files,client=false){
 const dep=parse(files,'dependencies.json','list')
 if(new Set(dep).size!==dep.length||dep.some(p=>typeof p!=='string'||!Object.hasOwn(files,p)||!p.endsWith('.js')||baseFiles.includes(p)))throw Error('List unique JS helper files in dependencies.json.')
 const source=dep.map(p=>files[p]).concat(files[client?'client.js':'api.js']).join('\n')
 if(!source.trim()||source.length>6500)throw Error('Provide '+(client?'client.js':'api.js')+' and keep the combined code below 6500 characters.')
 return source
}
// The same transaction wrapper is packaged with the local SQLite server.
async function transaction(handle,req,seed,env){
 const db=JSON.parse(JSON.stringify(seed))
 const reply=await handle(req,db,env)
 if(!reply||!Number.isInteger(reply.status)||reply.status<200||reply.status>599||reply.body===undefined)throw Error('Return {status, body} from handle.')
 return {reply,db:reply.status<300?db:seed}
}
const backendSource=f=>code(f)+'\n'+transaction.toString()+'\nasync function solve(input){return transaction(handle,input.req,input.seed,input.env)}'
async function evaluate(source,rows){
 const data=await independent.execute(source,rows)
 if(data?.error||data?.results?.length!==rows.length)throw Error(data?.error||'Incomplete result from worker.')
 return data.results.map(r=>{if(r.error)throw Error(r.error);return r.value})
}
function matches(test,result){
 function same(a,b){
  if(a===b)return true
  return !!a&&!!b&&typeof a==='object'&&typeof b==='object'&&Array.isArray(a)===Array.isArray(b)&&Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]))
 }
 return test.status===result.reply.status&&(!Object.hasOwn(test,'body')||same(test.body,result.reply.body))&&(!Object.hasOwn(test,'after')||same(test.after,result.db))
}
function tests(project){
 const f=project.files,seed=parse(f,'seed.json'),user=parse(f,'tests.json','list')
 if(user.length>12||user.some(t=>!dict(t)||!dict(t.req)||!Number.isInteger(t.status)||t.seed!==undefined&&!dict(t.seed)))throw Error('Use up to 12 tests with req and status.')
 const list=user.map(t=>({seed,...t}))
 if(project.lab>=0)list.push(...checks(project.lab))
 if(!list.length)throw Error('Add a test to tests.json before running.')
 return list
}
function historyStream(history){
 const bytes=v=>new TextEncoder().encode(v).length
 let out=''
 history.forEach((h,i)=>{
  const title=h.title.replace(/[\r\n\0]/g,' ')
  out+='commit refs/heads/course\nmark :'+(i+1)+'\ncommitter Local learner <learner@localhost> '+Math.trunc(h.time/1000)+' +0000\ndata '+bytes(title)+'\n'+title+'\n'+(i?'from :'+i+'\n':'')+'deleteall\n'
  for(const [file,body] of Object.entries(h.files))out+='M 100644 inline src/'+file+'\ndata '+bytes(body)+'\n'+body+'\n'
  out+='\n'
 })
 return out+'done\n'
}
function bundle(p){
 if(!valid(p))throw Error('Invalid workspace.')
 const f=p.files
 for(const name of baseFiles)if(!Object.hasOwn(f,name))throw Error('Add '+name+' to export a runnable app.')
 const suite=tests(p),api=code(f),client=code(f,true),env=parse(f,'config.json')
 if(p.lab>=0&&p.practice?.ticket)suite.push(...projectPractice.change(p.lab,p.practice.ticket).cases)
 const card=desk.checkedMarkup(f['card.html'])
 const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(p.name)+'</title><link rel="stylesheet" href="/style.css"><main><h1>'+esc(p.name)+'</h1><form><label>Value <input type="number" name="value" required value="'+(domains[p.lab]?.[3]??1)+'"></label><select aria-label="Practice role" name="role"><option>member</option><option>guest</option></select><button>Run</button></form>'+card.replace('{{result}}','<span id="reply" role="status">Ready</span>')+'</main><script type="module" src="/client.mjs"></script></html>'
 const files=Object.fromEntries(Object.entries(f).map(([name,body])=>['src/'+name,body]))
 return {...files,'project.json':json(p),'index.html':html,...serviceKit.files(p.name,suite[0].req),
 'service.mjs':api+'\n'+transaction.toString()+'\nexport const run=(req,seed)=>transaction(handle,req,seed,JSON.parse('+JSON.stringify(json(env))+'))\n',
 'client.mjs':client+String.raw`
const form=document.querySelector('form'),out=document.querySelector('#reply')
form.onsubmit=async event=>{
 event.preventDefault()
 const b=form.querySelector('button')
 b.disabled=true
 try{
  const req=await request(form.elements.value.valueAsNumber,form.elements.role.value)
  const res=await fetch('/rpc',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(req)})
  out.textContent=await display(await res.json())
 }catch{out.textContent='Check the client and API.'}
 finally{b.disabled=false}
}
`,
 'test.mjs':"import {run} from './service.mjs'\nimport assert from 'node:assert/strict'\n"+matches.toString()+"\nfor(const t of "+json(suite)+"){const r=await run(t.req,t.seed); assert.ok(matches(t,r),JSON.stringify({t,r}))}\n",
 ...(p.history.length?{'history.fi':historyStream(p.history)}:{}),
 'README.md':'# '+p.name+'\n\nUse Node.js 24. Review the files before running local code. Run node --test test.mjs and then node server.mjs. Open http://127.0.0.1:3142/ . The browser sends a JSON request envelope to POST /rpc. Demo roles are simulated. Only run locally with fictional data.\n\nThe exported server persists a JSON record in SQLite, initialized from src/seed.json. See OPERATE.md for the relational event log, tests, backup, API and team exercises. project.json contains the browser snapshot and saved history for reimport. Generated modules include a copy of the source and helpers. Re-export after changing the source in the browser.\n\nIf history.fi exists, use an empty Git repository and run git fast-import < history.fi in a compatible shell, then git switch course. The last ten snapshots use a local learner identity.\n'}
}
const storageKey='workspaces'
const records=Object.fromEntries(Object.entries(read(storageKey,{})).filter(([,item])=>valid(item)))
const saveAll=()=>save(storageKey,records)
const link=(id,title)=>'<a href="#/workspace'+(id?'/'+id:'')+'">'+esc(title)+'</a>'
const download=(name,blob)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
let revision=0,stopFlow=()=>{}
function leave(){revision++;stopFlow();stopFlow=()=>{}}
function library(root){
 root.innerHTML='<div class="lineA">'+link('','App workspace')+'<a href="#/plan">My plan</a><a href="#/studio">All labs</a></div><h1>Build your own app</h1><p>Run a working service, try an independent brief or create a project from scratch. Source, data and local history stay in this browser. Use fictional data. Only run code you trust.</p><div class="panel createX"><form class="controlsA"><label>Project name<input required maxlength="50" placeholder="Campus library"></label><button class="goA">New empty project</button></form><label>Import project.json<input type="file" accept="application/json,.json"></label><p role="status"></p></div><h2>My projects</h2><div class="controlsA">'+(Object.entries(records).map(([id,p])=>link(id,p.name)).join('')||'Your projects will appear here.')+'</div><h2>37 project labs</h2><p>Choose Explore app for a working example or Independent brief for a blank handler. Start from zero gives you the same requirements with no files. Follow the 20 project stages inside each app. Roles are simulated.</p><div class="weeksP">'+domains.map((d,i)=>'<article class="panel"><small>LAB '+pad(i+1)+'</small><h2>'+esc(labName(i))+'</h2><p>'+esc(d[7])+'</p><div class="controlsA">'+link('demo'+i,'Explore app')+link('task'+i,'Independent brief →')+'<button data-blank-l="'+i+'">Start from zero</button>'+'</div></article>').join('')+'</div>'
 const put=p=>{
  const id='p'+crypto.randomUUID()
  if(!valid(p))throw Error('Choose a valid project.json from this workspace.')
  records[id]=p;saveAll();location.hash='#/workspace/'+id
 }
 root.querySelectorAll('[data-blank-l]').forEach(button=>button.onclick=()=>{
  const p=create(+button.dataset.blankL,true)
  p.files={};p.db={};p.name=(labName(p.lab)+' · From zero').slice(0,50)
  put(p)
 })
 root.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const name=e.target.querySelector('input').value.trim()
  if(name)put(create(-1,false,name))
 }
 root.querySelector('[type=file]').onchange=async e=>{
  try{
   const file=e.target.files[0]
   if(!file)return
   if(file.size>1500000)throw Error('File too large.')
   const p=JSON.parse(await file.text())
   if(root.querySelector('[type=file]')===e.target)put(p)
  }catch{root.querySelector('[role]').textContent='Select a valid workspace JSON file under 1.5 MB.'}
 }
}
function brief(p){
 const i=p.lab
 if(i<0)return '<p>Start with an empty project. Add files individually or create the eight empty files together. Design your own record, endpoint and two tests.</p>'
 const [field,seed,label,ok,bad,,,goal]=domains[i]
 return '<p><b>'+esc(goal)+'</b> Use '+esc(label)+' as the value. Try '+ok+' and '+bad+' from the initial state.</p><details><summary>Requirements, design and release checklist</summary><ol><li>Model the starting record <code>'+esc(json(record(field,seed)))+'</code>. Edit seed.json and reset data to change it.</li><li>Only member may use POST '+route(i)+'. Check role first (403), then path and method (404). Require a positive whole number in req.body.value (422).</li><li>Return 409 for a business rule conflict. On success update db.'+field+' and return {status:200, body:db.'+field+'}. Failed writes must leave the record unchanged.</li><li>Implement the handler, run the two inputs, then test guest access. Add one boundary case to tests.json. Inspect a failure in the timeline.</li><li>Export and run your app locally. Compare the first and second request after a restart. Explain how you would handle concurrent updates, measure errors and roll back a bad release.</li></ol><div class="controlsA"><a href="#/projects/'+(i+1)+'/1">Walkthrough</a><a href="#/architect/plan/'+(i+1)+'">Architecture</a><a href="#/studio/workshop/release">Release lab</a><a href="#/studio/workshop/monitor">Monitor</a><a href="#/studio/desk/review">Project review</a></div></details>'
}
function highlight(source){
 const re=/(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:const|let|function|if|return|async|await|else|true|false|null|new|throw)\b|\b\d+\.?\d*\b)/g
 return source.split(re).map((s,i)=>i%2?'<span class="tok'+(s.startsWith('//')?0:/^['"]/.test(s)?1:2)+'">'+esc(s)+'</span>':esc(s)).join('')
}
function inspector(root,req,before,result,message,files,apiOnly=false){
 stopFlow()
 const stages=[apiOnly?'JSON':'Client','API','Database','Response',apiOnly?'Output':'View']
 const codeForStep=[apiOnly?json(req):files['client.js'],files['api.js'],transaction.toString(),files['api.js'],apiOnly?json(result.reply):files['client.js']]
 const labels=[apiOnly?'Request JSON':'client.js · request','api.js · handle','Transaction wrapper','api.js · return',apiOnly?'Response JSON':'client.js · display']
 const detail=[req,{method:req.method,path:req.path,role:req.role},{before,after:result.db,transaction:result.reply.status<300?'Committed':'Rolled back'},result.reply,message]
 root.innerHTML='<h3>Request timeline</h3><div class="flowX">'+stages.map(s=>'<button>'+s+'</button>').join('')+'</div><label>Inspect step<input type="range" min="0" max="4"></label><button class="playX">Replay</button><pre></pre><details><summary>Inspect source</summary><pre></pre></details>'
 const slider=root.querySelector('input'),play=root.querySelector('.playX'),nodes=root.querySelectorAll('.flowX button')
 let timer,k=0
 stopFlow=()=>{clearTimeout(timer);play.textContent='Replay'}
 const show=(i,animate=false)=>{
  stopFlow();k=i;slider.value=k
  nodes.forEach((n,j)=>n.setAttribute('aria-pressed',k===j))
  root.querySelector('pre').textContent=stages[k]+'\n'+json(detail[k])
  root.querySelector('summary').textContent='Inspect source · '+labels[k]
  root.querySelector('details pre').innerHTML=highlight(codeForStep[k]||'')
  if(animate&&k<4){play.textContent='Pause';timer=setTimeout(()=>show(k+1,true),1000)}
 }
 nodes.forEach((n,j)=>n.onclick=()=>show(j))
 slider.oninput=()=>show(+slider.value)
 play.onclick=()=>play.textContent==='Pause'?stopFlow():show(0,true)
 show(reduce?2:0,!reduce)
}
function render(path){
 const root=$('main'),id=path[1]||''
 root.className='architect workspaceX'
 const sample=/^(demo|task)(\d|[12]\d|3[0-6])$/.exec(id)
 if(sample&&!records[id]){records[id]=create(+sample[2],sample[1]==='task');saveAll()}
 if(!Object.hasOwn(records,id))return library(root)
 const p=records[id],lab=domains[p.lab],session=++revision
 let active='',busy=false,output='Ready',runs=0,errors=0
 const q=s=>root.querySelector(s)
 root.innerHTML='<div class="lineA">'+link('','← All workspaces')+'<a href="#/plan">My plan</a></div><h1>'+esc(p.name)+'</h1>'+brief(p)+`
 <details id="pathL" class="panel"><summary>Level 2 · ${lab?'20 project stages':'Independent build'} <span>Open guide</span></summary><div id="practiceL"></div></details>
 <details><summary>How to build and run an app</summary>
 <p>Use files for each part of the app. Edit the card or CSS for an instant preview. Use Run app to send a value through client.js, api.js and back to the card. Use Send JSON to test the API directly. No external network calls run here.</p>
 <ol><li>Use card.html with a heading or paragraph containing {{result}} and style.css for simple styles. HTML is filtered for the preview.</li>
 <li>In client.js define request(value, role) returning {method, path, role, body} and display(reply) returning text. The form supplies one number and a simulated role.</li>
 <li>Define handle(req, db, env) in api.js. It may be async. Edit db and return {status, body}. A 2xx reply commits changes. Other statuses discard writes. Use JSON values and short responses under 3 KB.</li>
 <li>Initialize seed.json and config.json with objects. Reset data applies the seed. Config is accessible as env. Use only fictional settings and data. All files and history are visible in exports.</li>
 <li>Use dependencies.json to list local helper paths in order, such as ["lib/money.js"]. Helpers load before both scripts. Use [] to start without helpers.</li>
 <li>In tests.json list cases like [{"req":{"method":"GET","path":"/total"},"status":200,"body":5}]. Optional seed and after objects test database transitions. Tests use isolated copies.</li>
 <li>Use Ctrl+Space for code suggestions. Save a snapshot with git commit -m first in the practice terminal. Export JSON to continue on another browser, or the ZIP to run with Node 24. Review downloaded code first.</li></ol></details>
 <div class="controlsA toolsX"><button class="goA" id="testX">Run tests</button><button id="saveX">Export JSON</button><button id="zipX">Download app ZIP</button><button id="removeX">Delete project</button><small id="savedX"></small></div>
 <p id="alertX" role="status"></p>
 <div class="gridX"><section class="panel"><h2>Source files</h2>
 <form class="controlsA" id="addX"><input aria-label="File or folder path" placeholder="lib/helper.js or lib/" required maxlength="73"><button>Create</button><button type="button" id="initX">Create missing files</button></form>
 <p id="foldersX"></p><div class="controlsA"><select aria-label="Open file" id="filesX"></select><button id="delX">Remove file</button></div>
 <details id="manageL"><summary>Search, rename and settings</summary>
 <label>Find across files<input id="findL" type="search" maxlength="80" placeholder="Search names and source"></label><div id="matchesL"></div>
 <div class="controlsA"><label>Move current file to<input id="nameL" maxlength="72" placeholder="lib/price.js"></label><button id="moveL">Rename</button><button id="envL">Edit environment</button></div>
 <p>Use fictional config.json settings only. Every setting is included in exports. Required files need their original paths to run.</p></details>
 <div id="tabsL" aria-label="Open files"></div><p id="lintL" role="status"></p>
 <div class="sourceX"><pre aria-hidden="true"></pre><textarea aria-label="Source code" spellcheck="false" autocapitalize="off" wrap="off" maxlength="12000"></textarea></div><div class="controlsA" id="suggestX"></div>
 <details><summary>Local dependencies</summary><p>Install a bundled helper, or add a JS file to dependencies.json. No package registry is contacted.</p><div class="controlsA" id="depsX"></div></details>
 <h2>Practice terminal</h2><small>Local commands only. No network or shell access. Use ↑ and ↓ for history.</small><form id="cmdX" class="controlsA"><input autocomplete="off" placeholder="help" aria-label="Practice command"><button>Enter</button></form>
 <pre id="consoleX" role="log">help · ls · open · cat · test · run · check · db · env
git status · git diff · git commit -m title · git log</pre>
 <details><summary>Local history · last 10 snapshots</summary><div id="historyX"></div></details>
 </section><section class="panel"><h2>Live preview</h2>
 <div class="controlsA"><label id="valueX">Value<input type="number" required step="any"></label><label>Practice role<select id="roleX"><option>member</option><option>guest</option></select></label><button class="goA" id="runX">Run app</button><button id="cancelX" disabled>Stop</button></div>
 <iframe title="App preview" sandbox=""></iframe><p id="statsX"></p>
 <details><summary>API tester · JSON</summary><textarea id="reqX" aria-label="Request JSON" rows="7" maxlength="1200"></textarea><button id="sendX">Send JSON</button><pre id="resX"></pre></details>
 <details id="protocolL"></details>
 <h3>Saved database</h3><pre id="dbX"></pre><button id="resetX">Reset data from seed</button>
 <details id="checkpointL"><summary>Data checkpoint</summary><p>Save one copy of the current record before an experiment. A new checkpoint replaces the previous one. Included in project.json.</p><pre id="snapshotL"></pre><div class="controlsA"><button id="saveDataL">Save checkpoint</button><button id="restoreDataL">Restore checkpoint</button></div></details>
 <details id="reviewL"><summary>Release checks · client to database</summary><p>Use at least two tests of your own. Check your client, handler, data and rendered text together on isolated records. New cases are generated locally and can be inspected after a run. These are practice checks.</p>
 <div id="ticketL"><button>Reveal a change request</button><p>Try this after passing the first release. It adds five checks to this project.</p></div><button class="goA" id="qualityRunL">Check this revision</button><div id="qualityL" aria-live="polite"></div></details>
 <details id="operateL"><summary>Run locally · SQLite, Git and GitHub</summary><pre></pre></details>
 <div id="traceX"></div><div id="reportX" aria-live="polite"></div></section></div>`
 const select=q('#filesX'),editor=q('.sourceX textarea'),mirror=q('.sourceX pre'),value=q('#valueX input'),role=q('#roleX'),alert=q('#alertX'),log=q('#consoleX'),req=q('#reqX'),report=q('#reportX')
 value.value=lab?.[3]??1
 q('#valueX').firstChild.textContent=lab?.[2]||'Value'
 req.value=json(lab?checkCase(p.lab,+value.value).req:{method:'POST',path:'/api/example',role:'member',body:{value:1}})
 const msg=s=>{alert.textContent=s}
 const dbView=()=>{q('#dbX').textContent=json(p.db)}
 const storeNow=()=>{q('#savedX').textContent=saveAll()?'Saved on this device':'In memory only'}
 const preview=()=>independent.preview(q('iframe'),p.files['card.html']||'<p>{{result}}</p>',p.files['style.css']||'',output)
 const fail=e=>{msg(e.message);log.textContent=e.message}
 const guard=fn=>(...args)=>{if(busy)return;try{fn(...args)}catch(e){fail(e)}}
 const refresh=()=>{mirror.innerHTML=highlight(editor.value)+'\n';mirror.scrollTop=editor.scrollTop;mirror.scrollLeft=editor.scrollLeft}
 q('#operateL pre').textContent=serviceKit.guide
 const tools=projectPractice.mount({p,q,guard,storeNow,list,choose,active:()=>active,invalidate,msg,dbView,download,validFiles,required:baseFiles})
 function choose(file){
  tools.switched(active,file)
  active=file||''
  select.value=active;editor.disabled=!active
  editor.value=p.files[active]||''
  editor.placeholder=active?'':'Create a source file above'
  editor.setAttribute('aria-label',active?'Edit '+active:'Source code')
  q('#suggestX').replaceChildren();tools.restore(active);refresh();tools.update(false)
 }
 function list(file){
  const paths=Object.keys(p.files)
  q('#foldersX').textContent=p.folders.map(f=>f+'/').join('   ')
  select.innerHTML=paths.map(name=>'<option>'+esc(name)+'</option>').join('')
  select.disabled=!paths.length;q('#delX').disabled=!paths.length
  choose(paths.includes(file)?file:paths[0])
 }
 function invalidate(){
  tools.update();report.replaceChildren();stopFlow();q('#traceX').replaceChildren();q('#resX').textContent=''
  output='Run to refresh';msg('');storeNow();preview()
 }
 q('#addX').onsubmit=e=>{
  e.preventDefault()
  guard(()=>{
   const field=e.target.querySelector('input'),name=field.value.trim(),folder=name.endsWith('/'),path=folder?name.slice(0,-1):name
   if(!safeName(path)||Object.hasOwn(p.files,path)||p.folders.includes(path)||!validFiles({...p.files,[path]:''}))throw Error('Use a new simple name, for example lib/math.js or lib/.')
   const parents=path.split('/').slice(0,folder?undefined:-1).map((_,i)=>path.split('/').slice(0,i+1).join('/'))
   const folders=[...new Set([...p.folders,...parents])]
   if(folders.some(f=>Object.hasOwn(p.files,f))||folders.length>20||Object.keys(p.files).length>=30)throw Error('Check path or workspace limits.')
   p.folders=folders
   if(!folder)p.files[path]=''
   field.value='';list(folder?active:path);invalidate()
  })()
 }
 q('#initX').onclick=guard(()=>{
  const files=Object.fromEntries(baseFiles.map(k=>[k,k==='tests.json'||k==='dependencies.json'?'[]':k.endsWith('.json')?'{}':'']))
  const next={...files,...p.files}
  if(!validFiles(next))throw Error('File limit reached.')
  p.files=next;list('api.js');invalidate()
 })
 q('#delX').onclick=guard(()=>{if(active&&confirm('Remove '+active+' from this project?')){delete p.files[active];list();invalidate()}})
 select.onchange=()=>choose(select.value)
 editor.onscroll=()=>{mirror.scrollTop=editor.scrollTop;mirror.scrollLeft=editor.scrollLeft}
 function suggest(all=false){
  const prefix=editor.value.slice(0,editor.selectionStart).match(/[a-zA-Z_$][\w.$]*$/)?.[0]||''
  const wrap=q('#suggestX');wrap.replaceChildren()
  if(!prefix&&!all)return
  const opts=['function','return','const','async','await','req.body.value','req.method','req.path','req.role','Number.isInteger','JSON.stringify','status','body','handle','request','display',...Object.keys(p.db).map(s=>'db.'+s),...Object.keys(snippets).filter(s=>Object.hasOwn(p.files,'lib/'+s+'.js')),...(Object.keys(p.files).flatMap(k=>k.endsWith('.js')?Array.from(p.files[k].matchAll(/(?:function|const|let)\s+(\w+)/g),m=>m[1]):[]))]
  for(const word of [...new Set(opts)].filter(w=>w.startsWith(prefix)&&w!==prefix).slice(0,4)){
   const button=document.createElement('button');button.textContent=word
   button.onclick=guard(()=>{editor.setRangeText(word,editor.selectionStart-prefix.length,editor.selectionEnd,'end');editor.focus();editor.oninput()})
   wrap.append(button)
  }
 }
 editor.onkeydown=e=>{if(e.ctrlKey&&e.code==='Space'){e.preventDefault();suggest(true)}}
 editor.oninput=()=>{
  if(!active)return
  if(!validFiles({...p.files,[active]:editor.value})){editor.value=p.files[active];refresh();msg('Workspace source limit reached.');return}
  p.files[active]=editor.value;refresh();suggest();invalidate()
 }
 for(const [name,src] of Object.entries(snippets)){
  const btn=document.createElement('button');btn.textContent='Add '+name
  btn.onclick=guard(()=>{
   const path='lib/'+name+'.js',dep=parse(p.files,'dependencies.json','list')
   if(Object.hasOwn(p.files,path))throw Error('This helper already exists.')
   const files={...p.files,[path]:src,'dependencies.json':json([...dep,path])}
   if(!validFiles(files))throw Error('Source limit reached.')
   p.files=files;list(path);invalidate()
  })
  q('#depsX').append(btn)
 }
 function history(){
  const box=q('#historyX');box.replaceChildren()
  for(const h of p.history.slice().reverse()){
   const b=document.createElement('button');b.textContent='Restore · '+h.title
   b.onclick=guard(()=>{if(confirm('Replace current source with this snapshot? Database rows will stay as they are.')){p.files={...h.files};list(active);invalidate()}})
   box.append(b)
  }
 }
 function lock(flag){
  busy=flag
  for(const el of root.querySelectorAll('#tabsL button,#manageL button, #checkpointL button,#ticketL button,#useL,#qualityRunL,form input,form button,#runX,#testX,#sendX,#initX,#resetX,#valueX input,#roleX,#reqX,#filesX,#delX,#depsX button,#suggestX button,#historyX button,#zipX,#removeX'))el.disabled=flag
  editor.disabled=flag||!active;q('#cancelX').disabled=!flag
  if(!flag)tools.backupView()
  if(!flag&&!active)select.disabled=q('#delX').disabled=true
 }
 let cancelled=false
 const current=()=>session===revision&&q('#alertX')===alert&&!cancelled
 q('#cancelX').onclick=()=>{cancelled=true;independent.leave();msg('Stopped.')}
 // This separate gate evaluates client and database together. It never writes to p.db.
 async function quality(src,env){
  const f=p.files,box=q('#qualityL'),started=performance.now()
  box.textContent='Running on isolated copies…'
  const rows=tests(p),custom=parse(f,'tests.json','list')
  const outcomes=[]
  const mark=(label,ok,explain)=>outcomes.push([label,!!ok,explain])
  const customCount=new Set(custom.map(t=>JSON.stringify([t.seed??parse(f,'seed.json'),t.req]))).size
  mark('Test design',customCount>=2,customCount+' distinct custom inputs. Include a normal request and a boundary.')
  const requests=rows.map(t=>({req:t.req,seed:t.seed,env}))
  const results=await evaluate(src,requests)
  if(!current())return
  const passed=results.filter((v,n)=>matches(rows[n],v)).length
  mark('Regression tests',passed===rows.length,passed+' / '+rows.length+' passed. Run tests to inspect individual differences.')
  const change=lab&&p.practice.ticket?projectPractice.change(p.lab,p.practice.ticket):null
  if(change){
   const updated=await evaluate(src,change.cases.map(t=>({req:t.req,seed:t.seed,env})))
   if(!current())return
   const first=change.cases.findIndex((t,n)=>!matches(t,updated[n]))
   const field=['preview','paused','expected'][p.practice.ticket-1]
   const own=custom.some(t=>Object.hasOwn(t.req.body||{},field))
   mark(change.title,first===-1&&own,first!==-1?'Check this change request.\n'+json({expected:change.cases[first],actual:updated[first]}):own?'All five change cases passed.':'Add a test that uses '+field+' in req.body.')
  }
  const sample=lab?projectPractice.holdouts(p.lab,crypto.getRandomValues(new Uint8Array(1))[0]%9):[]
  const extra=lab?await evaluate(src,sample.map(t=>({req:t.req,seed:t.seed,env}))):[]
  if(!current())return
  const wrong=sample.findIndex((t,n)=>!matches(t,extra[n]))
  if(lab){
   mark('Additional cases',wrong===-1,wrong===-1?'All 12 passed, including a different path and changed starting records.':'First mismatch\n'+json({expected:sample[wrong],actual:extra[wrong]}))
   mark('Starting data',matches({status:200,after:record(lab[0],lab[1])},{db:parse(f,'seed.json'),reply:{status:200}}),'The assigned seed must match '+lab[0]+' = '+lab[1]+'.')
  }
  const all=[...rows,...sample],actual=[...results,...extra]
  const rollback=all.every((t,j)=>t.status<400||matches({status:t.status,after:t.seed},actual[j]))
  mark('Write safety',rollback&&all.some(t=>t.status>=400),'Include a rejected write. Check the status and compare all stored fields with their starting values.')
  const customStatuses=new Set(custom.map(t=>t.status))
  const distinct=new Set(all.map(t=>t.status))
  const covered=[...distinct].filter(v=>customStatuses.has(v)).length
  const scenarios=lab?checks(p.lab).slice(0,4):rows.filter(t=>Number.isFinite(t.req.body?.value)).slice(0,4)
  if(!scenarios.length)throw Error('For the client check add a test with a numeric req.body.value.')
  const client=code(f,true)
  const made=await evaluate(client+'\nasync function solve(v){return request(v.value,v.role)}',scenarios.map(t=>({value:t.req.body.value,role:t.req.role||'member'})))
  if(!current())return
  const correct=scenarios.every((t,j)=>matches({status:200,body:t.req},{reply:{status:200,body:made[j]}}))
  mark('Client contract',correct,correct?'Client requests match the expected method, path, role and body.':'Compare request(value, role) with your test data.\n'+json({expected:scenarios.find((t,n)=>!matches({status:200,body:t.req},{reply:{status:200,body:made[n]}}))?.req,actualRequests:made}))
  const flow=await evaluate(src,made.map((req,n)=>({req,seed:scenarios[n].seed,env})))
  if(!current())return
  const views=await evaluate(client+'\nasync function solve(reply){return display(reply)}',flow.map(r=>r.reply))
  if(!current())return
  const markup=desk.checkedMarkup(f['card.html'])
  const displays=views.map(v=>String(v??'').trim())
  const visible=displays.every(v=>{
   const card=document.createElement('template')
   card.innerHTML=independent.cleanCard(markup,v)
   return !!v&&card.content.textContent.includes(v)
  })
  const distinguish=new Set(flow.map(r=>JSON.stringify(r.reply))).size===1||new Set(displays).size>1
  mark('Client → service → card',visible&&distinguish&&flow.every((r,n)=>matches(scenarios[n],r)),'Compare the reply and rendered text. Different outcomes should be distinguishable.\n'+json(displays))
  const template=document.createElement('template')
  template.innerHTML=markup
  const controls=[...template.content.querySelectorAll('button')]
  mark('Markup precheck',!!template.content.querySelector('h1,h2,h3')&&controls.every(b=>b.textContent.trim()),'Use a heading and name every button. Check contrast, keyboard order and announcements manually.')
  const elapsed=Math.round(performance.now()-started),total=outcomes.filter(o=>o[1]).length
  box.innerHTML='<h3>'+total+' / '+outcomes.length+' checks passed</h3><p>'+covered+' / '+distinct.size+' expected statuses represented in your tests · '+elapsed+' ms including worker startup. This measures exercise coverage and elapsed time, not source coverage or server latency.</p>'+outcomes.map(([title,ok,hint])=>'<details '+(ok?'':'open')+'><summary>'+(ok?'✓ ':'Retry · ')+title+'</summary><pre>'+esc(hint)+'</pre></details>').join('')
  const evidence={project:p.name,requirements:lab?.[7],change:change?.task,projectNotes:lab?projectPractice.stages(p.lab).map(([stage],n)=>({stage,note:p.practice.notes[n]||''})):[], mode:p.goal?'Assignment':lab?'Demo':'Independent',checks:outcomes,elapsed,coverage:{covered,total:distinct.size},timestamp:new Date().toISOString()}
  if(crypto.subtle)evidence.revision=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(f)))),v=>v.toString(16).padStart(2,'0')).join('')
  if(!current())return
  const b=document.createElement('button')
  b.textContent='Download check results'
  b.onclick=()=>download('checks.json',new Blob([json(evidence)],{type:'application/json'}))
  box.append(b)
  msg(total+' / '+outcomes.length+' release checks passed. Your saved database is unchanged.')
  log.textContent=alert.textContent
 }

 q('#qualityRunL').onclick=()=>run('quality')
 async function run(mode){
  if(busy)return
  lock(true);cancelled=false;msg('Running…');report.replaceChildren()
  try{
   const f=p.files,env=parse(f,'config.json'),src=backendSource(f)
   if(mode==='quality'){await quality(src,env);return}
   if(mode==='test'){
    const suite=tests(p)
    const outputs=await evaluate(src,suite.map(t=>({req:t.req,seed:t.seed,env})))
    if(!current())return
    let passed=0
    report.innerHTML='<h3>Isolated tests</h3>'
    suite.forEach((t,j)=>{
     const result=outputs[j],ok=matches(t,result)
     if(ok)passed++
     const item=document.createElement('details')
     item.innerHTML='<summary>'+ (ok?'✓ Pass':'Retry')+' · '+(j+1)+' · '+esc(String(t.req.method||''))+' · expected '+t.status+' · got '+esc(result.reply.status)+'</summary><pre>'+esc(json({expected:t,actual:result}))+'</pre>'
     report.append(item)
    })
    const user=suite.length-(lab?10:0)
    if(p.goal&&id==='task'+p.lab&&globalThis.crypto?.subtle){
     await industry.tested(p.lab,f,user>0&&passed===suite.length)
     if(!current())return
     if(user>0&&passed===suite.length)report.insertAdjacentHTML('beforeend','<a class="goA" href="#/industry/portfolio">Prepare a Level 3 review →</a>')
    }
    log.textContent=passed+' / '+suite.length+' passed. Database unchanged.'
    msg(log.textContent+(p.goal&&user<1?' Add your own test to complete this brief.':p.goal&&passed===suite.length?' Assignment checks passed. Explain your choices to a reviewer.':''))
    return
   }
   const seed=p.db,started=performance.now()
   let request
   if(mode==='api')request=JSON.parse(req.value)
   else{
    if(!value.reportValidity())throw Error('Enter a number.')
    const client=code(f,true)
    ;[request]=await evaluate(client+'\nasync function solve(input){return request(input.value,input.role)}',[{value:value.valueAsNumber,role:role.value}])
    if(!current())return
    req.value=json(request)
   }
   if(!dict(request))throw Error('Return a JSON request object.')
   const [result]=await evaluate(src,[{req:request,seed,env}])
   if(!current())return
   if(!dict(result.db)||!dict(result.reply)||!Number.isInteger(result.reply.status)||json(result.db).length>=8000)throw Error('Check the returned record and reply.')
   p.db=result.db;storeNow();dbView()
   runs++;if(result.reply.status>=400)errors++
   q('#statsX').textContent=runs+' replies · '+errors+' errors this visit · '+Math.round(performance.now()-started)+' ms through the handler, including worker startup'
   q('#resX').textContent=json(result.reply)
   output=json(result.reply);log.textContent='HTTP '+result.reply.status+' · '+(result.reply.status<300?'Committed':'Rolled back')
   msg(log.textContent);preview();inspector(q('#traceX'),request,seed,result,output,f,mode==='api')
   if(mode==='app'){
    const [view]=await evaluate(code(f,true)+'\nasync function solve(reply){return display(reply)}',[result.reply])
    if(!current())return
    output=String(view);preview();inspector(q('#traceX'),request,seed,result,output,f,mode==='api')
   }
  }catch(e){if(current()){fail(e);if(mode==='quality')q('#qualityL').textContent=e.message}}
  finally{if(session===revision)lock(false)}
 }
 q('#runX').onclick=()=>run('app');q('#sendX').onclick=()=>run('api');q('#testX').onclick=()=>run('test')
 q('#resetX').onclick=guard(()=>{
  const next=parse(p.files,'seed.json')
  if(json(next).length>=8000)throw Error('Use a smaller seed.')
  if(confirm('Replace current records with seed.json?')){p.db=next;dbView();invalidate()}
 })
 q('#saveX').onclick=guard(()=>download('project.json',new Blob([json(p)],{type:'application/json'})))
 q('#zipX').onclick=guard(()=>download('practice-app.zip',desk.archive(bundle(p))))
 q('#removeX').onclick=guard(()=>{if(confirm('Delete this project, its data and its local history?')){delete records[id];saveAll();location.hash='#/workspace'}})
 const commands=[]
 let cursor=0
 q('#cmdX input').onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault();cursor=Math.max(0,Math.min(commands.length,cursor+(e.key==='ArrowUp'?-1:1)))
  e.target.value=commands[cursor]||''
 }
 q('#cmdX').onsubmit=e=>{
  e.preventDefault()
  guard(()=>{
   const line=q('#cmdX input'),cmd=line.value.trim(),last=p.history.at(-1)?.files||{}
   const changed=[...new Set([...Object.keys(last),...Object.keys(p.files)])].filter(k=>p.files[k]!==last[k])
   if(cmd){commands.push(cmd);if(commands.length>30)commands.shift();cursor=commands.length}
   line.value=''
   if(cmd==='check'){q('#reviewL').open=true;return run('quality')}
   if(cmd==='open' ||cmd.startsWith('open ')){const name=cmd.slice(5);if(!Object.hasOwn(p.files,name))throw Error('Use open followed by an existing path.');choose(name);editor.focus();return}
   if(cmd==='env'){log.textContent=json(parse(p.files,'config.json'));return}
   if(cmd==='git help'){q('#operateL').open=true;q('#operateL').scrollIntoView();return}
   if(cmd==='run'||cmd==='test')return run(cmd==='run'?'app':'test')
   if(cmd==='ls')log.textContent=Object.keys(p.files).join('\n')||'No files.'
   else if(cmd==='db')log.textContent=json(p.db)
   else if(cmd.startsWith('cat '))log.textContent=Object.hasOwn(p.files,cmd.slice(4))?p.files[cmd.slice(4)]:'File not found'
   else if(cmd==='git status')log.textContent=changed.join('\n')||'Clean'
   else if(cmd==='git diff')log.textContent=changed.map(k=>k+'\n− '+(last[k]??'')+'\n+ '+(p.files[k]??'')).join('\n')||'Clean'
   else if(cmd==='git log')log.textContent=p.history.map(h=>h.title).reverse().join('\n')||'No commits.'
   else if(/^git commit -m .+/.test(cmd)){
    if(!changed.length)throw Error('No changes.')
    const title=cmd.slice(14).trim().slice(0,90)
    p.history.push({title,files:{...p.files},time:Date.now()});p.history=p.history.slice(-10)
    storeNow();history();log.textContent='Local snapshot · '+title
   }else log.textContent='ls · open api.js · cat api.js · test · run · check · db · env · git help · git status · git diff · git commit -m title · git log'
  })()
 }
 list('api.js');history();dbView();preview()
}
return {assignment:i=>records['task'+i]?.goal?JSON.stringify(records['task'+i].files):'',render,leave,domains,valid,create,tests,code,backendSource,compute:checkCase,bundle,historyStream,matches}
})()
