const projectLab=(()=>{
// Each fixture derives a new expected value from a controllable input.
const fixtures=[
 ['Units on hand',4,n=>'Two buyers each want '+(n-1)+' units. No partial orders. How many units remain?',n=>n-(n-1),'Only the first order fits. Recheck stock while holding the row lock.','Check stock in the browser before submitting'],
 ['Last accepted GPS sequence',17,n=>'Updates arrive in order '+n+', '+(n+2)+', '+(n+1)+'. Which sequence stays on the map?',n=>n+2,'Arrival time can differ from the time the position was recorded.','Replace the marker on every arrival'],
 ['Free drivers',3,n=>n+' drivers receive two simultaneous claims each. How many exclusive claims can succeed?',n=>n,'A claim must change the driver from free to assigned exactly once.','Let each client select from its cached free list'],
 ['Different message IDs',6,n=>'Send '+n+' messages, then replay the final two with the same IDs. How many rows?',n=>n,'An existing ID identifies a replay.','Deduplicate by matching message text'],
 ['Items tied on score',8,n=>n+' items tie. The first page contains three of them. How many should still be reachable?',n=>n-3,'Include an item ID in the cursor so the next page can finish the tie.','Use score alone as the cursor'],
 ['Bandwidth in megabits per second',4,n=>'A segment contains '+n*3+' megabits. At a steady '+n+' Mb/s, how many seconds to download?',n=>n*3/n,'Divide size by rate. Compare that time with the buffer left.','Increase quality when the buffer empties'],
 ['Server checkpoint',5,n=>'The server confirms lesson '+n+'. Two further lessons are only on this device. Which lesson is confirmed on another device?',n=>n,'Only acknowledged progress is shared.','Mark progress synced as soon as you send it'],
 ['Starting credits',500,n=>'An 80 credit transfer commits. The same key arrives twice more. What is the sender balance?',n=>n-80,'One transfer moves 80 once. Read the stored outcome for a retry.','Create a fresh key for each network retry'],
 ['Records in account',4,n=>'A session expired before loading '+n+' records. How many may this request return?',()=>0,'Check identity and access before returning any patient data.','Serve the previous session from a shared cache'],
 ['Required checks',6,n=>'Only '+(n-2)+' of '+n+' required checks passed. How many still need to pass?',n=>n-(n-2),'Every required check must pass on the commit being merged.','Reuse green checks from the previous revision'],
 ['File size in MB',20,n=>'Chunks are 4 MB each. Two are confirmed. How many chunks still need upload?',n=>Math.ceil(n/4)-2,'Round up the total and exclude verified chunks.','Skip any chunk with a matching filename'],
 ['Retrieved sources',5,n=>n+' sources returned. Two contradict the answer and one is unrelated. How many support it if all others agree?',n=>n-3,'Check each claim against relevant evidence and flag disagreement.','Cite the first result without reading it'],
 ['Class capacity',22,n=>n+' seats, '+(n-3)+' enrolled, six simultaneous requests. How many new seats can be claimed?',n=>n-(n-3),'Check capacity and claim a seat as one operation.','Count seats once before processing the batch'],
 ['Keys requested',8,n=>'Generate '+n+' different keys. Two are already in use. How many work on the first attempt?',n=>n-2,'A unique key constraint prevents overwriting existing links.','Replace the destination on a collision'],
 ['Hold duration in minutes',8,n=>'A hold starts at minute 12 and lasts '+n+' minutes. At which minute is it first invalid?',n=>12+n,'The end boundary belongs to the next available interval.','Use a permanent lock until the browser closes'],
 ['Published revision',12,n=>'The origin has revision '+n+' and the edge serves '+(n-3)+'. How many revisions behind is the edge?',n=>n-(n-3),'Publishing a version leaves older cached copies until expiry or invalidation.','Refresh only the editor preview'],
 ['Age in minutes',12,n=>'A reading is '+n+' minutes old. The limit is 5 minutes. How many minutes beyond the limit?',n=>n-5,'Compute age from sample time and make stale data visible.','Reset the sample timestamp on each refresh'],
 ['Document revision',8,n=>'Two edits start from v'+n+'. Both are merged as separate commits. Which version number results?',n=>n+2,'Transform the second edit using the first change before committing.','Overwrite with the last full document received'],
 ['Playlist length',10,n=>n+' tracks, two unavailable and one more removed. How many play?',n=>n-3,'Make availability visible and advance past unavailable items.','Keep replaying the blocked track'],
 ['Units in bin',28,n=>'One removal of 4 is scanned twice with one movement ID. How many units remain?',n=>n-4,'The repeated movement ID must have one inventory effect.','Treat every scan as a separate movement'],
 ['Visit length in minutes',25,n=>'A visit starts at minute 10 and lasts '+n+' minutes. When can the next one start without a gap?',n=>10+n,'Adjacent intervals share a boundary without overlapping.','Compare only appointment start times'],
 ['Receipt total in rupees',250,n=>'A scan reads ₹'+(n+10)+' but the verified receipt says ₹'+n+'. What amount should be approved?',n=>n,'Hold uncertain readings for review before posting the expense.','Post the extracted total before review'],
 ['Image jobs',12,n=>n+' jobs, three failed and one still running. How many thumbnails are ready?',n=>n-4,'Only completed outputs replace placeholders.','Show the generated URL as soon as work is queued'],
 ['Delivery IDs',16,n=>'All '+n+' deliveries succeed and four callbacks repeat. How many successes should be counted?',n=>n,'Callbacks describe an existing delivery.','Count every callback as a unique delivery'],
 ['Latest query number',9,n=>'Response '+n+' arrives before '+(n-1)+'. Which result set should remain on screen?',n=>n,'Associate each response with the latest search and drop older replies.','Render the last response received'],
 ['Wallet balance',900,n=>'A receipt for 150 credits is returned three times for one transfer. What is left?',n=>n-150,'A transfer receipt corresponds to a single ledger change.','Debit again when receipt delivery fails'],
 ['Arrival day',7,n=>'Stay from day '+n+' to the morning of day '+(n+3)+'. How many nights are needed?',n=>(n+3)-n,'Departure is excluded from the occupied nights.','Accept a cached room count as final'],
 ['Drafts',8,n=>n+' job drafts are ready. Three vacancies just closed. How many can still be submitted?',n=>n-3,'Check live vacancy status before committing the application.','Submit against the search index alone'],
 ['Messages sent',20,n=>n+' messages accepted, six awaiting delivery confirmation and two bounced. How many confirmed deliveries?',n=>n-8,'Provider acceptance and final delivery are separate events.','Record every accepted message as delivered'],
 ['Deadline in seconds',60,n=>'Server receives attempts at '+(n-2)+', '+n+' and '+(n+3)+' seconds. Only times strictly before '+n+' qualify. How many?',()=>1,'The server receipt time determines acceptance.','Trust the browser clock for the deadline'],
 ['Seat limit',20,n=>'Team A uses 12 of '+n+' seats. Team B uses 4. How many can A add?',n=>n-12,'Count members inside the correct tenant.','Use the organisation name supplied by the form'],
 ['Board version',11,n=>'Two moves both require version '+n+'. Only one can advance it. What is the resulting version?',n=>n+1,'A conditional update rejects a stale move.','Apply both moves to the same snapshot'],
 ['Last sequence',15,n=>'A device sends '+(n+1)+' followed by '+(n-1)+'. Which sequence is current?',n=>n+1,'Keep historical samples without rolling back the displayed reading.','Order device readings only by arrival time'],
 ['Expected hub',5,n=>'After hub '+n+' the next scan is hub '+(n+3)+'. How many intermediate scans are missing?',n=>(n+3)-n-1,'Preserve the scan gap and verify the handoff.','Invent intermediate scans to close the gap'],
 ['Sale in rupees',500,n=>'The sale is ₹'+n+'. A ₹50 fee and confirmed ₹80 refund apply. How many rupees remain?',n=>n-130,'Subtract both the fee and the refund before settling.','Pay before checking a pending refund'],
 ['Unassigned tickets',12,n=>'Two agents race to take the same ticket among '+n+'. How many tickets remain unassigned?',n=>n-1,'The owner can change from unassigned only once.','Update the ticket from both cached lists'],
 ['Distinct visits',82,n=>'Count '+n+' unique visits, then replay 10 of them. How many visits belong in this report?',n=>n,'Count distinct visits within the interval.','Add together all batch sizes']
]
let current
function challenge(project){
 const i=projects.indexOf(project),p=current=journeys[i],ops=p.steps.filter(s=>['Backend','Follow-up'].includes(s.group)),fail=p.steps.find(s=>s.cap==='Failure'),recover=p.steps.find(s=>s.cap==='Recover')
 const [label,initial,question,answer,why,wrong]=fixtures[i]
 const shuffle=a=>{for(let k=a.length-1;k;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
 const order=shuffle(ops.map((s,k)=>k))
 if(order.every((v,k)=>v===k))order.reverse()
 lab(esc(p.name),esc(p.goal),'<div class="projectExercise"></div><a class="backlink" href="#/projects/'+(i+1)+'">Review the walkthrough</a><a class="backlink" href="#/studio/scale/1">Model traffic growth</a>')
 const root=$('.projectExercise')
 let cursor=0,value=initial
 function animate(s){draw(s,'challenge',[['Operation',s.cap],['Service',p.actors.a[0]]])}
 function sequence(){
 root.innerHTML='<h2>1 · Rebuild the workflow</h2><p>Select operations in the order used in this walkthrough. Each correct choice plays its transfers.</p><ol>'+ops.slice(0,cursor).map(s=>'<li>'+esc(s.title)+'</li>').join('')+'</ol><div class="choices">'+order.filter(k=>k>=cursor).map(k=>'<button data-op="'+k+'">'+esc(ops[k].title)+'</button>').join('')+'</div><p role="status"></p>'
 if(cursor===ops.length)return scenario()
 root.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{
 if(+b.dataset.op!==cursor){root.querySelector('[role=status]').textContent='Too early for that step. First consider this dependency. '+ops[cursor].body;return}
 animate(ops[cursor++]);sequence()
 })
 }
 function scenario(){
 root.innerHTML='<h2>2 · Predict a new outcome</h2><label>'+esc(label)+' <select><option>'+initial+'</option><option>'+(initial+2)+'</option><option>'+(initial+5)+'</option></select></label><p class="problem"></p><form><label>Enter a number <input type="number" step="1" required></label><button>Check prediction</button></form><p role="status"></p>'
 const input=root.querySelector('input'),out=root.querySelector('[role=status]'),sel=root.querySelector('select')
 sel.onchange=()=>{value=+sel.value;root.querySelector('.problem').textContent=question(value);input.value='';out.textContent=''}
 sel.onchange()
 root.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 if(input.valueAsNumber!==answer(value)){out.textContent='Check again. '+why;return}
 animate(fail)
 root.innerHTML='<h2>3 · Recover safely</h2><p>'+answer(value)+' is correct. '+esc(why)+'</p><p>'+esc(fail.title)+' · '+esc(fail.body)+'</p><div class="choices">'+shuffle([fixes[i],wrong]).map(x=>'<button>'+esc(x)+'</button>').join('')+'</div><p role="status"></p>'
 root.querySelectorAll('button').forEach(b=>b.onclick=()=>{
 if(b.textContent!==fixes[i]){root.querySelector('[role=status]').textContent='That leaves a risk. '+recover.body;return}
 builds[i]='verified';save('builds',builds);animate(recover)
 root.innerHTML='<h2>Challenge complete</h2><p role="status">'+esc(recover.body)+'</p><h3>Now verify the repair</h3><p>'+esc(p.steps.find(s=>s.cap==='Test').body)+'</p><button>Try again</button>'
 root.querySelector('button').onclick=()=>challenge(project)
 })
 }
 }
 animate(p.steps.find(s=>s.cap==='Route'));sequence()
}
return {challenge,fixtures,get current(){return current}}
})()

function openProjectExperiment(i){
 const resume=!paused&&!reduce
 autoProject=false;tourSwitch();paused=true;replay(false)
 info(i?'Track courier C5':'Checkout · H42','<div class="trial"></div>')
 const root=$('.trial'),dialog=$('#info')
 dialog.onclose=()=>{if(resume&&$('.journey')){paused=false;replay(false)}dialog.onclose=null}
 if(i){
  root.innerHTML='<p>One route from kitchen to home, 3 km long. C5 travels at 12 km/h. Send position samples in any order and watch the estimated time left.</p><div class="deliveryLine"><small>Kitchen</small><i></i><small>Home</small></div><output role="status"></output><div class="buttons"></div><p>Each update has a sequence number. A delayed message must never move the courier back along the route.</p>'
  let current=0
  function receive(seq,dist,when){
   const accepted=seq>current
   if(accepted){
    current=seq
    root.querySelector('i').style.left=((3-dist)/3*100)+'%'
    root.querySelector('output').textContent=when+' · #'+seq+' · '+dist+' km left · '+(dist?'about '+Math.round(dist*60/12)+' min':'Arrived')
   }
   root.querySelector('p:last-child').textContent=accepted?'Accepted sample '+seq+'. Time left in minutes = distance ÷ 12 × 60.':'Ignored sample '+seq+'. The display already has sequence '+current+'.'
  }
  const gps=[[1,3,'12:00'],[3,1.2,'12:09'],[2,2,'12:05'],[4,0,'12:15']]
  gps.forEach(([seq,d,t],n)=>{
   const b=document.createElement('button')
   b.textContent=n?'Send #'+seq+' · '+t:'Reset'
   b.onclick=()=>{if(!n)current=0;receive(seq,d,t)}
   root.querySelector('.buttons').append(b)
  })
  receive(...gps[0]);return
 }
 root.innerHTML='<p>One pair of headphones remains. Each buyer wants one pair at ₹2,499. Test a competing order, a decline or a missing reply. No real money moves.</p><label>Payment outcome <select><option>Approved</option><option>Declined</option><option>Paid but reply lost</option></select></label><div class="stateGrid"></div><p role="status"></p><div class="buttons"><button>Reserve A</button><button>Reserve B</button><button>Pay</button><button>Retry same key</button><button>Check status</button><button>Reset</button></div>'
 const [a,b,pay,retry,check,reset]=root.querySelectorAll('button'),outcome=root.querySelector('select')
 let buyer='',state='Ready',charges=0
 function show(msg){
  root.querySelector('.stateGrid').innerHTML=[['Stock',buyer?0:1],['Order key',buyer?'H42-'+buyer:'—'],['Order status',state],['Provider total','₹'+charges*2499]].map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')
  root.querySelector('[role=status]').textContent=msg
  pay.disabled=state!=='Held';retry.disabled=check.disabled=!charges
  outcome.disabled=!!charges
 }
 function hold(id){
  if(buyer)return show(id===buyer?'Reused existing order H42-'+id+'. No new hold.':'409 · The other buyer already reserved H42. Stock stays at zero.')
  buyer=id;state='Held';show('The service reserves one unit and writes the pending order together.')
 }
 a.onclick=()=>hold('A');b.onclick=()=>hold('B')
 pay.onclick=()=>{
  if(outcome.selectedIndex===1){buyer='';state='Released';show('Payment declined. Release the held unit so another buyer can order.');return}
  charges=1;state=outcome.selectedIndex===2?'Unknown':'Confirmed'
  show(state==='Unknown'?'The provider charged once. Keep the hold and look up the original payment.':'One confirmed order. Replaying the key must leave the total unchanged.')
 }
 retry.onclick=()=>{state='Confirmed';show('The provider returns the stored receipt for the same key. No second charge.')}
 check.onclick=()=>{state='Confirmed';show('The provider confirms payment for H42-'+buyer+'. Mark that order paid once.')}
 reset.onclick=()=>{charges=0;buyer='';state='Ready';outcome.selectedIndex=0;show('Ready for another pair of buyers.')}
 show('Reserve for one buyer, then try the other.')
}

