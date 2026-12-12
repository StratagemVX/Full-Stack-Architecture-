import test from 'node:test'
import assert from 'node:assert/strict'
import {createShop} from './server.mjs'
test('checkout validates, charges the stored price and reserves each book once',async t=>{
 const server=createShop()
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(()=>server.close())
 const url='http://127.0.0.1:'+server.address().port
 const order=body=>fetch(url+'/orders',{method:'POST',headers:{'Content-Type':'application/json'},body})
 const buy=(id,qty)=>order(JSON.stringify({id,qty,price:1}))
 assert.match(await (await fetch(url)).text(),/ShopNest/)
 assert.equal((await order('{')).status,400)
 assert.equal((await buy(99,1)).status,404)
 for(const qty of [0,-1,1.2,'2'])assert.equal((await buy(42,qty)).status,422)
 assert.equal((await buy(42,4)).status,409)
 const res=await buy(42,2)
 assert.equal(res.status,201)
 assert.equal((await res.json()).total,500)
 const race=await Promise.all([buy(42,1),buy(42,1)])
 assert.deepEqual(race.map(r=>r.status).sort(),[201,409])
 assert.equal((await buy(73,3)).status,409)
 assert.equal((await (await buy(73,2)).json()).total,800)
 const products=await (await fetch(url+'/products')).json()
 assert.deepEqual(products.map(x=>x.stock),[0,0])
})
