// Exercise the downloaded browser client with deliberately reordered responses.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
async function check(){
 const pending=[],qty={valueAsNumber:1,addEventListener(name,cb){this.change=cb}}
 const form={elements:{qty}},out={},receipt={}
 const dom={form,output:out,'#receipt':receipt}
 const source=fs.readFileSync('examples/bookshop/public/app.js','utf8').replace(/^import .+$/m,'')
 vm.runInNewContext(source,{AbortController,document:{querySelector:s=>dom[s]},present:r=>'₹'+r.total,
  fetch:()=>new Promise(done=>pending.push(total=>done({status:200,json:async()=>({status:200,total})})))})
 const request=()=>form.onsubmit({preventDefault(){}})
 const slow=request()
 qty.valueAsNumber=2
 const fast=request()
 pending[1](490);await fast
 pending[0](250);await slow
 assert.equal(out.textContent,'₹490')
 assert.equal(JSON.parse(receipt.textContent).qty,2)
 qty.change()
 assert.equal(out.textContent,'Ready')
 assert.equal(receipt.textContent,'')
 const handle=(await import('../examples/bookshop/api/quote.mjs')).default
 const {catalog}=await import('../examples/bookshop/service.mjs')
 const context=vm.createContext({URL,crypto:require('node:crypto'),localStorage:{getItem:()=>null},read:(k,v)=>v})
 vm.runInContext(fs.readFileSync('dist/desk.js','utf8'),context)
 const desk=vm.runInContext('desk',context)
 const host='https://test-example.vercel.app'
 for(const bad of ['http://test.vercel.app',host+'/folder',host+'.example.com',host+'?a=1','https://me@test.vercel.app'])assert.throws(()=>desk.liveTarget(bad))
 const ids=new Set()
 context.fetch=async(url,opts)=>{
  assert.equal(opts.credentials,'omit')
  assert.equal(opts.redirect,'error')
  const res={setHeader(){},end(data){this.body=JSON.parse(data)}}
  await handle({method:'GET',url},res)
  ids.add(res.body.challenge)
  return {status:res.statusCode,json:async()=>res.body}
 }
 assert.equal(await desk.verifyLive(host,catalog,0),4)
 assert.equal(ids.size,4)
 context.fetch=async()=>({status:200,json:async()=>({challenge:'stale'})})
 await assert.rejects(desk.verifyLive(host,catalog,0),/mismatch/)
 console.log('Passed reordered replies, fresh challenges and stale receipt rejection')
}
check().catch(e=>{console.error(e);process.exitCode=1})
