// Review the actual rendered sequence for every lesson at both comparison points.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
async function verify(){
 const memory=new Map()
 let failKey=null
 const localStorage={getItem:k=>memory.get(k)??null,setItem(k,v){if(k===failKey)throw Error('quota');memory.set(k,v)},removeItem:k=>memory.delete(k)}
 const context=vm.createContext({localStorage,window:{addEventListener(){}},document:{addEventListener(){}},matchMedia:()=>({matches:false}),crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder})
 for(const [,file] of fs.readFileSync('dist/index.html','utf8').matchAll(/<script src="(.+?)"/g))
  vm.runInContext(fs.readFileSync('dist/'+file,'utf8').replace(/^navigate\(\)$/m,''),context)
 const {experiments:x,lessons,plan,desk,learner,read}=vm.runInContext('({experiments,lessons,plan,desk,learner,read})',context)
 const seen=new Map()
 for(const l of lessons){
  const id=l.id,r=x.cases[id]
  const frames=r.slice(3,5).map(input=>[0,1,2].map(i=>x.illustration(id,input,i)))
  assert.notDeepEqual(...frames,id+' input change')
  for(const run of frames)assert.equal(new Set(run).size,3,id+' repeated step')
  const sequence=JSON.stringify(frames)
  assert(!seen.has(sequence),id+' duplicates '+seen.get(sequence))
  seen.set(sequence,id)
  assert(!/undefined|NaN|Infinity/.test(plan.simple(l)+plan.prepare(l)),id)
 }
 assert.equal(seen.size,252)
 assert.match(x.illustration('transactions','fails',2),/Rollback discards/)
 assert.match(x.illustration('study-acid-properties','before crash',2),/Durability/)
 assert.match(x.illustration('study-replication','lagging',2),/v1 · 8 left/)
 assert.match(x.illustration('study-cqrs','behind',2),/update pending/)
 assert.match(x.illustration('request-journey','missing',2),/wireF return/)
 const l=lessons[0],day=86400000,t=Date.now()
 plan.attempt(l,true,t);plan.attempt(l,true,t+100)
 assert.equal(plan.reviewDate(l),t+day)
 plan.attempt(l,true,t+day);assert.equal(plan.reviewDate(l),t+day*4)
 plan.attempt(l,false,t+day*2);assert.equal(plan.reviewDate(l),0)
 const a=desk.snapshot(),b=desk.snapshot(),pin='pin-'+l.id
 a.study={[pin]:[3,true],'exam-1':[4,5]}
 b.study={[pin]:[4,false],'exam-1':[6,2]}
 const both=desk.merge(a,b)
 assert.deepEqual(desk.merge(b,a),both)
 assert.deepEqual(desk.merge(both,a),both)
 const saved=desk.projectStudy(both.study)
 assert(!saved.savedLessons[l.id]);assert.equal(saved.exams[1].score,2)
 assert.equal(desk.mergeStudy({'exam-1':[4,5]},{'exam-1':[4,2]})['exam-1'][1],2)
 assert.throws(()=>desk.parseData(JSON.stringify({...a,study:{'exam-0':[10,12]}})))
 const legacy=JSON.parse(JSON.stringify(a));delete legacy.study
 assert.equal(Object.keys(desk.parseData(JSON.stringify(legacy)).study).length,0)
 desk.accept(a)
 assert.equal(read('savedLessons',{})[l.id],true)
 failKey='stack-exams'
 assert.throws(()=>desk.accept(b));failKey=null
 assert.equal(read('savedLessons',{})[l.id],true)
 desk.accept(b)
 assert.equal(read('savedLessons',{})[l.id],undefined)
 const code=await learner.generate(),key=await learner.verify(code)
 await assert.rejects(learner.verify(code.slice(1)))
 const file=await learner.seal(both,key)
 assert(!file.includes('exam-1')&&!file.includes(key.secret))
 assert.deepEqual(JSON.parse(await learner.open(file,key)),JSON.parse(JSON.stringify(both)))
 await assert.rejects(learner.open(file,await learner.verify(await learner.generate())))
 const corrupt=JSON.parse(file);corrupt.body=(corrupt.body[0]==='a'?'b':'a')+corrupt.body.slice(1)
 await assert.rejects(learner.open(JSON.stringify(corrupt),key))
 assert.notEqual(learner.key('completed',key.id),learner.key('completed'))
 console.log('Passed 252 distinct experiment sequences, 1512 frames, spaced reviews, conflict resolution, backup authentication and quota rollback')
}
verify().catch(error=>{console.error(error);process.exitCode=1})
