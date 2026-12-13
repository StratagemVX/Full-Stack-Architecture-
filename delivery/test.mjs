import test from 'node:test'
import assert from 'node:assert/strict'
import {createTracker} from './tracker.mjs'
const sample=(sequence,remaining,speed=12)=>({order:81,sequence,remaining,speed})
test('late and duplicate updates cannot move the marker backwards',()=>{
 const t=createTracker(81,'demo')
 assert.equal(t.update(sample(1,3000)),'accepted')
 assert.equal(t.snapshot().minutes,15)
 assert.equal(t.update(sample(3,1200)),'accepted')
 assert.equal(t.update(sample(2,2000)),'late')
 assert.equal(t.update(sample(3,1800)),'duplicate')
 assert.equal(t.snapshot().minutes,6)
 assert.equal(t.snapshot().remaining,1200)
})
test('invalid telemetry, a stopped vehicle and a detour',()=>{
 const t=createTracker(81,'demo')
 for(const bad of [sample(1,-2),sample(1,200,-1),sample(1,NaN),{...sample(1,0),order:82}])assert.equal(t.update(bad),'invalid')
 assert.equal(t.update(sample(1,300,0)),'accepted')
 assert.equal(t.snapshot().minutes,null)
 assert.equal(t.update(sample(2,601)),'accepted')
 assert.equal(t.snapshot().minutes,4)
})
test('arrival and proof of handoff are separate and final',()=>{
 const t=createTracker(81,'demo')
 assert.equal(t.handoff('demo'),false)
 t.update(sample(1,0))
 assert.equal(t.handoff('wrong'),false)
 assert.equal(t.snapshot().complete,false)
 assert.equal(t.handoff('demo'),true)
 assert.equal(t.handoff('demo'),false)
 assert.equal(t.update(sample(2,100)),'closed')
 assert.equal(t.snapshot().complete,true)
})
