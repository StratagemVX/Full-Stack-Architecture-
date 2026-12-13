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
 }catch(e){failure=String(e.stack).slice(0,340)+' '+q('main').innerText.slice(-420)}
 await fetch('/result',{method:'POST',body:JSON.stringify({checks,failure})})
}
async function run(){
 const {default:lab}=await import('../api/lab.mjs')
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'workshop-test-'))
 let finish,proc,alarm,err=''
 const result=new Promise(resolve=>finish=resolve)
 const server=http.createServer((req,res)=>{
  for(const h of require('../vercel.json').headers[0].headers)res.setHeader(h.key,h.value)
  if(req.url.startsWith('/api/lab'))return lab(req,res)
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
  proc=spawn(process.env.CHROME_BIN||'google-chrome',['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/#/studio/workshop/editor'])
  proc.stderr.on('data',c=>err=(err+c).slice(-800))
  proc.once('error',e=>{err=String(e);finish('')})
  proc.once('close',()=>finish(''))
  alarm=setTimeout(()=>finish(''),36000)
  const data=await result
  if(!data)throw Error('Chrome stopped or timed out '+err)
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
