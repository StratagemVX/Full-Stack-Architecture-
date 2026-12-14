// Generated server and exercises share their implementation with the export tests.
const serviceKit=(()=>{
function openStore(file,initial){
 const db=new DatabaseSync(file)
 db.exec(`PRAGMA foreign_keys=ON;
 PRAGMA busy_timeout=2500;
 CREATE TABLE IF NOT EXISTS store(id INTEGER PRIMARY KEY, value TEXT NOT NULL CHECK(json_valid(value)));`)
 if(db.prepare('PRAGMA user_version').get().user_version<1){
  db.exec(`BEGIN IMMEDIATE;
   ALTER TABLE store ADD COLUMN revision INTEGER NOT NULL DEFAULT 0;
   CREATE TABLE events(id INTEGER PRIMARY KEY, owner INTEGER NOT NULL REFERENCES store(id),
    revision INTEGER NOT NULL, status INTEGER NOT NULL, value TEXT NOT NULL, UNIQUE(owner,revision));
   CREATE TABLE receipts(key TEXT PRIMARY KEY, fingerprint TEXT NOT NULL,
    event INTEGER NOT NULL REFERENCES events(id), response TEXT NOT NULL);
   CREATE INDEX events_by_status ON events(status,id);
   PRAGMA user_version=1; COMMIT;`)
 }
 db.prepare('INSERT OR IGNORE INTO store(id,value) VALUES(1,?)').run(JSON.stringify(initial))
 function current(){
  const {revision,value}=db.prepare('SELECT revision,value FROM store WHERE id=1').get()
  return {revision,state:JSON.parse(value)}
 }
 function receipt(key,fingerprint){
  if(!key)return
  const row=db.prepare('SELECT * FROM receipts WHERE key=?').get(key)
  if(row)return row.fingerprint===fingerprint?{...JSON.parse(row.response),replayed:true}:{status:409,body:'Key already used for a different request'}
 }
 // Two requests can compute on the same revision. Only one may commit it.
 async function apply(request,key='',version,handler=run){
  const fingerprint=JSON.stringify(request),seen=receipt(key,fingerprint)
  if(seen)return seen
  const {revision,state}=current()
  if(version!==undefined&&version!==revision)return {status:412,body:'Refresh the revision'}
  const {reply,db:next}=await handler(request,state)
  if(reply.status>=300)return reply
  db.exec('BEGIN IMMEDIATE')
  try{
   const replay=receipt(key,fingerprint)
   if(replay){db.exec('ROLLBACK');return replay}
   const value=JSON.stringify(next)
   if(!db.prepare('UPDATE store SET revision=revision+1,value=? WHERE id=1 AND revision=?').run(value,revision).changes){
    db.exec('ROLLBACK');return {status:409,body:'Another writer committed first'}
   }
   const event=db.prepare('INSERT INTO events(owner,revision,status,value) VALUES(1,?,?,?)').run(revision+1,reply.status,value).lastInsertRowid
   const result={...reply,revision:revision+1,event}
   if(key)db.prepare('INSERT INTO receipts VALUES(?,?,?,?)').run(key,fingerprint,event,JSON.stringify(result))
   db.exec('COMMIT')
   return result
  }catch(e){db.exec('ROLLBACK');throw e}
 }
 function events(limit=5,min=0,order='asc',offset=0){
  return db.prepare('SELECT id,revision,status FROM events WHERE id>? ORDER BY id '+(order==='desc'?'DESC':'ASC')+' LIMIT ? OFFSET ?').all(min,limit,offset)
 }
 return {db,current,events,apply}
}
async function serve(){
 const store=openStore('practice.sqlite',JSON.parse(readFileSync('src/seed.json','utf8')))
 const assets=new Map([['/',['index.html','text/html']],['/client.mjs',['client.mjs','text/javascript']],['/style.css',['src/style.css','text/css']],['/openapi.json',['openapi.json','application/json']]])
 const windows=new Map()
 let query,stream
 const server=createServer(async(req,res)=>{
  const send=(code,payload)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(payload))}
  let url
  try{url=new URL(req.url,'http://127.0.0.1')}catch{return send(400,{error:'Invalid path'})}
  const path=url.pathname,get=req.method==='GET'
  if(get&&assets.has(path)){
   const [file,type]=assets.get(path)
   res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Content-Security-Policy':"default-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"})
   return res.end(readFileSync(file))
  }
  const now=Date.now(),ip=req.socket.remoteAddress
  let w=windows.get(ip)
  if(!w||w.end<=now){w={count:0,end:now+10000};windows.set(ip,w)}
  if(++w.count>30){res.setHeader('Retry-After',String(Math.ceil((w.end-now)/1000)));return send(429,{error:'Pause and retry'})}
  if(get&&path==='/v1/state')return send(200,store.current())
  if(get&&path==='/v2/state')return send(200,{data:store.current()})
  if(get&&path==='/v1/events'){
   const qs=url.searchParams,[limit,min,offset]=['limit','after','offset'].map((k,i)=>Number(qs.get(k)??[5,0,0][i]))
   const order=qs.get('sort')||'asc'
   if(![limit,min,offset].every(n=>Number.isSafeInteger(n)&&n>=0)||limit<1||limit>50||!['asc','desc'].includes(order))return send(400,{error:'Check limit (1–50), after, offset and sort'})
   return send(200,store.events(limit,min,order,offset))
  }
  if(req.method!=='POST'||req.headers['content-type']?.split(';')[0]!=='application/json'||!['/rpc','/graphql'].includes(path))return send(404,{error:'See /openapi.json'})
  let data='',input
  try{
   req.setEncoding('utf8')
   for await(const chunk of req){data+=chunk;if(data.length>16000)return send(413,{error:'Too large'})}
   input=JSON.parse(data)
  }catch{return send(400,{error:'Invalid JSON'})}
  if(!input||Array.isArray(input)||typeof input!=='object')return send(400,{error:'Send an object'})
  if(path==='/graphql'){
   if(!query)return send(503,{error:'Start the optional protocol lab'})
   if(typeof input.query!=='string'||input.query.length>800)return send(400,{error:'Use a short query'})
   return send(200,await query(input.query))
  }
  const key=req.headers['idempotency-key']||'',rev=req.headers['x-revision']
  if(key.length>96||rev!==undefined&&!/^\d+$/.test(rev))return send(400,{error:'Check request headers'})
  try{
   const result=await store.apply(input,key,rev===undefined?undefined:Number(rev))
   if(stream&&result.event&&!result.replayed)for(const client of stream.clients)if(client.readyState===1)client.send(JSON.stringify({event:result.event,revision:result.revision}))
   send(result.status,result)
  }catch{send(500,{status:500,body:'Inspect your handler'})}
 })
 if(process.argv.includes('--protocols')){
  const {graphql,buildSchema}=await import('graphql')
  const {WebSocketServer}=await import('ws')
  const schema=buildSchema('type Event { id: Int!, status: Int!, revision: Int! } type Query { revision: Int!, events: [Event!]! }')
  query=source=>graphql({schema,source,rootValue:{revision:()=>store.current().revision,events:()=>store.events(10,0,'desc')}})
  stream=new WebSocketServer({server,path:'/events',maxPayload:4096,verifyClient:({origin})=>!origin||origin==='http://127.0.0.1:'+server.address().port})
  stream.on('connection',socket=>socket.send(JSON.stringify({revision:store.current().revision})))
 }
 server.listen(Number(process.env.PORT??3142),'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+server.address().port+'/'))
}
async function databaseLab(){
 const store=openStore('practice.sqlite',JSON.parse(readFileSync('src/seed.json','utf8')))
 const db=store.db
 try{
  const command=process.argv[2]||'inspect'
  if(command==='backup'){
   if(existsSync('checkpoint.sqlite'))throw Error('Move the existing checkpoint first.')
   await backup(db,'checkpoint.sqlite')
   console.log('Created checkpoint.sqlite')
  }else if(command==='restore'){
   if(!existsSync('checkpoint.sqlite')||existsSync('restored.sqlite'))throw Error('Need checkpoint.sqlite and a free restored.sqlite name.')
   const copy=new DatabaseSync('checkpoint.sqlite',{readOnly:true})
   try{
    if(copy.prepare('PRAGMA integrity_check').get().integrity_check!=='ok'||copy.prepare('PRAGMA foreign_key_check').all().length)throw Error('Invalid checkpoint')
    await backup(copy,'restored.sqlite')
    console.log('Restored to a separate file. Original unchanged.',copy.prepare('SELECT revision FROM store').get())
   }finally{copy.close()}
  }else if(command==='redis'){
   const key='classroom:'+randomUUID()
   const redis=(...args)=>execFileSync('redis-cli',['-h','127.0.0.1','--raw',...args],{encoding:'utf8'}).trim()
   const revision=String(store.current().revision)
   redis('SET',key,revision,'EX','15')
   console.log('Cached revision',redis('GET',key),'seconds left',redis('TTL',key))
   redis('DEL',key)
   console.log('After invalidation',redis('GET',key)||'MISS','read SQLite',store.current().revision)
  }else{
   console.log('Current record',store.current(),'Latest events',store.events(5,0,'desc'))
   console.table(db.prepare("SELECT name,sql FROM sqlite_master WHERE sql IS NOT NULL").all())
   console.log('Integrity',db.prepare('PRAGMA integrity_check').all(),db.prepare('PRAGMA foreign_key_check').all())
   for(const hint of ['NOT INDEXED','INDEXED BY events_by_status'])console.log(hint,db.prepare('EXPLAIN QUERY PLAN SELECT id FROM events '+hint+' WHERE status=200').all())
  }
 }finally{db.close()}
}
async function exercise(){
 const s=openStore(':memory:',{count:0})
 const handler=async(req,seed)=>({reply:{status:req.status??200,body:seed.count+1},db:{count:seed.count+1}})
 const write=(key,req={},v)=>s.apply(req,key,v,handler)
 try{
  const replies=await Promise.all([write('a'),write('b')])
  assert.deepEqual(replies.map(r=>r.status),[200,409])
  assert.equal((await write('a')).replayed,true)
  assert.equal((await write('a',{other:1})).status,409)
  assert.equal((await write('c',{},0)).status,412)
  assert.equal((await write('c',{status:422})).status,422)
  assert.equal(s.current().state.count,1)
  assert.throws(()=>s.db.exec("INSERT INTO events(owner,revision,status,value) VALUES(99,2,200,'{}')"),/FOREIGN KEY/)
  s.db.exec("CREATE TRIGGER stop_insert BEFORE INSERT ON events BEGIN SELECT RAISE(ABORT,'test failure'); END")
  await assert.rejects(write('d'),/test failure/)
  assert.equal(s.events().length,1)
  assert.equal(s.current().revision,1)
  console.log('Verified concurrent writers, retries, stale versions, rollback and relational integrity')
 }finally{s.db.close()}
}
// Real loopback POST. Simulate losing the first acknowledgement after committing.
async function hookDrill(){
 const received=new Set()
 const server=createServer(async(req,res)=>{
  let data=''
  for await(const chunk of req)data+=chunk
  const event=JSON.parse(data),newEvent=!received.has(event.id)
  received.add(event.id)
  res.writeHead(newEvent?503:200);res.end()
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 try{
  for(let n=1;n<=3;n++){
   const response=await fetch('http://127.0.0.1:'+server.address().port,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:'delivery-21'})})
   console.log('Delivery attempt',n,response.status,'unique effects',received.size)
   if(response.ok)break
   if(n===3)throw Error('Delivery failed')
   await new Promise(resolve=>setTimeout(resolve,100*2**(n-1)))
  }
 }finally{server.close()}
}

// Use only throwaway repositories and a filesystem remote for the collaboration drill.
// Optional real-browser test of the exported app. Use a separate working directory and database.
async function browserTest(){
 const root=mkdtempSync(join(tmpdir(),'classroom-ui-'))
 for(const file of ['src/seed.json','client.mjs','index.html','src/style.css']){
  const dest=join(root,file)
  mkdirSync(dirname(dest),{recursive:true})
  copyFileSync(file,dest)
 }
 const app=spawn(process.execPath,[join(process.cwd(),'server.mjs')],{cwd:root,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']})
 let driver,session
 try{
  // Only fixture files are needed by the server, which must not touch the learner database.
  const event=await Promise.race([once(app.stdout,'data'),once(app,'exit').then(()=>{throw Error('Local server stopped')})])
  const url=String(event[0]).trim().split(' ')[1]
  const port=await new Promise(resolve=>{
   const probe=createServer()
   probe.listen(0,'127.0.0.1',()=>{const port=probe.address().port;probe.close(()=>resolve(port))})
  })
  driver=spawn('chromedriver',['--port='+port],{stdio:'ignore'})
  driver.on('error',()=>{})
  const api='http://127.0.0.1:'+port+'/'
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
  const send=async(path,data,method='POST')=>{
   const result=await fetch(api+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(15000)})
   const {value}=await result.json()
   if(!result.ok)throw Error(value.message)
   return value
  }
  let started=false
  for(let n=0;n<40;n++){
   try{if((await send('status',undefined,'GET')).ready){started=true;break}}catch{}
   await wait(100)
  }
  if(!started)throw Error('Install matching Chrome and chromedriver on PATH first.')
  session=(await send('session',{capabilities:{alwaysMatch:{browserName:'chrome','goog:chromeOptions':{args:['--headless','--disable-gpu']}}}})).sessionId
  const act=(path,args)=>send('session/'+session+'/'+path,args)
  const run=script=>act('execute/sync',{script,args:[]})
  await act('window/rect',{width:520,height:800})
  await act('url',{url})
  const controls=await run(`return [...document.querySelectorAll('form input,form select,form button')].map(c=>Boolean(c.labels?.length || c.getAttribute('aria-label') || c.innerText.trim()))`)
  assert.deepEqual(controls,[true,true,true])
  assert.equal(await run('return document.documentElement.scrollWidth<=innerWidth'),true,'Page overflows this screen')
  assert.equal(await run('return document.querySelector("#reply").getAttribute("role")'),'status')
  const before=await (await fetch(url+'v1/state')).json()
  const t=performance.now()
  await run('document.querySelector("form button").click()')
  let response
  for(let n=0;n<60;n++){
   response=await run('return document.querySelector("#reply").textContent')
   if(response!=='Ready')break
   await wait(100)
  }
  const elapsed=Math.round(performance.now()-t)
  assert(response&&response!=='Ready'&&response!=='Check the client and API.','No user-visible reply')
  const after=await (await fetch(url+'v1/state')).json()
  assert.equal(after.revision,before.revision+1,'Choose a successful default form input for this smoke test.')
  console.log('Browser form, names, width, status region and persisted write passed',response,elapsed+' ms including WebDriver polling')
  await send('session/'+session,undefined,'DELETE')
 }finally{
  driver?.kill()
  if(app.exitCode===null){const closed=once(app,'exit');app.kill();await closed}
  rmSync(root,{recursive:true,force:true,maxRetries:3})
 }
}

function gitDrill(){
 const root=mkdtempSync(join(tmpdir(),'practice-git-'))
 const remote=join(root,'team.git'),author=join(root,'author'),reviewer=join(root,'reviewer')
 const git=(cwd,...args)=>{
  console.log('git',args.join(' '))
  const result=spawnSync('git',['-c','user.name=Practice learner','-c','user.email=learner@localhost','-c','commit.gpgsign=false','-c','tag.gpgSign=false','-c','core.hooksPath='+join(root,'no-hooks'),...args],{cwd,encoding:'utf8',env:{...process.env,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:join(root,'empty-config'),GIT_ALLOW_PROTOCOL:'file'}})
  if(result.status!==0)throw Error(result.stderr||result.stdout||'Git unavailable')
  if(result.stdout)console.log(result.stdout.trim())
  return result.stdout.trim()
 }
 try{
  git(root,'init','--bare','-b','main',remote)
  git(root,'clone',remote,author)
  const save=(where,text,title)=>{
   writeFileSync(join(where,'request.txt'),text+'\n')
   git(where,'add','request.txt');git(where,'commit','-m',title)
  }
  save(author,'Save a request','Define the first request')
  git(author,'push','-u','origin','main')
  git(root,'clone',remote,reviewer)
  git(author,'switch','-c','feature')
  save(author,'Save a request with a receipt','Add a receipt')
  git(author,'push','-u','origin','feature')
  save(reviewer,'Save a request with a revision','Require a revision')
  git(reviewer,'push','origin','main')
  const before=git(author,'rev-parse','HEAD')
  git(author,'fetch','origin')
  assert.equal(git(author,'rev-parse','HEAD'),before)
  console.log('Fetch moved the tracking reference. The working file did not change.')
  try{git(author,'merge','origin/main')}catch(e){
   if(!git(author,'ls-files','-u'))throw e
   console.log(readFileSync(join(author,'request.txt'),'utf8'))
  }
  assert.match(readFileSync(join(author,'request.txt'),'utf8'),/<<<<<<< HEAD/)
  save(author,'Save a request with a revision and a receipt','Preserve both requirements')
  git(author,'push','origin','feature')
  git(reviewer,'fetch','origin')
  git(reviewer,'diff','main..origin/feature')
  git(reviewer,'merge','--ff-only','origin/feature')
  git(reviewer,'push','origin','main')
  git(author,'switch','main');git(author,'pull','--ff-only','origin','main')
  git(author,'tag','v0.1.0');git(author,'log','--graph','--oneline','--all')
  assert.match(git(author,'show','v0.1.0:request.txt'),/revision and a receipt/)
  console.log('Both clones agree. Removing the disposable practice repositories.')
 }finally{rmSync(root,{recursive:true,force:true})}
}

function openapi(name,example){
 const response=description=>({description})
 const read=summary=>({get:{summary,responses:{200:response('JSON result'),429:response('Wait and retry')}}})
 const parameter=(name,type,opts={})=>({name,in:'query',schema:{type,...opts}})
 const events=read('List committed changes')
 events.get.parameters=[parameter('limit','integer',{minimum:1,maximum:50}),parameter('offset','integer',{minimum:0}),parameter('after','integer',{minimum:0}),parameter('sort','string',{enum:['asc','desc']})]
 events.get.responses[400]=response('Invalid query')
 return {openapi:'3.1.0',info:{title:name,version:'1.0.0'},servers:[{url:'http://127.0.0.1:3142'}],paths:{
 '/v1/state':read('Read the revision and state'),'/v2/state':read('Read the same record inside data'),'/v1/events':events,
 '/rpc':{post:{summary:'Run the project handler with a simulated role',parameters:['Idempotency-Key','X-Revision'].map(name=>({in:'header',name,schema:{type:'string'}})),requestBody:{required:true,content:{'application/json':{schema:{type:'object'},example}}},responses:{200:response('Result'),409:response('Conflict'),412:response('Stale revision'),429:response('Too many requests'),default:response('Handler response')}}}}}
}
const workflow=`name: Practice app
on: [push, pull_request]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683
        with:
          persist-credentials: false
      - uses: actions/setup-node@v4
        with:
          node-version: 24
      - run: node --test test.mjs database.test.mjs
`
const guide=`# Release and maintain your app

Use Node 24 and a disposable folder. Review files, helpers and configuration first. Only run trusted code. Use fictional data throughout. This is a loopback classroom server. Roles are client input and give no real access protection. Keep the server off public networks.

## Start with evidence

1. Run **node --test test.mjs database.test.mjs**. The first file exercises your handler. The second checks the storage adapter using an isolated counter with two competing writes. Exactly one commits. A failure inside the event insert must roll back the update.
2. For source coverage, run **node --experimental-test-coverage --test test.mjs database.test.mjs**. Inspect missed branches in service.mjs. A covered line may still have the wrong result. Run **node server.mjs** and open http://127.0.0.1:3142/ . Submit a value. Look in the browser Network panel for POST /rpc. This transports the method and path chosen by your client. Compare /v1/state and /v2/state. Only the second wraps the record in data.
3. Use the example in openapi.json with a client of your choice. Send a successful request with Idempotency-Key set to trial-1. Repeat it unchanged. Check replayed and confirm there is one event. Change the body with the same key and expect 409. With a new key and an old X-Revision expect 412. The key is scoped to this single local store and the exact serialized request.
4. Compare /v1/events?after=0&sort=desc&limit=2 with the same URL plus &offset=2. The window allows 30 API requests per local address every 10 seconds and resets on restart. Respect Retry-After. Offset pages can shift with new writes. For ascending order advance after to the last seen ID.
5. Stop the service, restart and check that the revision survived. Stop again before maintenance. Run **node database.mjs**. Trace the store primary key through events.owner and receipts.event. Migration 1 adds revisions and tables to the original database. Compare the forced scan and index plans. A plan alone does not measure speed.
6. Run **node database.mjs backup**. Make another change, stop the server and run **node database.mjs restore**. Compare the checkpoint revision with the live one. The restored copy has a separate name. Test it in a separate extracted project as practice.sqlite. Keep the original safe.
7. Run **node webhook.mjs** to see a local HTTP receiver process a delivery, report a transient failure and deduplicate its retry. Its short-lived set resets each run. A real receiver needs authenticated deliveries and a durable record of processed IDs.
8. Optional on a disposable local Redis instance with redis-cli on PATH, run **node database.mjs redis**. Read the revision with a 15 second expiry, invalidate only the generated key and fall back to SQLite. Never point this exercise at a shared database.
9. Optional network install after reviewing packages, run **npm install --ignore-scripts graphql@16 ws@8**. Start **node server.mjs --protocols**. Run **node protocols.mjs** in a second terminal. It sends a real GraphQL selection and reads the first WebSocket message. Keep it open and submit an accepted change in the app within 60 seconds to receive the next revision. Reconnect by reading /v1/state. Events are hints and can be missed.

## Browser check

With Chrome and a matching chromedriver on PATH, run **node browser.test.mjs**. It launches the local server on a temporary database, submits the default input and checks one persisted write. Choose a valid default value in index.html first. The check also inspects layout, control names and a status region. Test keyboard and screen reader behavior separately. The timing includes browser automation. Run several times for a baseline before drawing conclusions.

## Git and GitHub lab

First run **node git-lab.mjs** with Git installed. Watch two temporary clones exchange commits through a local remote. Compare fetch and pull, inspect a conflict and see both requirements survive the merge. Temporary repositories are removed when the exercise finishes. No GitHub connection is needed.

Work only in a new practice repository you own. No commands below run automatically. Check the staged diff for personal data before publishing. Do not store secrets. Keep project.json, databases and local history private. Use a private, empty GitHub repository and review Actions usage limits first.

1. Initialize with **git init -b main**. Stage reviewed source and generated files with **git add src index.html service.mjs server.mjs client.mjs store.mjs test.mjs database.test.mjs database.mjs browser.test.mjs git-lab.mjs webhook.mjs protocols.mjs openapi.json README.md OPERATE.md .gitignore**. Inspect **git diff --cached** and **git status**. Run **git commit -m "Build first working slice"**.
2. Add your own remote using **git remote add origin YOUR_REPOSITORY_URL**. Check **git remote -v**, then **git push -u origin main**. Compare the commit ID on both sides. If history.fi exists, practice importing it in a separate empty repository as described in README.md.
3. Open a GitHub issue describing a failing case and the expected result. Use **git switch -c fix/edge**. Add a regression test in test.mjs. Watch it fail. Fix service.mjs and its source in src/api.js. Rerun the suite. Re-exporting from the browser regenerates modules, so preserve source changes there too.
4. Inspect ci.yml.example before copying it to .github/workflows/check.yml. Stage only reviewed paths, commit, push the branch and open a pull request referencing the issue. Ask a peer to challenge a boundary. Inspect the Actions log and fix failures before merging.
5. In a second clone change one line in a practice notes file on a separate branch. In your first clone edit the same line differently, commit and push. In the second clone use **git fetch origin** and compare **git log --oneline HEAD..origin/main**. Fetch updates the tracking reference. Integrate with **git merge origin/main**, resolve both intentions, remove markers, stage the file, run tests and commit. Use **git merge --abort** to cancel a cleanly started practice merge.
6. After approval and merge, switch to main with a clean working tree and use **git pull --ff-only**. Verify tests, create an annotated practice tag with **git tag -a v0.1.0 -m "First verified release"**, then **git push origin v0.1.0**. Draft release notes including migration, test evidence and recovery steps. Rehearse reverting a bad change on a new branch. Check compatibility with saved data before promoting the rollback.
`
function files(name,example){
 const store="import {DatabaseSync} from 'node:sqlite'\nimport {run} from './service.mjs'\nexport "+openStore.toString()
 const load="import {openStore} from './store.mjs'\nimport {readFileSync} from 'node:fs'\n"
 const http="import {createServer} from 'node:http'\n"
 return {'store.mjs':store,'server.mjs':load+http+'await ('+serve.toString()+')()\n',
 'database.mjs':load+"import {DatabaseSync,backup} from 'node:sqlite'\nimport {existsSync} from 'node:fs'\nimport {randomUUID} from 'node:crypto'\nimport {execFileSync} from 'node:child_process'\nawait ("+databaseLab.toString()+')()\n',
 'database.test.mjs':"import {openStore} from './store.mjs'\nimport assert from 'node:assert/strict'\nawait ("+exercise.toString()+')()\n',
 'webhook.mjs':http+'await ('+hookDrill.toString()+')()\n',
 'protocols.mjs':`const res=await fetch('http://127.0.0.1:3142/graphql',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:'{ revision events { id status } }'})})
if(!res.ok)throw Error('Start node server.mjs --protocols first')
console.log(await res.json())
const socket=new WebSocket('ws://127.0.0.1:3142/events')
socket.onmessage=e=>console.log('Received',e.data)
const timeout=setTimeout(()=>socket.close(),60000)
socket.onclose=()=>clearTimeout(timeout)
`,
 'browser.test.mjs':"import {spawn} from 'node:child_process'\nimport {mkdtempSync,rmSync,mkdirSync,copyFileSync} from 'node:fs'\nimport {join,dirname} from 'node:path'\nimport {tmpdir} from 'node:os'\nimport {once} from 'node:events'\nimport {createServer} from 'node:http'\nimport assert from 'node:assert/strict'\nawait ("+browserTest.toString()+")()\n",
 'git-lab.mjs':"import {spawnSync} from 'node:child_process'\nimport {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'\nimport {join} from 'node:path'\nimport {tmpdir} from 'node:os'\nimport assert from 'node:assert/strict'\n("+gitDrill.toString()+")()\n",
 'openapi.json':JSON.stringify(openapi(name,example),null,2),
 'ci.yml.example':workflow,'OPERATE.md':guide,'.gitignore':'*.sqlite*\nproject.json\nhistory.fi\nnode_modules/\n.env*\n'}
}
return {files,openapi,guide}
})()

