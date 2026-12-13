// Topic-specific application tasks. The first two decisions in each row are correct.
// Each exam shuffles decisions and uses an unseen combination of values and tasks.
const plan=(()=>{
const cases=`
0|An order page says “saved” before a request even leaves the browser. What should change?|Show a pending state first|Wait for the service to confirm saving|Trust the button click as proof|Show success on every timeout|Only the service can confirm the write. A lost response leaves the outcome uncertain.
1|A photo editor loses work when the laptop powers off. What protects future work?|Save a file to disk|Check that the saved file can reopen|Keep the only copy in RAM|Rely on the processor registers|RAM and registers hold temporary work. A readable saved file survives power loss.
2|A video packet is lost while later ones arrive. What can the receiver observe?|A gap in sequence numbers|Data arriving out of order|Every later packet must disappear|The sender must have disconnected|Independent packets may follow different paths. A gap alone cannot identify its cause.
3|A checkout page needs a labelled quantity field and readable spacing. What belongs in the interface?|Associate a label with its input|Define spacing in CSS|Use placeholder text as the only label|Set the final trusted price in the page|Markup identifies the control. CSS handles spacing. The server must confirm the price.
4|A dialog works with a mouse but keyboard users get stuck. What should you verify?|Focus moves into the dialog|Closing returns focus to its trigger|Remove every focus indicator|Make closing depend on pointer hover|Keyboard users need to see, move and recover focus without a mouse.
5|An interface freezes during a large calculation. Which changes can keep interaction responsive?|Move CPU work to a worker|Split work across scheduled tasks|Wrap the same loop in a promise callback|Repeat the loop on every keypress|Long tasks occupy the main thread even when started by a promise.
6|A basket should survive a page refresh and appear on another device. Which design works?|Keep a server copy for the account|Reconcile local edits after reconnecting|Rely only on a JavaScript variable|Expect local storage to follow the user to another device|Memory is lost on reload. Browser storage belongs to one device and origin.
7|Two React views display different totals for the same basket. What can keep them consistent?|Derive both totals from one basket|Pass updated values to both views|Copy the initial total into unrelated local states|Use array position as permanent identity after sorting|A shared source avoids competing totals. Stable identity preserves the right row.
8|A product page appears before buttons respond. What could explain this?|The server sent visible HTML|Event handlers are still attaching|Visible HTML proves all scripts finished|The database must be offline|Server output can appear before the browser attaches interactive behavior.
9|A browser opens a new HTTPS connection to a hostname. Which jobs are involved?|Resolve the hostname to an address|Check the certificate for that name|Ask DNS for the page HTML|Send the password before securing the connection|DNS locates an endpoint. TLS checks identity and protects application traffic.
10|A client submits a quantity and a price. What should the order service do?|Validate quantity and available stock|Calculate the charge using its catalog|Trust the submitted total|Skip authorization for mobile clients|The service must apply the same business rules regardless of which client calls it.
11|A small server exhausts database connections during a burst. What helps?|Bound the number of active connections|Release connections even on failure|Open an unlimited pool per visitor|Keep connections checked out between unrelated requests|Database capacity is finite. A bounded pool and cleanup prevent resource exhaustion.
12|A mobile application must tolerate a retry after losing an order response. What helps?|Document retry behavior in the contract|Use a stable operation identifier for retries|Give each retry a new order identity|Assume every timeout means no write|The original request may already have committed. Retries need a consistent identity.
13|A customer needs live shipment updates with no messages back from the page. Which choices fit?|Use a server-sent event stream|Resume from the last received event after reconnecting|Assume one HTTP reply keeps updating forever after it closes|Require a separate database connection in every browser|An event stream carries updates in one direction. An event ID helps recover gaps.
14|A catalog endpoint serves thousands of products. What should the API define?|A maximum page size|A stable sorting rule|Return all records on every request|Change response fields without a migration plan|Bounds limit work and stable ordering makes page boundaries predictable.
15|A library needs to link a loan to a book. Which model supports that lookup?|Identify each book with a unique key|Store that key in the loan record|Use the displayed title as a guaranteed unique ID|Copy the complete catalog into every receipt|Keys distinguish books that share titles and make the relationship explicit.
16|A reservation must never refer to a missing seat or use a negative quantity. What enforces this in the database?|A foreign key to seats|A quantity check constraint|A warning beside the input alone|An index on the customer name|The database can enforce references and valid ranges across all writers.
17|A product image is cached for one minute. A new version appears after ten seconds. What can happen?|The old image may remain until expiry|A versioned key can select the new image|Every cache updates immediately by default|An expiry policy proves the data is always current|Expiration limits reuse time. A new key distinguishes different versions.
18|Two people request the last copy at once. How can the database protect it?|Make the reservation conditional on remaining stock|Check whether the update actually changed a row|Read once and let both writers subtract later|Decide the winner from browser timestamps|A conditional write and its affected row count decide who acquired the copy.
19|New posts arrive while a reader scrolls a feed. Which choices reduce duplicates?|Order by time and a unique ID|Continue after the last returned sort key|Sort only by a nonunique timestamp|Rely on a shifting numeric offset for a stable snapshot|A cursor needs a stable order, including a tie breaker.
20|A signed-in reader requests another reader’s receipt. What must happen?|Check who owns the receipt|Reject the request if permission is missing|Treat sign-in as access to all receipts|Trust a hidden link as the access control|Authentication establishes identity. Authorization checks the specific action.
21|A calendar app needs read-only access for one week. What should the grant include?|A read-only scope|A limited lifetime|Permanent account administration|Permission for unrelated files|Scope limits the allowed operations and expiry limits their duration.
22|A support form contains a customer name with angle brackets. What protects ordinary display and storage?|Render the name as text|Bind the value as a query parameter|Interpret every name as HTML|Build a query by joining raw input|Text rendering and parameter binding keep user data separate from instructions.
23|An upstream service becomes slow. What prevents a retry storm?|Give each request a time budget|Limit retries and spread them out|Retry forever immediately|Allow unlimited waiting requests|Timeouts bound waiting. Backoff and jitter reduce synchronized retries.
24|An email worker restarts after sending a receipt. What should the design consider?|A message may arrive again|Track a stable delivery identifier|Assume every job runs exactly once|Acknowledge completion before recording work|Retries can repeat side effects. Track completed operations before acknowledging them.
25|A payment form displays success even though no request is sent. What would catch it?|Exercise the form through a browser|Assert that the expected request was sent|Test only the total calculation|Check only the color of the button|A browser test crosses the event boundary that a pure calculation never exercises.
26|A mocked repository test passes but a real database rejects the write. What next?|Run an integration test with the actual schema|Include the failing constraint case|Remove the failing constraint from tests|Test only a successful mock response|Mocks cannot enforce every storage rule. Use an isolated real schema.
27|A checkout slows during a sale. Which evidence helps reproduce the issue?|Record concurrent users and arrival rate|Measure tail latency and errors under load|Measure a single successful request|Discard failures before calculating success rate|A repeatable workload and the full outcome distribution reveal pressure.
28|A working directory has a finished fix and unrelated unfinished edits. What should go into the commit?|Stage only changes belonging to the fix|Review the staged diff|Commit every file without review|Delete the unrelated work|The index selects what the next commit contains without discarding the rest.
29|A build has passed its tests. Which steps improve release safety?|Identify the exact build being promoted|Keep the previous working version available|Rebuild different code for production|Skip checking the running service|Release a known artifact and retain a recovery option in case behavior changes.
30|A container is replaced and uploaded files vanish. What needs to change?|Place persistent files on durable storage|Check recovery after replacing the container|Rely on its disposable writable layer|Assume extra replicas automatically share local files|A replacement receives a new local filesystem. Durable data needs a separate lifetime.
31|A web service stores public images and private orders. Which cloud choices fit?|Separate image storage from private records|Grant the application only the permissions it needs|Expose every database publicly|Give all services administrator access|Separate storage and limited identities reduce unintended access.
32|A deployment adds a database field while older clients still run. Which steps are safe?|Add a compatible optional field first|Test old and new readers before removal|Remove the old field immediately|Require every client to upgrade at the same moment|Overlapping versions require an interval when both formats work.
33|A small team has one deployable app with tangled dependencies. Where should it start?|Define module responsibilities|Keep access behind clear interfaces|Split every class into a network service immediately|Let every module change every table directly|Boundaries can improve a single application without adding network failures.
34|A checkout reserves stock but its payment fails. What restores consistency?|Record which reservation belongs to the order|Release that reservation once|Keep stock reserved forever|Create a new charge on every retry|A compensating action reverses the specific completed step and must tolerate duplicates.
35|A slow request crosses three services. How can you follow it?|Propagate a shared trace identifier|Compare the timed operations in each service|Match unrelated requests only by timestamp|Use a single success count to find the slow operation|A trace links related operations and spans show where time was spent.
36|A service meets its average latency goal but customers still report delays. What should you inspect?|High-percentile latency|The share of requests missing the goal|Only the fastest successful request|Only the average from an earlier week|Averages hide tail behavior. A service objective measures the experience users receive.
37|An assistant answers a question about a store return policy. Which steps improve reliability?|Retrieve the relevant current policy|Check that the answer agrees with the source|Assume confident wording proves accuracy|Always reuse a response from a different store|Relevant evidence and verification matter more than fluency.
38|Search results for an older query sometimes replace newer results. What protects the display?|Track the latest query identity|Ignore a reply whose identity is stale|Accept every reply in arrival order|Assume the first request always finishes first|Network completion order can differ from the order of user actions.
`.trim().split('\n').map(line=>line.split('|')).sort((a,b)=>Number(a[0])-Number(b[0]))
const shuffle=items=>{
 const arr=items.slice()
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 return arr
}

const terms={
 program:'A set of instructions that tells a computer what to do.',
 instruction:'One small operation a processor can carry out, such as adding two numbers.',
 register:'A tiny storage slot inside the processor for a value it is using right now.',
 bit:'A single choice between 0 and 1.',
 byte:'A group of eight bits. A file of 100 bytes contains 800 bits.',
 process:'A running instance of a program, with its own memory.',
 thread:'A sequence of work inside a running program. Several threads can share data.',
 variable:'A name that lets a program refer to a value.',
 function:'A reusable group of instructions that can take inputs and return a result.',
 array:'An ordered collection of values, like a row of numbered boxes.',
 object:'A group of named values, such as a book with a title and a price.',
 event:'A signal that something happened, such as a click or a completed order.',
 callback:'A function handed to other code to run when something happens.',
 promise:'A JavaScript object representing a result that may arrive later or fail.',
 component:'A reusable part of an interface, like a search box.',
 pixel:'One unit used to measure screen layouts. A CSS pixel may cover several physical dots.',
 IP:'An address used to deliver data across a network.',
 TCP:'A transport protocol that delivers a stream of bytes in order or reports a connection failure.',
 TLS:'The protocol that protects data travelling over a connection and helps verify the site.',
 UDP:'A way to send individual messages without built-in delivery or ordering guarantees.',
 port:'A number used to route network traffic to the right service on a machine.',
 packet:'A unit of data sent over a network.',
 GET:'An HTTP method for asking to read a resource.',
 POST:'An HTTP method for sending data for a service to process.',
 endpoint:'An address where a service accepts a particular kind of request.',
 record:'One stored item, like a single order.',
 schema:'A description of data fields, their types and the rules they must follow.',
 commit:'Making a transaction permanent. In Git it means recording a snapshot of changes.',
 replica:'A separate copy of data or a running service.',
 replication:'Keeping copies of data on different machines, sometimes with a delay.',
 ACID:'Atomicity, consistency, isolation and durability. Four properties of database transactions.',
 CQRS:'Command Query Responsibility Segregation. Writes and reads use separate models.',
 projection:'A view prepared from source data, such as a list of orders built from events.',
 idempotency:'Repeating the same operation has the same intended effect as doing it once.',
 token:'A small unit whose meaning depends on the context, such as an access credential or a piece of text for an AI model.',
 CDN:'A network that can serve copies of content near visitors.',
 SLO:'A measurable service goal, like 99.9% successful requests this month.',
 CI:'Continuous integration. Automatically build and test changes together.',
 CD:'Continuous delivery or deployment. Prepare or release tested changes repeatedly.',
 branch:'An independent line of changes in Git.',
 Docker:'Software for packaging and running applications in containers.',
 Kubernetes:'A system that schedules containers and keeps the desired number running.',
 middleware:'A step that handles requests on the way to an application or responses on the way back.',
 JWT:'A compact format for carrying claims, often signed so a service can check their origin.',
 OAuth:'A way to grant an application limited access without sharing a password.',
 CORS:'Browser rules governing whether a web page can read a response from another origin.',
 webhook:'An HTTP message one service sends to another when an event happens.',

 CPU:'The processor follows instructions, like a cook following a recipe.',
 RAM:'The computer’s temporary workbench. Unsaved work here disappears when power is lost.',
 frontend:'The part a person sees and uses, like a shop counter.',
 backend:'The program behind the counter that checks requests and applies the rules.',
 browser:'An app that loads and displays websites.',
 server:'A program that answers requests, or the machine running it.',
 client:'The program asking another program for something.',
 request:'A message asking a service to do something.',
 response:'The answer sent back to the caller.',
 URL:'A web address that identifies a resource, such as a book page.',
 DNS:'A directory that helps find the network address for a name.',
 HTTPS:'HTTP carried over a protected connection.',
 HTTP:'Shared rules for messages between a browser and a service.',
 API:'An agreed way to ask another program for data or an action, like ordering from a menu.',
 HTML:'The structure and meaning of a web page.',
 CSS:'Rules for the appearance and layout of a page.',
 DOM:'The browser’s live tree of elements on a page.',
 JSON:'A text format that carries structured values such as a book title and price.',
 database:'An organized collection of records you can look up and change.',
 SQL:'A language for reading and updating relational tables.',
 cache:'A nearby copy for faster reuse. It may become outdated.',
 latency:'How long one operation takes.',
 authentication:'Checking who someone is.',
 authorization:'Checking what someone may do.',
 transaction:'Related changes that all succeed together or are undone together.',
 deployment:'Putting a version of an application where people can use it.',
 rollback:'Returning to an earlier working state after a problem.',
 queue:'A waiting line for work that can be handled later.',
 index:'A lookup structure, like a book index, that avoids reading every record.',
 Git:'A tool that records changes to project files so you can compare or restore versions.',
 container:'A way to run a program with its required files in an isolated environment.',
 p95:'The time at or below which 95% of the measured requests finished.',
 retry:'Trying an operation again after a failure or uncertain result.'
}
const journal=read('journal',{}),exams=read('exams',{}),placement=read('placement',{}),marked=read('savedLessons',{}),notes=read('lessonNotes',{}),historyList=read('historyList',[])
const link=(url,name)=>'<a href="'+url+'">'+esc(name)+'</a>'
const menu='<nav class="navA" aria-label="Learning plan">'+[['','#My plan'],['/level','Starting check'],['/exams','Module exams'],['/saved','Notebook'],['/terms','Glossary'],['/profiles','Profiles & offline'],['workspace','App workspace']].map(([k,t])=>link(k==='workspace'?'#/workspace':k==='/profiles'?'#/studio/desk/sync':'#/plan'+k,t.replace('#',''))).join('')+'</nav>'
const ref=(l,i=0)=>link(href(l,i),l.name)
const stage=(m)=>pathway.orderedModules.indexOf(m)
const examURL=m=>'#/plan/exam/'+(stage(m)+1)
const lessonIndex=id=>pathway.referenceOrder.find(l=>l.id===id)
const day=86400000
function remember(l,i){
 if(historyList[0]?.id!==l.id||historyList[0]?.i!==i){
  const n=historyList.findIndex(v=>v.id===l.id)
  if(n>=0)historyList.splice(n,1)
  historyList.unshift({id:l.id,i});historyList.length=Math.min(30,historyList.length)
  save('historyList',historyList)
 }
}
const spacing=[1,3,7,14,30]
function interval(entry){return spacing[Math.min(4,Math.max(0,(entry?.round||1)-1))]}
function reviewDate(l){
 const entry=journal[l.id]
 return !entry||!entry.ok||workshop.misses[l.id]?0:entry.when+day*interval(entry)
}
function attempt(l,ok,now=Date.now()){
 const old=journal[l.id]
 const dueNow=!old||!old.ok||now>=old.when+day*interval(old)
 const round=ok?Math.min(5,(old?.round||0)+(dueNow?1:0))||1:0
 journal[l.id]={when:dueNow||!ok?now:old.when,ok,round}
 save('journal',journal)
}
function schedule(){
 const list=pathway.referenceOrder.filter(l=>journal[l.id]?.ok&&!workshop.misses[l.id]&&reviewDate(l)>Date.now()).sort((a,b)=>reviewDate(a)-reviewDate(b))
 return list.length?'<h2>Coming up</h2>'+list.slice(0,8).map(l=>'<p>'+ref(l,reviewStep(l))+' · '+new Date(reviewDate(l)).toLocaleDateString()+'</p>').join(''):''
}
function simple(l){
 const [,steps,label,a,b]=experiments.cases[l.id]
 const termList=words([l.name,l.meaning,label,...steps].join(' ')).slice(0,5)
 return '<p><b>Start with</b> · '+esc(label)+' = '+esc(a)+'</p><p>'+esc(steps[0])+' → '+esc(steps[1])+' → '+esc(steps[2])+'.</p>'+
 '<p><b>Change one thing</b> · With “'+esc(a)+'” the result is “'+esc(experiments.compute(l.id,a))+'”. Switch to “'+esc(b)+'” and the result becomes “'+esc(experiments.compute(l.id,b))+'”.</p>'+
 (termList.length?dictionary(termList):'')+'<p>'+link('#/plan/terms','Find a term')+'</p>'
}
function prepare(l){
 const prior=pathway.reference(l,-1)
 const keys=words(l.name+' '+l.meaning).slice(0,4)
 const ready=prior?'<p>Can you explain '+esc(prior.name)+'?</p><details><summary>Check your explanation</summary><p>'+esc(prior.meaning)+' '+ref(prior)+' · Review this concept</p></details>':'<p>No previous lesson needed.</p>'
 return '<details class="helpF"><summary>Before you start · words and prerequisites</summary>'+ready+(keys.length?dictionary(keys):'')+'<p>Try explaining the starting value and one change in your own words.</p>'+link('#/plan/terms','Glossary')+'</details>'
}
function coaching(l,ok){
 const q=$('.guide-copy .quiz p')
 if(!q)return
 q.parentElement.querySelector('.coachF')?.remove()
 const reminder=reviewDate(l)
 if(ok){
  const next=pathway.reference(l,1)
  const missing=l.labels?[0,1,2].find(j=>!scores[l.id+j]||workshop.misses[l.id+'-q'+j]):undefined
  const remaining=l.steps.findIndex((_,j)=>!visitedSteps[l.id+'-'+j])
  const guide=missing!==undefined?link(href(l,[2,4,6][missing]),'Try the next check'):!l.labels&&remaining>=0?link(href(l,remaining),'Visit the missing step'):next&&next.m===l.m?link(href(next,0),'Next · '+next.name):link(examURL(modules[l.m]),'Review this module')
  q.insertAdjacentHTML('afterend','<div class="coachF">'+guide+(reminder?'<p>Next review · '+new Date(reminder).toLocaleDateString()+'</p>':'')+'</div>')
 }else{
  q.insertAdjacentHTML('afterend','<details class="coachF helpF" open><summary>Walk through another example</summary>'+simple(l)+link(experiments.url(l,step),'Try it step by step')+'</details>')
 }
}

function reviewStep(l){
 const n=[0,1,2].find(j=>workshop.misses[l.id+'-q'+j])
 return l.labels&&n!==undefined?[2,4,6][n]:l.steps.length-1
}
function due(){
 return pathway.referenceOrder.filter(l=>workshop.misses[l.id]||journal[l.id]&&(!journal[l.id].ok||Date.now()>=reviewDate(l)))
}
function mastered(m){
 return exams[modules.indexOf(m)]?.passed&&m.items.every(l=>done.has(l.id)&&!workshop.misses[l.id]&&journal[l.id]?.ok!==false)
}
function words(text){
 return Object.keys(terms).filter(t=>new RegExp('\\b'+t+'s?\\b','i').test(text))
}
function dictionary(keys){
 return '<dl class="termsP">'+keys.map(t=>'<dt>'+esc(t)+'</dt><dd>'+esc(terms[t])+'</dd>').join('')+'</dl>'
}
function tools(l){
 const m=modules[l.m],n=stage(m),prev=pathway.orderedModules[n-1]
 const text=[l.name,l.meaning,l.input,l.why,...l.steps.map(s=>s.body)].join(' ')
 const termsHere=words(text)
 info(l.name,'<div class="supportP"><p><b>Before this lesson</b> · '+(l.pos?ref(m.items[l.pos-1]):prev?link('#/learn/'+(pathway.byModule(modules.indexOf(prev))+1),prev.name):'No background needed')+'</p><p><b>Goal</b> · '+esc(l.rule||l.question||l.goals.at(-1)[1])+'</p><p>'+link(examURL(m),'Take the module exam')+' · '+link('#/plan','My plan')+'</p><button id="pinP" type="button"></button><label>Private lesson note<textarea maxlength="2000" rows="4"></textarea></label><p role="status"></p>'+(termsHere.length?'<h3>Words in this lesson</h3>'+dictionary(termsHere):'')+link('#/plan/terms','All terms')+'</div>')
 const pin=$('#pinP'),box=$('.supportP textarea'),msg=$('.supportP [role]')
 const label=()=>{pin.textContent=marked[l.id]?'Remove bookmark':'Bookmark lesson';pin.setAttribute('aria-pressed',!!marked[l.id])}
 label()
 pin.onclick=()=>{if(marked[l.id])delete marked[l.id];else marked[l.id]=true;desk.track('pin-'+l.id,!!marked[l.id]);label()}
 box.value=notes[l.id]||''
 box.oninput=()=>{if(box.value)notes[l.id]=box.value;else delete notes[l.id];msg.textContent=save('lessonNotes',notes)?'Saved on this device.':'In this tab only. Copy before leaving.'}
}
const goals=`Name the screen, service and stored record behind a reservation.
Distinguish work on your device from work that needs a remote computer.
Locate the host, path and query in a book link.
Trace a single click through a request and a response.
Sketch the search, empty and error states for a reader.
Reserve a book with only the keyboard and identify what a screen reader announces.
Predict which settings survive a refresh and signing out.
Write one user story with a measurable acceptance test.
Find a task that blocks input and choose when to run it.
Choose one owner for availability shown on several screens.
Explain when a visible button becomes ready to use.
Decide which checks must run on the server.
Change a response without breaking an older client.
Turn a borrower and their loans into related records.
Separate signing in from checking who can view a loan.
Decide when a reader’s information should be collected and deleted.
Choose between asking for updates and receiving them automatically.
Decide which information may be stale and for how long.
Show why only one of two competing reservations can succeed.
Split a response deadline across calls and leave time for recovery.
Retry a reminder without sending the same notice twice.
Justify keeping a feature in one service or separating it.
Recover a reservation when a later step fails.
Reconcile an offline edit after reconnecting.
Trace a change from a branch through review to release.
Choose tests that cover both success and failure.
Place the app and database on separate access boundaries.
Plan a change while old and new versions are running.
Select a signal that reveals failed reservations.
Restore service and communicate the impact to readers.
Set a time target and estimate the cost of meeting it.
Defend a design with test evidence and a recovery plan.`.split('\n')
function intro(i,basic){
 const keys=words(basic+' '+goals[i])
 return '<div class="prepP"><b>Goal</b> · '+esc(goals[i])+'<br><b>Before you start</b> · '+(i?link(pathway.url(i-1),pathway.chapters[i-1][0]):'No experience needed')+(keys.length?'<details><summary>Words to know · '+keys.length+'</summary>'+dictionary(keys)+'</details>':'')+'</div>'
}
const units=[
 ['First click','Follow data from a screen to a server.','studio/workshop/requests','Inspect a request'],
 ['Usable screens','Explain structure, access and saved state.','build/1','Build the first page'],
 ['Interactive apps','Follow events, rendering and backend validation.','studio/workshop/editor','Try the code lab'],
 ['API and data','Protect records and check who may see them.','studio/workshop/access','Check permissions'],
 ['Concurrency','Verify consistent data under competing updates.','studio/workshop/inventory','Prove a rollback'],
 ['Reliable systems','Plan for failures, retries and recovery.','studio/workshop/incidents','Resolve an incident'],
 ['Releasing software','Test a change and roll it out safely.','studio/workshop/release','Rehearse a release'],
 ['Independent project','Demonstrate a working service and defend your design.','studio/desk/review','Prepare a review']
]
function dashboard(root){
 const passed=pathway.passed
 const chapters=pathway.chapters,list=pathway.referenceOrder
 const finished=chapters.filter((_,i)=>passed[i]).length
 const start=placement.lesson||0
 const ahead=chapters.findIndex((_,i)=>i>=start&&!passed[i])
 const next=ahead>=0?ahead:chapters.findIndex((_,i)=>!passed[i])
 const review=due(),missed=workshop.recommend().pending[0],weak=missed||review[0],more=list.find(l=>!done.has(l.id))
 const incomplete=pathway.orderedModules.find(m=>!mastered(m))
 const nextURL=weak?href(weak,reviewStep(weak)):next>=0?pathway.url(next):more?href(more,0):incomplete?examURL(incomplete):'#/studio/desk/project'
 const nextTitle=weak?'Review '+weak.name:next>=0?pad(next+1)+' · '+chapters[next][0]:more?'Practise '+more.name:incomplete?'Exam · '+incomplete.name:'Build your own service'
 const started=list.filter(l=>journal[l.id]||done.has(l.id)||l.steps.some((_,i)=>visitedSteps[l.id+'-'+i])).length
 const stats=[['References opened',started,252],['References completed',done.size,252],['Modules mastered',modules.filter(mastered).length,39],['Guided decisions',finished,32],['Workshops',workshop.progress(),10],['Current projects verified',[0,1,2].filter(desk.fresh).length,3],['Guided builds',Object.keys(academy.wins).length,20],['Project challenges',Object.values(builds).filter(v=>v==='verified').length,37]]
 root.innerHTML='<div class="planHero"><div><small>MY LEARNING PLAN</small><h1>Start from Zero</h1><p>Begin with 32 guided lessons about a library app. The 252 shorter references explain individual concepts. Open them when you need more detail.</p><div class="controlsA"><a class="goA" href="'+nextURL+'">'+esc(nextTitle)+' →</a>'+link('#/plan/level','Check my starting point')+'</div><p>'+link('#/learn/1','Start at lesson 01')+' · '+link('#/roadmap','Browse all 32 lessons')+'</p></div><div><h2>Today · 25 minutes</h2><p>5 min · Recall yesterday’s example.</p><p>10 min · Predict the next step, then play it.</p><p>10 min · Try a different input and explain the result.</p><p>'+link('#/plan/saved',review.length+' due for review')+' · '+link('#/studio/desk/sync','Sync & offline lessons')+'</p></div></div>'+menu+
 '<section><h2>Progress</h2><div class="metersP">'+stats.map(([title,n,d])=>'<div><strong>'+n+' / '+d+'</strong>'+title+'<progress aria-label="'+title+'" value="'+n+'" max="'+d+'"></progress></div>').join('')+'</div><p>Opening a reference starts it. Complete its checks, then pass the module exam after completing every reference in that module to show mastery. A missed question brings it back for review.</p></section>'+
 '<h2>Eight-week plan</h2><p>Use one guided lesson each day for four days. On day five, try the lab. Finish the week with review and an exam. Move at your own pace.</p><div class="weeksP">'+units.map(([title,goal,url,task],w)=>{
  const group=pathway.orderedModules.filter(m=>Math.floor(pathway.byModule(modules.indexOf(m))/4)===w)
  return '<details '+(w===Math.floor((next<0?31:next)/4)?'open':'')+'><summary>Week '+(w+1)+' · '+title+' · '+chapters.slice(w*4,w*4+4).filter((_,j)=>passed[w*4+j]).length+'/4</summary><p>'+goal+'</p>'+chapters.slice(w*4,w*4+4).map((r,j)=>'<p>'+link(pathway.url(w*4+j),(passed[w*4+j]?'✓ ':'')+'Day '+(j+1)+' · '+r[0])+'</p>').join('')+'<p>'+link('#/'+url,'Day 5 · '+task)+'</p><p>Days 6–7 · '+group.map(m=>link(examURL(m),m.name)).join(' · ')+'</p></details>'
 }).join('')+'</div><h2>Apply what you learned</h2><div class="controlsA">'+[['practice','Practice'],['architect','Architect'],['build','Build'],['projects','Real projects'],['studio','Labs'],['workspace','Build an app'],['studio/desk/project','Project Studio'],['studio/desk/deploy','Deploy'],['studio/desk/diagnose','Debug'],['studio/desk/review','Project review'],['industry','Level 3 · Production engineering']].map(([url,t])=>link('#/'+url,t)).join('')+'</div>'
 if(placement.result)root.querySelector('.planHero').insertAdjacentHTML('afterend','<p>Starting check · '+esc(placement.result)+' · '+link(pathway.url(placement.lesson),'Recommended lesson '+pad(placement.lesson+1))+'</p>')
}
function notebook(root){
 const reminders=due()
 root.innerHTML=menu+'<h1>Notebook</h1><p>Missed checks return immediately. A successful review moves your next check to 1, 3, 7, 14 or 30 days. Repeating it early does not postpone the reminder. Notes and recent steps stay local.</p><h2>Review reminders</h2>'+ (reminders.map(l=>'<p>'+ref(l,reviewStep(l))+'</p>').join('')||'<p>Nothing due yet.</p>')+schedule()+'<h2>Saved lessons</h2>'+(pathway.referenceOrder.filter(l=>marked[l.id]||notes[l.id]).map(l=>'<article>'+ref(l)+'<p class="privateP">'+esc(notes[l.id]||'')+'</p></article>').join('')||'<p>Open “Notes & terms” in a reference to add a note or bookmark.</p>')+'<h2>Recently opened</h2>'+historyList.map(r=>'<p>'+ref(lessonIndex(r.id),r.i)+' · Step '+(r.i+1)+'</p>').join('')
}

const diagnostic=[
 [0,'What is a program?','Instructions a computer follows','A computer monitor','A network address','A monitor shows output and an address identifies a location. A program tells a computer what to do.'],
 [3,'A reader clicks Reserve. Which part checks the shared stock?','The backend service','The button color','The page title','The button starts the request. Only a service with access to shared records can check all reservations.'],
 [6,'After a refresh, where can the browser recover a saved preference?','Local storage','An ordinary variable on the old page','A mouse pointer','Refreshing creates a new page. The browser can read previously saved data.'],
 [12,'What should a product API do with a negative quantity?','Reject it and explain the rule','Store it silently','Assume the browser checked it','Input validation belongs on the server even when the form includes checks.'],
 [18,'Only one seat remains. Two people reserve it. Which design prevents a double booking?','Make a single conditional database change','Read availability separately before each write','Accept both and refresh the page','A separate read can be stale before the write. Check and change together.'],
 [24,'A release works for new clients but fails on older phones. What evidence matters?','Run both client versions against the release','Check only the new client','Check the app icon','Compatibility tests must include the clients that people still use.']
]
function radio(name,row){
 return '<fieldset><legend>'+esc(row[0])+'</legend>'+shuffle(row.slice(1,-1)).map((v,i)=>'<label><input required type="radio" name="'+name+'" value="'+(v===row[1]?1:0)+'">'+esc(v)+'</label>').join('')+'<p hidden></p></fieldset>'
}
function feedback(box,ok,text){
 const p=box.querySelector('p');p.hidden=false;p.className=ok?'goodP':'againP';p.textContent=(ok?'Correct. ':'Review. ')+text
}
function place(root){
 const questions=shuffle(diagnostic)
 root.innerHTML=menu+'<h1>Where should I start?</h1><p>Choose an answer for each situation. This suggests a starting lesson and never locks a topic.</p><form>'+questions.map((q,i)=>radio('q'+i,q.slice(1))).join('')+'<button class="goA">Show my recommendation</button><div class="summaryP" role="status" tabindex="-1"></div></form>'
 const form=root.querySelector('form')
 form.onsubmit=e=>{
  e.preventDefault()
  const misses=[]
  questions.forEach((q,i)=>{
   const ok=form.elements['q'+i].value==='1'
   if(!ok)misses.push(q[0])
   feedback(form.querySelectorAll('fieldset')[i],ok,q.at(-1))
  })
  placement.lesson=Math.min(...misses,24)
  placement.result=(questions.length-misses.length)+' / '+questions.length
  save('placement',placement)
  const box=form.querySelector('[role]')
  box.innerHTML='<h2>'+placement.result+' correct</h2><p>'+ (misses.length?'Start with the earliest concept you missed.':'Try a release exercise. Revisit earlier topics whenever you need them.')+'</p>'+link(pathway.url(placement.lesson),pathway.chapters[placement.lesson][0]+' →')+' · '+link('#/plan','My plan')
  box.focus()
 }
}
const orders=[
 ['Execute one ADD instruction','Fetch the instruction','Decode the operation','Read the two operands','Add the values','Write the result'],
 ['Open a new HTTPS connection with TCP and no cached address','Look up the host address','Establish the TCP connection','Complete the TLS handshake','Send the HTTP request','Receive the response'],
 ['Correct an empty form field','Submit the empty form','Show the required field error','Focus the invalid field','Type the missing value','Submit the corrected form'],
 ['Restore a preference from storage','Choose a theme','Save the selection','Reload the page','Read the saved theme','Apply the restored theme'],
 ['Run a queued callback','Register a click handler','Click the button','Start the callback','Update the text','Return from the callback'],
 ['Render an interactive page','Send a page request','Receive the HTML','Parse the document','Attach the event handler','Handle a click'],
 ['Check a signed-in user’s private record','Receive the request','Verify the session','Check access to the record','Read the authorized data','Return the permitted fields'],
 ['Test a change that fixes a bug','Reproduce the problem','Write a failing regression test','Implement the correction','Run the test again','Confirm the test passes'],
 ['Review a code change','Create a branch','Commit the change','Push the branch','Open a pull request','Merge the approved change'],
 ['Investigate a slow release','Observe the latency alert','Locate the slow request','Trace it to the changed service','Roll back the release','Confirm latency returns to normal'],
 ['Answer from a document collection','Receive the question','Retrieve relevant passages','Assemble the prompt','Generate a draft answer','Check it against the passages'],
 ['Follow a successful lookup','Click Search','Send the request','Read a record','Return a response','Display the record'],
 ['Reserve a book after signing in','Send the reservation','Check permission','Reserve stock in a transaction','Commit the transaction','Confirm the reservation'],
 ['Release an app from reviewed source','Build the artifact','Deploy the artifact to staging','Test the staged version','Promote that version','Check production health'],
 ['Diagnose one lookup','Capture the request ID','Find its query trace','Inspect the query plan','Apply the index change','Compare the new plan'],
 ['Trace a lost response','Submit an order','Commit the order','Lose the reply','Retry with the same operation ID','Return the saved receipt']
]
function arrange(box,steps){
 let state=shuffle(steps)
 if(state.every((v,i)=>v===steps[i]))state.reverse()
 let grabbed
 function draw(focus,action){
  box.innerHTML=state.map((t,i)=>'<li draggable="true"><span>'+esc(t)+'</span><button type="button" aria-label="Move '+esc(t)+' up" '+(!i?'disabled':'')+'>↑</button><button type="button" aria-label="Move '+esc(t)+' down" '+(i===state.length-1?'disabled':'')+'>↓</button></li>').join('')
  function move(i,j){
   if(!Number.isInteger(i)||j<0||j>=state.length)return
   state.splice(j,0,...state.splice(i,1));grabbed=null;draw(j,i<j?1:0)
   box.nextElementSibling.textContent=state[j]+' moved to position '+(j+1)+'.'
  }
  ;[...box.children].forEach((li,i)=>{
   li.ondragstart=e=>{grabbed=i;e.dataTransfer.setData('text/plain',String(i))}
   li.ondragend=()=>grabbed=null
   li.ondragover=e=>e.preventDefault()
   li.ondrop=e=>{e.preventDefault();move(grabbed,i)}
   li.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>move(i,i+(k?1:-1)))
  })
  if(focus!=null){
   const list=box.children[focus].querySelectorAll('button')
   list[list[action].disabled?1-action:action].focus()
  }
 }
 draw()
 return ()=>state.every((t,i)=>t===steps[i])
}
function math(m,n){
 const a=2+n%7,b=3+(n*3)%8
 if(m===1)return ['A register holds '+a+'. Add '+b+'. What number is stored?',a+b,'ADD combines the numbers. '+a+' + '+b+' = '+(a+b)+'.']
 if([5,7,8,10,11,12,13,14,33].includes(m))return ['An app makes '+a+' requests per page view. How many requests come from '+b+' page views with no cache?',a*b,'Multiply '+a+' requests by '+b+' views to get '+a*b+'.']
 if([28,29,30,31,32,36].includes(m))return ['A service has '+(a+b)+' replicas. During an update '+a+' are unavailable. How many can serve requests?',b,'Subtract the unavailable replicas. '+(a+b)+' − '+a+' = '+b+'.']
 if(m===37)return ['A prompt uses '+a+' passages of '+b+' tokens each. How many passage tokens are included?',a*b,'Multiply '+a+' passages by '+b+' tokens each.']
 if([2,9,19,23,35,38].includes(m))return ['Two requests take '+a+' ms and '+b+' ms one after the other. Total milliseconds?',a+b,'Sequential times add, so the duration is '+(a+b)+' ms.']
 if([15,16,17,18,24,34].includes(m))return ['Stock starts at '+(a+b)+'. A reservation of '+b+' commits once and the identical retry is ignored. How many remain?',a,'Subtract the committed quantity only once. '+(a+b)+' − '+b+' = '+a+'.']
 if([20,21,22,25,26,27].includes(m))return ['Of '+(a+b)+' checks, '+a+' passed. How many still need attention?',b,'Subtract the passing checks from the total. '+(a+b)+' − '+a+' = '+b+'.']
 return ['A shop displays '+a+' rows of '+b+' items. How many product cards should load?',a*b,'Each row contributes '+b+' cards, so multiply '+a+' × '+b+' = '+a*b+'.']
}
function exam(root,m){
 const k=modules.indexOf(m),entry=cases[k],draw=shuffle(m.items).slice(0,2)
 const taskForModule=[11,0,1,2,2,4,3,4,5,1,11,11,12,11,12,14,14,14,15,11,6,6,6,15,15,7,7,7,8,13,13,13,13,12,15,9,9,10,9]
 const order=orders[taskForModule[k]]
 const problem=math(k,Math.floor(Math.random()*50))
 const questions=draw.map(l=>{
  if(l.labels)return [...l.questions[2],l.rule+'. '+l.why]
  return diagramChecks.cases.get(l.id)
 })
 root.innerHTML=menu+'<h1>'+esc(m.name)+' exam</h1><p>Answer without hints. You need five correct tasks in one attempt. A new attempt shuffles questions and changes the numbers.</p><p>Before this exam · '+m.items.map(l=>ref(l)).join(' · ')+'</p><form>'+questions.map((row,i)=>radio('q'+i,row)).join('')+
 '<fieldset><legend>'+esc(entry[1])+' Choose two.</legend>'+shuffle([2,3,4,5]).map(j=>'<label><input type="checkbox" value="'+j+'">'+esc(entry[j])+'</label>').join('')+'<p hidden></p></fieldset><fieldset><legend>Calculate a result</legend><label>'+esc(problem[0])+'<input type="number" required step="any"></label><p hidden></p></fieldset><fieldset><legend>'+order[0]+'</legend><small>Drag the steps into order or use the arrow buttons.</small><ol class="sortP"></ol><div aria-live="polite"></div><p hidden></p></fieldset><button class="goA">Grade attempt</button><div role="status" tabindex="-1" class="summaryP"></div></form>'
 const form=root.querySelector('form'),sets=form.querySelectorAll('fieldset'),box=form.querySelector('[role]'),ordered=arrange(form.querySelector('ol'),order.slice(1))
 form.onsubmit=e=>{
  e.preventDefault()
  const picked=[...sets[2].querySelectorAll('input:checked')].map(x=>+x.value)
  if(picked.length!==2){box.textContent='Choose exactly two actions in the scenario.';sets[2].querySelector('input').focus();return}
  const checks=questions.map((row,i)=>[form.elements['q'+i].value==='1',row[1]+' · '+row.at(-1)])
  checks.push([picked.every(j=>j<4),entry[2]+'. '+entry[3]+'. '+entry[6]],[sets[3].querySelector('input').valueAsNumber===problem[1],problem[2]],[ordered(),order.slice(1).join(' → ')+'. Each step needs the result of the previous step.'])
  checks.forEach(([ok,why],i)=>{feedback(sets[i],ok,why);sets[i].disabled=true})
  const score=checks.filter(row=>row[0]).length
  exams[k]={passed:score===5,score}
  desk.track('exam-'+k,score)
  form.querySelector('.goA').disabled=true
  for(const node of form.querySelectorAll('li')){node.draggable=false;node.ondrop=null}
  box.innerHTML='<h2>'+score+' / 5 correct</h2><p>'+(mastered(m)?'Module mastered.':score===5?'Exam passed. Finish all reference checks and review misses for mastery.':'Read the feedback under each answer, then try again.')+'</p><button type="button">New attempt</button> · '+link('#/plan','My plan')
  box.querySelector('button').onclick=()=>{exam(root,m);root.querySelector('h1').scrollIntoView()}
  box.focus()
 }
}
function render(path){
 const root=$('main')
 root.className='architect planP'
 const id=path[1],m=pathway.orderedModules[Number(path[2])-1]
 if(id==='saved')notebook(root)
 else if(id==='terms'){
  root.innerHTML=menu+'<h1>Glossary</h1><label>Find a word or meaning<input type="search" id="wordF" autocomplete="off"></label><p role="status"></p><div id="resultsF"></div>'
  const field=$('#wordF')
  field.oninput=()=>{
   const list=Object.keys(terms).sort().filter(k=>(k+' '+terms[k]).toLowerCase().includes(field.value.trim().toLowerCase()))
   root.querySelector('[role=status]').textContent=list.length?list.length+' terms':'No match. Try a shorter word.'
   $('#resultsF').innerHTML=dictionary(list)
  }
  field.oninput()
 }
 else if(id==='level')place(root)
 else if(id==='exam'&&m)exam(root,m)
 else if(id==='exams')root.innerHTML=menu+'<h1>Module exams</h1><p>Complete the references and pass the exam to master each module. Select a module to try five tasks.</p><div class="weeksP">'+pathway.orderedModules.map((m,i)=>{
  const x=exams[modules.indexOf(m)]
  return '<article><h3>'+pad(i+1)+' · '+esc(m.name)+'</h3><p>'+m.items.filter(l=>done.has(l.id)).length+' / '+m.items.length+' complete · '+(mastered(m)?'Mastered':x?'Last attempt '+x.score+'/5':'Exam not attempted')+'</p>'+link(examURL(m),'Take exam →')+'</article>'
 }).join('')+'</div>'
 else dashboard(root)
}
function restore(state){
 for(const [current,fresh] of [[marked,state.savedLessons],[exams,state.exams]]){
  for(const k of Object.keys(current))delete current[k]
  Object.assign(current,fresh)
 }
}
return {restore,simple,prepare,coaching,reviewDate,intro,render,remember,tools,attempt,mastered,examURL,words,dictionary,shuffle,cases,math,orders,due}
})()
