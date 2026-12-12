import test from 'node:test'
import assert from 'node:assert/strict'
import {lending} from './lending.mjs'

// Replace the server factory with your own implementation of this contract.
async function lab(t){
 const server=lending()
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(()=>server.close())
 const origin='http://127.0.0.1:'+server.address().port
 const request=async(reader,route,opts={})=>{
  const start=performance.now()
  const res=await fetch(origin+route,{...opts,headers:{'x-demo-reader':reader,...opts.headers}})
  const body=await res.json()
  return {reader,body,status:res.status,trace:res.headers.get('x-request-id'),ms:performance.now()-start}
 }
 return {
  post:(reader,item,key)=>request(reader,'/loans',{method:'POST',body:JSON.stringify({item}),headers:{'content-type':'application/json','idempotency-key':key}}),
  get:(reader,id)=>request(reader,'/loans/'+id)
 }
}
test('one winner when two readers request the last item',async t=>{
 const {post,get}=await lab(t)
 const responses=await Promise.all([post('maya',42,'M1'),post('raj',42,'R1')])
 assert.deepEqual(responses.map(x=>x.status).sort(),[201,409])
 const winner=responses.find(x=>x.status===201)
 const id=winner.body.id
 assert.equal((await get(winner.reader,id)).body.item,42)
 const denied=await get(winner.reader==='maya'?'raj':'maya',id)
 assert.equal(denied.status,404)
 assert.equal(denied.body.reader,undefined)
 assert.equal(denied.body.item,undefined)
 assert.equal((await get('guest',id)).status,401)
 t.diagnostic(JSON.stringify(responses))
})
test('client discards the first reply and retries the same operation',async t=>{
 const {post,get}=await lab(t)
 const first=await post('raj',28,'R2')
 // The test keeps the original ID for comparison. The retry uses only the original request.
 const second=await post('raj',28,'R2')
 assert.equal(first.status,201)
 assert.equal(second.status,200)
 assert.equal(second.body.id,first.body.id)
 assert.equal(second.body.replay,true)
 assert.ok(first.trace&&second.trace&&first.trace!==second.trace)
 assert.equal((await get('raj',second.body.id)).body.item,28)
 assert.equal((await post('raj',33,'R2')).status,409)
 assert.equal((await post('raj',0,'R3')).status,422)
 t.diagnostic(JSON.stringify([first,second]))
})
test('local benchmark with five concurrent clients and 100 different items',async t=>{
 const {post}=await lab(t)
 const results=[]
 const start=performance.now()
 for(let n=0;n<100;n+=5){
  results.push(...await Promise.all(Array.from({length:5},(_,i)=>post('maya',1+n+i,'M'+(n+i)))))
 }
 const duration=performance.now()-start
 const times=results.map(r=>r.ms).sort((a,b)=>a-b)
 const errors=results.filter(r=>r.status!==201).length
 t.diagnostic(JSON.stringify({requests:100,errors,elapsedMs:+duration.toFixed(2),ratePerSecond:Math.round(100000/duration),p95Ms:+times[94].toFixed(2)}))
 assert.equal(errors,0)
 assert.equal(new Set(results.map(r=>r.body.id)).size,100)
})

