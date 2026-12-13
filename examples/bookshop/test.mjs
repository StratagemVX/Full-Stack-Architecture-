import assert from 'node:assert/strict'
import {quote,catalog} from './service.mjs'
for(const [qty,status,total] of [[1,200,250],[3,200,750],[0,400],[-1,400],[1.5,400],[4,409]]){
 const r=await quote({qty},catalog)
 assert.equal(r.status,status,'status for quantity '+qty)
 if(status===200)assert.equal(r.total,total)
}
