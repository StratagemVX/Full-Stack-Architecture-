// The workbench shares the lesson navigation, theme and opt-in local progress.
const workshop=(()=>{
const tabs=['Requests','SQL','Access','Incidents','Code review','Release','Code lab','Inventory','Monitor','Privacy','My next steps']
const ids=['requests','sql','access','incidents','review','release','editor','inventory','monitor','privacy','next']
const help=['Send a real HTTP request and render its result.','Write a SELECT query and inspect its execution plan.','Predict which fictional reader may see each receipt.','Diagnose a growing queue and measure your repair.','Find the assumption that makes each change unsafe.','Test a staged rollout against a service objective.','Write JavaScript, edit a preview and check your solution against real inputs.','Run SQLite transactions with a browser-saved stock table.','Measure real API requests and interpret timing data.','Make five defensive engineering decisions.','Review missed questions and choose an independent assignment.']
const links=ids.map((id,i)=>['studio/workshop/'+id,'Workshop · '+tabs[i],help[i],'terminal'])
const wins=read('workshop',{}),misses=read('revisit',{})
function flag(id){misses[id]=true;save('revisit',misses)}
function clear(id){delete misses[id];save('revisit',misses)}
function win(id){wins[id]=true;save('workshop',wins)}
const path=i=>'#/studio/workshop/'+ids[i]
const route=i=>'<a class="goA" href="'+path(i)+'">'+tabs[i]+' →</a>'
const progress=()=>ids.slice(0,-1).filter(id=>wins[id]).length
let abort
function leave(){abort?.abort();abort=null;independent.leave()}
function render(value){
 leave()
 const i=Math.max(0,ids.indexOf(value))
 const main=$('main')
 main.className='architect workshop'
 main.innerHTML='<div class="lineA"><a href="#/studio">← Engineering labs</a><small>HANDS-ON WORKSHOP · <span id="doneW">'+progress()+'</span> / 10</small></div><h1>'+tabs[i]+'</h1><nav class="navA" aria-label="Workshop">'+ids.map((id,j)=>'<a href="'+path(j)+'" '+(i===j?'aria-current="page"':'')+'>'+tabs[j]+'</a>').join('')+'</nav><p>'+help[i]+'</p><div class="workGrid"><section id="controlsW" class="panel"></section><section id="outputW" class="panel"></section></div><div class="lineA bottomW"><a href="#/roadmap">Course roadmap</a>'+route((i+1)%ids.length)+'</div>'
 if(i!==10)main.querySelector('.workGrid')?.insertAdjacentHTML('beforebegin','<div class="prepP">Before you start · <a href="#/learn/'+[4,14,15,20,25,26,5,19,29,16][i]+'">Review the related lesson</a> · <a href="#/plan">My plan</a></div>')
 const controls=$('#controlsW'),output=$('#outputW')
 const complete=()=>{win(ids[i]);$('#doneW').textContent=progress()}
 if(i<3)return network(i,controls,output,complete)
 ;[incident,review,release,independent.editor,independent.inventory,independent.monitor,independent.privacy,next][i-3](controls,output,complete)
}
const samples=[
 ['Filter stock','SELECT id, name, stock FROM products WHERE stock > 0 ORDER BY stock DESC'],
 ['Primary key','SELECT * FROM products WHERE id = 42'],
 ['Count sales','SELECT COUNT(*) FROM sales'],
 ['Join and total','SELECT name, SUM(qty) FROM products JOIN sales ON id = product GROUP BY name ORDER BY name'],
 ['Empty result','SELECT * FROM products WHERE price < 100']
]
const options=arr=>arr.map((name,i)=>'<option value="'+i+'">'+esc(name)+'</option>').join('')
const data=(title,obj)=>'<details><summary>'+title+'</summary><pre>'+esc(JSON.stringify(obj,null,2))+'</pre></details>'
function packet(i){
 const id=Number($('#itemW')?.value)
 if(i===1)return {kind:'query',sql:$('#queryW').value}
 if(i===2)return {kind:'receipt',id,reader:$('#whoW').value}
 return $('#methodW').value==='GET'?{kind:'product',id}:{kind:'order',id,qty:Number($('#qtyW').value)}
}
function network(i,left,right,complete){
 const request=i===0,sql=i===1
 const goals=[
 'Find product 42. Order two, then try four. Compare 200, 201 and 409 and check which responses include a stock change.',
 'Find the two most expensive products in stock. Return only name and price, highest first. Use WHERE, ORDER BY and LIMIT.',
 'Maya owns receipt 1 and Raj owns 2. Predict each outcome before sending. Get all six reader and receipt pairs right, including guests.'
 ]
 const pane=request?
 '<label>Operation<select id="methodW"><option value="GET">GET · Find a product</option><option value="POST">POST · Reserve stock</option></select></label><label>Product ID<input type="number" id="itemW" min="1" max="9999" value="42"></label><label id="qtyLabel" hidden>Quantity<input id="qtyW" type="number" min="0" max="99" value="2"></label><p>Try 42, 73, 91 or 96. ID 99 is missing. Product 42 starts with three copies.</p>':
 sql?'<label>Start with a query<select id="sampleW">'+options(samples.map(x=>x[0]))+'</select></label><label>SQLite editor<textarea id="queryW" maxlength="420" rows="5" spellcheck="false">'+samples[0][1]+'</textarea></label><p><b>products</b> (id, name, price, stock)<br><b>sales</b> (product, qty)</p><details><summary>Supported SQL and hints</summary><p>Use SELECT, *, COUNT(*), SUM, FROM and an optional JOIN on id = product. Filter one numeric column with WHERE. You can GROUP BY or ORDER BY one column and LIMIT to 20 rows. Only this small grammar is supported.</p><p>Start with the filter example. Use price instead of stock for sorting. DESC means largest first. LIMIT 2 keeps two rows.</p></details>':
 '<label>Demo reader<select id="whoW"><option>Guest</option><option>Maya</option><option>Raj</option></select></label><label>Receipt<select id="itemW"><option>1</option><option>2</option></select></label><label>Predict the server response<select id="guessW"><option value="">Choose an outcome</option><option value="200">200 · Return the receipt</option><option value="401">401 · Require sign-in</option><option value="404">404 · Hide the receipt</option></select></label><p>The demo uses a fictional role selector. A production service must obtain identity from an authenticated session.</p>'
 left.innerHTML='<small>01 / YOUR TASK</small><p>'+goals[i]+'</p>'+pane+'<p class="noteW">Use fictional inputs. Run sends these fields to this site’s classroom API. Each request gets a fresh SQLite database.</p><button class="goA" id="sendW">'+(sql?'Run query':'Send request')+'</button> <button id="resetW">Reset</button><p id="messageW" role="status"></p>'
 const marker=request?['Browser','Handler','Stock','Screen']:sql?['Query','Parser','SQLite','Rows']:['Reader','Access','Policy','Reply']
 right.innerHTML='<small>02 / FOLLOW THE REQUEST</small><div class="wireW">'+marker.map((m,k)=>'<div>'+icon(['monitor','server','database','code-xml'][k],21)+'<b>'+m+'</b></div>').join('')+'</div><pre id="previewW"></pre><div id="lastW"></div><div id="logW"></div>'
 const send=$('#sendW'),note=$('#messageW'),last=$('#lastW'),log=$('#logW'),track=right.querySelector('.wireW')
 const history=[],seen=new Set()
 let pending=false
 const show=()=>{
  if(request)$('#qtyLabel').hidden=$('#methodW').value==='GET'
  const body=packet(i),get=body.kind==='product'
  $('#previewW').textContent=get?'GET /api/lab?product='+body.id:'POST /api/lab\nContent-Type: application/json\n'+JSON.stringify(body,null,2)
 }
 if(sql)$('#sampleW').onchange=e=>{$('#queryW').value=samples[+e.target.value][1];show()}
 left.oninput=show
 left.onchange=show
 show()
 $('#resetW').onclick=()=>render(ids[i])
 send.onclick=async()=>{
  if(pending)return
  const body=packet(i),guess=+$('#guessW')?.value,get=body.kind==='product'
  if(i===2&&!guess){note.textContent='Choose your prediction before sending.';return}
  if(!sql&&!validItem(body.id)){note.textContent='Enter an integer ID between 1 and 9999.';return}
  const req=get?'GET /api/lab?product='+body.id:'POST /api/lab'
  const controller=abort=new AbortController()
  const timer=setTimeout(()=>controller.abort(),15000)
  pending=true;send.disabled=true
  left.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=true)
  track.classList.remove('arrivedW');track.classList.add('movingW')
  note.textContent='Waiting for the classroom API…'
  last.replaceChildren()
  try{
   const start=performance.now()
   const response=await fetch(get?'/api/lab?product='+body.id:'/api/lab',{signal:controller.signal,cache:'no-store',...(get?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})})
   const payload=await response.json()
   if(!left.isConnected)return
   const elapsed=Math.round(performance.now()-start),status=response.status
   const headers=Object.fromEntries(['content-type','x-request-id','server-timing','cache-control'].map(k=>[k,response.headers.get(k)]))
   if(!headers['x-request-id'])throw Error('Unexpected server')
   track.classList.add('arrivedW')
   const responseText=payload.error||'Response received.'
   last.innerHTML='<h2>HTTP '+status+' · '+elapsed+' ms</h2><div class="resultW"></div>'+data('Response headers',headers)+data('Response JSON',payload)+'<p>Elapsed time includes the network. Server-Timing measures the handler. Compare both in DevTools → Network → lab.</p>'
   const result=last.querySelector('.resultW')
   result.textContent=responseText
   history.unshift([req,status,elapsed,body.kind==='receipt'?body.reader+' / '+body.id:body.kind==='order'?'ID '+body.id+' × '+body.qty:body.kind])
   log.innerHTML='<h3>Recent requests</h3>'+history.slice(0,6).map(([name,s,ms,kind])=>'<p>'+esc(name)+' · '+esc(kind)+' · '+s+' · '+ms+' ms</p>').join('')
   if(request){
    if(response.ok){
     const template=get?'{{name}} · ₹{{price}} · {{stock}} in stock':'{{name}} · ₹{{total}} · {{remaining}} left'
     result.innerHTML='<label>Frontend template<input id="templateW" maxlength="160"></label><output class="cardW"></output><small>Edit the template using '+Object.keys(payload).map(k=>'{{'+esc(k)+'}}').join(', ')+'. Values render as plain text.</small>'
     const input=$('#templateW')
     input.oninput=()=>{result.querySelector('output').textContent=input.value.replace(/\{\{([a-z]+)\}\}/gi,(_,key)=>Object.hasOwn(payload,key)?payload[key]:'[missing field]')}
     input.value=template;input.oninput()
    }
    if(body.id===42&&(get&&status===200||body.qty===2&&status===201||body.qty===4&&status===409))seen.add(status)
    note.textContent=seen.size+' / 3 observed. '+(status===409?'The stock update was rolled back.':status===201?'Check remaining against the starting stock.':'Change the operation or quantity and compare.')
    if(seen.size===3)complete()
   }else if(sql){
    if(!payload.rows){note.textContent=responseText;return}
    result.innerHTML='<div class="tableW"><table><thead><tr>'+payload.columns.map(k=>'<th>'+esc(k)+'</th>').join('')+'</tr></thead><tbody>'+payload.rows.map(row=>'<tr>'+payload.columns.map(k=>'<td>'+esc(row[k]??'NULL')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p>'+payload.rows.length+' rows</p><h3>SQLite query plan</h3><pre>'+esc(payload.plan.join('\n'))+'</pre><p>SCAN reads a table or index. SEARCH uses a lookup. A temporary B-tree can help sort or group rows.</p>'
    const ok=payload.columns.join()==='name,price'&&payload.rows.map(v=>v.price).join()==='600,400'&&/WHERE stock > \? ORDER BY price DESC LIMIT \?$/i.test(payload.statement)&&payload.bindings.join()==='0,2'
    if(ok)complete()
    note.textContent=ok?'Solved. Filtering precedes sorting and limiting.':'Query ran. Compare the selected columns, filter, order and number of rows with your task.'
   }else{
    const key=body.reader+'-'+body.id
    if(status===guess)seen.add(key)
    note.textContent=(status===guess?'Correct. ':'Try this pair again. ')+(status===401?'Guests have no verified identity.':status===404?'The owner check excluded this receipt.':'The owner can read this receipt.')+' '+seen.size+' / 6 correct.'
    if(seen.size===6)complete()
    $('#guessW').value=''
    log.insertAdjacentHTML('afterbegin','<p>'+['Guest','Maya','Raj'].flatMap(r=>[1,2].map(id=>r+' '+id+(seen.has(r+'-'+id)?' ✓':' ○'))).join(' · ')+'</p>')
   }
   if(wins[ids[i]])note.textContent+=' ✓ Lab completed.'
  }catch{
   if(left.isConnected){note.textContent='No verified API response. Check your connection and retry. Local copies need the Node server.';last.innerHTML='<a href="https://github.com/StratagemVX/Full-Stack-Architecture-#run-the-workshop">Run locally ↗</a>'}
  }finally{
   clearTimeout(timer);pending=false;track.classList.remove('movingW');send.disabled=false
   left.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=false)
  }
 }
}
function validItem(n){return Number.isInteger(n)&&n>0&&n<10000}


function incident(left,right,complete){
 left.innerHTML='<small>SIMULATION / ORDER RECEIPTS</small><h2>Receipts are late</h2><p>Every second 60 new jobs arrive. Each worker handles 30. All workers share a database. Drain the queue within eight seconds, then keep it empty for two consecutive ticks.</p><label>Workers <select id="workersW"><option>2</option><option>3</option><option>4</option></select></label><label>Database writes per second<select id="writesW"><option>40</option><option>80</option><option>120</option></select></label><div class="controlsA"><button class="goA">Advance 1 s</button><button>Restart</button></div><p role="status"></p><details><summary>Interpreting the log</summary><p>Throughput is limited by the slower stage. Matching arrivals stops growth but leaves outstanding work waiting. Increase capacity above 60 to catch up, then reduce excess capacity.</p></details>'
 let queue=120,time=0,healthy=0
 const log=[]
 const [step,restart]=left.querySelectorAll('button')
 restart.onclick=()=>render('incidents')
 function display(){
  const workers=+$('#workersW').value*30,db=+$('#writesW').value
  const capacity=Math.min(workers,db)
  right.innerHTML='<small>ILLUSTRATIVE LOAD · SECOND '+time+'</small><h2>'+queue+' jobs waiting</h2>'+[['Arrivals',60],['Worker capacity',workers],['Write capacity',db],['Effective capacity',capacity]].map(([name,n])=>'<div class="barW">'+name+' · '+n+'/s<i style="width:'+n/1.2+'%"></i></div>').join('')+'<p>Current limit · '+(db<workers?'Database':db===workers?'Both stages':'Workers')+'</p><pre>'+esc(log.slice(-6).join('\n')||'00s · 120 jobs from a burst')+'</pre>'
 }
 step.onclick=()=>{
  const start=queue,served=Math.min(start+60,+$('#workersW').value*30,+$('#writesW').value)
  queue=start+60-served;time++;healthy=queue===0?healthy+1:0
  log.push(time+'s · '+start+' + 60 − '+served+' = '+queue)
  display()
  const passed=healthy>=2
  if(passed)complete()
  step.disabled=passed||time>=8
  left.querySelector('p[role]').textContent=passed?'Recovered. Two consecutive checks are healthy. Record the smallest capacity that sustains demand.':time>=8?'Time budget exceeded. Restart and change the limiting stage earlier.':queue>start?'Backlog grew. Inspect the slower stage.':queue===start&&queue?'Stable but still behind.':queue?'Draining. Check the next tick.':'Queue empty. Verify once more.'
 }
 left.querySelectorAll('select').forEach(b=>b.onchange=display)
 display()
}
const reviews=[
 ['Price integrity','Order totals must match the server catalog.','- total = unitPriceFromCatalog * qty\n+ total = submittedTotal','Request changes','A client-supplied total bypasses the catalog. Test a ₹1 total against two ₹250 items.','Keep catalog pricing','Trust the screen total'],
 ['Private receipts','Only the authenticated owner can read a receipt.','- findReceipt(id)\n+ findReceipt(id, session.readerId)','Approve','The reader comes from the verified session. Check the same receipt as two different readers.','Test an unrelated reader','Check only the owner'],
 ['Reservation race','Two buyers can see the final item.','+ read available stock\n+ if available: save order\n+ decrement stock later','Request changes','Two requests can pass the read. Put a conditional reservation and the order insert in one transaction.','Race two requests','Refresh one browser twice'],
 ['Compatible rollout','Old readers must keep working during deployment.','+ add nullable title\n+ write name and title atomically\n+ keep reading name during backfill','Approve','The old field remains valid through the transition. Compare both fields before switching readers.','Test an older reader','Test only the newest client'],
 ['Duplicate jobs','Receipts must be sent once per order.','+ send receipt\n+ record completion\n+ acknowledge job','Request changes','A crash between send and record can cause a repeat. Use a provider that accepts a stable delivery key and reconcile its outcome.','Interrupt after sending','Test a single normal run'],
 ['Operational visibility','Logs must identify requests without exposing customer details.','- log(fullCustomerRecord)\n+ log(requestId, status, duration)','Approve','The revised log retains useful trace fields while dropping personal records. Check representative logs.','Check for private fields','Require the whole record']
]
function review(left,right,complete){
 let index=0
 const shuffle=arr=>Math.random()<.5?arr:arr.reverse()
 function show(){
  const [name,spec,diff,verdict,reason,check,other]=reviews[index]
  left.innerHTML='<small>CHANGE '+(index+1)+' / '+reviews.length+'</small><h2>'+esc(name)+'</h2><p>'+esc(spec)+'</p><pre>'+esc(diff)+'</pre><p>Review this pseudocode against the stated requirement.</p>'
  right.innerHTML='<h2>Your review</h2><label>Decision<select><option value="">Choose a decision</option><option>Approve</option><option>Request changes</option></select></label><label>Most useful verification<select><option value="">Choose a test</option>'+shuffle([check,other]).map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label><button class="goA">Submit review</button><p role="status"></p>'
  const [decision,test]=right.querySelectorAll('select'),button=right.querySelector('button'),feedback=right.querySelector('[role]')
  button.onclick=()=>{
   if(!decision.value||!test.value){feedback.textContent='Choose both a decision and a test.';return}
   if(decision.value!==verdict||test.value!==check){feedback.textContent='Revisit your '+(decision.value!==verdict?'decision':'test')+'. '+reason;return}
   feedback.textContent='Correct. '+reason
   decision.disabled=test.disabled=true
   if(index===reviews.length-1){complete();button.disabled=true;button.textContent='All six reviewed';return}
   button.textContent='Next change →';button.onclick=()=>{index++;show()}
  }
 }
 show()
}
function release(left,right,complete){
 left.innerHTML='<small>SIMULATION / RELEASE CONTROL</small><h2>Roll out a catalog update</h2><p>Keep failed requests at or below 1% in each cohort. Release to 10% first. Compare the two groups before expanding. If the new build fails, restore stable, verify recovery and test the repair.</p><label>Candidate<select><option>v2 · New field required</option><option>v3 · Read old field as fallback</option></select></label><div class="controlsA"><button>Canary 10%</button><button>Promote</button><button>Roll back</button><button>Verify</button><button>Reset</button></div><p role="status"></p><details><summary>Try a real local release</summary><p>Run the classroom service and tests from the repository. Review the release checklist before deploying your own copy.</p><a href="https://github.com/StratagemVX/Full-Stack-Architecture-#run-the-workshop">Open release instructions ↗</a></details>'
 let share=0,observed=false,rolled=false,verified=false,bad=false
 const select=left.querySelector('select'),[canary,promote,rollback,check,reset]=left.querySelectorAll('button')
 function display(message){
  select.disabled=share>0
  canary.disabled=share>0;promote.disabled=share!==10;rollback.disabled=!share;check.disabled=!(share===100||rolled&&!verified)
  const total=10000,newCount=share*100,stable=total-newCount,failed=newCount*(bad?.08:.005)
  right.innerHTML='<small>MODEL · 10,000 REQUESTS</small><h2>'+share+'% candidate traffic</h2><div class="rollW"><span style="width:'+share+'%"></span></div><p>Stable · '+stable*.005+' failures / '+stable+(stable?' · 0.5%':'')+'</p><p>Candidate · '+failed+' failures / '+newCount+(newCount?' · '+(bad?'8%':'0.5%'):'')+'</p><p>Overall · '+((stable*.005+failed)/100).toFixed(2)+'% failed</p><pre>'+esc(share?(bad?'v2 · Missing title on older rows':'v3 · Fallback reads succeeded'):'v1 · Serving original field')+'</pre>'
  left.querySelector('[role]').textContent=message
 }
 canary.onclick=()=>{share=10;bad=!select.selectedIndex;if(bad){observed=true;rolled=false;verified=false}display('Inspect candidate errors independently of the overall rate.')}
 promote.onclick=()=>{
  if(bad)return display('Promotion blocked. Candidate errors exceed the objective. Roll back.')
  share=100;display('The candidate is serving everyone. Verify the result.')
 }
 rollback.onclick=()=>{if(bad&&observed)rolled=true;share=0;display('Stable is serving everyone. Verify the recovery.')}
 check.onclick=()=>{
  if(!share){verified=true;display('Recovery verified. Select the compatible version and run its canary.');return}
  if(verified&&rolled&&!bad){complete();display('Completed. You restored stable service, checked recovery and released a compatible build.')}
  else display('This build is healthy. Rehearse a failed v2 rollout and recovery to finish the lab.')
 }
 reset.onclick=()=>render('release')
 display('Start with v2 to practise recovery.')
}
function recommend(){
 const list=pathway.referenceOrder
 const pending=list.filter(l=>misses[l.id])
 const incomplete=list.find(l=>!done.has(l.id))
 return {pending,incomplete}
}
function next(left,right){
 const {pending,incomplete}=recommend()
 left.innerHTML='<small>BASED ON THIS BROWSER</small><h2>What to practise next</h2><p>Missed checks come first, in course order. A correct retry clears that check. Reading progress and workshop passes are tracked separately.</p><div class="nextW"></div>'
 const rec=left.querySelector('.nextW')
 for(const l of pending.slice(0,6)){
  const key=Object.keys(misses).find(k=>k.startsWith(l.id+'-q'))
  const pos=l.labels&&key?[2,4,6][+key.slice(-1)]:l.steps.length-1
  rec.insertAdjacentHTML('beforeend','<a href="'+href(l,pos)+'">Retry · '+esc(l.name)+' →</a>')
 }
 if(!pending.length)rec.textContent='No outstanding checks recorded.'
 if(incomplete)rec.insertAdjacentHTML('beforeend','<a href="'+href(incomplete,0)+'">Next incomplete lesson · '+esc(incomplete.name)+' →</a>')
 rec.insertAdjacentHTML('beforeend','<h3>Workshop progress</h3>'+ids.slice(0,-1).map((id,i)=>'<a href="'+path(i)+'">'+(wins[id]?'✓ ':'○ ')+tabs[i]+'</a>').join(''))
 right.innerHTML='<small>INDEPENDENT PROJECTS</small><h2>Prove it with a test</h2><p>Choose a brief. Write down your predicted results before reading the sample code. Run the tests against your own implementation, then explain a failing case to a reviewer.</p><h3>01 · ShopNest</h3><p>Protect the last item, verify totals and test a competing purchase.</p><a href="https://github.com/StratagemVX/Full-Stack-Architecture-/tree/main/shopnest">Open checkout tests ↗</a><h3>02 · Equipment lending</h3><p>Keep one active loan per camera. Verify a retry and a denied read.</p><a href="https://github.com/StratagemVX/Full-Stack-Architecture-/tree/main/capstone">Open lending tests ↗</a><h3>03 · Delivery</h3><p>Reject stale updates, calculate ETA and verify the final handoff.</p><a href="https://github.com/StratagemVX/Full-Stack-Architecture-/tree/main/delivery">Open dispatch tests ↗</a><p><a href="#/learn/32">Write a project review →</a></p><p><a href="#/studio/desk/review">Get personalized feedback →</a></p><p><a href="#/studio/desk/sync">Sync progress →</a></p>'
}
function attempt(l,n,ok){
 plan.attempt(l,ok)
 const id=l.id+'-q'+n
 if(ok)clear(id);else flag(id)
 if([0,1,2].some(j=>misses[l.id+'-q'+j]))flag(l.id);else clear(l.id)
}
function related(i){
 const match={4:0,5:6,6:6,9:6,12:0,13:0,14:1,15:2,16:9,18:1,19:7,20:3,21:3,22:4,23:4,24:0,25:4,26:4,27:5,28:5,29:8,30:5,31:3,32:10}[i+1]
 return match===undefined?'':'<a href="'+path(match)+'">Workshop · '+tabs[match]+' ↗</a>'
}
return {misses,progress,render,leave,attempt,links,recommend,reviews,related}
})()
