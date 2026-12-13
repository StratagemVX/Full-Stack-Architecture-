const independent=(()=>{
let stop=()=>{}
const labs=[
 {name:'ShopNest · Checkout',title:'Use the catalog price',guide:'Return quantity × catalog price. Reject a non-integer or non-positive quantity with "invalid" and an order above stock with "sold out". Ignore the price displayed by the client.',starter:'function solve(item) {\n  return item.qty * item.displayPrice\n}',hint:'Check Number.isInteger(item.qty) and the available stock before reading item.catalogPrice.',cases:[
 [{qty:2,stock:3,catalogPrice:250,displayPrice:250},500,'Two books at ₹250 each.'],
 [{qty:2,stock:2,catalogPrice:250,displayPrice:1},500,'Trust the catalog even when the displayed price differs.'],
 [{qty:4,stock:3,catalogPrice:250,displayPrice:250},'sold out','Check capacity before accepting an order.'],
 [{qty:0,stock:3,catalogPrice:250,displayPrice:250},'invalid','Zero is not a purchase.'],
 [{qty:1.5,stock:3,catalogPrice:250,displayPrice:250},'invalid','Only whole units can be ordered.']]},
 {name:'Library · Permissions',title:'Decide who can open a loan',guide:'Return a numeric HTTP status. A missing reader gets 401. Only the matching owner in the same campus gets 200. Others receive 404.',starter:'function solve(loan) {\n  return loan.reader ? 200 : 401\n}',hint:'After the sign-in check, compare both the owner and the campus. Both need to match.',cases:[
 [{reader:null,owner:5,campus:'A',loanCampus:'A'},401,'Check identity first.'],
 [{reader:5,owner:5,campus:'A',loanCampus:'A'},200,'An owner in the same campus can read.'],
 [{reader:7,owner:5,campus:'A',loanCampus:'A'},404,'A different student should not see this loan.'],
 [{reader:5,owner:5,campus:'B',loanCampus:'A'},404,'Reader numbers can repeat across campuses.']]},
 {name:'Delivery · GPS updates',title:'Keep the newest sample',guide:'Return the remaining distance in metres from the greatest sequence number. Ignore repeated sequence numbers after the first occurrence. Return null when there are no samples.',starter:'function solve(samples) {\n  return samples.at(-1)?.metres ?? null\n}',hint:'Scan the array once. Replace the best sample only when the next sequence is strictly greater.',cases:[
 [[{seq:1,metres:3000},{seq:3,metres:1200},{seq:2,metres:2000}],1200,'Network delivery can reorder positions.'],
 [[{seq:3,metres:1200},{seq:3,metres:1100}],1200,'An equal sequence is a duplicate.'],
 [[{seq:1,metres:0}],0,'Zero distance is a valid reading.'],
 [[],null,'No sample means the position is unknown.'],
 [[{seq:5,metres:250},{seq:6,metres:400}],400,'A detour can increase the distance.']]},
 {name:'Operations · Latency',title:'Calculate p95',guide:'Return the nearest-rank 95th percentile of the durations. Sort numbers from small to large, take the ceiling of 0.95 × the count and convert the rank to a zero-based index. Return null for an empty list.',starter:'function solve(times) {\n  return Math.max(...times)\n}',hint:'Use a numeric comparator. Rank 19 is at index 18.',cases:[
 [[...Array(18).fill(80),240,900],240,'The maximum is observation 20, beyond p95.'],
 [[900,240,...Array(18).fill(80)],240,'Measure the sorted list.'],
 [[4,10,2],10,'Numeric sorting puts 10 after 4.'],
 [[],null,'No measurements means no percentile.']]},
 {name:'Free practice',title:'Build your own example',guide:'Define solve(input) in JavaScript. Give it a JSON input. Use {{result}} in the HTML below to show the value. No tests are required here.',starter:'function solve(input) {\n  return input.price * input.units\n}',hint:'Try changing the quantity or adding a delivery fee.',cases:[[{price:250,units:2}]]}
]
const emptyMarkup='<article>\n  <small>Result</small>\n  <h2>{{result}}</h2>\n</article>'
const emptyStyle='article { padding: 16px; border-radius: 12px; background: #dcebc9; color: #20221e; font: 16px monospace; }\nh2 { margin: 8px 0; }'
let drafts=read('editor',{}),inventoryRows=read('inventory',[[42,3],[73,2],[91,0]])
function execute(source,inputs){
 return new Promise(resolve=>{
  const frame=document.createElement('iframe')
  frame.setAttribute('sandbox','allow-scripts')
  frame.setAttribute('title','Isolated JavaScript runner')
  frame.hidden=true
  let sent=false
  const finish=payload=>{
   clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();resolve(payload)
  }
  const receive=e=>{
   if(e.source!==frame.contentWindow||e.origin!=='null')return
   if(e.data?.ready&&!sent){sent=true;frame.contentWindow.postMessage({source,inputs},'*');return}
   if(sent)finish(e.data)
  }
  const timer=setTimeout(()=>finish({error:'No response from the runner. Check browser permissions or try a shorter program.'}),6000)
  stop=()=>finish({error:'Stopped.'})
  window.addEventListener('message',receive)
  frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"><script src="runner.js"></script>`
  document.body.append(frame)
 })
}
function cleanCard(html,result){
 const template=document.createElement('template')
 template.innerHTML=html
 const clean=document.createElement('div')
 const tags=new Set('ARTICLE DIV SECTION STRONG EM B I SPAN P SMALL H1 H2 H3 UL OL LI CODE PRE HR BR HEADER FOOTER MAIN LABEL BUTTON'.split(' '))
 function copy(nodes,to,depth){
  if(depth>18)return
  for(const n of nodes){
   if(n.nodeType===3)to.append(document.createTextNode(n.textContent.replaceAll('{{result}}',()=>result)))
   else if(tags.has(n.tagName)){
    const block=document.createElement(n.tagName.toLowerCase())
    block.className=n.className
    copy(n.childNodes,block,depth+1)
    to.append(block)
   }
  }
 }
 copy(template.content.childNodes,clean,0)
 return clean.innerHTML
}
function preview(target,html,css,result){
 target.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><style>body{overflow-wrap:anywhere;margin:8px}${css.replaceAll('<','')}</style>`+cleanCard(html,result)
}
function editor(left,right,complete){
 left.innerHTML='<small>BUILD / LOCAL JAVASCRIPT</small><label>Challenge<select id="taskI">'+labs.map((x,i)=>'<option value="'+i+'">'+esc(x.name)+'</option>').join('')+'</select></label><h2></h2><p id="specI"></p><label>JavaScript<textarea id="codeI" spellcheck="false" maxlength="8000" rows="8"></textarea></label><label>Example input · JSON<textarea id="jsonI" spellcheck="false" maxlength="1500" rows="3"></textarea></label><div class="controlsA"><button class="goA">Run and test</button><button>Stop</button><button>Reset starter</button></div><p role="status"></p><details><summary>Need a hint?</summary><p></p></details><p class="noteW">Only run code you understand. This worker has a two-second time limit. Code and drafts stay in your browser. Use small fictional examples.</p>'
 right.innerHTML='<small>OUTPUT / LIVE PREVIEW</small><iframe sandbox="" title="Result preview" class="previewI"></iframe><details><summary>Edit HTML and CSS</summary><p>Use headings, articles, lists, paragraphs and classes. The preview accepts text and layout elements only. Edit code above and run to change the result.</p><label>HTML<textarea id="htmlI" rows="5" maxlength="3000" spellcheck="false"></textarea></label><label>CSS<textarea id="styleI" rows="5" maxlength="3000" spellcheck="false"></textarea></label></details><h2>Test report</h2><div id="reportI"></div><button id="exportI">Download JavaScript</button>'
 const select=$('#taskI'),fields=[$('#codeI'),$('#jsonI'),$('#htmlI'),$('#styleI')],feedback=left.querySelector('[role]'),report=$('#reportI')
 const [run,cancel,reset]=left.querySelectorAll('button')
 let index=0,result='Run your function',lesson
 const draw=()=>preview(right.querySelector('iframe'),fields[2].value,fields[3].value,result)
 const saveDraft=()=>{drafts[index]=fields.map(x=>x.value);save('editor',drafts)}
 function load(){
  index=+select.value;lesson=labs[index];result='Run your function'
  left.querySelector('h2').textContent=lesson.title
  $('#specI').textContent=lesson.guide
  left.querySelector('details p').textContent=lesson.hint
  const values=drafts[index]||[lesson.starter,JSON.stringify(lesson.cases[0][0]),emptyMarkup,emptyStyle]
  fields.forEach((el,i)=>el.value=values[i])
  report.textContent=lesson.cases.length===1?'Free practice uses your input only.':'Run the starter to find its mistakes. Pass all four challenges to finish this lab.'
  cancel.disabled=true;feedback.textContent='';draw()
 }
 select.onchange=load
 fields.forEach((f,i)=>f.oninput=()=>{saveDraft();if(i>1)draw();else{result='Run again';draw();report.textContent='Changed since the last run.';feedback.textContent=''}})
 reset.onclick=()=>{if(confirm('Replace this challenge’s code, input and preview with the starter?')){delete drafts[index];save('editor',drafts);load()}}
 cancel.onclick=()=>stop()
 run.onclick=async()=>{
  let input
  try{input=JSON.parse(fields[1].value)}catch{feedback.textContent='Input must be valid JSON. Use double quotes for keys.';return}
  const cases=index===4?[]:lesson.cases
  run.disabled=select.disabled=reset.disabled=fields[0].disabled=fields[1].disabled=true;cancel.disabled=false
  feedback.textContent='Running…';report.replaceChildren()
  const payload=await execute(fields[0].value,[input,...cases.map(row=>row[0])])
  if(!left.isConnected)return
  run.disabled=select.disabled=reset.disabled=fields[0].disabled=fields[1].disabled=false;cancel.disabled=true
  if(!Array.isArray(payload?.results)||payload.results.length!==cases.length+1){
   result=String(payload?.error||'No valid result. Return a JSON value.');draw();feedback.textContent=result;return
  }
  const [custom,...responses]=payload.results
  result=String(custom?.error||JSON.stringify(custom?.value));draw()
  let passed=0
  cases.forEach(([data,expected,hint],i)=>{
   const row=responses[i],ok=!row?.error&&row?.value===expected
   if(ok)passed++
   const box=document.createElement('div')
   box.className='checkI '+(ok?'yesI':'noI')
   box.textContent=(ok?'✓ Passed':'Retry')+' · '+(i+1)+'\nInput '+JSON.stringify(data)+'\nExpected '+JSON.stringify(expected)+' · received '+String(row?.error||JSON.stringify(row?.value))+(ok?'':'\n'+hint)
   report.append(box)
  })
  if(cases.length&&passed===cases.length){winTest(index);if(completedCount()===4)complete()}
  feedback.textContent=cases.length?passed+' / '+cases.length+' tests passed · '+completedCount()+' / 4 challenges passed.':custom?.error?'Check the error in the preview.':'Your example finished.'
 }
 $('#exportI').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([fields[0].value],{type:'text/javascript'}))
  a.download='practice-'+(index+1)+'.js';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 load()
}
const passed=read('checks',{})
function winTest(i){passed['code-'+i]=true;save('checks',passed)}
const completedCount=()=>[0,1,2,3].filter(i=>passed['code-'+i]).length


const samples=[
 ['Read all items','SELECT * FROM inventory;'],
 ['Reserve two units','UPDATE inventory SET stock = stock - 2 WHERE sku = 42;\nSELECT * FROM inventory WHERE sku = 42;'],
 ['Fail a transfer','UPDATE inventory SET stock = stock + 4 WHERE sku = 73;\nUPDATE inventory SET stock = stock - 4 WHERE sku = 42;'],
 ['Add a SKU','INSERT INTO inventory (sku, stock) VALUES (58, 4);'],
 ['Delete a SKU','DELETE FROM inventory WHERE sku = 58;']
]
function transactionTrace(log,before,reply){
 const writes=reply.log.filter(row=>row.sku!=null)
 if(!writes.length)return
 const start=new Map(before),end=new Map(reply.rows)
 const panel=document.createElement('div')
 panel.className='traceI'
 const title=document.createElement('h3')
 title.textContent=reply.failed?'Why the earlier writes disappeared':'How the stock changed'
 panel.append(title)
 const tracks=[]
 for(const id of new Set(writes.map(w=>w.sku))){
  const staged=writes.filter(w=>w.sku===id).map(w=>w.stock)
  const points=[start.get(id),...staged,end.get(id)]
  const max=Math.max(1,...points.map(n=>n||0))
  const track=document.createElement('div')
  const label=document.createElement('strong')
  label.textContent='SKU '+id
  track.append(label)
  points.forEach((amount,i)=>{
   const step=document.createElement('div')
   const text=i===0?'Before':i===points.length-1?(reply.failed?'After rollback':'Committed'):'Pending'
   step.textContent=text+' · '+(amount??'Absent')
   const bar=document.createElement('i')
   bar.style.width=(amount||0)*100/max+'%'
   step.append(bar)
   track.append(step)
   tracks.push(bar)
  })
  panel.append(track)
 }
 log.append(panel)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const play=()=>{
   for(const [i,bar] of tracks.entries()){
    bar.getAnimations().forEach(a=>a.cancel())
    bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:350,delay:Math.min(2200,i*220),fill:'backwards'})
   }
  }
  const replay=document.createElement('button')
  replay.textContent='Replay stock changes'
  replay.onclick=play
  panel.append(replay);play()
 }
}
function inventory(left,right,complete){
 left.innerHTML='<small>TRANSACTIONS / SQLITE</small><h2>Protect the last copy</h2><p>A SKU is an item number. Start with three copies of 42. Reserve two, then try the failed transfer. Check that both items keep their earlier counts. Finish by reading all items.</p><label>Example<select>'+samples.map(([name],k)=>'<option value="'+k+'">'+name+'</option>').join('')+'</select></label><label>SQL batch<textarea rows="7" maxlength="900" spellcheck="false"></textarea></label><div class="controlsA"><button class="goA">Run batch</button><button>Reset inventory</button></div><p role="status"></p><details><summary>What can I run?</summary><p>Use SELECT * FROM inventory, optionally with WHERE sku = 42. Follow the examples for INSERT, UPDATE and DELETE. A batch has up to ten statements. The database commits them together or rolls them all back. Each SKU is unique and stock must be between 0 and 9999. The table holds 20 items.</p></details><p class="noteW">Run sends your practice SQL and numeric inventory to the classroom API. The browser keeps the last committed rows when saving is enabled. Use fictional data only.</p>'
 right.innerHTML='<small>COMMITTED ROWS</small><div id="stockI"></div><h2>Transaction log</h2><div id="logI"></div>'
 const menu=left.querySelector('select'),sql=left.querySelector('textarea'),[run,reset]=left.querySelectorAll('button'),msg=left.querySelector('[role]'),log=$('#logI')
 const table=()=>{const max=Math.max(1,...inventoryRows.map(r=>r[1]));$('#stockI').innerHTML='<table><thead><tr><th>SKU</th><th>Stock</th></tr></thead><tbody>'+inventoryRows.map(([id,stock])=>'<tr><td>'+id+'</td><td>'+stock+'<i style="width:'+stock*100/max+'%"></i></td></tr>').join('')+'</tbody></table><p>'+inventoryRows.length+' / 20 items</p>'}
 const reserved=()=>inventoryRows.some(([id,qty])=>id===42&&qty===1)
 let state=reserved()?1:0
 menu.onchange=()=>{sql.value=samples[+menu.value][1]}
 menu.onchange();table()
 reset.onclick=()=>{
  if(!confirm('Replace your saved practice inventory with the three starter items?'))return
  inventoryRows=[[42,3],[73,2],[91,0]];save('inventory',inventoryRows);state=0
  log.replaceChildren();msg.textContent='Original counts restored.';table()
 }
 run.onclick=async()=>{
  const controller=new AbortController();stop=()=>controller.abort()
  const timeout=setTimeout(stop,15000)
  reset.disabled=run.disabled=menu.disabled=sql.disabled=true;msg.textContent='Executing…';log.replaceChildren()
  try{
   const res=await fetch('/api/lab',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({kind:'inventory',rows:inventoryRows,sql:sql.value})})
   const reply=await res.json()
   if(!left.isConnected)return
   if(!reply.transaction){msg.textContent=reply.error||'No transaction response.';return}
   const before=inventoryRows
   if(res.ok){
    const rows=validState('inventory',reply.rows,null)
    if(!rows)throw Error('Invalid inventory')
    inventoryRows=rows;save('inventory',inventoryRows);table()
    if(!reserved())state=0
    else if(state===2&&reply.log.some(e=>e.operation==='Read'&&e.rows.length===rows.length&&e.rows.some(x=>x.sku===42&&x.stock===1))&&JSON.stringify(before)===JSON.stringify(rows)){state=3;complete()}
    else if(state<1&&before.some(([id,n])=>id===42&&n===3))state=1
   }else if(state===1&&reply.failed===2&&reply.log[0]?.sku===73&&reply.error?.startsWith('Stock must')&&JSON.stringify(before)===JSON.stringify(reply.rows))state=2
   msg.textContent=reply.transaction+'. '+(reply.error?'Statement '+reply.failed+' · '+reply.error+' ':'')+['Reserve two units of SKU 42 from the initial stock.','Now run the failed transfer.','Verify the rollback with a read of all rows.','Verified. Both changes were rolled back.'][state]
   const heading=document.createElement('p')
   heading.textContent=res.ok?'Committed batch':'The attempted changes below were discarded.'
   log.append(heading)
   transactionTrace(log,before,reply)
   reply.log.forEach((e,i)=>{
    const p=document.createElement('pre')
    p.textContent=(i+1)+' · '+e.operation+'\n'+(e.rows?e.rows.map(r=>'SKU '+r.sku+' · '+r.stock+' units').join('\n')||'No matches':'SKU '+e.sku+(e.stock!=null?' · '+e.stock+' units':''))
    log.append(p)
   })
  }catch{msg.textContent='The service did not return a valid result. Your saved inventory is unchanged.'}
  finally{clearTimeout(timeout);reset.disabled=run.disabled=menu.disabled=sql.disabled=false}
 }
}
function metrics(samples){
 const sorted=samples.map(r=>r.time).sort((a,b)=>a-b)
 const percentile=p=>sorted[Math.ceil(p*sorted.length)-1]
 return {median:percentile(.5),p95:percentile(.95),errors:samples.filter(s=>s.status!==200).length}
}
function monitor(left,right,complete){
 left.innerHTML='<small>OBSERVABILITY / LIVE HTTP</small><h2>Trace a slow response</h2><p>Measure three successful requests and one missing item. Compare time in your browser with time inside the handler. A 404 means this lookup found no matching item. It does not prove an outage.</p><label>Probe<select><option value="42">Product 42 · existing</option><option value="99">Product 99 · missing</option></select></label><div class="controlsA"><button class="goA">Send one probe</button><button>Clear samples</button></div><p role="status"></p><details><summary>What does p95 mean?</summary><p>Sort the durations. Choose rank ceiling(0.95 × sample count). With four samples, p95 is the slowest. The timer includes connection, transit, processing and reading the body. A short sample cannot establish an uptime guarantee.</p></details>'
 right.innerHTML='<small>LAST 20 PROBES / THIS VISIT</small><h2>Browser duration</h2><div id="statsI"></div><div id="seriesI"></div><h3>Investigate</h3><p>Which evidence would help isolate server work?</p><div class="controlsA"><button>HTTP status alone</button><button>Trace ID and Server-Timing</button></div><p role="status"></p>'
 let samples=[]
 const [probe,clear]=left.querySelectorAll('button'),msg=left.querySelector('[role]'),answer=right.querySelector('[role]')
 function show(){
  const stats=metrics(samples)
  $('#statsI').textContent=samples.length?'p50 '+stats.median+' ms · p95 '+stats.p95+' ms · '+stats.errors+' non-200 responses':'Send the first request.'
  const max=Math.max(1,...samples.map(s=>s.time))
  $('#seriesI').innerHTML=[...samples].reverse().map(r=>'<details><summary>'+r.status+' · '+r.time+' ms<i style="width:'+100*r.time/max+'%"></i></summary><p>Request ID · '+esc(r.id)+'</p><p>Server-Timing · '+esc(r.timing)+'</p></details>').join('')
 }
 clear.onclick=()=>{samples=[];show();msg.textContent='';answer.textContent=''}
 probe.onclick=async()=>{
  const controller=new AbortController();stop=()=>controller.abort()
  const timeout=setTimeout(stop,12000)
  probe.disabled=clear.disabled=true;msg.textContent='Measuring…'
  const start=performance.now()
  try{
   const res=await fetch('/api/lab?product='+left.querySelector('select').value,{cache:'no-store',signal:controller.signal})
   await res.json()
   if(!left.isConnected)return
   if(!res.headers.get('x-request-id'))throw Error()
   samples=[...samples.slice(-19),{time:Math.round(performance.now()-start),id:res.headers.get('x-request-id'),status:res.status,timing:res.headers.get('server-timing')||'Unavailable'}]
   msg.textContent='HTTP '+res.status+' · '+samples.length+' samples. Expand a row for timing and ID.'
   show()
  }catch{msg.textContent='Probe failed. Check your connection. No measurement was added.'}
  finally{clearTimeout(timeout);probe.disabled=clear.disabled=false}
 }
 right.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  if(samples.filter(r=>r.status===200).length<3||!samples.some(r=>r.status===404)){answer.textContent='Collect three 200 responses and a 404 first.';return}
  if(!i){answer.textContent='Status describes an outcome. It does not measure elapsed time.';return}
  complete();answer.textContent='Correct. The timing header measures the handler. The ID links the request to its trace. Network and browser work contribute to the remaining time.'
 })
 show()
}
const policies=[
 ['Receipt access','Two campuses both have receipt 42. A verified reader asks for it.','Match receipt ID, verified campus and owner','Match receipt ID alone','The ID can repeat. Check both ownership and campus before returning a row.'],
 ['Customer privacy','A support engineer must follow one failed checkout.','Log request ID, status and duration','Log the entire customer profile','A correlation ID links the events without retaining unrelated private fields.'],
 ['Safe rendering','A profile label comes from a user. It must display as text.','Assign textContent','Insert as raw HTML','Text rendering preserves the label without asking the browser to interpret markup.'],
 ['Permissions','A background worker needs to send receipts.','Give only the worker permission to send mail','Give every service the same administrator role','Grant each process the smallest scope needed for its job. Verify a denied send from the web service.'],
 ['Sensitive configuration','A backend needs a private provider credential.','Load it from server-side secret storage','Bundle it in frontend settings','Client bundles are readable. Keep private credentials on the server and use fictional data in practice.']
]
function privacy(left,right,complete){
 let n=0
 function render(){
  const [title,caseText,good,bad,why]=policies[n]
  left.innerHTML='<small>DEFENSIVE REVIEW · '+(n+1)+' / '+policies.length+'</small><h2>'+esc(title)+'</h2><p>'+esc(caseText)+'</p><div class="controlsA"></div>'
  right.innerHTML='<small>RATIONALE</small><p role="status">Choose a control and explain which risk it addresses.</p>'
  for(const text of Math.random()<.5?[good,bad]:[bad,good]){
   const b=document.createElement('button');b.textContent=text
   b.onclick=()=>{
    right.querySelector('p').textContent=(text===good?'Correct. ':'Try again. ')+why
    if(text!==good)return
    left.querySelectorAll('button').forEach(el=>el.disabled=true)
    if(n===policies.length-1){complete();right.querySelector('p').textContent+=' All five checks passed.';return}
    const next=document.createElement('button');next.textContent='Next decision →';next.onclick=()=>{n++;render()};right.append(next)
   }
   left.querySelector('div').append(b)
  }
 }
 render()
}
return {cleanCard,preview,editor,inventory,monitor,privacy,labs,metrics,policies,execute,leave(){stop();stop=()=>{}}}
})()
