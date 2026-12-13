// Advanced practice builds on the existing project workspace and live classroom.
const industry=(()=>{
const groups=[
 ['release','Cloud release','Choose a platform, test a rollout and recover a failed release.'],
 ['health','Service health','Set a reliability target and measure how much failure the service can afford.'],
 ['incident','On call','Reproduce 15 incidents. Compare evidence, test repairs and write a report.'],
 ['systems','Distributed systems','Follow an order across queues, replicas, caches and regions.'],
 ['security','Security review','Review identity, data boundaries, dependencies and incident response.'],
 ['team','Team workflow','Take an issue through a branch, review, decision record and release.'],
 ['portfolio','Capstone','Prove an assignment works, practise an interview and request peer feedback.']
]
// Each scenario has a decision, two consequences and a transfer task.
const reviews={
 systems:[
 ['Service boundaries','Pricing changes daily. Inventory has a strict stock invariant. Which team owns the final reservation?','Inventory owns writes and exposes a reservation operation','Pricing and inventory both edit stock directly','Inventory checks availability and reserves in one transaction. A microservice boundary has a cost in network failures. A single deployable app can use the same ownership rule.','Two writers can bypass each other’s rules during independent deployments.','Draw the service boundary. Which operations still work if pricing is offline?'],
 ['Event delivery','The warehouse needs a task queue. Analytics needs to replay last week’s order events independently.','Use a work queue for fulfilment and a retained event log for analytics','Delete the only event when the first worker acknowledges it','A RabbitMQ work queue can distribute tasks. A Kafka log retains records for independent consumer groups. Keep an order on one partition for per-order ordering. Both paths must handle repeats.','The second consumer loses history and cannot rebuild its projection.','What operation key would let a worker safely acknowledge a repeated delivery?'],
 ['Redis and stale reads','The catalog can tolerate a minute of stale data. A stock reservation cannot.','Use Redis for catalog reads and a conditional write at the authoritative store','Approve the last sale from a cached counter','Cache-aside loads a missing value from the store and gives it an expiry. Bound staleness and invalidate after edits. Reserve at the owner of stock.','A cached copy can lag a sale. Two clients can see the same last unit.','Identify which screen can show an approximate count and how to label it.'],
 ['Replication and sharding','A larger database no longer fits one node. Reads are already spread across copies.','Split records by a stable key, then replicate each partition','Add more full copies to shrink the original dataset','Sharding splits the records. Replication duplicates them for survival or read capacity. Check hot keys, rebalancing and cross-shard queries before committing.','Every replica still stores every row. More copies increase total storage.','Would customer ID or country distribute this store’s orders more evenly? Give a counterexample.'],
 ['A network partition','Two regions cannot communicate. Both have a copy of the same last ticket. Selling it twice is unacceptable.','Allow only a side with write authority to confirm a booking','Let either isolated copy confirm the sale','Under a partition, CAP distinguishes linearizable consistency from availability of every operation. A quorum can preserve a single decision by refusing writes where authority cannot be established.','Both copies can succeed locally and violate the global inventory rule.','Which read-only page could stay available? What would you display during recovery?'],
 ['Saga compensation','A stock hold succeeded and payment was definitively declined. Each service has its own database.','Record the decline and release the hold with an idempotent command','Roll back the payment database and assume the hold vanished','A saga coordinates local transactions with compensating actions. Record progress and retry a failed release safely. An unknown payment outcome needs reconciliation first.','One database cannot automatically undo a committed write in another service.','How should operations find holds that failed to release?'],
 ['CQRS and event sourcing','A read model is behind. The durable history says Reserved(3), Released(1). How many units are held?','Replay the ordered events once each to reconstruct two held units','Use the older read model as the final truth','Event sourcing derives state from recorded facts. CQRS separates the write and read models. Either pattern can be used alone. A projector can catch up from its last known position.','The view may still show three. Overwriting authoritative events would discard the release.','Explain how to rebuild the view if the same event is delivered twice.'],
 ['Circuit breaker','A slow recommendation provider has exhausted its failure threshold. Quotes are healthy.','Open the circuit, return a fallback and later admit a limited probe','Retry every request until the provider responds','An open circuit skips optional work. A half-open probe measures recovery. Isolation and a timeout bound the damage before the circuit trips.','More pending retries use the same finite pool and can take down healthy requests.','When would a fallback be unsafe for a payment request?'],
 ['High availability and recovery','The recovery time objective is 30 minutes. The recovery point objective permits five minutes of lost writes. Recovery takes 12 minutes from a 20-minute-old snapshot.','Time passes, data loss fails. Add more frequent durable recovery points and retest','Both objectives pass because 12 is less than 30','RTO bounds downtime. RPO bounds the age of restored data at failure. Use isolated backups and exercise restore even with live multi-region replicas.','A second region can copy an accidental deletion too. A short outage does not imply fresh data.','Specify a failover owner, a last-good timestamp and how to prevent two active writers.']
 ],
 security:[
 ['Threat model','A shop adds exports containing addresses. Start the secure development lifecycle before coding.','Map sensitive fields, trust boundaries, actors and abuse cases with tests','Accept the feature because a signed-in user requested it','List who may export which records. Add owner checks, retention limits and a test for an unrelated account to the acceptance criteria.','Identity alone does not establish permission to export a dataset.','Draw where data leaves the application and name the person responsible for deletion.'],
 ['OAuth and OpenID Connect','A sign-in flow needs a verified user identity and delegated access to a calendar API.','Use a validated OIDC ID token for sign-in and a scoped access token for the API','Treat any access token as proof of identity for this app','Use an established identity library. Check issuer, audience, signature and expiry for the intended token. Request only required scopes. OpenID Connect adds identity to OAuth.','An access token can be intended for another resource and need not carry a usable user identity.','How would the screen behave if the user declined calendar access?'],
 ['Roles and attributes','A support agent may view receipts only for their assigned shop.','Check the role and shop assignment for every receipt on the server','Hide other shops in the browser menu','Role-based access control grants the support capability. Attribute-based access control narrows it to the correct shop. Deny access when the assignment is missing.','An interface filter cannot enforce the data boundary.','Write one allowed and one denied acceptance test with fictional accounts.'],
 ['Sessions and APIs','A user signs out on a shared device. The session identifier lives in a cookie.','Invalidate the server session and expire the browser cookie','Just navigate to the home page','Use short-lived sessions and Secure, HttpOnly cookies with an appropriate SameSite policy. Protect cookie-authenticated changes against cross-site requests and rotate sessions on privilege changes.','The old session can remain valid after a screen change.','What response should an old session receive on the next private request?'],
 ['Input and output','A product review contains punctuation and formatting characters. The feature only needs plain text.','Validate type and size, bind database parameters and render the result as text','Strip punctuation and insert the result as markup','Validation checks the contract. Bound parameters separate values from queries. Text rendering preserves user content without treating it as instructions. Use context-specific encoding for other destinations.','Character removal damages legitimate text and does not define the output context.','Test an apostrophe, a non-Latin name, an overlong entry and an empty review.'],
 ['Keys and encryption','A test credential was accidentally included in a shared build.','Revoke and rotate it, audit its use and inject a scoped replacement at runtime','Remove the visible copy and continue using the same credential','Keep secrets outside source and client bundles. Restrict key use, protect traffic with TLS and encrypt stored sensitive data with managed keys. Record who can decrypt and rotate.','A previously copied credential remains usable until invalidated.','How would you check the rotation without printing either secret?'],
 ['Dependency review','An updated payment library changes its permissions and has a new transitive dependency.','Review provenance, advisories and the lockfile change, then test in isolation','Approve based only on the version number','A software bill of materials lists included components. Review runtime reachability and permission changes. Test compatibility and keep the last working artifact for rollback.','A version number cannot establish provenance, impact or compatibility.','Which release evidence should reviewers see before promotion?'],
 ['Privacy and response','An alert indicates customer emails in application logs.','Stop further collection, restrict access, preserve necessary evidence and escalate to the response owner','Copy the logs into an unrestricted issue for discussion','Minimize fields and retention. Trace impact with restricted audit records. Follow the organization’s privacy and notification process. Verify redaction and document the incident timeline.','Sharing raw logs increases exposure and makes retention harder to control.','Write a redacted incident summary identifying owner, scope and verification.']
 ],
 team:[
 ['Issue and project board','A shopper reports two receipts after a network retry. What can the team plan?','Create a reproducible issue with an owner, impact, acceptance test and board status','Move the report straight to Done because retrying is expected','Capture one operation, a lost response and a repeated request. Expect one saved order. Move the issue from Ready to In progress when someone takes it.','Without a reproducible outcome, reviewers cannot verify the repair.','Write the smallest regression test and identify a dependency blocking delivery.'],
 ['Git branch','The working tree contains unrelated dashboard edits. The retry fix needs an isolated review.','Start from a clean base and stage only the related change and test','Commit every changed file into the fix','Use git status and git diff, create a focused branch with git switch -c fix/order-retry, then inspect git diff --staged before committing. Push the branch and open a pull request.','Unrelated edits make the rollback and review harder to reason about.','In App workspace use git status, inspect your changes and create a local snapshot.'],
 ['Pull request review','A change checks whether a key exists and inserts the order later. Two requests may overlap.','Request an atomic uniqueness guarantee and a concurrency test','Approve because two sequential requests passed','A pull request proposes a change. A reviewer should explain the failure window, request a regression test and review the new diff after it passes continuous integration.','Both requests can finish the initial read before either inserts.','Write a review comment with the observed behavior, consequence and requested change.'],
 ['Architecture decision record','Two teams disagree about replacing a relational outbox with a broker.','Document context, alternatives, costs, decision, owner and a revisit trigger','Record only the chosen technology','An ADR preserves why the team chose a design. A new decision can supersede it when the operational trade-offs change.','A technology name alone leaves no reason to retain or change the decision.','Set a measured queue-delay threshold that would justify reconsideration.'],
 ['Merge and handover','A conflict appears in a migration after another team merges.','Agree on schema order, resolve the combined diff, rerun CI and hand over the rollback plan','Keep only your version because your branch passed earlier','Review the integrated result, link the issue and release evidence, and assign the first monitoring window. Confirm the acceptance criteria before closing the issue.','A passing branch does not cover the conflict resolution or the other team’s migration.','Which graph and which support report would make you roll back?']
 ]
}
const base='#/industry'
const link=(path,text,active=false)=>'<a '+(active?'class="goA" ':'')+'href="'+base+(path?'/'+path:'')+'">'+esc(text)+'</a>'
const external=(path,label)=>'<a href="#/'+path+'">'+esc(label)+' ↗</a>'
const tabs=groups.map(([id,title])=>['industry/'+id,title])
const names=[['industry','Level 3 · Production engineering'],...tabs,...onCall.cases.map(c=>['industry/incident/'+c[0],c[1]]),...Object.entries(reviews).flatMap(([k,items])=>items.map((r,i)=>['industry/'+k+'/'+(i+1),r[0]]))]
const marks=read('milestones',{}),notes=read('industryNotes',{})
const key=id=>'industry-'+id
const passed=id=>!!marks[key(id)]
function mark(id){marks[key(id)]=true;save('milestones',marks)}
function write(id,value){notes[id]=value;save('industryNotes',notes)}
const items=id=>id==='incident'?onCall.cases.map(r=>['incident/'+r[0],r[1]]):reviews[id]?.map((r,i)=>[id+'/'+(i+1),r[0]])
const idOf=path=>path.replace('/','-')
const units=groups.flatMap(([id,title])=>items(id)||[[id,title]])
const count=list=>list.filter(([id])=>passed(idOf(id))).length
function next(path){
 const i=units.findIndex(r=>r[0]===path),item=units[i+1]
 return item?link(item[0],'Next · '+item[1]+' →',true):link('','Return to overview')
}
function home(box){
 const remaining=units.filter(([p])=>!passed(idOf(p)))
 const retry=remaining.find(([p])=>notes['retry-'+idOf(p)]==='yes')
 const pick=retry||remaining[0]||units.at(-1)
 box.innerHTML=`<div class="heroA"><div><small>LEVEL 3 / PRODUCTION ENGINEERING</small><h1>Run the bookshop</h1>
 <p>A sale starts in ten minutes. Can your service handle the crowd? Release a change, investigate what breaks and defend your decisions in a project review.</p>
 <p>First time building an app? ${external('workspace/demo0','Try checkout')} or ${external('plan','Start from zero')}.</p>
 <div class="controlsA">${link(pick[0],(retry?'Revisit · ':remaining.length?'Continue · ':'Review · ')+pick[1]+' →',true)}</div></div>
 <div class="pulseI"><small>YOUR PRACTICE</small><strong>${count(units)} / ${units.length}</strong><progress value="${count(units)}" max="${units.length}"></progress><p>${retry?'Retry a missed decision with the evidence open.':'Saved checkpoints include simulations and a self-review. Human assessment is separate.'}</p></div></div>
 <div class="chapterGrid">${groups.map(([id,title,desc],i)=>{
 const list=items(id)||[[id,title]]
 return `<section><small>0${i+1} / ${count(list)} OF ${list.length}</small><h2>${link(id,title+' →')}</h2><p>${desc}</p></section>`
 }).join('')}</div>`
}
function render(path){
 const root=$('main'),group=groups.find(g=>g[0]===path[1]),id=group?.[0]
 root.className='architect industryI'
 root.innerHTML=`<div class="navA" role="navigation" aria-label="Production engineering">${link('','Level 3') + groups.map(([k,t])=>link(k,t)).join('')}</div><div id="trackI"></div>`
 root.querySelectorAll('.navA a')[group?groups.indexOf(group)+1:0].setAttribute('aria-current','page')
 const box=root.querySelector('#trackI')
 if(!group)return home(box)
 box.innerHTML=`<small>LEVEL 3 / 0${groups.indexOf(group)+1} OF 07</small><h1>${group[1]}</h1><div id="workI"></div>`
 const work=box.querySelector('#workI')
 if(id==='release')return release(work)
 if(id==='health')return health(work)
 if(id==='portfolio')return portfolio(work)
 const list=items(id)
 const pos=Math.max(0,list.findIndex(([p])=>p===id+'/'+path[2]))
 work.innerHTML='<label class="pickerI">Exercise<select id="pickI">'+list.map(([p,title],i)=>'<option value="'+p+'" '+(i===pos?'selected':'')+'>'+(passed(idOf(p))?'✓ ':'')+(i+1)+' · '+esc(title)+'</option>').join('')+'</select></label><div id="taskI"></div>'
 $('#pickI').onchange=e=>location.hash=base+'/'+e.target.value
 if(id==='incident')incident($('#taskI'),pos)
 else review($('#taskI'),id,pos)
}
function answerButtons(box,choices,fn){
 const order=choices.map((_,i)=>i)
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 box.replaceChildren()
 for(const i of order){
  const button=document.createElement('button')
  button.textContent=choices[i]
  button.onclick=()=>{
   for(const b of box.children)b.setAttribute('aria-pressed',String(button===b))
   fn(i)
  }
  box.append(button)
 }
}
function review(box,id,i){
 const [name,question,a,b,yes,no,task]=reviews[id][i],path=id+'/'+(i+1),code=idOf(path)
 box.innerHTML=`<div class="lessonA"><section><small>DECISION / ${i+1}</small><h2>${name}</h2><p>${question}</p><div class="choicesI"></div><div role="status" id="responseI"></div></section>
 <section><small>INTERVIEW PRACTICE</small><h2>Explain your reasoning</h2><p>${task}</p><label>Private notes<textarea maxlength="1200" rows="6"></textarea></label><p>Use a specific failure, trade-off and test. Your written answer is for a reviewer.</p></section></div>`
 const note=box.querySelector('textarea')
 note.value=notes[code]||''
 note.oninput=()=>write(code,note.value)
 answerButtons(box.querySelector('.choicesI'),[a,b],choice=>{
  if(choice)write('retry-'+code,'yes')
  else mark(code)
  $('#responseI').innerHTML='<p class="noticeI '+(choice?'warnI':'')+'"><b>'+(choice?'Try again. ':'Decision checked. ')+'</b>'+(choice?no:yes)+'</p>'+(choice?'':next(path))
 })
}

// Every frame is available without motion. CSS only animates the visible transition.
function flow(host,rows){
 let step=0
 host.innerHTML='<ol class="flowI">'+rows.map(([name,text],i)=>'<li><small>0'+(i+1)+' / '+esc(name)+'</small><div>'+esc(text)+'</div></li>').join('')+'</ol><div class="controlsA"><button>← Back</button><button>Step →</button><button>Replay</button><span role="status"></span></div>'
 const [back,forward,replay]=host.querySelectorAll('button')
 function move(i){
  step=i
  host.querySelectorAll('li').forEach((el,j)=>{
   if(j===i)el.setAttribute('aria-current','step')
   else el.removeAttribute('aria-current')
  })
  back.disabled=!i;forward.disabled=i===rows.length-1
  host.querySelector('span').textContent=(i+1)+' / '+rows.length+' · '+rows[i].join(' · ')
 }
 back.onclick=()=>move(step-1)
 forward.onclick=()=>move(step+1)
 replay.onclick=()=>move(0)
 move(0)
}
function incident(box,i){
 const row=onCall.cases[i], [id,name,service,metric,story]=row
 const path='incident/'+id,code=idOf(path),live=onCall.labs[id]
 box.innerHTML=`<div class="lessonA"><section><small>REPLAY / SIMULATED TRAFFIC</small><h2>${name}</h2><p>${story}</p>
 <label>Workload <select id="loadI">${[2,4,6,8].map(n=>'<option value="'+n+'" '+(n===4?'selected':'')+'>'+onCall.run(id,n).size+' '+onCall.units[i]+'</option>').join('')}</select></label>
 <div id="logI"></div><div id="chartI"></div>
 <details><summary>How to investigate</summary>Follow one request or batch through the log. Which component first diverges from what the customer expected? Compare the same workload before and after a change. The chart isolates one metric, so an ineffective change can leave it unchanged.</details>
 ${live?'<p>'+external('studio/desk/diagnose/'+live,'Compare with a live classroom request')+'</p>':''}</section>
 <section><small>CHANGE ONE THING</small><h2>Test a repair</h2><div class="choicesI"></div><div id="resultI" role="status">Choose an action to compare the result.</div>
 <div id="reportI" hidden><h3>Incident report</h3><label>Describe the impact, evidence and a prevention test. Use fictional data.<textarea maxlength="1200" rows="5"></textarea></label>
 <button id="fileI">Save report and finish</button><p id="outcomeI" role="status"></p></div></section></div>`
 const note=box.querySelector('textarea')
 note.value=notes[code]||''
 note.oninput=()=>{write(code,note.value);$('#outcomeI').textContent='Draft changed.'}
 function show(choice=-1){
  const n=Number($('#loadI').value),before=onCall.run(id,n),after=onCall.run(id,n,choice)
  const trace='shop-'+id+'-'+n
  $('#logI').innerHTML='<p><b>Trace '+trace+' · '+service+'</b></p><div></div>'
  flow($('#logI div'),after.trace.map((s,j)=>[['Start','Investigation','Outcome'][j],s]))
  const series=[['Baseline',before.value]]
  if(choice!==-1)series.push(['After',after.value])
  $('#chartI').innerHTML='<h3>'+metric+'</h3>'+series.map(([label,value])=>'<div class="barI"><b>'+label+' · '+value+'</b><div><i style="width:'+100*value/Math.max(1,before.value,after.value)+'%"></i></div></div>').join('')
  $('#reportI').hidden=choice!==0
  $('#outcomeI').textContent=''
  if(choice===-1){
   $('#resultI').textContent='Choose an action to compare the result.'
   answerButtons(box.querySelector('.choicesI'),row.slice(5,8),show)
   return
  }
  if(choice!==0){
   write('retry-'+code,'yes')
   $('#resultI').innerHTML='<p class="noticeI warnI">Still failing · '+after.value+' '+metric+'. Recheck “'+esc(after.trace[1])+'”. Which change addresses that observation directly?</p>'
   return
  }
  const test=onCall.run(id,n===8?2:8,0)
  $('#resultI').innerHTML='<p class="noticeI"><b>Recovered · '+before.value+' → '+after.value+'</b><br>'+row[8]+'</p><p>Second workload · '+test.size+' '+onCall.units[i]+' → '+test.value+' '+metric+'.</p><p><b>Prevention</b> · '+row[9]+'</p>'
  $('#fileI').onclick=()=>{
   if(note.value.trim().length<25){$('#outcomeI').textContent='Write a report of at least 25 characters for review.';return}
   write('result-'+id,trace+' · '+row[5]+' · '+metric+' '+before.value+' → '+after.value)
   mark(code)
   $('#outcomeI').innerHTML='Repair verified. Report content awaits human review.<br>'+next(path)
  }
 }
 $('#loadI').onchange=()=>show()
 show()
}
const platforms=[
 ['AWS','Amazon EKS','Amazon RDS for PostgreSQL','Amazon Route 53'],
 ['Azure','Azure Kubernetes Service','Azure Database for PostgreSQL','Azure DNS'],
 ['Google Cloud','Google Kubernetes Engine','Cloud SQL for PostgreSQL','Cloud DNS']
]
function estimate(rate,copies,share,fault){
 const capacity=50*copies,overflow=Math.max(0,rate-capacity)
 const bad=overflow+Math.round(Math.min(rate,capacity)*share/100*(fault ? 0.2 : 0))
 return {capacity,bad,price:copies*72+30}
}
function release(box){
 box.innerHTML=`<div class="lessonA"><section><small>01 / PLAN A RELEASE</small><h2>Can the shop take 120 requests a second?</h2>
 <p>Run the same fictional store on three platforms. Each ready replica handles 50 requests/s. It costs $0.10/hour for 720 hours plus $30/month for one shared database. Stay within $260. Real prices, networking and standby costs vary.</p>
 <div class="inputsI"><label>Provider<select id="cloudI">${platforms.map(p=>'<option>'+p[0]+'</option>').join('')}</select></label><label>Ready replicas<select id="replicasI">${[1,2,3,4,5].map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <label>Release strategy<select id="modeI"><option>Canary · 10% sample</option><option>Blue-green · separate pool</option></select></label></div>
 <div id="infraI"></div><div class="metricsI" id="estimateI"></div>
 <p>A canary receives a small traffic sample. Blue-green uses a second environment and switches the route. The preview below sends synthetic traffic to that pool. Only steady-state capacity is priced.</p>
 <details><summary>Linux, containers and infrastructure as code</summary>
 <p>Linux runs the server as a process. Its listening port is where a proxy connects. Docker packages the app and runtime as an image. A container runs that image. A Kubernetes Deployment maintains replicas. A Service routes to ready pods.</p>
 <p>Terraform compares a declared resource with its recorded state. Review the plan before applying it. Keep credentials outside images, source and state where possible. Use scoped runtime identities and a secret manager.</p>
 <p><a href="https://github.com/StratagemVX/Full-Stack-Architecture-/tree/main/examples/bookshop/OPERATE.md">Run the bookshop with Docker, Terraform or local Kubernetes ↗</a></p></details></section>
 <section><small>02 / CONTINUOUS DELIVERY</small><h2>Protect the working release</h2>
 <p>Release A works. B has a hidden price calculation error. Run the checks, inspect B, restore A if needed, then verify a corrected build C. This is a simulation.</p>
 <label>Database change<select id="schemaI"><option>Rename the field immediately</option><option>Support both versions during rollout</option></select></label>
 <div id="pipelineI"></div><p id="releaseStatusI" role="status"></p>
 <h3>Deploy a real preview</h3><p>Use the existing Bookshop project on your own Vercel account. Check possible charges, compare two release IDs and test a valid and over-limit order. Keep practice data fictional.</p>
 ${external('studio/desk/deploy','Open deployment verification')}</section></div>`
 let phase=0
 const plan=()=>{
  const platform=platforms[$('#cloudI').selectedIndex],copies=Number($('#replicasI').value)
  const share=$('#modeI').selectedIndex?100:10
  const sample=estimate(120,copies,share,phase===1)
  flow($('#infraI'),[['DNS',platform[3]+' resolves the shop name'],['Edge','TLS protects traffic to the proxy. It routes to ready instances.'],['Compute',copies+' replicas · '+platform[1]],['Data',platform[2]]])
  $('#estimateI').innerHTML='<b>'+sample.capacity+' req/s</b><b>$'+sample.price+' / month</b>'
  const log=$('#releaseStatusI'),buttons=$('#pipelineI')
  const messages=['Start with a compatible schema and capacity plan.',share+'% of test traffic went to B. '+sample.bad+' of 120 requests failed in one second. The release gate allows zero failures.','A restored · 120 served, 0 failed. C includes a regression test for the price defect.','C passed the same sample and the compatibility check. Approve the switch when ready.','C serves all 120 requests/s within budget. Keep A available until the observation window ends.']
  log.textContent=messages[phase]
  buttons.innerHTML='<ol class="pipelineI">'+['CI checks','Inspect B','Restore A','Verify C','Promote C'].map((label,i)=>'<li '+(i===phase?'aria-current="step"':'')+'>'+(i<phase?'✓ ':'')+label+'</li>').join('')+'</ol><div class="controlsA"></div>'
  const actions=buttons.querySelector('div')
  function button(text,fn){
   const b=document.createElement('button');b.textContent=text;b.onclick=fn;actions.append(b)
  }
  if(phase<4)button(['Run CI checks','Restore A','Test build C','Approve C'][phase],()=>{
   if(sample.capacity<120){log.textContent='Blocked. Divide 120 by 50 and round up for the minimum replica count.';return}
   if(sample.price>260){log.textContent='Over budget. Check the least number of replicas needed for this rate.';return}
   if(!$('#schemaI').selectedIndex){log.textContent='A still uses the original field. Expand first, migrate readers, then remove it later.';return}
   phase++
   if(phase===4)mark('release')
   plan()
  })
  if(phase===1)button('Promote B',()=>{log.textContent='Stopped. B failed the sample. Restore the healthy route before retrying.'})
  if(phase===4)actions.innerHTML=next('release')
  if(phase)button('Reset',()=>{phase=0;plan()})
 }
 for(const input of box.querySelectorAll('select'))input.onchange=()=>{phase=0;plan()}
 plan()
}
function budget(total,bad,goal){
 const allowed=Math.floor(total*(10000-goal)/10000)
 return {allowed,left:allowed-bad,sli:100*(total-bad)/total}
}
function health(box){
 box.innerHTML=`<div class="lessonA"><section><small>OBSERVABILITY / SIMULATED WINDOW</small><h2>What did customers experience?</h2>
 <p>Our service level indicator (SLI) is the share of eligible checkouts that returned a correct result within 500 ms. A service level objective (SLO) sets a target for the last 30 days. An SLA is a separate agreement with customers and may include remedies.</p>
 <div class="inputsI"><label>Eligible requests<select id="trafficI"><option>10000</option><option>50000</option></select></label><label>SLO<select id="sloI"><option value="9990">99.9%</option><option value="9999">99.99%</option></select></label>
 <label>Bad requests<input id="errorsI" type="number" min="0" required value="8"></label></div>
 <div id="signalsI"></div>
 <details><summary>From telemetry to a dashboard</summary><p>OpenTelemetry instrumentation creates spans for timed operations. A trace links those spans by ID. Central logs describe individual events. A metric aggregates measurements across many requests. Keep IDs out of metric labels.</p>
 <p>Prometheus can collect counters. Grafana can plot a query. For counters covering the same eligible traffic, graph the fraction of bad requests over five minutes.</p>
 <pre>sum(rate(checkout_bad_total[5m]))
/ sum(rate(checkout_total[5m]))</pre><p>Handle zero traffic separately. Compare recent and long windows to catch a sustained spike. Check request rate, errors, latency, CPU, memory, database waits and queue age together.</p></details></section>
 <section><small>ALERT / ERROR BUDGET</small><h2>Should we pause releases?</h2><p>Count the failures allowed by the SLO. Subtract those already observed. Our practice policy pauses optional releases once no allowance remains.</p>
 <form id="budgetI"><label>Remaining requests (negative if over)<input required type="number"></label><label>Release decision<select><option>Continue under observation</option><option>Pause and recover</option></select></label><button>Check decision</button></form>
 <div id="answerI" role="status"></div></section></div>`
 const form=$('#budgetI')
 function update(){
  const total=+$('#trafficI').value,bad=$('#errorsI'),goal=+$('#sloI').value
  bad.max=total
  $('#answerI').textContent=''
  if(!bad.checkValidity()){$('#signalsI').textContent='Use a whole number between zero and the request total.';return}
  const b=budget(total,bad.valueAsNumber,goal)
  $('#signalsI').innerHTML='<div class="metricsI"><b>SLI '+b.sli.toFixed(3)+'%</b><b>Allowed '+b.allowed+'</b></div><p>Budget used · '+bad.value+' of '+b.allowed+'</p><progress max="'+b.allowed+'" value="'+Math.min(b.allowed,+bad.value)+'"></progress>'
  form.onsubmit=e=>{
   e.preventDefault()
   if(!bad.reportValidity())return
   if(+form.querySelector('input').value!==b.left||form.querySelector('select').selectedIndex!==Number(b.left<=0)){
    write('retry-health','yes')
    $('#answerI').textContent='Retry. Subtract '+bad.value+' from '+b.allowed+'. At exactly zero there is no allowance left.'
    return
   }
   mark('health')
   $('#answerI').innerHTML='<p class="noticeI">Correct. '+b.allowed+' − '+bad.value+' = '+b.left+'. '+(b.left<0?'The SLO is missed.':b.left===0?'The SLO is met exactly.':'There is still room before the limit.')+'</p>'+next('health')
  }
 }
 box.querySelector('.inputsI').oninput=update
 update()
}

// Bind a passing run to the current assignment files. Never include source in review packets.
async function digest(value){
 const bytes=new TextEncoder().encode(value)
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('')
}
async function tested(i,files,passedAll){
 const hash=passedAll?await digest(JSON.stringify(files)):''
 write('run-'+i,hash)
}
const prompts=[
 ['Issue','Who is affected? State an observable acceptance test with exact inputs.'],
 ['Architecture decision','Follow one request from screen to storage. Explain a rejected alternative and a trade-off.'],
 ['Security','Name a trust boundary, the access rule, a denied request and the data it protects.'],
 ['Release','Record an artifact, rollout signal and rollback trigger. Label simulated results.'],
 ['Incident','Summarize a before and after measurement and a regression test.'],
 ['Interview','Explain how your service handles two simultaneous requests for the last unit, seat or update.'],
 ['Accessibility','Try keyboard-only operation and a narrow display. Record browser, width, issue and a retest.']
]
function packet(i,hash){
 return {format:'bookshop-review-1',project:journeys[i].name,assignment:i,revision:hash||'unverified',evidence:prompts.map(([area],j)=>({area,answer:notes['brief-'+i+'-'+j]||''}))}
}
function validPacket(data){
 return data?.format==='bookshop-review-1'&&Number.isInteger(data.assignment)&&data.assignment>=0&&data.assignment<journeys.length&&data.project===journeys[data.assignment].name&&typeof data.revision==='string'&&/^(unverified|[0-9a-f]{64})$/.test(data.revision)&&Array.isArray(data.evidence)&&data.evidence.length===prompts.length&&data.evidence.every((r,j)=>r?.area===prompts[j][0]&&typeof r.answer==='string'&&r.answer.length<=1200)
}
function download(name,data){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function loadFile(input){
 const file=input.files[0]
 if(!file||file.size>64000)throw Error('Select a review file up to 64 KB.')
 return JSON.parse(await file.text())
}
function portfolio(box){
 box.innerHTML=`<p>Choose an assignment, implement the handler and add at least one case to tests.json. Run tests in the assignment. A demo does not count. The practice checklist cannot certify authorship or production readiness.</p>
 <label class="pickerI">Capstone<select id="subjectI">${journeys.map(j=>'<option>'+esc(j.name)+'</option>').join('')}</select></label>
 <div class="lessonA"><section id="draftI"></section><section><small>RULE-BASED COACHING</small><h2>What to do next</h2><div id="coachI" aria-live="polite"></div>
 <h3>Ask a person to review</h3><p>Download your seven answers, project name and revision. Share privately with a willing reviewer. Ask them to open this page and choose “Review a packet”. Arrange a separate demo so they can run a new test. Leave names, secrets and customer data out.</p>
 <button id="sendI">Download review packet</button>
 <label>Open returned feedback<input id="receiveI" type="file" accept=".json"></label><p id="feedbackI" role="status"></p>
 <details><summary>Review a packet</summary><label>Open the learner’s JSON<input id="readI" type="file" accept=".json"></label><div id="peerI"></div></details>
 <h3>Independent validation</h3><p>${external('studio/desk/study','Run a beginner session')} with a consenting first-time learner. Record difficulties without prompting. Try another browser and a real phone. Test keyboard focus, zoom, screen-reader labels and reduced motion.</p>
 <p>${external('interview','More interview practice')} · ${external('studio/desk/review','Project Studio review')}</p></section></div>`
 const menu=$('#subjectI'),draft=$('#draftI'),coach=$('#coachI'),send=$('#sendI'),receive=$('#receiveI'),feedback=$('#feedbackI'),reader=$('#readI'),peer=$('#peerI')
 menu.selectedIndex=Math.max(0,journeys.findIndex((_,i)=>notes['run-'+i]))
 let version=0
 async function refresh(){
  const v=++version,i=menu.selectedIndex,source=workspace.assignment(i)
  send.disabled=receive.disabled=true
  draft.innerHTML='<div class="controlsA">'+external('workspace/task'+i,'Open assignment')+external('workspace/demo'+i,'Compare demo')+'</div><h2>Evidence for review</h2><p>Write at least 40 characters per section. This checks length only.</p>'
  const fields=prompts.map(([area,help],j)=>{
   const el=document.createElement('label'),text=document.createElement('textarea')
   el.textContent=area+' · '+help
   text.rows=3;text.maxLength=1200;text.value=notes['brief-'+i+'-'+j]||''
   el.append(text);draft.append(el)
   text.oninput=()=>{write('brief-'+i+'-'+j,text.value);feedback.textContent='';advice()}
   return text
  })
  let hash=''
  coach.textContent='Checking the current assignment…'
  if(source&&notes['run-'+i]&&globalThis.crypto?.subtle){
   const value=await digest(source)
   if(notes['run-'+i]===value)hash=value
  }
  if(v!==version||!draft.isConnected)return
  send.disabled=receive.disabled=false
  const doc=()=>packet(i,hash)
  function advice(){
   const due=fields.findIndex(f=>f.value.trim().length<40)
   const missing=['release','health','incident','systems','security','team'].find(g=>!count(items(g)||[[g]]))
   const msg=!hash?external('workspace/task'+i,'Pass all assignment tests plus a custom test on this revision'):missing?link(missing,'Complete one checkpoint in '+groups.find(g=>g[0]===missing)[1]):due>=0?'Expand “'+prompts[due][0]+'”. '+prompts[due][1]:'Ready for a human review. Ask the reviewer to test a case you did not supply.'
   const eligible=hash&&!missing&&due<0
   coach.innerHTML='<p class="noticeI">'+msg+'</p><p>Current source · '+(hash?'Tests passed · '+hash.slice(0,10):'Unverified')+'</p><p>Evidence · '+fields.filter(f=>f.value.trim().length>=40).length+' of 7</p><button '+(eligible?'':'disabled')+'>Record self-review</button>'
   coach.querySelector('button').onclick=e=>{mark('portfolio');e.target.textContent='Self-review recorded';e.target.disabled=true}
  }
  advice()
  send.onclick=()=>download('review-'+i,doc())
  feedback.textContent=''
  receive.value=''
  receive.onchange=async()=>{
   try{
    const r=await loadFile(receive)
    if(v!==version)return
    if(r?.format!=='bookshop-feedback-1'||r.for!==await digest(JSON.stringify(doc()))||typeof r.comment!=='string'||r.comment.length>1200||r.comment.trim().length<25)throw Error()
    if(v===version)feedback.textContent='Feedback for this draft (identity unverified) · '+r.comment
   }catch{if(v===version)feedback.textContent='Choose returned feedback for these exact answers and source revision.'}
  }
 }
 reader.onchange=async()=>{
  peer.replaceChildren()
  try{
   const data=await loadFile(reader)
   if(!validPacket(data))throw Error()
   const approved={format:data.format,project:data.project,assignment:data.assignment,revision:data.revision,evidence:data.evidence.map(({area,answer})=>({area,answer}))}
   peer.innerHTML='<h3>'+esc(data.project)+'</h3>'+data.evidence.map(r=>'<p><b>'+esc(r.area)+'</b><br>'+esc(r.answer)+'</p>').join('')+'<label>Describe a new test, what happened and one revision to make<textarea rows="5" maxlength="1200"></textarea></label><button>Download feedback</button><p role="status"></p>'
   peer.querySelector('button').onclick=async()=>{
    const comment=peer.querySelector('textarea').value.trim()
    if(comment.length<25){peer.querySelector('[role]').textContent='Include at least 25 characters of feedback.';return}
    download('feedback-'+data.assignment,{format:'bookshop-feedback-1',for:await digest(JSON.stringify(approved)),comment})
   }
  }catch{peer.textContent='Choose a valid review packet under 64 KB.'}
 }
 menu.onchange=refresh
 refresh()
}
return {render,names,reviews,budget,estimate,units,tested,validPacket,packet}
})()
