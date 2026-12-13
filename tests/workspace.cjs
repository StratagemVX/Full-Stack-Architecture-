// Validate every reference and domain using the browser's own models and generated artifacts.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process')
async function check(){
 const ctx=vm.createContext({TextEncoder,document:{addEventListener(){}},window:{addEventListener(){}},matchMedia:()=>({matches:false})})
 for(const [,name] of fs.readFileSync('dist/index.html','utf8').matchAll(/<script src="(.+?)"/g))vm.runInContext(fs.readFileSync('dist/'+name,'utf8').replace(/^navigate\(\)$/m,''),ctx,{filename:name})
 const {workspace:w,experiments:x,lessons}=vm.runInContext('({workspace,experiments,lessons})',ctx)
 assert.equal(Object.keys(x.cases).length,252)
 for(const l of lessons){
  const r=x.cases[l.id]
  assert.equal(r[1].length,3,l.id)
  assert.notEqual(x.compute(l.id,r[3]),x.compute(l.id,r[4]),l.id)
  for(const input of r.slice(3,5)){
   for(let t=0;t<3;t++)assert(!/NaN|undefined|Infinity/.test(x.illustration(l.id,input,t)),l.id)
  }
 }
 assert.equal(w.domains.length,37)
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'learner-'))
 let cases=0
 try{
  for(let i=0;i<37;i++){
   const p=w.create(i),task=w.create(i,true)
   assert(w.valid(p)&&w.valid(task))
   const files=w.bundle(p)
   const solve=vm.runInNewContext(w.backendSource(p.files)+'\nsolve')
   const blank=vm.runInNewContext(w.backendSource(task.files)+'\nsolve')
   for(const t of w.tests(p)){
    const req={req:t.req,seed:t.seed,env:{}}
    assert(w.matches(t,await solve(req)),i+' '+JSON.stringify(t))
    assert(!w.matches(t,await blank(req)))
    cases++
   }
   const dir=path.join(temp,String(i));fs.mkdirSync(dir)
   for(const [filename,body] of Object.entries(files)){
    const dst=path.join(dir,filename)
    fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,body)
   }
   await import(require('node:url').pathToFileURL(path.join(dir,'test.mjs')))
   assert(w.valid(JSON.parse(files['project.json'])))
   assert(files['index.html'].includes('id="reply"'))
  }
  const sample=w.create(0)
  assert(!w.valid({...sample,files:{'../bad.js':''}}))
  assert(!w.valid({...sample,files:{'a.js':'x'.repeat(12500)}}))
  const bad=vm.runInNewContext(w.backendSource({...sample.files,'api.js':'function handle(req, db){db.stock=0;return {status:409,body:"No"}}'})+'\nsolve')
  const r=await bad({req:{},seed:{stock:8}})
  assert.equal(r.db.stock,8)
  const hist=['first','revised'].map((title,n)=>({title,time:Date.now(),files:{'api.js':'// ₹'+n}}))
  const git=(args,input)=>cp.execFileSync('git',args,{cwd:temp,encoding:'utf8',input})
  git(['init','-q'])
  git(['fast-import','--quiet'],w.historyStream(hist))
  assert.equal(git(['show','course:src/api.js']),'// ₹1')
  assert.equal(git(['rev-list','--count','course']).trim(),'2')
  console.log('Passed 252 experiments, 37 exports, '+cases+' service cases, assignment stubs, rollback and Git import')
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
}
check().catch(e=>{console.error(e);process.exitCode=1})
