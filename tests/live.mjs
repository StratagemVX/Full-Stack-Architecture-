import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import lab from '../api/lab.mjs'

test('live classroom endpoint',async t=>{
 const server=createServer(lab)
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
 t.after(()=>server.close())
 const base='http://127.0.0.1:'+server.address().port+'/api/lab'
 const post=body=>fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 const sql=sql=>post({kind:'query',sql})
 await t.test('actual HTTP responses and isolated stock',async()=>{
  const hit=await fetch(base+'?product=42')
  assert.equal(hit.status,200)
  assert.equal((await hit.json()).stock,3)
  assert.equal((await fetch(base+'?product=99')).status,404)
  const order=(qty)=>post({kind:'order',id:42,qty,price:1})
  const saved=await order(2)
  assert.equal(saved.status,201)
  const details=await saved.json()
  assert.equal(details.total,500)
  assert.equal(details.remaining,1)
  assert.notEqual(hit.headers.get('x-request-id'),saved.headers.get('x-request-id'))
  assert.match(saved.headers.get('server-timing'),/lab;dur=/)
  assert.equal((await order(0)).status,422)
  assert.equal((await order(4)).status,409)
  assert.equal((await order(3)).status,201)
 })
 await t.test('receipt policy for both readers and both receipts',async()=>{
  for(const reader of ['Guest','Maya','Raj'])for(const id of [1,2]){
   const r=await post({kind:'receipt',reader,id})
   const status=reader==='Guest'?401:reader===(id===1?'Maya':'Raj')?200:404
   assert.equal(r.status,status)
   if(status!==200)assert.deepEqual(Object.keys(await r.json()),['error'])
  }
 })
 await t.test('projections, binding, ordering, counts, joins and query plans',async()=>{
  const r=await (await sql('SELECT id, stock FROM products WHERE stock > 0 ORDER BY stock DESC LIMIT 2;')).json()
  assert.deepEqual(r.rows,[{id:96,stock:6},{id:42,stock:3}])
  assert.deepEqual(r.bindings,[0,2])
  assert.ok(r.plan.length)
  const j=await (await sql('SELECT name, SUM(qty) FROM products JOIN sales ON id = product GROUP BY name ORDER BY name')).json()
  assert.equal(j.rows.length,3)
  assert.deepEqual(j.rows[2],{name:'Web Basics','sum(qty)':3})
  assert.equal((await (await sql('SELECT COUNT(*) FROM sales')).json()).rows[0]['count(*)'],4)
  assert.equal((await (await sql('SELECT * FROM sales WHERE qty > 42')).json()).rows.length,0)
  for(const q of ['','SELECT * FROM receipts','SELECT qty FROM products','SELECT name, sum(qty) FROM sales','SELECT * FROM products LIMIT 30','SELECT id FROM products; SELECT id FROM products'])assert.equal((await sql(q)).status,422)
 })
 await t.test('inventory writes commit as a group or leave the original snapshot intact',async()=>{
  const rows=[[42,3],[73,2],[91,0]]
  const run=async(sql,r=rows)=>{const reply=await post({kind:'inventory',sql,rows:r});return [reply.status,await reply.json()]}
  const [status,saved]=await run('UPDATE inventory SET stock=stock-2 WHERE sku=42;INSERT INTO inventory (sku,stock) VALUES (58, 2);DELETE FROM inventory WHERE sku=91;SELECT * FROM inventory WHERE sku=42')
  assert.equal(status,200)
  assert.deepEqual(saved.rows,[[42,1],[58,2],[73,2]])
  assert.deepEqual(saved.log.at(-1).rows,[{sku:42,stock:1}])
  const [failure,unchanged]=await run('UPDATE inventory SET stock=stock+7 WHERE sku=73;UPDATE inventory SET stock=stock-2 WHERE sku=42',saved.rows)
  assert.equal(failure,409)
  assert.equal(unchanged.failed,2)
  assert.deepEqual(unchanged.rows,saved.rows)
  for(const sql of ['DELETE FROM inventory','UPDATE inventory SET stock=1 WHERE sku=12','INSERT INTO inventory(sku,stock) VALUES (42,3)','SELECT * FROM products'])assert.equal((await run(sql))[0],409)
  assert.equal((await run('SELECT * FROM inventory',[[1,-1]]))[0],422)
 })
 for(const [incident,repair] of [['index','index'],['retry','key'],['contract','compat']]){
  await t.test('incident '+incident+' requires a matching repair',async()=>{
   for(const change of ['baseline','key','index','compat','baseline']){
    const r=await post({kind:'diagnostic',incident,change})
    assert.equal(r.status,200)
    assert(r.headers.get('x-request-id'))
    const result=await r.json()
    assert.equal(result.healthy,change===repair)
    assert(result.spans.every(s=>s.ms>=0))
    if(incident==='index')assert.equal(result.result.id,712)
    if(incident==='retry')assert.equal(result.result.orders,change==='key'?1:2)
   }
   assert.equal((await post({kind:'diagnostic',incident,change:'unknown'})).status,422)
  })
 }
})
