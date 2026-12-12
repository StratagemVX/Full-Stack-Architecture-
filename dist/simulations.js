// Small state machines. A frame is a snapshot, so stepping back is deterministic.
const simulations=(()=>{
 const examples={}
 const add=(ids,label,options,compute)=>ids.split(' ').forEach(id=>examples[id]={label,options,compute})
 const frame=(note,data)=>({note,data})
 const series=(labels,rows)=>rows.map(([note,...values])=>frame(note,Object.fromEntries(labels.map((k,i)=>[k,values[i]]))))
 add('study-cpu-instructions study-javascript-engine','Second operand',[5,0,9],b=>series(['Register A','Register B','Output'],[
 ['Load 7 into A',7,'—','—'],['Load '+b+' into B',7,b,'—'],['Decode ADD. The input registers are read.',7,b,'7 + '+b],['Write the sum to the output register.',7,b,7+b]]))
 add('study-ram-and-storage study-file-systems study-processes','Before power off',['Discard edits','Save edits'],v=>series(['Saved file','RAM','Power'],[
 ['Open the document.','Book','Book','On'],['Edit the working copy.','Book','Books','On'],['Only a save changes durable data.',v?'Books':'Book','Books','On'],['Restart and reopen the stored version.',v?'Books':'Book',v?'Books':'Book','Restarted']]))
 add('study-threads study-concurrency','Scheduling',['Interleaved','Locked'],v=>series(['Worker A','Worker B','Counter'],[
 ['Both workers will add one.','Ready','Ready',5],['A reads the original value.','Read 5','Ready',5],[v?'A has the lock. B waits.':'B also reads 5 before A writes.','Read 5',v?'Waiting':'Read 5',5],['A writes its result.','Write 6',v?'Waiting':'Read 5',6],[v?'B now reads the updated value.':'B uses its earlier copy.','Done',v?'Read 6':'Read 5',6],[v?'Both increments survive.':'One increment was lost.','Done',v?'Write 7':'Write 6',v?7:6]]))
 add('study-event-loop study-promises study-async-and-await study-node-js-runtime','Promise settles',['During script','After timer'],v=>series(['Stack','Microtasks','Tasks','Output'],[
 ['Schedule a timer and attach a promise handler.','Script',v?'Empty':'P','Timer','—'],['Finish synchronous code.','Empty',v?'Empty':'P','Timer','Sync'],[v?'There is no queued microtask.':'Drain the microtask queue first.',v?'Timer':'P','Empty',v?'Empty':'Timer',v?'Sync → T':'Sync → P'],[v?'A later task resolves the promise.':'Select the timer task.',v?'Resolve':'Timer',v?'P':'Empty','Empty',v?'Sync → T':'Sync → P → T'],['All callbacks have completed.','Empty','Empty','Empty',v?'Sync → T → P':'Sync → P → T']]))
 add('transactions study-acid-properties study-database-testing study-constraints','First buyer',['Commit','Roll back'],v=>series(['Buyer A','Buyer B','Stock','Orders'],[
 ['Two buyers see one item.','Read 1','Read 1',1,0],['A takes the write lock.','Reserve','Waiting','1 committed',0],[v?'Rollback restores availability.':'Commit stock and order together.',v?'Aborted':'201', 'Waiting',v?1:0,v?0:1],[v?'B reserves the available unit.':'B’s conditional update matched zero rows. This is a normal database reply.',v?'Aborted':'201',v?'1 row':'0 rows',0,1],['Exactly one order exists.',v?'Aborted':'201',v?'201':'409',0,1]]))
 add('queues jobs study-backpressure study-pub-and-sub','Worker after write',['Acknowledges','Crashes'],v=>series(['Pending IDs','In flight','Acknowledged','Effects'],[
 ['Six receipts arrive.','1 2 3 4 5 6','—','—',0],['Claim two jobs.','3 4 5 6','1 2','—',0],['Both receipts are committed.','3 4 5 6','1 2','—',2],[v?'Worker 2 stopped before acknowledgement.':'Both workers confirm.','3 4 5 6',v?'2':'—',v?'1':'1 2',2],[v?'Retry ID 2. Its effect is already stored. Acknowledge it.':'No retry is needed.','3 4 5 6','—','1 2',2],['Drain the remaining jobs.','—','—','1 2 3 4 5 6',6]]))
 add('study-replication study-failover study-cap-theorem study-cqrs','Read from',['Replica','Primary'],v=>series(['Primary','Replica','Read result'],[
 ['Both stores agree.',7,7,'—'],['A write commits on the primary.',8,7,'—'],['Read before replication catches up.',8,7,v?8:7],['The replication log is applied.',8,8,v?8:7],['Read again.',8,8,8]]))
 add('retries study-network-latency study-circuit-breakers','Retry duration (ms)',[80,250,400],v=>series(['Phase','Spent (ms)','Remaining (ms)'],[
 ['Deadline is 500 ms.','Start',0,500],['First attempt times out.','Timeout',150,350],['Wait before trying again.','Backoff',250,250],['Start a safe read with at most 250 ms remaining.','Retry',250,250],[v<250?'Reply received before the deadline.':'Stop waiting at the deadline. Do not start a third attempt.',v<250?'Success':'Deadline',Math.min(500,250+v),Math.max(0,250-v)]]))
 add('study-load-testing-with-k6 study-stress-testing study-spike-testing study-endurance-testing study-capacity-planning study-load-balancing study-autoscaling','Capacity per second',[120,80,50],cap=>{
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
 add('study-saga-compensation study-transactional-outbox idempotency webhooks','Provider outcome',['Paid','Rejected','Lost reply'],v=>series(['Stock','Payment','Order','Receipts'],[
 ['Reserve using operation K7.',0,'Pending','Held',0],['Send one authorization.',0,['Paid','Rejected','Unknown'][v],'Held',0],[v===2?'Query K7 before attempting a second charge.':v?'Release the hold.':'Persist order and pending event.',v===1?1:0,v===1?'Rejected':'Paid',v===1?'Cancelled':'Confirmed',0],['Only a committed purchase generates a receipt.',v===1?1:0,v===1?'Rejected':'Paid',v===1?'Cancelled':'Confirmed',v===1?0:1],['A repeated event ID changes nothing.',v===1?1:0,v===1?'Rejected':'Paid',v===1?'Cancelled':'Confirmed',v===1?0:1]]))
 add('study-cache-stampede invalidation study-redis cdn','Concurrent misses',['Separate reads','One shared read'],v=>series(['Waiting','Origin calls','Cache'],[
 ['The previous entry expires.',0,0,'Expired'],['Five callers ask for the same key.',5,0,'Miss'],[v?'Share one in-flight lookup.':'Each caller queries the origin.',5,v?1:5,'Loading'],['One fresh value can serve the entire group.',0,v?1:5,'Fresh']]))
 add('study-opentelemetry tracing study-application-logs study-request-ids study-grafana study-percentiles','Slow dependency',['Database','Network'],v=>series(['Trace','Segment','Time','Total'],[
 ['Read the browser network waterfall for request T8.','T8','Connect',v?300:20,'—'],['Match the server log by request ID.','T8','Handler',20,'—'],['Inspect the child span.','T8','SQL',v?15:300,'—'],['Add sequential times only.','T8','Reply',10,v?345:350],[v?'Investigate connection setup first.':'Inspect the database query plan first.','T8',v?'Network':'SQL','300 ms',v?345:350]]))
 const special=['study-keyboard-focus','study-accessibility-testing','study-binary-and-bytes','study-css-grid','study-flexbox','study-box-model']
 const available=id=>examples[id]||special.includes(id)
 const button=id=>available(id)?'<button class="tryModel raised" data-sim="'+id+'">Try a simulation ↗</button>':''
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
