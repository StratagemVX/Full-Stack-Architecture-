// Only resume known course routes. Treat browser storage as untrusted input.
const courseKeys=['industryNotes','workspaces','journal','historyList','placement','exams','savedLessons','lessonNotes','verifiedDrafts','milestones','device','projects','inventory','editor','checks','workshop','revisit','shopProof','deliveryProof','portfolio','last','transfer','tries','assisted','completed','practice','scores','builds','dark','shop','shopWins','levels','pathChecks','visitedSteps','design0','design1','design2']
function validState(key,value,fallback){
 if(key==='last'){
  const match=typeof value==='string' && /^#\/([a-z0-9-]+)\/([1-9]\d*)$/.exec(value)
  const lesson=match&&lessons.find(l=>l.id===match[1])
  return lesson&&Number(match[2])<=lesson.steps.length ? value : fallback
 }
 if(key==='historyList')return Array.isArray(value)?value.slice(0,30).filter(r=>r&&Number.isInteger(r.i)&&r.i>=0&&lessons.some(l=>l.id===r.id&&r.i<l.steps.length)):fallback
 if(key==='inventory')return Array.isArray(value)&&value.length<=20&&value.every(r=>Array.isArray(r)&&r.length===2&&r.every((v,i)=>Number.isInteger(v)&&v>=(i?0:1)&&v<=9999))&&new Set(value.map(r=>r[0])).size===value.length?value:fallback
 if(key==='dark')return typeof value==='boolean'?value:fallback
 if(key==='completed'){
  if(!Array.isArray(value))return fallback
  const ids=new Set(lessons.map(l=>l.id))
  return [...new Set(value.filter(id=>ids.has(id)))]
 }
 if(!value||typeof value!=='object'||Array.isArray(value))return fallback
 if(key==='industryNotes')return Object.fromEntries(Object.entries(value).filter(([k,v])=>/^[a-z][a-z0-9-]{0,63}$/.test(k)&&typeof v==='string'&&v.length<=1200))
 if(key==='workspaces')return Object.fromEntries(Object.entries(value).filter(([k])=>/^(?:(?:demo|task)(?:[0-9]|[12][0-9]|3[0-6])|p[a-f0-9-]{36})$/.test(k)))
 if(key==='placement')return /^[0-6] \/ 6$/.test(value.result)&&typeof value.result==='string'&&Number.isInteger(value.lesson)&&value.lesson>=0&&value.lesson<32?value:fallback
 if(key==='exams')return Object.fromEntries(Object.entries(value).filter(([k,v])=>/^(?:[0-9]|[12][0-9]|3[0-8])$/.test(k)&&v&&Number.isInteger(v.score)&&v.score>=0&&v.score<=5&&v.passed===(v.score===5)))
 if(['lessonNotes','journal','savedLessons'].includes(key)){
  const ids=new Set(lessons.map(l=>l.id))
  return Object.fromEntries(Object.entries(value).filter(([k,v])=>ids.has(k)&&(key==='lessonNotes'?typeof v==='string'&&v.length<=2000:key==='journal'?v&&Number.isFinite(v.when)&&v.when>=0&&typeof v.ok==='boolean':v===true)))
 }
 if(/^design[0-2]$/.test(key))return value
 if(['portfolio','shopProof','deliveryProof'].includes(key))return Object.fromEntries(Object.entries(value).filter(([k,v])=>/^[0-6]$/.test(k)&&typeof v==='string'&&v.length<=8000))
 if(key==='builds')return Object.fromEntries(Object.entries(value).filter(([k,v])=>/^(?:[0-9]|[12][0-9]|3[0-6])$/.test(k)&&(v===true||v==='verified')))
 if(key==='verifiedDrafts')return Object.fromEntries(Object.entries(value).filter(([id,v])=>/^[0-2]$/.test(id)&&typeof v==='string'&&v.length<=100000))
 if(key==='projects')return Object.fromEntries(Object.entries(value).filter(([id,fields])=>/^[0-2]$/.test(id)&&Array.isArray(fields)&&fields.length===5&&fields.every(t=>typeof t==='string'&&t.length<=3300)))
 if(key==='editor')return Object.fromEntries(Object.entries(value).filter(([id,fields])=>/^[0-4]$/.test(id)&&Array.isArray(fields)&&fields.length===4&&fields.every((s,i)=>typeof s==='string'&&s.length<=[8000,1500,3000,3000][i])))
 if(key==='shop')return Object.fromEntries(Object.entries(value).filter(([k,v])=>/^(?:[0-9]|1[0-9])$/.test(k)&&typeof v==='string'&&v.length<=2000))
 return Object.fromEntries(Object.entries(value).filter(([id,v])=>/^[a-z0-9-]{1,120}$/i.test(id)&&v===true))
}
function read(key,fallback){
 try{
  if(localStorage.getItem('stack-disabled')==='1')return fallback
  return validState(key,JSON.parse(localStorage.getItem('stack-'+key)),fallback)
 }catch{return fallback}
}
let storageWarned=false
function storageWarning(){
 if(storageWarned||typeof document==='undefined'||!document.body)return
 storageWarned=true
 const el=document.createElement('div')
 el.className='saveP'
 el.setAttribute('role','alert')
 el.innerHTML='Saving is off or unavailable. Changes may disappear on reload. <a href="guide.html" target="_blank" rel="noopener">Check settings</a> <button>Dismiss</button>'
 el.querySelector('button').onclick=()=>el.remove()
 document.body.append(el)
}
function save(key,value){
 try{
  if(courseKeys.includes(key)&&localStorage.getItem('stack-disabled')!=='1')
   {
    if(typeof desk!=='undefined'&&desk.additive(key))value=desk.combine(key,read(key,key==='completed'?[]:{}),value)
    localStorage.setItem('stack-'+key,JSON.stringify(value))
    return true
   }
 }catch{}
 storageWarning()
 return false
}
function forgetCourse(storage){
 for(const key of courseKeys)storage.removeItem('stack-'+key)
}
