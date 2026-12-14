// Project-specific guidance. Notes are self-reported. Checks are always recomputed from source.
const projectPractice=(()=>{
const phases=['Define','Build','Verify','Ship','Maintain']
function stages(i){
 const story=journeys[i],domain=workspace.domains[i]
 const [field,seed,label,a,b,,,rule]=domain
 const step=cap=>story.steps.find(s=>s.cap===cap)
 const visit=cap=>'#/projects/'+(i+1)+'/'+(story.steps.findIndex(s=>s.cap===cap)+1)
 const [good,bad]=[a,b].map(x=>workspace.compute(i,x))
 const action='POST /api/'+field
 const target=good.after[field]
 return [
 ['Write the user story',story.initial+' · '+story.goal+'.', 'Who needs this change? Write one sentence starting with “As a user…” and name one feature outside this release.',visit('Open')],
 ['Set acceptance criteria',rule,'From '+seed+', predict the new '+field+' for '+label.toLowerCase()+' '+a+'. Why should '+b+' behave differently?',visit('Input')],
 ['Draw the boundary','The full product uses '+story.endpoint+'. You will build one smaller operation, '+action+'.','Trace the screen, handler and stored record. Which choice must the server make again?',visit('Route')],
 ['Plan the data','Start with '+field+' = '+seed+'. A primary key identifies a record. An event points back to it with a foreign key.','Name a record ID, a constraint and the event you would save with this change.','seed.json'],
 ['Design the screen',step('Input').body,'Give '+label+' a visible label. Put {{result}} inside one heading or paragraph. How will the user notice a failed action?','card.html'],
 ['Build the client','request(value, role) packages an action. display(reply) turns its response into text.','Send '+action+' with role and body.value. How does the screen distinguish pending, accepted and blocked?','client.js'],
 ['Check permissions','A role describes what someone may do. This exercise simulates roles. A real server must verify identity first.','Reject guest access with 403 before reading the payload. Which record is protected?','api.js'],
 ['Implement the rule',rule,'Check the method and path (404), then require a positive integer (422). A blocked action returns 409. Only a success writes '+field+' and returns 200 with its new value.','api.js'],
 ['Write a boundary test','Tests start with independent records. Set req, status and after. Add body for success.','Choose a different input near a boundary. What change would make your test fail?','tests.json'],
 ['Trace both outcomes','Run app from '+seed+' with '+a+' → '+good.status+' and '+target+'. Reset, then try '+b+' → '+bad.status+' and '+seed+'.','Step through the reply. Explain why the second request preserved '+field+'.','run'],
 ['Protect concurrent writes','Two people read the same revision. Only the first change may save against that revision.','Compare a stale write with a repeated delivery. Why does one fail while the other receives an earlier receipt?','network'],
 ['Debug a real failure',step('Failure').title+' · '+step('Failure').body,'Reproduce the closest failure in your app. Record the input, expected state, observed state and smallest fix.',visit('Failure')],
 ['Check the whole app',step('Test').body,'Run the release checks. Include an edge case and the rendered response. Test keyboard navigation and a narrow screen manually.','audit'],
 ['Prepare a change','A commit names a saved revision. A branch lets a teammate review a change before it reaches the shared version.','Save a snapshot with git commit -m followed by a short title. Write an issue linking a failing test to your change.','git'],
 ['Review a pull request','A pull request proposes a merge. A reviewer needs a diff and evidence from that revision.','Compare two snapshots. Identify a risk to '+field+' and one question for the author. Use OPERATE.md for the real GitHub exercise.','git'],
 ['Build and release','Export the ZIP. Inspect the files and run node --test test.mjs database.test.mjs before node server.mjs.','Test the local release after a restart. Record the revision and results. This server is local only. The hosted exercise uses a separate sample.','export'],
 ['Monitor the service',step('Release').body,'Name one success signal and one alert threshold. Distinguish rejected input from faults in the service.',visit('Release')],
 ['Rehearse recovery',step('Recover').body,'Back up a record before changing it. Restore a separate copy and compare the two revisions. What work would be lost?','backup'],
 ['Evolve the API','Compare /v1/state with /v2/state. The second wraps the record in data. Existing clients still expect '+field+' at the earlier location.','Describe a compatible rollout. Which test proves that the older client still works?','network'],
 ['Maintain and hand over','Fix one defect, add a regression test and rerun the release checks on this revision.','Summarize requirements, checks, API changes and rollback steps. Ask a peer to run a fresh input without your help.','audit']
 ]
}
function valid(v){
 if(v===undefined)return true
 return v&&(!Object.hasOwn(v,'ticket')||[1,2,3].includes(v.ticket))&&typeof v==='object'&&!Array.isArray(v)&&Number.isInteger(v.at)&&v.at>=0&&v.at<20&&Array.isArray(v.notes)&&v.notes.length<=20&&v.notes.every(x=>typeof x==='string'&&x.length<=600)&&(!v.snapshot||typeof v.snapshot==='object'&&!Array.isArray(v.snapshot)&&JSON.stringify(v.snapshot,null,2).length<8000)
}
function holdouts(i,offset=0){
 const [,s,,a,b]=workspace.domains[i]
 const row=(x,seed=s)=>workspace.compute(i,x,'member','POST',seed)
 const wrong=row(a)
 wrong.req.path+='/other';wrong.status=404;wrong.after={...wrong.seed};delete wrong.body
 return [wrong,row(-1-offset),row(String(a)),row(0.5),row(null),row(a,s+2+offset),row(b,s+3),row(a,0),row(b+1),row(Math.max(1,a-1)),row(1+offset,s+5),row(999+offset)]
}
function change(i,ticket){
 const [key,s,,a,b]=workspace.domains[i]
 const choices=[
  ['Preview a change','When req.body.preview is true, return the same successful result without changing '+key+'. Invalid and denied requests must still fail.'],
  ['Pause writes','When req.body.paused is true, return 503 after checking member access and the route. Leave '+key+' unchanged.'],
  ['Check for stale data','If req.body.expected is present and differs from the current '+key+', return 412 before applying the business rule. Check access and route first.']
 ]
 const cases=[workspace.compute(i,a),workspace.compute(i,b),workspace.compute(i,a,'guest'),workspace.compute(i,a,'member','GET'),workspace.compute(i,a)]
 for(const [index,t] of cases.entries()){
  if(ticket===1){
   t.req.body.preview=true
   t.after={...t.seed}
  }else if(ticket===2){
   t.req.body.paused=true
   if(index===4){t.req.body.paused=false;continue}
   if(![403,404].includes(t.status)){t.status=503;t.after={...t.seed};delete t.body}
  }else{
   t.req.body.expected=index===4?s:s+1
   if(![403,404].includes(t.status)&&index!==4){t.status=412;t.after={...t.seed};delete t.body}
  }
 }
 return {title:choices[ticket-1][0],task:choices[ticket-1][1],cases}
}
function mount(ctx){
 const {p,q,choose,guard,storeNow,list,active,invalidate,msg,dbView,download}=ctx
 const host=q('#practiceL'),i=p.lab,lab=workspace.domains[i]
 const state=p.practice??={at:0,notes:[]}
 const tabs=[],positions=new Map()
 const editor=q('.sourceX textarea')
 function move(name){
  const file=active()
  if(!file||!name||file===name)throw Error('Select a file and enter a different path.')
  const next={...p.files}
  if(Object.hasOwn(next,name)||p.folders.includes(name))throw Error('That path is taken.')
  next[name]=next[file];delete next[file]
  if(p.files['dependencies.json']&&file.endsWith('.js')){
   const deps=JSON.parse(p.files['dependencies.json'])
   if(deps.includes(file)){
    if(!name.endsWith('.js')||ctx.required.includes(name))throw Error('Choose a new JavaScript helper path.')
    next['dependencies.json']=JSON.stringify(deps.map(k=>k===file?name:k),null,2)
   }
  }
  if(!ctx.validFiles(next)||p.folders.some(f=>f.startsWith(name+'/')))throw Error('Use a valid path such as lib/cost.js.')
  p.files=next;list(name);invalidate()
 }
 function switched(previous,file){
  if(previous)positions.set(previous,[editor.selectionStart,editor.selectionEnd,editor.scrollTop,editor.scrollLeft])
  if(file&&!tabs.includes(file))tabs.push(file)
  const nav=q('#tabsL')
  nav.replaceChildren()
  for(const path of tabs.slice()){
   if(!Object.hasOwn(p.files,path)){tabs.splice(tabs.indexOf(path),1);continue}
   const b=document.createElement('button')
   b.textContent=path;b.setAttribute('aria-pressed',String(path===file))
   b.onclick=guard(()=>{choose(path);editor.focus()})
   nav.append(b)
  }
 }
 function restore(name){
  const [start,end,top,left]=positions.get(name)||[0,0,0,0]
  editor.setSelectionRange(start,end);editor.scrollTop=top;editor.scrollLeft=left
 }
 const find=q('#findL')
 const search=()=>{
  const box=q('#matchesL'),term=find.value.trim().toLowerCase()
  box.replaceChildren()
  if(!term)return
  let count=0
  for(const [path,source] of Object.entries(p.files)){
   let from=0
   for(const [row,text] of source.split('\n').entries()){
    const column=text.toLowerCase().indexOf(term)
    if(column>=0||!row&&path.toLowerCase().includes(term)){
     count++
     if(count<=30){
      const pos=from+Math.max(column,0),b=document.createElement('button')
      b.textContent=path+' · '+(row+1)+'  '+text.trim().slice(0,76)
      b.onclick=guard(()=>{choose(path);editor.focus();editor.setSelectionRange(pos,pos+(column<0?0:term.length));editor.scrollTop=Math.max(0,row-3)*parseFloat(getComputedStyle(editor).lineHeight)})
      box.append(b)
     }
    }
    from+=text.length+1
   }
  }
  const line=document.createElement('p');line.textContent=count+' results'+(count>30?' · first 30 shown':'');box.prepend(line)
 }
 find.oninput=search
 q('#moveL').onclick=guard(()=>{move(q('#nameL').value.trim());q('#nameL').value=''})
 q('#envL').onclick=guard(()=>choosePath('config.json'))
 q('#saveDataL').onclick=guard(()=>{state.snapshot=JSON.parse(JSON.stringify(p.db));storeNow();backupView()})
 q('#restoreDataL').onclick=guard(()=>{
  if(!state.snapshot||!confirm('Replace current data with your saved checkpoint?'))return
  p.db=JSON.parse(JSON.stringify(state.snapshot));dbView();invalidate()
 })
 function backupView(){
  q('#snapshotL').textContent=state.snapshot?JSON.stringify(state.snapshot,null,2):'No saved checkpoint.'
  q('#restoreDataL').disabled=!state.snapshot
 }
 backupView()
 function choosePath(path){
  if(!Object.hasOwn(p.files,path)){msg('Create '+path+' first.');q('#addX input').focus();return}
  choose(path);editor.focus()
 }
 function update(clear=true){
  search()
  const f=active()
  let hint=''
  if(f.endsWith('.json')){
   try{
    const value=JSON.parse(editor.value)
    if(['tests.json','dependencies.json'].includes(f)&&!Array.isArray(value))hint='Use a JSON array in this file.'
    if(['config.json','seed.json'].includes(f)&&(!value||typeof value!=='object'||Array.isArray(value)))hint='Use a JSON object in this file.'
   }catch(e){hint=e.message.slice(0,160)}
  }
  q('#lintL').textContent=hint
  if(clear)q('#qualityL').replaceChildren()
 }
 const guide=lab?stages(i):[]
 function pathView(){
  if(!lab){host.innerHTML='<p>Design your own app. Choose the eight missing files, define a request and write two tests. Use Release checks to inspect the whole flow.</p>';return}
  const index=state.at,[title,why,task,action]=guide[index]
  const labels={network:'Try the API lab',git:'Open terminal',backup:'Open checkpoints',run:'Open preview',audit:'Open release checks',export:'Go to ZIP export'}
  const count=state.notes.filter(s=>s.trim()).length
  host.innerHTML=`<div class="phaseL">${phases.map((s,n)=>'<button aria-pressed="'+(n===Math.floor(index/4))+'">'+(n+1)+' · '+s+'</button>').join('')}</div>
  <div class="controlsA"><select aria-label="Project stage">${guide.map(([name],n)=>'<option '+(n===index?'selected':'')+'>'+pad(n+1)+' · '+esc(name)+(state.notes[n]?.trim()?' ✓':'')+'</option>').join('')}</select><span id="countL">${count} / 20 notes</span></div>
  <h2 tabindex="-1">${esc(title)}</h2><p>${esc(why)}</p><p class="taskL">${esc(task)}</p>
  <div class="controlsA">${action.startsWith('#')?'<a class="goA" href="'+action+'">Watch this step →</a>':'<button id="useL" class="goA">'+esc(labels[action]||'Edit '+action)+' →</button>'}</div>
  <label>Decision or test evidence<textarea rows="2" maxlength="600" placeholder="What changed? How did you verify it?"></textarea></label>
  <div class="controlsA"><button id="prevL" ${index?'':'disabled'}>← Previous</button><button id="nextL">${index===19?'Review all notes':'Next stage →'}</button><button id="notesL">Download project notes</button></div><div id="answersL"></div>`
  const jump=n=>{state.at=n;storeNow();pathView();host.querySelector('h2').focus({preventScroll:true});host.scrollIntoView({block:'nearest'})}
  host.querySelectorAll('.phaseL button').forEach((b,n)=>b.onclick=()=>jump(n*4))
  host.querySelector('select').onchange=e=>jump(e.target.selectedIndex)
  const field=host.querySelector('textarea')
  field.value=state.notes[index]||''
  field.oninput=()=>{
   while(state.notes.length<=index)state.notes.push('')
   state.notes[index]=field.value;storeNow()
   q('#countL').textContent=state.notes.filter(s=>s.trim()).length+' / 20 notes'
   host.querySelector('select').options[index].textContent=pad(index+1)+' · '+title+(field.value.trim()?' ✓':'')
   q('#answersL').replaceChildren()
   q('#qualityL').replaceChildren()
  }
  q('#prevL').onclick=()=>jump(index-1)
  const summary=()=>guide.map(([name,,,],n)=>pad(n+1)+' · '+name+'\n'+(state.notes[n]?.trim()||'No evidence yet')).join('\n\n')
  q('#nextL').onclick=()=>{if(index<19)jump(index+1);else q('#answersL').textContent=summary()}
  q('#notesL').onclick=()=>download('project-notes.txt',new Blob([p.name+'\nSelf-reported notes\n\n'+summary()],{type:'text/plain'}))
  if(q('#useL'))q('#useL').onclick=guard(()=>{
   if(!labels[action])return choosePath(action)
   const el=q({git:'#cmdX input',backup:'#checkpointL',run:'#runX',export:'#zipX',network:'#protocolL',audit:'#reviewL'}[action])
   if(el.tagName==='DETAILS'){el.open=true;el.querySelector('summary').focus()}else el.focus()
   el.scrollIntoView({block:'center'})
  })
 }
 pathView()
 if(lab&&!Object.keys(p.files).length)q('#pathL').open=true
 const ticket=q('#ticketL')
 if(lab){
  const show=()=>{
   const data=change(i,state.ticket)
   ticket.innerHTML='<h3>'+esc(data.title)+'</h3><p>'+esc(data.task)+'</p><p>Preserve all original cases. Add a regression test in tests.json and explain the change in stage 20. Then run the checks again.</p>'
  }
  if(state.ticket)show()
  else ticket.querySelector('button').onclick=guard(()=>{
   state.ticket=1+crypto.getRandomValues(new Uint8Array(1))[0]%3
   storeNow();show();update()
  })
 }else ticket.remove()
 protocols(q,lab,p)
 return {switched,restore,update,backupView}
}

// Isolated network exercises never mutate the editor database or send credentials.
function scenarios(lab){
 const key=lab?.[0]||'count',seed=lab?.[1]??5,value=lab?.[3]??1
 const updated=lab?lab[6](seed,value):seed+value
 const first={revision:1,state:{[key]:updated}}
 return [
 ['REST pages','GET /v1/events','Try after 1, descending, two results. Which ID arrives first? Use an offset of two for the next page.',{after:1,limit:2,sort:'desc',offset:0},v=>{
  if(![v.limit,v.after,v.offset].every(n=>Number.isSafeInteger(n)&&n>=0)||!v.limit||v.limit>50||!['asc','desc'].includes(v.sort))throw Error('400 · Use limit 1–50, nonnegative after and offset, and asc or desc.')
  const rows=[1,2,3,4,5,6].filter(id=>id>v.after)
  if(v.sort==='desc')rows.reverse()
  return [['Client','GET /v1/events?'+new URLSearchParams(v)],['Filter',rows.length+' matching event IDs'],['Order',rows.join(' → ')||'No matches'],['200 · Page',rows.slice(v.offset,v.offset+v.limit).map(id=>({id,status:200,revision:id}))]]
 }],
 ['API versions','GET /v1/state or /v2/state','Switch version from 1 to 2. Check where the client must read '+key+'.',{version:1},v=>{
  if(![1,2].includes(v.version))throw Error('Use version 1 or 2.')
  return [['Browser','GET /v'+v.version+'/state'],['Store',first],['200 · Reply',v.version===1?first:{data:first}],['Read field',(v.version===1?'':'data.')+'state.'+key+' = '+updated]]
 }],
 ['GraphQL','POST /graphql','Select only the fields needed for the screen. Remove status or request a field that is absent. The ZIP supports real queries with the optional packages.',{fields:['id','status']},v=>{
  const fields=v.fields,row={id:1,status:200,revision:1}
  if(!Array.isArray(fields)||!fields.length||fields.length>5||!fields.every(x=>typeof x==='string'))throw Error('Choose a list of fields from id, status and revision.')
  const unknown=fields.findIndex(k=>!Object.hasOwn(row,k))
  const query='{ events { '+fields.join(' ')+' } }'
  return [['Selection',query],['Schema','Event { id, status, revision }'],...(unknown!==-1?[['Validation',{errors:[{message:'Unknown field '+fields[unknown]}]}]]:[['Resolver','Read one event'],['200 · Reply',{data:{events:[Object.fromEntries(fields.map(k=>[k,row[k]]))]}}]])]
 }],
 ['WebSocket','/events','A connection can deliver several updates. Try [2,2,1,5] to see duplicates and a missed revision.',{revisions:[2,3,2,5]},v=>{
  if(!Array.isArray(v.revisions)||v.revisions.length>8||!v.revisions.every(n=>Number.isSafeInteger(n)&&n>0))throw Error('Use up to eight positive revision numbers.')
  let last=1
  const frames=[['Upgrade','101 · WebSocket connection'],['Snapshot','Current revision 1']]
  for(const n of v.revisions){
   frames.push(['Event '+n,n<=last?'Ignore old revision':n>last+1?'Gap detected. Read /v1/state again at revision '+n:'Apply update to the screen'])
   last=Math.max(n,last)
  }
  return [...frames,['Screen','Revision '+last]]
 }],
 ['Webhook delivery','POST to receiver','A lost acknowledgement can cause a retry. Compare zero, one and three lost replies. Run node webhook.mjs in the ZIP for real loopback HTTP.',{lost:1},v=>{
  if(!Number.isInteger(v.lost)||v.lost<0||v.lost>3)throw Error('Set lost between 0 and 3.')
  const frames=[['Producer','Commit event 21']]
  for(let j=0;j<3;j++){
   frames.push(['POST · '+(j+1),j?'Event 21 already processed. Skip side effect.':'Record event 21 and apply once.'])
   if(j>=v.lost)return [...frames,['200 · Delivered','Acknowledged. One effect.']]
   frames.push(['No reply',j===2?'Stop automatic retries and reconcile event 21.':'Retry after '+2**j+' s'])
  }
  return frames
 }],
 ['Idempotency','POST /rpc','A retry should not repeat a write. Keep the same key, then change retryValue to see the conflict.',{retryValue:value},v=>{
  if(!Number.isSafeInteger(v.retryValue))throw Error('Use an integer retryValue.')
  return [['Request','Key req-1 · value '+value],['Commit',first],['Retry','Key req-1 · value '+v.retryValue],v.retryValue===value?['200 · Replay','Reuse receipt 1']:['409 · Conflict','This key identifies another payload'],['Database','One commit · '+key+' = '+updated]]
 }],
 ['Concurrent edits','POST /rpc · X-Revision','Two users read the same record. Compare a stale client with a second request already in flight.',{inFlight:true},v=>{
  if(typeof v.inFlight!=='boolean')throw Error('Use true or false.')
  return [['Read','Revision 0 · '+key+' = '+seed],['Writer A','Save revision 1 · '+key+' = '+updated],['Writer B',v.inFlight?'409 · conditional update changed zero rows':'412 · expected revision 0, found 1'],['Recovery','Read again and reconsider the rule before resubmitting.']]
 }],
 ['Rate limit','30 requests per 10 s','Model one address inside a fresh window. Compare 30 and 31 requests. The live server counts each API request.',{requests:31,second:4},v=>{
  if(!Number.isInteger(v.requests)||v.requests<1||v.requests>100||!Number.isInteger(v.second)||v.second<0||v.second>9)throw Error('Use requests 1–100 and second 0–9.')
  return [['Client',v.requests+' requests'],['Window',Math.min(30,v.requests)+' allowed'],v.requests>30?['429 · Pause',(v.requests-30)+' rejected · Retry-After '+(10-v.second)+' s']:['Available',(30-v.requests)+' remaining']]
 }],
 ['Cache lifetime','GET → SET EX → DEL','Compare a stale cached read with invalidation, or wait for the 15-second expiry. Run node database.mjs redis with local Redis.',{age:5,invalidate:false},v=>{
  if(!Number.isInteger(v.age)||v.age<0||typeof v.invalidate!=='boolean')throw Error('Choose a nonnegative age and true or false.')
  const hit=!v.invalidate&&v.age<15
  return [['Redis','Cache '+key+' = '+seed+' for 15 s'],['SQLite','Commit '+updated],['After write',v.invalidate?'DEL · remove cached value':'Leave the cache unchanged'],[hit?'Stale hit':'Miss',hit?'Old value '+seed:'Read SQLite and refresh with '+updated]]
 }]
 ]
}
function protocols(q,lab,p){
 const area=q('#protocolL'),cases=scenarios(lab)
 area.innerHTML=`<summary>API lab · explore nine scenarios</summary><p>These are local models with sample data. Your app stays unchanged. For real requests, use the ZIP and OPERATE.md.</p>
 <select aria-label="API scenario">${cases.map(([name])=>'<option>'+esc(name)+'</option>').join('')}</select>
 <p class="promptL"></p><textarea aria-label="Scenario input JSON" rows="4" maxlength="600"></textarea>
 <div class="controlsA"><button id="sendL" class="goA">Run scenario</button><button id="sampleL">Reset input</button></div>
 <div id="routeL" hidden></div><div id="stepsL" aria-label="Request timeline"></div><div class="controlsA"><button id="playL">Play</button><button id="backL">← Back</button><button id="forwardL">Next step →</button></div>
 <pre id="resultL" role="status"></pre><details><summary>Inspect OpenAPI contract</summary><pre></pre></details>`
 const menu=area.querySelector('select'),text=area.querySelector('textarea'),out=q('#resultL')
 // Each step names the two participants in the operation being explained.
 function transfer(){
  const [event,detail]=frames[at]
  switch(menu.selectedIndex){
   case 0:return [['Browser','Events API'],['API','Index'],['Index','API'],['API','Browser']][at]
   case 1:return [['Browser','Service'],['SQLite','Service'],['Service','Browser'],['Browser','Screen']][at]
   case 2:return event==='Validation'?['Schema','Client']:[['Client','GraphQL'],['Query','Schema'],['Resolver','Store'],['GraphQL','Client']][at]
   case 3:return event==='Upgrade'?['Browser','Server']:event==='Screen'?['Client','Screen']:String(detail).includes('Gap')?['Client','State API']:['Server','Client']
   case 4:return event==='Producer'?['App','Outbox']:event==='No reply'?['Timer','Retry policy']:at%2?['Sender','Receiver']:['Receiver','Sender']
   case 5:return [['Client','Handler'],['Handler','SQLite'],['Client','Handler'],['Handler','Client'],['SQLite','Inspector']][at]
   case 6:return [['Store','Readers'],['Writer A','Store'],['Store','Writer B'],['Writer B','Read API']][at]
   case 7:return [['Browser','Gateway'],['Gateway','Limiter'],['Gateway','Browser']][at]
   case 8:return [['Service','Redis'],['Writer','SQLite'],['Service','Cache policy'],[event==='Miss'?'SQLite':'Redis','Client']][at]
  }
 }
 let at=0,frames=[],timer
 const stop=()=>{clearTimeout(timer);timer=0;q('#playL').textContent='Play'}
 function animate(){
  if(!area.isConnected||!area.open){clearTimeout(timer);timer=0;return}
  if(at===frames.length-1){stop();return}
  timer=setTimeout(()=>{if(!area.isConnected)return;at++;paint(true);animate()},1800)
 }
 function paint(playing=false){
  if(!playing)stop()
  q('#playL').disabled=frames.length<2
  const route=q('#routeL')
  route.hidden=!frames.length
  if(frames.length){
   const [a,b]=transfer()
   route.innerHTML='<b>'+esc(a)+'</b><span aria-hidden="true"><i></i></span><b>'+esc(b)+'</b>'

  }
  q('#backL').disabled=at<1;q('#forwardL').disabled=at>=frames.length-1
  q('#stepsL').innerHTML=frames.map(([name],n)=>'<button aria-pressed="'+(n===at)+'">'+(n+1)+' · '+esc(name)+'</button>').join('')
  q('#stepsL').querySelectorAll('button').forEach((b,n)=>b.onclick=()=>{at=n;paint();q('#stepsL').children[n].focus()})
  const v=frames[at]?.[1]
  out.textContent=frames.length?(at+1)+' / '+frames.length+' · '+frames[at][0]+'\n'+(typeof v==='string'?v:JSON.stringify(v,null,2)):'Edit the input and run the scenario.'
 }
 function start(){
  const [,route,prompt,input]=cases[menu.selectedIndex]
  area.querySelector('.promptL').textContent=route+' · '+prompt
  text.value=JSON.stringify(input,null,2);frames=[];at=0;paint()
 }
 q('#sendL').onclick=()=>{
  try{frames=cases[menu.selectedIndex][4](JSON.parse(text.value));at=0;paint()}
  catch(e){frames=[];at=0;paint();out.textContent=e.message}
 }
 q('#playL').onclick=()=>{
  if(timer){stop();return}
  if(at===frames.length-1)at=0
  paint(true);q('#playL').textContent='Pause';animate()
 }
 area.addEventListener('toggle',()=>{if(area.isConnected&&!area.open)stop()})
 q('#backL').onclick=()=>{at--;paint()}
 q('#forwardL').onclick=()=>{at++;paint()}
 text.oninput=()=>{at=0;frames=[];paint()}
 menu.onchange=q('#sampleL').onclick=start
 area.querySelector('details pre').textContent=JSON.stringify(serviceKit.openapi(p.name,lab?workspace.compute(p.lab,lab[3]).req:{}),null,2)
 start()
}
return {stages,valid,mount,scenarios,holdouts,change}
})()

