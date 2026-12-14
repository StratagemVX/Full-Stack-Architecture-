// Build exports in disposable directories. No learner source is sent to a server.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process')
const {once}=require('node:events')
const {pathToFileURL}=require('node:url')
async function check(){
 const protocols=process.env.TEST_PROTOCOLS==='1'||process.env.GITHUB_ACTIONS==='true'
 const ctx=vm.createContext({TextEncoder,URLSearchParams,document:{addEventListener(){}},window:{addEventListener(){}},matchMedia:()=>({matches:false})})
 for(const [,name] of fs.readFileSync('dist/index.html','utf8').matchAll(/<script src="(.+?)"/g))vm.runInContext(fs.readFileSync('dist/'+name,'utf8').replace(/^navigate\(\)$/m,''),ctx,{filename:name})
 const {workspace:w,projectPractice:l,journeys}=vm.runInContext('({workspace,projectPractice,journeys})',ctx)
 assert(!l.valid({at:20,notes:[]}))
 assert(!l.valid({at:4,notes:[null]}))
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'build-check-'))
 let child
 const node=(...args)=>cp.execFileSync(process.execPath,args,{cwd:temp,encoding:'utf8',timeout:18000})
 try{
  for(let i=0;i<37;i++){
   const app=w.create(i),stages=l.stages(i)
   assert.equal(stages.length,20)
   for(const [title,why,task,action] of stages){
    assert(title&&why&&task&&action&&!/undefined|NaN/.test(why+task))
    if(action.startsWith('#'))assert(journeys[i].steps[Number(action.split('/').pop())-1],action)
   }
   for(const n of [1,2,3]){
    const change=l.change(i,n)
    assert.equal(change.cases.length,5)
    assert.equal(change.cases[2].status,403)
    assert.equal(change.cases[3].status,404)
    assert.equal(change.cases[0].status,[200,503,412][n-1])
    assert.deepEqual(change.cases[0].seed,change.cases[0].after)
   }
   const cases=l.scenarios(w.domains[i])
   assert.equal(cases.length,9)
   for(const [, , ,arg,build] of cases)assert(build(arg).length>=3)
   const solve=vm.runInNewContext(w.backendSource(app.files)+'\nsolve')
   for(const offset of [0,4,8])for(const t of l.holdouts(i,offset))assert(w.matches(t,await solve({req:t.req,seed:t.seed,env:{}})),i+' '+JSON.stringify(t))
   const files=w.bundle(app)
   const spec=JSON.parse(files['openapi.json'])
   assert.equal(spec.paths['/rpc'].post.requestBody.content['application/json'].example.path,'/api/'+w.domains[i][0])
   if(i===0)for(const [name,body] of Object.entries(files)){
    const target=path.join(temp,name)
    fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,body)
   }
  }
  console.log('Passed 740 project stages, 333 scenario defaults, 1,332 extra handler cases and 37 API specifications')
  if(+process.versions.node.split('.')[0]<24)return
  for(const file of fs.readdirSync(temp).filter(n=>n.endsWith('.mjs')))node('--check',file)
  assert.match(node('git-lab.mjs'),/Both clones agree/)
  assert.match(node('database.test.mjs'),/Verified concurrent/)
  assert.match(node('webhook.mjs'),/attempt 2 200 unique effects 1/)
  if(process.env.GITHUB_ACTIONS==='true'||process.env.TEST_EXPORT_UI)assert.match(node('browser.test.mjs'),/persisted write passed/)
  if(protocols)cp.execFileSync('npm',['install','--prefix',temp,'--ignore-scripts','--no-fund','--no-audit','graphql@16','ws@8'],{cwd:temp,timeout:45000})
  const {DatabaseSync}=require('node:sqlite')
  const original=new DatabaseSync(path.join(temp,'practice.sqlite'))
  original.exec(`CREATE TABLE store(id INTEGER PRIMARY KEY,value TEXT NOT NULL);INSERT INTO store VALUES(1,'{"stock":8}')`)
  original.close()
  const lab=await import(pathToFileURL(path.join(temp,'store.mjs')))
  const store=lab.openStore(path.join(temp,'practice.sqlite'),{stock:0})
  assert.equal(store.current().state.stock,8);store.db.close()
  const start=async()=>{
   child=cp.spawn(process.execPath,['server.mjs',...(protocols?['--protocols']:[])],{cwd:temp,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']})
   const data=await Promise.race([once(child.stdout,'data'),once(child,'exit').then(()=>{throw Error('Server closed')})])
   return String(data[0]).trim().split(' ')[1]
  }
  const close=async()=>{const done=once(child,'exit');child.kill();await done;child=null}
  let url=await start()
  const get=async path=>(await fetch(url+path)).json()
  const post=(key,value,rev)=>fetch(url+'rpc',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key,...(rev===undefined?{}:{'X-Revision':String(rev)})},body:JSON.stringify(w.compute(0,value).req)})
  let stream
  if(protocols){
   const data=await (await fetch(url+'graphql',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:'{ revision events { id status } }'})})).json()
   assert.equal(data.data.revision,0)
   stream=new WebSocket(url.replace('http','ws')+'events')
   assert.equal(JSON.parse((await once(stream,'message'))[0].data).revision,0)
  }
  const event=stream&&once(stream,'message')
  assert.equal((await (await post('A',3)).json()).body,5)
  if(event){assert.equal(JSON.parse((await event)[0].data).revision,1);stream.close();console.log('GraphQL and WebSocket delivery verified')}
  assert.equal((await (await post('A',3)).json()).replayed,true)
  assert.equal((await post('A',2)).status,409)
  assert.equal((await post('B',1,0)).status,412)
  assert.deepEqual(await get('v1/state'),(await get('v2/state')).data)
  assert.equal((await fetch(url+'v1/events?limit=-1')).status,400)
  await close()
  assert.match(node('database.mjs'),/events_by_status/)
  assert.match(node('database.mjs','backup'),/Created checkpoint/)
  url=await start()
  assert.equal((await get('v1/state')).state.stock,5)
  assert.equal((await post('B',1,1)).status,200)
  assert.equal((await get('v1/events?limit=1&sort=desc'))[0].revision,2)
  assert.equal((await get('v1/events?limit=1&offset=1'))[0].revision,2)
  assert.equal((await get('v1/events?after=1')).length,1)
  for(let i=0;i<25;i++)assert.equal((await fetch(url+'v1/state')).status,200)
  assert.equal((await fetch(url+'v1/state')).status,429)
  await close()
  assert.match(node('database.mjs','restore'),/Restored/)
  const copy=new DatabaseSync(path.join(temp,'restored.sqlite'),{readOnly:true})
  assert.equal(copy.prepare('SELECT revision FROM store').get().revision,1)
  copy.close()
  console.log('Passed SQLite upgrade, constraints, competing writes, restart, backup and restore, idempotency, REST pages, quotas and webhook retries')
 }finally{
  if(child)child.kill()
  fs.rmSync(temp,{recursive:true,force:true})
 }
}
check().catch(e=>{console.error(e);process.exitCode=1})

