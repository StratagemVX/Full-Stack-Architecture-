// Run against a disposable copy of dist with a fresh local browser profile.
// No network, account, credentials, package installation or production writes.
const fs = require('node:fs'), os = require('node:os'), path = require('node:path')
const {spawn}=require('node:child_process')
const http=require('node:http')
const chrome=process.env.CHROME_BIN||'google-chrome'
function probe(){
 const result={width:innerWidth,height:innerHeight,visited:{},errors:[],warnings:{},totals:{}}
 let category,key
 const count=(name,n=1)=>result.totals[name]=(result.totals[name]||0)+n
 function warn(name,detail=''){
  const bucket=result.warnings[category+' / '+name]??={count:0,examples:[]}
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
     if([...pieces].some(p=>p.getBoundingClientRect().width<18))warn('narrow piece')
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
    if(getComputedStyle(svg).visibility==='hidden'&&activeStep.nodes.length){
     const cards=document.querySelectorAll('.focusView [data-focus-node]')
     if(!cards.length||[...cards].some(b=>b.offsetHeight<24||parseFloat(getComputedStyle(b).fontSize)<12))throw Error('Missing readable compact labels')
     count('compact cards checked')
    }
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
 function go(url){history.replaceState(null,'',url)
  if(location.hash!==url)throw Error('navigation throttled '+url)
  navigate()}
 function visit(url){check(url,()=>go(url))}
 try{
  category='Roadmap'
  visit('#/roadmap')
  for(let i=1;i<=32;i++)check('#/learn/'+i,()=>{
   pathway.render(String(i))
   const [back,play,next]=document.querySelectorAll('.traceLesson button')
   play.click();play.click();next.click();next.click()
   if(!next.disabled||play.textContent!=='Replay')throw Error('roadmap end state')
   back.click();back.click()
   if(!back.disabled)throw Error('roadmap reset')
   if(i===32){
    const drafts=document.querySelectorAll('.evidence textarea'),pick=document.querySelector('.evidence select')
    if(drafts.length!==7)throw Error('missing review prompts')
    drafts[0].value='Camera';drafts[0].oninput()
    pick.selectedIndex=2;pick.onchange()
    if(drafts[0].value)throw Error('draft isolation')
    pick.selectedIndex=0;pick.onchange()
    if(drafts[0].value!=='Camera')throw Error('draft recovery')
   }
  })
  category='References'
  for(const l of pathway.referenceOrder){
   for(let j=0;j<l.steps.length;j++)check(href(l,j),()=>{
    document.querySelector('#courseDrawer').append(document.querySelector('#coursePanel'))
    lessonPage(l,j)
    if(!l.labels&&j===l.steps.length-1){
     const opts=[...document.querySelectorAll('.guide-copy .quiz button')]
     const right=diagramChecks.cases.get(l.id)[1]
     opts.find(b=>b.textContent!==right).click()
     if(scores['diagram-'+l.id])throw Error('wrong diagram response accepted')
     opts.find(b=>b.textContent===right).click()
     if(!done.has(l.id))throw Error('diagram completion')
     count('diagram checks')
    }
    if(lessonNow!==l||step!==j)throw Error('wrong lesson')
   })
  }
  category='Simulations'
  go('#/roadmap')
  for(const id of [...simulations.special,...Object.keys(simulations.examples)])check(id,()=>{
   simulations.open(id)
   const trial=document.querySelector('.trial'),sel=trial.querySelector('select')
   if(sel){
    for(const o of sel.options){
     sel.selectedIndex=o.index;sel.onchange()
     const [back,play,next,reset]=trial.querySelectorAll('button')
     play.click();play.click()
     for(let i=0;i<30&&!next.disabled;i++)next.click()
     if(!next.disabled||play.textContent!=='Replay')throw Error('incomplete playback')
     back.click();reset.click()
     if(!back.disabled)throw Error('failed reset')
    }
   }else if(trial.querySelector('input')){const input=trial.querySelector('input');input.value='240';input.oninput()}
   else if(trial.querySelector('dialog')){trial.querySelector('button').click();trial.querySelector('dialog button').click()}
   else{trial.querySelector('button').click();if(!trial.querySelector('output').textContent.endsWith('128'))throw Error('bit switch')}
   document.querySelector('#info').close()
  })
  category='Example explorers'
  for(const l of lessons.filter(l=>l.visual&&!simulations.available(l.id)))check(l.id,()=>{
   simulations.open(l.id)
   const box=document.querySelector('.modelWalk')
   if(!box)throw Error('missing example')
   const buttons=box.querySelectorAll('button')
   const first=box.querySelector('output').textContent
   buttons[1].click()
   const next=box.querySelector('output').textContent
   if(!next||next===first||/undefined|NaN/.test(next))throw Error('example failed to advance')
   document.querySelector('#info').close()
  })
  category='Recap variants'
  for(const mode of ['Warm','Missing'])check(mode,()=>{go('#/request-journey/10');caseName=mode;lessonScene()})
  category='Projects'
  go('#/projects')
  for(const j of journeys)for(let k=0;k<j.steps.length;k++)check(storyURL(j.index,k),()=>{
   viewStory(j,k)
   if(currentProject!==j||projectStep!==k)throw Error('wrong project')
  })
  category='Project experiments'
  for(let i=0;i<2;i++)check('experiment '+i,()=>{
   viewStory(journeys[i],0)
   document.querySelector('.guide-copy .tryModel').click()
   const root=document.querySelector('.trial')
   const buttons=root.querySelectorAll('button')
   if(i===0){
    root.querySelector('select').selectedIndex=2
    for(const k of [0,1,2,3,4])buttons[k].click()
    if(!root.textContent.includes('Confirmed')||!root.textContent.includes('₹2499'))throw Error('reconciliation')
    buttons[5].click();buttons[1].click();root.querySelector('select').selectedIndex=1;buttons[2].click()
    if(!root.textContent.includes('Released'))throw Error('decline')
   }else{
    buttons[1].click();buttons[2].click()
    if(!root.querySelector('output').textContent.includes('6 min')||!root.textContent.includes('Ignored'))throw Error('late update')
    buttons[3].click()
    if(!root.textContent.includes('Arrived'))throw Error('arrival')
   }
   document.querySelector('#info').close()
  })
  category='Challenges'
  for(let i=1;i<=projects.length;i++)check('challenge '+i,()=>{const idx=i-1
   currentProject=null
   builder(projects[idx])
   const root=document.querySelector('.projectExercise')
   const total=root.querySelectorAll('[data-op]').length
   root.querySelector('[data-op="1"]').click()
   if(root.querySelectorAll('[data-op]').length!==total)throw Error('wrong order accepted')
   for(let k=0;k<total;k++)root.querySelector('[data-op="'+k+'"]').click()
   const sel=root.querySelector('select'),input=root.querySelector('input')
   sel.selectedIndex=1;sel.onchange();input.value=-1;root.querySelector('form').requestSubmit()
   if(!input.isConnected)throw Error('wrong answer accepted')
   input.value=projectLab.fixtures[idx][3](+sel.value);root.querySelector('form').requestSubmit()
   const opts=[...root.querySelectorAll('button')]
   opts.find(b=>b.textContent!==fixes[idx]).click()
   if(builds[idx]==='verified')throw Error('wrong recovery accepted')
   opts.find(b=>b.textContent===fixes[idx]).click()
   if(builds[idx]!=='verified')throw Error('recovery did not complete')})
  category='Architect'
  for(let i=0;i<30;i++){
   const url='#/architect/level/'+i
   check(url,()=>architecture.render('level',String(i)))
   for(let j=1;j<=2;j++)check(url+' step '+j,()=>{
    document.querySelector('[data-act="step'+j+'"]').click()
    if(document.querySelector('#scrub').value!=j)throw Error('wrong step')
   })
  }
  category='Build'
  for(let i=1;i<=20;i++){
   const url='#/build/'+i
   check(url,()=>academy.render(String(i)))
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
   check('input '+i,()=>codeLab(i-1))
   for(let k=1;k<=3;k++)check('code '+i+' step '+k,()=>line())
  }
  category='Terminal'
  for(let i=0;i<100;i++)check('command '+i,()=>{
   terminal(i)
   document.querySelector('.lab-guide input').value=commands[i%20][0]
   document.querySelector('.lab-guide form').requestSubmit()
  })
  category='Incidents'
  for(let i=0;i<50;i++){
   check('incident '+i,()=>debugLab(i))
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
  category='Project studio'
  for(const link of desk.links)visit('#/'+link[0])
  category='Learning plan'
  visit('#/plan')
  for(const id of ['level','terms','exams','saved'])check('#/plan/'+id,()=>plan.render(['plan',id]))
  for(let n=1;n<=39;n++)check('#/plan/exam/'+n,()=>{
   plan.render(['plan','exam',n])
   if(document.querySelectorAll('.planP fieldset').length!==5||document.querySelectorAll('.sortP li').length!==5)throw Error('missing exam task')
  })
  category='Experiments'
  for(const l of lessons)check('trace '+l.id,()=>{
   experiments.render(['trace',l.id])
   const root=document.querySelector('.traceX'),field=root.querySelector('label > *')
   if(getComputedStyle(root.querySelector('.gridX')).display!=='grid')throw Error('experiment stylesheet missing')
   const r=experiments.cases[l.id]
   for(const v of [r[3],r[4]]){
    field.value=v;field.oninput()
    for(const j of [0,1,2]){
     root.querySelectorAll('.flowX button')[j].click()
     const diagram=root.querySelector('.drawX')
     if(diagram.scrollWidth>diagram.clientWidth+2)warn('experiment clipped',l.id+' '+j)
     if(!root.querySelector('.inspectX code.litX')||!root.querySelector('h2').textContent.includes(r[1][j]))throw Error('inspector frame mismatch')
     count('experiment frames')
    }
   }
   if(!root.querySelector('.inspectX').textContent.includes(experiments.compute(l.id,r[4])))throw Error('Experiment result missing')
   root.querySelector('.flowX button').click()
   if(!root.querySelector('.inspectX').textContent.includes('Pending'))throw Error('Experiment rewind')
  })
  category='Workspace'
  check('collection',()=>workspace.render(['workspace']))
  for(let i=0;i<37;i++)for(const mode of ['demo','task'])check(mode+i,()=>{
   workspace.render(['workspace',mode+i])
   if(!document.querySelector('#runX')||document.querySelector('#filesX').options.length!==8)throw Error('workspace unavailable')
  })
  category='Workshop'
  for(const link of workshop.links)check(link[0],()=>{
   go('#/'+link[0])
   const root=document.querySelector('#controlsW'),buttons=root.querySelectorAll('button')
   if(!root||!document.querySelector('.workshop'))throw Error('missing workshop')
   if(link[0].endsWith('requests')){
    const method=root.querySelector('#methodW')
    method.value='POST';root.onchange()
    if(root.querySelector('#qtyLabel').hidden)throw Error('missing quantity')
   }
   if(link[0].endsWith('incidents')){
    const [workers,writes]=root.querySelectorAll('select')
    buttons[0].click()
    workers.value='4';writes.value='120'
    for(let k=0;k<4;k++)buttons[0].click()
    if(!root.textContent.includes('Recovered'))throw Error('backlog')
   }
   if(link[0].endsWith('review')){
    for(const row of workshop.reviews){
     const [dec,verify]=document.querySelectorAll('#outputW select')
     dec.value=row[3];verify.value=row[5]
     const confirm=document.querySelector('#outputW button')
     confirm.click()
     if(!dec.disabled)throw Error('review did not register')
     if(!confirm.disabled)confirm.click()
    }
   }
   if(link[0].endsWith('release')){
    for(const n of [0,1,2,3])buttons[n].click()
    root.querySelector('select').selectedIndex=1
    for(const n of [0,1,3])buttons[n].click()
    if(!root.textContent.includes('Completed.'))throw Error('release blocked')
   }
  })
  category='Other'
  for(const p of ['architect/','architect/plan','architect/canvas','architect/data','architect/ops','architect/compare','architect/review','build','practice','blueprints','cheatsheets','studio','interview','projects'])visit('#/'+p)
  category='Level 3'
  go('#/industry')
  const qa=selector=>document.querySelector(selector)
  check('production overview',()=>{if(!qa('.pulseI progress'))throw Error('missing progress')})
  for(const [unit] of industry.units)check(unit,()=>{
   industry.render(['industry',...unit.split('/')])
   if(!qa('#workI'))throw Error('empty exercise')
   if(unit.startsWith('incident/')){
    const row=onCall.cases.find(c=>unit.endsWith('/'+c[0]))
    qa('#loadI').value=6;qa('#loadI').onchange()
    qa('#logI button:nth-child(2)').click()
    if(!qa('#logI li:nth-child(2)[aria-current]'))throw Error('step did not advance')
    for(const k of [6,7,5]){
     const b=[...document.querySelectorAll('.choicesI button')].find(b=>b.textContent===row[k])
     b.click()
     if(qa('#reportI').hidden!==(k!==5))throw Error('repair gate')
    }
    qa('#fileI').click()
    if(qa('#outcomeI a'))throw Error('empty report accepted')
    const note=qa('#reportI textarea')
    note.value='Test report for '+unit+' with evidence and prevention.';note.oninput()
    qa('#fileI').click()
    if(!qa('#outcomeI a'))throw Error('next step missing')
   }else if(qa('.choicesI')){
    const [group,n]=unit.split('/'),r=industry.reviews[group][+n-1]
    for(const k of [3,2]){
     ;[...document.querySelectorAll('.choicesI button')].find(b=>b.textContent===r[k]).click()
     if(Boolean(qa('#responseI a'))!==(k===2))throw Error('decision gate')
    }
   }
  })
  category='Scrolling'
  const verifyCredit=()=>{
   const label=document.querySelector('header .signature'),rect=label.getBoundingClientRect()
   if(label.textContent!=='@the.suryaputraa'||parseFloat(getComputedStyle(label).fontSize)<11||
      rect.width<90||rect.top<0||rect.top>24||rect.right>innerWidth||innerWidth-rect.right>40)
    warn('creator handle clipped or misplaced',JSON.stringify(rect))
  }
  check('course panel and next step',()=>{
   go('#/study-cpu-instructions/1')
   if(!coursePinned())toggleCourse()
   const tree=document.querySelector('#coursePanel .tree')
   tree.scrollTop=350
   const offset=tree.scrollTop
   if(!offset)warn('course cannot scroll')
   toggleCourse()
   toggleCourse()
   if(Math.abs(tree.scrollTop-offset)>1)warn('course lost position after reopening')
   if(!coursePinned())toggleCourse()
   window.scrollTo(0,100)
   const y=window.scrollY
   if(innerWidth<=420&&!y)warn('lesson cannot scroll')
   go('#/study-cpu-instructions/2')
   if(Math.abs(window.scrollY-y)>1)warn('lesson jumped')
   verifyCredit()
   if(!coursePinned())toggleCourse()
   if(Math.abs(document.querySelector('#coursePanel .tree').scrollTop-offset)>1)warn('course lost position on next step')
   if(!coursePinned())toggleCourse()
  })
  check('project and fresh page',()=>{
   go('#/projects/1/1')
   if(window.scrollY)warn('project did not start at top')
   window.scrollTo(0,100)
   const y=window.scrollY
   if(innerWidth<=420&&!y)warn('project cannot scroll')
   go('#/projects/1/2')
   if(Math.abs(window.scrollY-y)>1)warn('project jumped')
   verifyCredit()
   go('#/projects')
   if(window.scrollY)warn('catalog did not start at top')
   window.scrollTo(0,250)
   verifyCredit()
  })
  // Exercise controls in the local test profile. Timers are stepped deterministically.
  category='Controls'
  const button=selector=>{
   const el=document.querySelector(selector)
   if(!el)throw Error('missing control '+selector)
   el.click()
  }
  const timerTest=(job)=>{
   const oldInterval=window.setInterval,oldTimeout=window.setTimeout
   let callback
   try{
    window.setTimeout=window.setInterval=fn=>{callback=fn;return 999998}
    job(()=>{if(!callback)throw Error('missing timer');callback()})
   }finally{window.setTimeout=oldTimeout;window.setInterval=oldInterval}
  }
  go('#/architect/canvas')
  timerTest(next=>{
   for(const act of ['add0','add8','add9','pick0','Connect','pick1','Connect','pick2','Simulate'])button('[data-act="'+act+'"]')
   for(let i=0;i<4;i++){
    const packet=document.querySelector('.packetA')
    if(!packet||!packet.getAnimations().length)throw Error('no animated packet in canvas '+i)
    packet.getAnimations()[0].finish()
    count('custom canvas transfers')
    next()
   }
   if(!document.querySelector('#inspectA').textContent.includes('Round trip complete'))throw Error('incomplete canvas trip')
  })
  for(let i=0;i<30;i++){
   key='architect '+i
   architecture.render('level',String(i))
   timerTest(next=>{
    const play='[data-act="play"]'
    button(play)
    if(!document.querySelector('.trackA').getAnimations({subtree:true}).some(a=>a.animationName==='carry'))warn('no carry animation')
    next()
    if(document.querySelector('#scrub').value!=='1')throw Error('scrub')
    button(play)
    button(play)
    next()
    if(document.querySelector('#scrub').value!=='2')throw Error('architect play')
    count('architect playback')
   })
  }
  for(let i=1;i<=20;i++){
   key='build '+i
   academy.render(String(i))
   timerTest(next=>{
    button('#play');next();button('#play')
    if(document.querySelector('#flow').getAnimations({subtree:true}).some(a=>a.animationName==='carry'&&a.playState==='running'))warn('moving dot during pause')
    button('#play');next()
    if(document.querySelector('#flow [aria-pressed=true]').dataset.frame!=='2')throw Error('build play')
    count('build playback')
   })
  }
  go('#/projects')
  for(const j of journeys){
   key=j.name
   viewStory(j,0)
   button('[data-walk="auto"]')
   if(!autoProject)throw Error('project walk did not start')
   button('[data-walk="auto"]')
   if(autoProject)throw Error('project walk did not stop')
   count('project walkthrough toggles')
  }
  go('#/request-journey/10')
  for(const m of ['Cold','Warm','Missing']){
   key=m
   button('[data-case="'+m+'"]')
   if(caseName!==m||!events.length)throw Error('comparison')
   button('[data-action=pause]')
   if(!paused)throw Error('SVG pause')
   button('[data-action=pause]')
   button('[data-action=replay]')
   if(clock!==0||paused)throw Error('SVG replay')
   count('SVG controls')
  }
  go('#/study-cpu-instructions/4')
  for(const l of lessons.filter(x=>x.visual)){
   key=l.id
   document.querySelector('#courseDrawer').append(document.querySelector('#coursePanel'))
   lessonPage(l,3)
   const animations=()=>document.querySelector('.studyViz').getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith('unfoldViz'))
   button('[data-action=pause]')
   if(!paused||animations().some(a=>a.playState!=='paused'))warn('pause state')
   button('[data-action=pause]')
   button('[data-action=replay]')
   if(!animations().length||animations().some(a=>a.playState!=='running'))warn('replay state')
   for(const a of animations()){a.finish();a.dispatchEvent(new Event('finish'))}
   if(document.querySelector('[data-action=pause]').textContent.includes('Pause'))warn('Pause displayed after finish')
   if(document.querySelector('[data-step="3"]').title===l.questions[0][1])warn('answer visible in result tooltip')
   count('study controls')
  }
 }catch(e){result.fatal=String(e.stack).slice(0,320)}
 parent.document.querySelector("#summary").innerHTML='<pre>'+btoa(unescape(encodeURIComponent(JSON.stringify(result))))+'</pre>'
}
// A loopback-only server lets Chrome use a real 390px viewport inside an iframe.
// Render the long catalogs directly to avoid flooding the browser history API.
async function run(w,h){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'course-audit-'))
 const files=new Map()
 for(const name of fs.readdirSync('dist')){
  if(!/\.(js|css|svg|woff2|html)$/.test(name))continue
  files.set('/'+name,fs.readFileSync('dist/'+name))
 }
 files.set('/index.html',files.get('/index.html').toString().replace('</body>','<script src="probe.js"></script></body>'))
 files.set('/probe.js','('+probe.toString()+')()')
 files.set('/','<div id="summary"></div><iframe width="'+w+'" height="'+h+'" src="/index.html"></iframe>')
 const server=http.createServer((req,res)=>{
  const data=files.get(req.url)
  if(!data){res.writeHead(404);res.end();return}
  const mime={js:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2'}
  res.setHeader('Content-Type',(mime[req.url.split('.').pop()]||'text/html')+'; charset=utf-8')
  res.end(data)
 })
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const proc=spawn(chrome,['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+path.join(tmp,'profile'),'--window-size=1480,960','--dump-dom','http://127.0.0.1:'+server.address().port+'/'],{timeout:124000})
  let out='',err=''
  proc.stdout.on('data',chunk=>out+=chunk)
  proc.stderr.on('data',chunk=>err=(err+chunk).slice(-600))
  const status=await new Promise((resolve,reject)=>{proc.once('error',reject);proc.once('close',resolve)})
  const data=out.match(/<pre>([A-Za-z0-9+/=]+)<\/pre>/)
  if(!data)throw Error('Chrome '+[status,err,out.slice(-200)])
  const log=JSON.parse(Buffer.from(data[1],'base64').toString())
  console.log('MOTION_TOTALS',JSON.stringify({...log,warnings:undefined,errors:undefined}))
  console.log('MOTION_ERRORS',JSON.stringify(log.errors))
  for(const row of Object.entries(log.warnings))console.log('MOTION_FLAG',JSON.stringify(row))
  if(Object.keys(log.warnings).length||log.width!==w||log.height!==h||log.fatal||log.errors.length||log.visited['Project experiments']!==2||log.visited['Level 3']!==41||log.visited.Experiments!==252||log.visited.Workspace!==75||log.visited.References!==1662||log.visited.Projects!==525)process.exitCode=1
 }finally{server.close();fs.rmSync(tmp,{recursive:true,force:true})}
}
run(1366,800).then(()=>run(390,844)).then(()=>run(320,700)).then(()=>run(768,1024)).catch(e=>{console.error(e);process.exitCode=1})
