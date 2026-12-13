import assert from 'node:assert/strict'
import {quote,catalog} from './service.mjs'
import {present} from './public/present.mjs'
function mismatch(row,object){
 const [,status,total]=row,r=object?.response
 if(r?.status!==status)return 'Expected HTTP '+status
 if(status===200&&r.total!==total)return 'Expected a total of ₹'+total
 if(status!==200&&(typeof r.error!=='string'||!r.error.trim()||r.total!=null))return 'Return a helpful error with no total.'
 const expectedText=status===200?'₹'+total:r.error
 if(object.label!==expectedText)return 'Show the customer exactly '+expectedText+'.'
 return ''
}
for(const row of [[1,200,250],[2,200,500],[3,200,750],[0,400],[-1,400],[1.5,400],[4,409],[13,409],["2",400],[null,400]]){
 const response=await quote({qty:row[0]},{...catalog})
 const label=await present({...response})
 assert.equal(mismatch(row,{response,label}),'','quantity '+row[0]+' · '+mismatch(row,{response,label}))
}
