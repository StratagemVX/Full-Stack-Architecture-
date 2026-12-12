// Run against a disposable copy of dist with a fresh local browser profile.
// No network, account, credentials, package installation or production writes.
const fs = require('node:fs'), os = require('node:os'), path = require('node:path')
const {spawnSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const chrome=process.env.CHROME_BIN||'google-chrome'
function probe(){
 const result={width:innerWidth,height:innerHeight,visited:{},errors:[],warnings:{},totals:{}}
 let category,key
 const count=(name,n=1)=>result.totals[name]=(result.totals[name]||0)+n
 function warn(name,detail=''){
  const bucket=result.warnings[name]??={count:0,examples:[]}
  bucket.count++
  if(bucket.examples.length<5)bucket.examples.push(key+' '+detail)
 }
 function check(id,action=()=>{}){
  key=id
  try{
   action()
   result.visited[category]=(result.visited[category]||0)+1
   if(document.documentElement.scrollWidth>innerWidth+1)warn('page wider than screen')
   const board=document.querySelector('.board')
   if(board&&board.clientHeight<80)warn('short board',board.clientHeight)
   const view=document.querySelector('.vizFrame')
   if(view){
    const pieces=view.querySelectorAll('.piece')
    const effects=view.getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith('unfoldViz'))
    if(view.scrollWidth>view.clientWidth+1)warn('example horizontal scroll')
    if(view.scrollHeight>view.clientHeight+1)warn('example vertical scroll')
    if(pieces.length){
     count('example with pieces')
     if(!effects.length)warn('missing CSS animation')
     else count('CSS playback steps')
     for(const a of effects){
      const t=a.effect.getComputedTiming()
      a.currentTime=t.delay+t.duration*.5
      if(a.effect.getComputedTiming().progress===null)warn('CSS midframe absent')
      a.finish()
     }
     if([...pieces].some(p=>p.scrollWidth>p.clientWidth+2&&!p.querySelector('i')))warn('piece content width')
    }else count('static example steps')
   }
   if(document.querySelector('#world')){
    const svg=document.querySelector('#world')
    count('SVG scenes')
    if(!events.length)count('SVG scenes with no hops')
    if(svg.getBoundingClientRect().width<240)warn('narrow SVG')
    let minText=100
    for(const t of svg.querySelectorAll('#nodes text')){
     const m=t.getScreenCTM()
     if(m)minText=Math.min(minText,Math.hypot(m.a,m.b)*parseFloat(getComputedStyle(t).fontSize))
    }
    if(minText<9)warn('node labels under 9 CSS px',minText.toFixed(1))
    let hit=false
    for(const e of events){
     count('SVG hops')
     if(!e.to||!e.path||!Number.isFinite(e.len)||e.len<=0)throw Error('empty route')
     const dest=e.to.dataset.node
     for(const progress of [.05,.5,.95]){
      animate(clock+e.start+progress*e.time)
      const pos=e.token.getAttribute('transform')
      if(!pos||/NaN|Infinity/.test(pos)||e.token.style.visibility!=='visible')throw Error('invisible token '+dest)
      count('token samples')
     }
     const line=e.path.getAttribute('id').slice(5)
     const end=e.path.getPointAtLength(e.reverse?0:e.len)
     const start=e.path.getPointAtLength(e.reverse?e.len:0)
     for(const node of svg.querySelectorAll('#nodes .node')){
      const transform=node.style.transform.match(/-?\d*\.?\d+/g).map(Number)
      const [x,y,scale]=transform
      if(node.dataset.node===dest&&Math.hypot(x-end.x,y-end.y)>=Math.hypot(x-start.x,y-start.y))warn('reversed token',line)
      if(line.includes(node.dataset.node))continue
      for(let p=0;p<11;p++){
       const pt=e.path.getPointAtLength(e.len*p/10)
       if(Math.hypot(pt.x-x,pt.y-y)<39*scale&&!hit){
        hit=true;warn('route through third node center',line+' via '+node.dataset.node)
       }
      }
     }
    }
   }
  }catch(e){count('exceptions');if(result.errors.length<12)result.errors.push([id,e.message,e.stack?.split('\n')[1]?.slice(0,130)])}
 }
 function go(url){history.replaceState(null,'',url);navigate()}
 function visit(url){check(url,()=>go(url))}
 try{
  category='Roadmap'
  visit('#/roadmap')
  for(let i=1;i<=32;i++)visit('#/learn/'+i)
  category='References'
  for(const l of pathway.referenceOrder){
   for(let j=0;j<l.steps.length;j++)visit(href(l,j))
  }
  category='Recap variants'
  for(const mode of ['Warm','Missing'])check(mode,()=>{go('#/request-journey/10');caseName=mode;lessonScene()})
  category='Projects'
  for(const j of journeys)for(let k=0;k<j.steps.length;k++)visit(storyURL(j.index,k))
  category='Challenges'
  for(let i=1;i<=projects.length;i++)check('challenge '+i,()=>{go('#/projects/'+i+'/challenge');picked=[0,3,1,2];updateBuilder(true)})
  category='Architect'
  for(let i=0;i<30;i++){
   const url='#/architect/level/'+i
   visit(url)
   for(let j=1;j<=2;j++)check(url+' step '+j,()=>{
    document.querySelector('[data-act="step'+j+'"]').click()
    if(document.querySelector('#scrub').value!=j)throw Error('wrong step')
   })
  }
  category='Build'
  for(let i=1;i<=20;i++){
   const url='#/build/'+i
   visit(url)
   for(let j=1;j<=2;j++)check(url+' step '+j,()=>{
    const b=document.querySelector('[data-frame="'+j+'"]')
    b.click()
    if(b.getAttribute('aria-pressed')!=='true')throw Error('wrong frame')
   })
  }
  category='Blueprints'
  for(const p of plans)for(let i=1;i<=6;i++)visit('#/blueprints/'+p[0]+'/'+i)
  category='Practice'
  for(let i=0;i<drills.length;i++){
   visit('#/practice/'+(i+1))
   drills[i][4].forEach((_,j)=>check('drill '+i+' option '+j,()=>{selection=j;practice()}))
  }
  category='Code'
  for(let i=1;i<=100;i++){
   visit('#/studio/code/'+i)
   for(let k=1;k<=3;k++)check('code '+i+' step '+k,()=>line())
  }
  category='Terminal'
  for(let i=0;i<100;i++)check('command '+i,()=>{
   go('#/studio/terminal/'+(i+1))
   document.querySelector('.lab-guide input').value=commands[i%20][0]
   document.querySelector('.lab-guide form').requestSubmit()
  })
  category='Incidents'
  for(let i=0;i<50;i++){
   visit('#/studio/debug/'+(i+1))
   check('recovery '+i,()=>debugLab(i,i%10))
  }
  category='Scale'
  for(let i=0;i<scales.length;i++)check('scale '+i,()=>scaleLab(i))
  category='Database'
  visit('#/studio/database')
  for(const i of [1,2])check('database '+i,()=>document.querySelector('[data-db="'+i+'"]').click())
  category='Fetch'
  for(const product of [42,99]){
   go('#/studio/fetch')
   document.querySelector('#product').value=product
   for(let j=0;j<8;j++)check('product '+product+' step '+j,()=>document.querySelector('#advance').click())
  }
  category='Other'
  for(const p of ['architect/','architect/plan','architect/canvas','architect/data','architect/ops','architect/compare','architect/review','build','practice','blueprints','cheatsheets','studio','interview','projects'])visit('#/'+p)
 }catch(e){result.fatal=String(e.stack).slice(0,320)}
 document.body.innerHTML='<pre>'+btoa(unescape(encodeURIComponent(JSON.stringify(result))))+'</pre>'
}
for(const [w,h] of [[1366,800],[390,844]]){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'course-audit-'))
 try{
  const copy=path.join(tmp,'site')
  fs.cpSync('dist',copy,{recursive:true})
  const entry=path.join(copy,'index.html')
  fs.writeFileSync(entry,fs.readFileSync(entry,'utf8').replace('</body>','<script src="probe.js"></script></body>'))
  fs.writeFileSync(path.join(copy,'probe.js'),'('+probe.toString()+')()')
  const proc=spawnSync(chrome,['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+path.join(tmp,'profile'),'--window-size='+w+','+h,'--dump-dom',pathToFileURL(entry).href],{timeout:116000,encoding:'utf8',maxBuffer:4000000})
  const data=proc.stdout?.match(/<pre>([A-Za-z0-9+/=]+)<\/pre>/)
  if(!data)throw Error('chrome '+[proc.status,proc.error,proc.stderr?.slice(-600),proc.stdout?.slice(-300)])
  const log=JSON.parse(Buffer.from(data[1],'base64').toString())
  console.log('MOTION_TOTALS',JSON.stringify({...log,warnings:undefined,errors:undefined}))
  console.log('MOTION_ERRORS',JSON.stringify(log.errors))
  for(const row of Object.entries(log.warnings))console.log('MOTION_FLAG',JSON.stringify(row))
  if(log.fatal||log.errors.length)process.exitCode=1
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
