// Small state machines. A frame is a snapshot, so stepping back is deterministic.
const simulations=(()=>{
 const examples={}
 const add=(ids,label,options,compute)=>ids.split(' ').forEach(id=>examples[id]={label,options,compute})
 const frame=(note,data)=>({note,data})
 const series=(labels,rows)=>rows.map(([note,...values])=>frame(note,Object.fromEntries(labels.map((k,i)=>[k,values[i]]))))
 add('study-cpu-instructions','Second operand',[5,0,9],b=>series(['Register A','Register B','Output'],[
 ['Load 7 into A',7,'—','—'],['Load '+b+' into B',7,b,'—'],['Decode ADD. The input registers are read.',7,b,'7 + '+b],['Write the sum to the output register.',7,b,7+b]]))
 add('study-ram-and-storage study-file-systems','Before power off',['Discard edits','Save edits'],v=>series(['Saved file','RAM','Power'],[
 ['Open the document.','Book','Book','On'],['Edit the working copy.','Book','Books','On'],['Only a save changes durable data.',v?'Books':'Book','Books','On'],['Restart and reopen the stored version.',v?'Books':'Book',v?'Books':'Book','Restarted']]))
 add('study-threads study-concurrency','Scheduling',['Interleaved','Locked'],v=>series(['Worker A','Worker B','Counter'],[
 ['Both workers will add one.','Ready','Ready',5],['A reads the original value.','Read 5','Ready',5],[v?'A has the lock. B waits.':'B also reads 5 before A writes.','Read 5',v?'Waiting':'Read 5',5],['A writes its result.','Write 6',v?'Waiting':'Read 5',6],[v?'B now reads the updated value.':'B uses its earlier copy.','Done',v?'Read 6':'Read 5',6],[v?'Both increments survive.':'One increment was lost.','Done',v?'Write 7':'Write 6',v?7:6]]))
 add('study-event-loop study-promises study-async-and-await study-node-js-runtime','Promise settles',['During script','After timer'],v=>series(['Stack','Microtasks','Tasks','Output'],[
 ['Schedule a timer and attach a promise handler.','Script',v?'Empty':'P','Timer','—'],['Finish synchronous code.','Empty',v?'Empty':'P','Timer','Sync'],[v?'There is no queued microtask.':'Drain the microtask queue first.',v?'Timer':'P','Empty',v?'Empty':'Timer',v?'Sync → T':'Sync → P'],[v?'A later task resolves the promise.':'Select the timer task.',v?'Resolve':'Timer',v?'P':'Empty','Empty',v?'Sync → T':'Sync → P → T'],['All callbacks have completed.','Empty','Empty','Empty',v?'Sync → T → P':'Sync → P → T']]))
 add('transactions study-acid-properties study-database-testing study-constraints','First buyer',['Commit','Roll back'],v=>series(['Buyer A','Buyer B','Stock','Orders'],[
 ['Two buyers see one item.','Read 1','Read 1',1,0],['A takes the write lock.','Reserve','Waiting','1 committed',0],[v?'Rollback restores availability.':'Commit stock and order together.',v?'Aborted':'201', 'Waiting',v?1:0,v?0:1],[v?'B reserves the available unit.':'B’s conditional update matched zero rows. This is a normal database reply.',v?'Aborted':'201',v?'1 row':'0 rows',0,1],['Exactly one order exists.',v?'Aborted':'201',v?'201':'409',0,1]]))
 add('queues jobs','Worker after write',['Acknowledges','Crashes'],v=>series(['Pending IDs','In flight','Acknowledged','Effects'],[
 ['Six receipts arrive.','1 2 3 4 5 6','—','—',0],['Claim two jobs.','3 4 5 6','1 2','—',0],['Both receipts are committed.','3 4 5 6','1 2','—',2],[v?'Worker 2 stopped before acknowledgement.':'Both workers confirm.','3 4 5 6',v?'2':'—',v?'1':'1 2',2],[v?'Retry ID 2. Its effect is already stored. Acknowledge it.':'No retry is needed.','3 4 5 6','—','1 2',2],['Drain the remaining jobs.','—','—','1 2 3 4 5 6',6]]))
 add('study-replication study-cqrs','Read from',['Replica','Primary'],v=>series(['Primary','Replica','Read result'],[
 ['Both stores agree.',7,7,'—'],['A write commits on the primary.',8,7,'—'],['Read before replication catches up.',8,7,v?8:7],['The replication log is applied.',8,8,v?8:7],['Read again.',8,8,8]]))
 add('retries study-network-latency','Retry duration (ms)',[80,250,400],v=>series(['Phase','Spent (ms)','Remaining (ms)'],[
 ['Deadline is 500 ms.','Start',0,500],['First attempt times out.','Timeout',150,350],['Wait before trying again.','Backoff',250,250],['Start a safe read with at most 250 ms remaining.','Retry',250,250],[v<250?'Reply received before the deadline.':'Stop waiting at the deadline. Do not start a third attempt.',v<250?'Success':'Deadline',Math.min(500,250+v),Math.max(0,250-v)]]))
 add('study-load-testing-with-k6 study-stress-testing study-spike-testing study-capacity-planning study-load-balancing','Capacity per second',[120,80,50],cap=>{
  let backlog=0
  return [50,100,160,100,40,20].map((n,i)=>{
   const served=Math.min(cap,backlog+n);backlog+=n-served
   return frame('Second '+(i+1)+' · Estimated queue wait assumes no new arrivals and uniform work.',{'Arrivals':n,'Served':served,'Backlog':backlog,'Wait':Math.round(1000*backlog/cap)+' ms'})
  })
 })
 add('study-disaster-recovery study-backup-and-recovery study-incident-response','Restore source',['Hourly backup','Backup + log'],v=>series(['Clock','Restored rows','Missing rows'],[
 ['Backup completes.','10:00',100,0],['Twenty new records arrive.','10:35','—','—'],['Service goes offline.','10:40','—','—'],['Restore the 10:00 backup in isolation.','10:55',100,20],[v?'Replay through 10:35 and verify all identifiers.':'Check the missing range and report the gap.','11:00',v?120:100,v?0:20],['20 minutes elapsed to restore. The data gap depends on the source.','11:00',v?120:100,v?0:20]]))
 add('study-schema-rollback study-migrations study-blue-green-releases rollout ci','Release',['Compatible','Drop old field early'],v=>series(['Schema','Old reader','New reader','Action'],[
 ['Start with the deployed version.','name','OK','—','Baseline'],['Add a nullable title. Write both.','name + title','OK','Fallback','Expand'],['Copy old values and verify counts.','name + title','OK','OK','Backfill'],[v?'An old client still needs name. Halt rollout.':'Shift traffic while keeping rollback possible.',v?'title':'name + title',v?'Broken':'OK','OK',v?'Stop':'Canary'],[v?'Restore the column and data before rolling back the app.':'After old clients retire and the rollback window closes, remove name.',v?'name + title':'title',v?'Restored':'Retired','OK',v?'Verify':'Contract']]))
 add('study-saga-compensation idempotency webhooks','Provider outcome',['Paid','Rejected','Lost reply'],v=>series(['Stock','Payment','Order','Receipts'],[
 ['Reserve using operation K7.',0,'Pending','Held',0],['Send one authorization.',0,['Paid','Rejected','Unknown'][v],'Held',0],[v===2?'Query K7 before attempting a second charge.':v?'Release the hold.':'Persist order and pending event.',v===1?1:0,v===1?'Rejected':'Paid',v===1?'Cancelled':'Confirmed',0],['Only a committed purchase generates a receipt.',v===1?1:0,v===1?'Rejected':'Paid',v===1?'Cancelled':'Confirmed',v===1?0:1],['A repeated event ID changes nothing.',v===1?1:0,v===1?'Rejected':'Paid',v===1?'Cancelled':'Confirmed',v===1?0:1]]))
 add('study-cache-stampede invalidation study-redis cdn','Concurrent misses',['Separate reads','One shared read'],v=>series(['Waiting','Origin calls','Cache'],[
 ['The previous entry expires.',0,0,'Expired'],['Five callers ask for the same key.',5,0,'Miss'],[v?'Share one in-flight lookup.':'Each caller queries the origin.',5,v?1:5,'Loading'],['One fresh value can serve the entire group.',0,v?1:5,'Fresh']]))
 add('study-opentelemetry tracing study-application-logs study-request-ids study-grafana','Slow dependency',['Database','Network'],v=>series(['Trace','Segment','Time','Total'],[
 ['Read the browser network waterfall for request T8.','T8','Connect',v?300:20,'—'],['Match the server log by request ID.','T8','Handler',20,'—'],['Inspect the child span.','T8','SQL',v?15:300,'—'],['Add sequential times only.','T8','Reply',10,v?345:350],[v?'Investigate connection setup first.':'Inspect the database query plan first.','T8',v?'Network':'SQL','300 ms',v?345:350]]))
 add('study-javascript-engine','Grouping',['Normal precedence','Add first'],v=>series(['Expression','Next operation'],[
  ['Read the expression.',v?'(2 + 3) × 4':'2 + 3 × 4',v?'Add':'Multiply'],
  [v?'Parentheses force addition first.':'Multiplication binds more tightly.',v?'5 × 4':'2 + 12',v?'Multiply':'Add'],
  ['Evaluate the remaining operation.',v?20:14,'Done']]))
 add('study-processes','Program exit',['Close editor A','Close editor B'],v=>series(['Process A','Process B'],[
  ['Open two independent editor processes.','ID 71','ID 82'],['Each writes its private workspace.','Blue','Gold'],
  ['Closing one process releases only its own private pages.',v?'Blue':'Closed',v?'Closed':'Gold']]))
 add('study-call-stack','Return behavior',['Normal return','Error caught in main'],v=>series(['Bottom','Middle','Top'],[
  ['Enter the program.','main','–','–'],['Call load.','main','load','–'],['Call parse.','main','load','parse'],
  [v?'An exception leaves parse.':'Return the parsed value to load.','main','load','–'],
  [v?'Unwind load. The handler in main runs.':'Load finishes. Control returns to main.',v?'main · catch':'main · resume','–','–']]))
 add('study-pub-and-sub','Second subscription',['Online','Paused'],v=>series(['Message','Email','Shipping'],[
  ['Create two durable subscriptions.','–','Waiting','Waiting'],['Publish one order event.','E7','Queued E7','Queued E7'],
  ['Email acknowledgement advances only that subscription.','E7','Done',v?'Pending E7':'Processing E7'],[v?'Shipping reconnects and handles the retained event.':'Shipping finishes independently.','E7','Done','Done']]))
 add('study-backpressure','Producer policy',['Unbounded','Stop admitting at 60 waiting'],v=>{
  let waiting=0,held=0
  return [120,120,120,60,0].map((n,i)=>{
   const served=Math.min(90,n+waiting)
   const pending=n+waiting-served,excess=v?Math.max(0,pending-60):0
   waiting=pending-excess;held+=excess
   return frame('Second '+(i+1)+'. Unaccepted jobs stay upstream until a later retry.',{Arrivals:n,Completed:served,Waiting:waiting,'Held upstream':held})
  })
 })
 add('study-cap-theorem','During a network split',['Require an up-to-date read','Allow a stale read'],v=>series(['Node A','Node B','Response at B'],[
  ['Both copies agree.',7,7,'7'],['A and B lose contact. A accepts a write.',8,7,'–'],
  [v?'B replies locally. The client can receive an old value.':'B cannot confirm freshness and refuses this read.',8,7,v?'7 · stale':'Unavailable'],
  ['After reconnection B catches up.',8,8,'8']]))
 add('study-failover','Replica status',['Caught up','Missing one write'],v=>series(['Old writer','Replica','Writes'],[
  ['The primary stops responding.','Unknown',v?'v7':'v8','Paused'],['Fence the old writer so it cannot accept changes.','Blocked',v?'v7':'v8','Paused'],
  [v?'Restore the missing write from the log before promotion.':'Verify the committed position.','Blocked','v8','Paused'],['Only the new primary accepts writes.','Blocked','Writer','Enabled']]))
 add('study-circuit-breakers','Recovery probe',['Succeeds','Fails'],v=>series(['State','Failures','Request'],[
  ['Start with a threshold of two failures.','Closed',0,'Allowed'],['First timeout.','Closed',1,'Timed out'],['The second failure trips the breaker.','Open',2,'Timed out'],
  ['During the cooldown, no call goes downstream.','Open',2,'Rejected locally'],['After the cooldown, allow one request.','Half-open',2,'Probe'],
  [v?'The dependency is still unhealthy. Restart cooldown.':'A healthy probe restores traffic.',v?'Open':'Closed',v?3:0,v?'Failed':'Succeeded']]))
 add('study-endurance-testing','Retained memory per hour in MB',[0,20,50],n=>[0,1,2,3,4].map(h=>frame('Hour '+h+'. Compare repeated observations under constant demand.',{'Requests/s':100,'Memory in MB':80+h*n,'Growth in MB':h*n})))
 add('study-autoscaling','Startup delay in intervals',[1,2,3],delay=>[0,1,2,3,4].map(t=>{
  const ready=t>=delay?4:2
  return frame(t===0?'Demand jumps to 300/s. Request two additional instances.':ready===4?'New instances are ready.':'Starting instances cannot serve traffic yet.',{Desired:4,Ready:ready,'Capacity/s':ready*80,'Unserved/s':Math.max(0,300-ready*80)})
 }))
 add('study-transactional-outbox','Interruption',['Before commit','After commit','After publication'],v=>series(['Order','Pending event','Applied effects'],[
  ['Begin one database transaction.','Draft','Draft',0],[v?'Both records commit atomically.':'The transaction aborts.',''+(v?'Saved':'Absent'),v?'E7':'None',0],
  [v===2?'The relay publishes and stops before recording success.':'The relay has not published yet.',v?'Saved':'Absent',v?'E7':'None',v===2?1:0],
  [v===2?'The consumer recognizes E7 on redelivery.':v?'The restarted relay reads E7 and publishes.':'No event exists to send.',v?'Saved':'Absent','None',v?1:0]]))
 add('study-percentiles','Slowest response in ms',[400,900,2000],max=>series(['Samples','Rank','Latency'],[
  ['Sort 18 responses at 80 ms, one at 240 ms and one at '+max+' ms.',20,'–','–'],
  ['Nearest rank p50 is ceiling of 0.5 × 20.',20,10,'80 ms'],['Nearest rank p95 selects observation 19.',20,19,'240 ms'],['The maximum can change without moving p95.',20,20,max+' ms']]))
 add('study-event-sourcing','Replay through event',[1,2,3],n=>{
  let balance=0
  return [0,10,15,-4].slice(0,n+1).map((delta,i)=>frame(i===0?'Initial balance.':'Apply event '+i+' in order. Earlier entries remain in the log.',{Before:balance,Change:delta,After:balance+=delta}))
 })

 const special=['study-keyboard-focus','study-accessibility-testing','study-binary-and-bytes','study-css-grid','study-flexbox','study-box-model']
 const available=id=>examples[id]||special.includes(id)
 const button=id=>available(id)?'<button class="tryModel raised" data-sim="'+id+'">Try a simulation ↗</button>':id?.startsWith('study-')?'<button class="tryModel raised" data-sim="'+id+'">Explore example ↗</button>':''
 function open(id){
  const lesson=lessons.find(l=>l.id===id)
  if(!lesson)return
  const dialog=$('#info')
  const wasRunning=!!$('.board')&&!paused&&!reduce
  if(wasRunning){paused=true;replay(false)}
  info(lesson.name,'<div class="trial"></div>')
  const root=$('.trial')
  let timer=null,frameIndex=0
  dialog.onclose=()=>{clearInterval(timer);dialog.onclose=null;if(wasRunning&&$('.board')){paused=false;replay(false)}}
  if(lesson.visual)assessments.help(lesson)
  if(!available(id)&&lesson.visual)return exploreExample(lesson,root)
  if(special.includes(id)){
   if(id==='study-keyboard-focus'||id==='study-accessibility-testing'){
    root.innerHTML='<p>Press Tab to reach Open, then Enter. Focus moves to Close. Press Escape and check that focus returns to Open.</p><button>Open practice dialog</button><output></output><dialog aria-label="Practice"><p>Keyboard focus is inside the dialog.</p><button autofocus>Close</button></dialog>'
    const nested=root.querySelector('dialog'),trigger=root.querySelector('button')
    trigger.onclick=()=>{trigger.focus();nested.showModal()}
    nested.querySelector('button').onclick=()=>nested.close()
    nested.onclose=()=>root.querySelector('output').textContent=document.activeElement===trigger?'Focus restored ✓':'Try focusing Open first.'
    return
   }
   if(id==='study-binary-and-bytes'){
    root.innerHTML='<p>Switch a bit on or off. Each bit contributes its place value only when on.</p><div class="bitsTrial">'+[128,64,32,16,8,4,2,1].map(n=>'<button aria-pressed="false" value="'+n+'">'+n+'</button>').join('')+'</div><output>00000000 = 0</output>'
    root.onclick=e=>{if(!e.target.matches('button'))return
     e.target.setAttribute('aria-pressed',String(e.target.getAttribute('aria-pressed')!=='true'))
     const bits=[...root.querySelectorAll('button')].map(b=>Number(b.getAttribute('aria-pressed')==='true')).join('')
     root.querySelector('output').textContent=bits+' = '+parseInt(bits,2)}
    return
   }
   const grid=id==='study-css-grid',box=id==='study-box-model'
   root.innerHTML='<label>Width in CSS pixels <input type="range" min="120" max="360" step="10" value="'+(box?120:grid?320:300)+'"></label><div class="sampleLayout"><div></div></div><output></output>'
   const range=root.querySelector('input'),strip=root.querySelector('.sampleLayout div')
   range.oninput=()=>{
    const n=+range.value,count=box?1:grid?3:2,px=(n-(grid||box?20:0))/count
    strip.style.cssText='width:'+n+'px;display:grid;grid-template-columns:repeat('+count+',1fr);gap:'+(grid?10:0)+'px;padding:0 '+(box?10:0)+'px'
    strip.innerHTML=Array.from({length:count},(_,i)=>'<span>'+(i+1)+'</span>').join('')
    root.querySelector('output').textContent=n+'px total · '+count+' × '+Number(px.toFixed(2))+'px'+(box?' + padding':grid?' + two 10px gaps':'')
   };range.oninput();return
  }
  const {label,options,compute}=examples[id]
  root.innerHTML='<label>'+esc(label)+' <select>'+options.map((o,i)=>'<option value="'+i+'">'+esc(o)+'</option>').join('')+'</select></label><div class="stateGrid"></div><p role="status"></p><div class="buttons"><button>Back</button><button>Play</button><button>Next</button><button>Reset</button></div>'
  let frames,prior
  const [back,play,next,reset]=root.querySelectorAll('button'),selector=root.querySelector('select')
  function pause(){clearInterval(timer);timer=null;play.textContent=frameIndex===frames.length-1?'Replay':'Play'}
  function show(k){
   frameIndex=k
   const {note,data}=frames[k]
   root.querySelector('.stateGrid').innerHTML=Object.entries(data).map(([name,value])=>'<div class="'+(prior&&prior[name]!==value?'updated':'')+'"><small>'+esc(name)+'</small><b>'+esc(value)+'</b></div>').join('')
   prior=data
   root.querySelector('p').textContent=(k+1)+' / '+frames.length+' · '+note
   back.disabled=k===0;next.disabled=k===frames.length-1
   if(next.disabled||!timer)pause()
  }
  reset.onclick=selector.onchange=()=>{frames=compute(typeof options[0]==='number'?options[+selector.value]:+selector.value);pause();prior=null;show(0)}
  back.onclick=()=>{pause();show(frameIndex-1)}
  next.onclick=()=>{pause();show(frameIndex+1)}
  play.onclick=()=>{if(timer)return pause();if(next.disabled)show(0);play.textContent='Pause';timer=setInterval(()=>show(frameIndex+1),1900)}
  selector.onchange()
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-sim]');if(b)open(b.dataset.sim)})
 return {examples,special,available,button,open}
})()

// Manual, inspectable states for the worked examples without a parameterized simulator.
function exploreExample(lesson,root){
 const {mode,values}=lesson.visual
 const [start,ask,...ends]=values
 root.classList.add('modelWalk')
 root.innerHTML='<b>'+esc(lesson.input)+'</b><div class="trackW"></div><div class="buttons"></div><output role="status"></output><details><summary>Why this happens</summary><p>'+esc(lesson.why)+'</p><p>'+esc(lesson.variation)+'</p></details>'
 const track=root.querySelector('.trackW'),actions=root.querySelector('.buttons'),out=root.querySelector('output')
 const option=(name,action)=>{
  const button=document.createElement('button')
  button.type='button';button.textContent=name;button.onclick=action;actions.append(button);return button
 }
 const line=(label,current=false,future=false)=>'<div class="'+(current?'activeW':future?'futureW':'')+'">'+esc(label)+'</div>'
 const select=i=>[...actions.querySelectorAll('button')].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 if(mode==='gate'){
  const choose=i=>{
   select(i)
   track.innerHTML=line(start)+line(ask,true)
   out.textContent=i<0?'Choose a condition to follow its outcome.':ends[i]
  }
  option('Condition met',()=>choose(0));option('Condition unmet',()=>choose(1));choose(-1)
  return
 }
 if(mode==='split'||mode==='duel'||mode==='stack'&&lesson.id!=='study-call-stack'){
  const choose=i=>{
   select(i)
   track.innerHTML=values.map((v,k)=>line(v,k===i+1)).join('')
   out.textContent=start+' → '+values[i+1]
  }
  values.slice(1).forEach((v,k)=>option((mode==='stack'?'Part ':'Branch ')+(k+1),()=>choose(k)))
  choose(0);return
 }
 if(['bars','box','time'].includes(mode)){
  const nums=values.map(v=>Number(v.split(':').at(-1)))
  const peak=Math.max(...nums,1)
  const show=i=>{
   select(i)
   track.innerHTML=values.map((v,k)=>'<div class="barW '+(i===k?'activeW':'')+'">'+esc(v)+'<i style="width:'+nums[k]*100/peak+'%"></i></div>').join('')
   const total=nums.slice(0,i+1).reduce((n,value)=>n+value,0)
   out.textContent=values[i]+' · '+(mode==='bars'?'Difference from first value = '+(nums[i]-nums[0]):'Running total = '+total)
  }
  values.forEach((v,i)=>option(v.split(':')[0],()=>show(i)))
  show(0);return
 }
 let frames=values.map((value,i)=>[value,values.slice(0,i+1)])
 if(mode==='loss'){
  frames=[['Send packet 1',['Received 1']],['Packet 2 is lost',['Received 1','Gap at 2']],['Packet 3 arrives',['Received 1','Gap at 2','Received 3']]]
 }
 let n=0
 function update(k){
  n=k
  const [caption,parts]=frames[k]
  track.innerHTML=parts.map((v,j)=>line(v,j===parts.length-1)).join('')||line('Empty stack')
  out.textContent=(k+1)+' / '+frames.length+' · '+caption
  prev.disabled=k===0;next.disabled=k===frames.length-1
 }
 const prev=option('Back',()=>update(n-1)),next=option('Next',()=>update(n+1))
 option('Restart',()=>update(0));update(0)
}

