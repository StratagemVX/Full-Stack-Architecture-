// Fields: title, lesson group, example, stages, state changes, design trade-off, symptom, repair, tempting mistake.
const architecture=(()=>{
const rows=`
Files, memory & processes|1|Open a saved shopping list|Disk,Memory,Screen|The disk keeps a file after shutdown. A process is a running program that asks for the file.~The operating system copies the bytes into temporary working memory called RAM.~The program turns those bytes into readable items. Unsaved edits exist only in memory.|Memory is fast for work in progress. Persistent storage keeps changes after the program closes.|An edit vanished after a restart.|Save the new version to persistent storage and reopen it.|Give the program more memory
How a browser finds a site|2|Visit shop.test/products|DNS,Connection,Web server|DNS looks up the network address for the name shop.test.~In this example TCP connects to port 443 and TLS verifies the server identity and protects the exchange.~HTTP asks for /products and receives a page. A 404 means a server answered.|A cached address avoids another lookup but can temporarily point at the old host.|The name resolves, but the page returns 404.|Check the requested path against the server routes.|Replace the DNS resolver
Static or dynamic pages|8|Open a shop and then a private cart|Visitor,Page host,Cart service|The visitor requests a shared catalogue page.~The host can return a previously built file to everyone.~A separate request loads only this customer’s current items.|Static generation saves work for common pages. Server rendering can personalize the first response but costs work per request.|Two visitors see the same private cart.|Keep personal responses out of shared caches.|Cache every page by URL
Plan a useful first release|0|Offer campus lunch pickup|Student,Kitchen,Pickup|A student needs to reserve lunch before class. Write this outcome before choosing tools.~A kitchen accepts an order only while portions remain. That rule defines the first release.~Success means one confirmation with one pickup number. Measure waits at lunchtime.|An MVP tests one complete outcome cheaply. Adding delivery and rewards now introduces more roles and failure cases.|The prototype has menus but students cannot collect food.|Define an acceptance test from reservation to pickup.|Add personalised recommendations first
Choose your stack|33|Pick a home for a two-person project|Needs,Options,Decision|List the number of maintainers, the budget and the strongest data rule.~Compare a single application with independently released services.~Record why a single release fits today and the workload that would justify a split.|A modular monolith keeps local transactions simple. Separate services allow independent releases at the cost of network failure handling.|A small team spends most of its week coordinating releases.|Group closely related changes behind modules in one deployment.|Create a separate service for every screen
Frontend architecture|7|Add two books to a cart|Button,Cart state,Badge|The frontend is the part the shopper sees. A button sends an event when clicked.~One shared cart stores two book IDs. State means the values the screen currently remembers.~The badge reads that same list and displays 2. Opening the cart must show both books.|Keep private widget state local. Share a value when several screens must agree on it.|The badge says 2 but the cart is empty.|Read both views from the same cart state.|Make each view keep another independent copy
Browser internals|4|Render a product card|DOM,Layout,Paint|The browser turns HTML into a tree of elements called the DOM.~Style rules determine sizes. Layout calculates where each box goes.~Paint fills the boxes. A large image arriving late can move the button beneath it.|Server-rendered markup can show useful content early. Client rendering moves more work into the visitor’s browser.|A button jumps as the cover image loads.|Reserve image dimensions before the download finishes.|Increase the number of network retries
Inside the backend|10|Apply a discount|Router,Service,Repository|The backend runs on a server. Its router matches the path and shared middleware checks the request.~A controller passes validated input to the pricing service. The service computes the discount using trusted prices.~A repository handles storing the final amount and reading it back.|Separate rules from storage for easier tests. A tiny read-only endpoint may need fewer layers.|The mobile and desktop apps calculate different final prices.|Make one server pricing rule authoritative for both clients.|Duplicate discount rules in each client
Communication patterns|12|Choose how to track an order|Request,API,Update|An API defines what one program can ask another to do. A REST endpoint can return a snapshot of one order.~GraphQL lets clients select fields. RPC names a remote operation. Neither automatically delivers future updates.~A webhook can notify a partner. A persistent stream can update an open browser.|Polling is simple but creates repeated requests. A webhook reduces empty work but needs delivery checks and retries.|A partner polls thousands of unchanged orders every minute.|Send signed change notifications and reconcile missed events.|Poll every order more often
Reliable API contracts|14|Retry checkout safely|Client,Order API,Receipt|A request carries quantity and a stable operation key, buy-81.~The service validates the body and records the key and order together. A repeated key with a different body is a conflict.~If the same request returns, send the original receipt. Use pagination to read a long order history.|Retries help a temporary failure. Without deduplication they can repeat a purchase.|The reply is lost after order 81 was saved.|Retry the same operation key and recover the original receipt.|Generate a new purchase key on every retry
Store related data|15|Find Mira’s orders|Customers,Orders,Items|A table groups similar records. Each row has a unique primary key, like customer 7.~Two orders point to 7 using a foreign key, a reference to the customer.~Order lines connect each purchase to the selected books and quantities.|Relational tables enforce references. Documents can keep a whole frequently read object together but duplicate changing facts.|An order points to a customer who never existed.|Require a foreign key to an existing customer.|Copy the customer name into every new order
Transactions & indexes|16|Sell the final copy|Stock,Transaction,Order|An index helps locate book 42 quickly. It adds work when records change.~A transaction groups changes. Reduce stock only if a copy is still available and check that a row changed.~Commit the order with the reservation or undo both changes. A second buyer must see a conflict.|An index speeds a lookup. Only a correct write rule and transaction prevent a double sale.|Two buyers both read stock 1 before either pays.|Reserve conditionally and commit the order and reservation together.|Add an index without changing how stock is updated
Verify identity|21|Sign in to a private dashboard|Visitor,Identity,Session|Authentication answers who you are. The visitor signs in through a trusted provider.~OpenID Connect conveys identity. OAuth alone delegates access to a resource.~The app verifies the result and issues a protected session reference. Expiration ends that access.|A server session simplifies immediate revocation. Signed tokens can be checked locally but require expiry and revocation planning.|A user who signed out can still reopen a private screen with the old session.|Invalidate the session and verify a protected request is refused.|Hide the sign-out button
Check permissions|20|Read a delivery address|Session,Policy,Record|Use the verified identity from the session.~Authorization decides what that identity may do. Check the role and the order owner.~Return the address only to an allowed reader and only when needed.|A role describes common duties. Ownership limits access to one person’s records. Many systems need both.|A signed-in shopper can read someone else’s receipt.|Enforce ownership in the server query and test a different account.|Hide the receipt link on the page
Protect user data|22|Submit a customer review|Form,Validation,Display|Treat every submitted field as untrusted input. Collect only what the feature uses.~Enforce length and shape on the server. Bind values separately from database instructions.~Display the review as plain text and keep private fields out of logs.|Early browser checks improve feedback. Server checks apply consistently to every client.|An invalid review is stored despite the form warning.|Validate at the service boundary and test rejected input.|Rely exclusively on browser validation
Connect the full stack|0|Show a real receipt|Checkout,Server,Screen|The frontend sends book 42 and quantity 2. Show a pending state.~The server reads ₹250 per book, records the order and returns total 500.~The screen reads total and displays ₹500. On failure keep the basket so the shopper can recover.|Optimistic updates feel fast. Waiting for confirmation prevents a false payment success.|The server saved an order but the receipt shows an empty amount.|Compare the response field with the one used by the screen.|Retry payment until a number appears
Files & media|17|Publish a cover picture|Upload,Storage,Edge|The app checks permission and limits the size and kind of file accepted.~Object storage holds the bytes. A worker creates a thumbnail and the database keeps its reference.~A content delivery network (CDN) stores the public thumbnail near readers.|Local files are easy on one machine. Shared object storage survives replacement of a web server but needs access controls.|A replacement server cannot find yesterday’s images.|Persist objects separately and store stable references.|Keep uploads only in temporary server folders
Real-time updates|13|Watch a courier move|Courier,Stream,Map|The courier sends position 81 with a timestamp.~A server checks the delivery and sends an ordered event to subscribers.~The map applies newer positions. After reconnecting it fetches missing state.|Server-sent events suit one-way updates. WebSockets allow both sides to send frequently but need connection management.|The map moves backwards when an older message arrives.|Ignore stale positions using the sequence number.|Always draw the last packet to arrive
Caching|19|Read a product price twice|Browser,Cache,Origin|The browser asks for book 42. A cache is a reusable copy of a previous answer.~A hit serves the stored answer. A miss asks the original source and stores a fresh copy.~The origin owns the current price. On a change invalidate old copies or bound their lifetime.|A CDN shares public content near readers. An application cache such as Redis can reuse server lookups. Neither replaces authoritative checkout data.|Checkout shows a price from yesterday’s cached page.|Recheck the authoritative price and refresh stale copies.|Keep cached prices forever
Background work|24|Send a receipt after purchase|Order,Queue,Worker|The order commits with an event record so the notification can be retried.~A queue holds pending work until a worker is free.~A worker sends the receipt once per event ID and marks it handled. Repeated failures go to review.|Synchronous work gives an immediate result. A queue absorbs bursts but introduces delayed completion.|A receipt was sent twice after a worker restarted.|Deduplicate using the event ID and provider delivery record.|Disable order checks and resend the full queue
Testing strategy|25|Verify a booking limit|Rule,Integration,Journey|A unit test checks one rule such as remaining seats greater than zero.~An integration test runs two booking attempts against the same test database.~An end-to-end test checks the visible confirmation. A load test repeats the journey under realistic demand.|Small tests locate rule failures quickly. A full browser test catches broken connections but costs more to run.|Each unit passes yet the confirmation never appears.|Exercise the complete journey and inspect the response contract.|Run the same isolated calculation more times
Debug with evidence|35|Find a slow receipt|Metric,Trace,Log|A metric counts many requests. The slowest five percent now take more than two seconds.~A trace follows one request ID across services. The data read accounts for 1.8 seconds.~A log records a slow query for the same ID. Check the plan and repeat the timing.|Metrics reveal trends. Traces locate delays. Logs explain individual events but need careful privacy controls.|The average looks healthy while a few orders time out.|Inspect tail latency and trace one affected request.|Rely on average response time alone
Collaborate on changes|28|Review a new returns policy|Branch,Review,Merge|A branch isolates a change from the shared working version.~A pull request shows the difference, test results and reviewer comments.~Merge the reviewed revision after checks pass. Keep a record of the change for rollback.|Short branches reduce conflicts. Long-running branches isolate work but drift away from the shared version.|A change overwrites a teammate’s newer policy.|Resolve the difference together and rerun checks on the merged version.|Discard the newer version without review
Publish a site|29|Release a catalogue|Build,Staging,Domain|The build produces a versioned package from reviewed source.~Staging is a rehearsal with separate test data and configuration.~A domain points to the public host. A valid TLS certificate protects the connection. Check the live page.|A static host suits files. A running service is needed for live writes, whether on a server or a managed function.|The preview works but production has no database connection.|Verify the production configuration and test a harmless health check.|Copy private credentials into the public page
Automate releases|32|Release to a small group|Pipeline,Canary,Rollout|Continuous integration checks each change. Build one image containing the app and its runtime dependencies.~Send a small percentage of traffic to the new version and compare error rates.~Promote the same image or route back to the known good one. Keep schema changes compatible.|A canary limits exposure during gradual release. Blue-green uses two environments for rapid switching but costs more.|Errors spike only on the new version.|Stop the rollout and restore the healthy version.|Route all traffic to the failing release
Cloud building blocks|31|Host a campus shop|Public edge,Compute,Private data|The public entry point receives requests and forwards only allowed traffic.~Compute runs the application. More instances can share stateless work.~The database is reachable through restricted internal access. Store recovery copies separately.|Managed functions fit intermittent work. Long-running servers may suit steady demand and persistent connections.|Adding a second instance signs visitors out at random.|Use a shared session store or another consistent identity strategy.|Keep each session only on the first server
System boundaries|33|Separate search from checkout|Storefront,Checkout,Search|The store presents one experience to the customer.~Checkout needs strong order and stock guarantees. Keep those rules together.~Search can read a separate index that updates after the order commits.|A modular application is easier to operate early. Microservices isolate scaling and releases but need monitoring and reliable messages.|Slow search prevents an otherwise healthy purchase.|Isolate search work and let checkout proceed independently.|Require every purchase to refresh the search index first
Recover from outages|36|Restore after a bad update|Primary,Backup,Restore|A replica can continue service after a machine fails but may also copy a bad change.~Keep a separate recovery point. RPO is the acceptable amount of lost data measured in time.~Restore into an isolated environment and verify records. RTO is the target time to resume service.|Failover restores availability quickly. A backup can recover earlier state at the cost of restore time.|A mistaken deletion has reached the replica.|Restore an earlier snapshot separately and reconcile valid later changes.|Assume switching to the replica brings deleted records back
Capacity & cost|38|Handle 120 requests each second|Demand,Instances,Headroom|Measure requests per second at peak time. Each instance handles 50 per second in this example.~Three instances serve 150 per second. Losing one leaves capacity for 100.~A fourth instance leaves 150 after a failure. Check database limits and monthly cost before buying more.|Vertical scaling buys a larger machine. Horizontal scaling adds copies and requires traffic distribution and shared state.|A three-instance shop slows down during maintenance.|Provision for one unavailable copy and retest the remaining capacity.|Plan for average traffic only
Defend your own design|34|Plan an independent service|Brief,Design,Review|Choose a real user and a measurable outcome. State what you will leave out.~Draw a path from that user to the stored result. Name the access rule and the failure response.~Stress the design, export it and ask a peer to challenge a decision before implementation.|A reusable template speeds a first draft. Starting blank tests whether you can choose components independently.|The diagram looks complete but nobody can explain what happens if storage fails.|Rehearse the failure and write a testable recovery plan.|Add more icons to the diagram
`.trim().split('\n').map(r=>r.split('|'))

const decisions=`
SQL|Document storage|Join customer, booking and payment records with foreign keys|Read a whole product description with varying optional fields|Relationships and constraints are central. Complex joins may cost more.|Related details can live together. Duplicated facts need a consistency strategy.|10
PostgreSQL|MongoDB|Prevent overlapping room reservations with a database range constraint|Store a catalogue of nested device configurations using the team’s existing document model|Range constraints fit this booking rule. Plan indexes and migration work.|Nested documents fit the current access pattern. Validate shapes and avoid unbounded arrays.|11
REST|GraphQL|Cache a common public catalogue response at a standard URL|Let several clients request different combinations of fields in one operation|Resource URLs fit ordinary HTTP caching. Clients may need more than one request.|Clients select fields. Bound query complexity and check access per resource.|8
REST request|WebSocket|Request a receipt once on demand|Exchange rapid messages in both directions during a game|One request has a clear completion. Frequent polling adds overhead.|An open connection avoids repeated setup. Reconnect and replay missed messages.|17
WebSocket|Server-sent events|Both participants edit a shared document continuously|Stream progress from the server to a browser over a single one-way feed|Two-way messages support collaboration. Order updates and handle reconnections.|The browser receives a stream. Send commands separately with HTTP.|17
Server session|Signed access token|Immediately invalidate a stolen session reference centrally|Verify short-lived claims locally at several services without a central read per request|A shared session store enables revocation but adds a dependency.|Verify issuer, audience, signature and expiry. Immediate revocation needs additional state. JWT is a token format.|12
Single deployment|Microservices|A small team needs simple local transactions|Separate teams need independent releases and sharply different scaling|Fewer network hops simplify operations. The whole app is released together.|Teams gain isolation but need timeouts, tracing and recovery plans.|26
Scale up|Scale out|A memory-bound job fits comfortably on one larger host|Keep serving stateless traffic when one copy fails|A larger machine is simple but still a failure point.|Multiple copies improve availability. Share durable state and monitor the database.|28
Redis cache|Durable database|Reuse a popular search result for 30 seconds|Keep the authoritative record of a confirmed purchase|A memory cache can lower latency. Define expiry and a fallback on a miss.|Transactions protect the durable record. Plan backups and restore tests.|18
CDN|Origin service|Reuse the same public cover image close to many readers|Verify the latest private invoice at the authoritative source|Edge delivery saves origin bandwidth. Invalidate outdated assets.|The service checks ownership and freshness but carries the request load.|16
Containers|Virtual machines|Package several applications that share a host kernel|Run a workload that needs a separate guest kernel|Images bundle runtime files and start quickly. Host-kernel compatibility matters.|A full guest OS adds flexibility and isolation at a memory and startup cost.|24
Managed functions|Resident servers|Run short image jobs in unpredictable bursts|Maintain a long-lived process with steady traffic and fine control over connections|Pay for invocations under many pricing models. Check startup time and runtime limits.|Always-on capacity can be predictable. Maintain and scale the process.|25
Polling|Webhooks|A legacy provider only exposes a status endpoint|A partner supports signed notifications when an order changes|Scheduled reads are easy to retry. Select an interval that bounds staleness and cost.|Events reduce empty requests. Verify the sender and deduplicate retries.|8
Synchronous|Asynchronous|Confirm immediately whether a seat was reserved|Generate a weekly report that takes several minutes|The caller gets a final result but waits for the dependency.|Return a job ID promptly. Track progress and failures separately.|19
Server rendering|Client rendering|Show personalized HTML in the first response|Keep an already loaded interactive dashboard updating in the browser|The server prepares markup for each request. A static build can precompute shared pages instead.|A browser can update local state without reloading. Budget download and rendering time.|6
Modular monolith|Distributed services|Preserve domain boundaries inside a single release|Isolate search outages from a checkout team’s release schedule|Define module interfaces and keep cross-module writes explicit.|Network boundaries help isolate work. Use reliable events and tolerate delays.|4
`.trim().split('\n').map(s=>s.split('|'))
function compareLab(){
 main.innerHTML='<h1>Which design fits?</h1><p>Make a choice for a specific constraint. Then switch the requirement and see when the other design becomes useful.</p>'+select('pairA','Technology comparison',decisions.map(([a,b])=>a+' / '+b))+'<div id="choiceA"></div>'
 let task=0
 function draw(){
  const j=num('pairA'),r=decisions[j]
  $('#choiceA').innerHTML='<div class="noteA"><small>DESIGN BRIEF</small><h2>'+esc(r[2+task])+'</h2></div><div class="formsA">'+[0,1].map(k=>'<section><h2>'+esc(r[k])+'</h2>'+btn('Choose '+r[k],'choose'+k)+'<p class="answerA"></p></section>').join('')+'</div><p id="choiceResult" role="status"></p><div class="lineA">'+btn('Switch requirement','switch')+link('Explore this topic →','level',r[6])+'</div>'
 }
 $('#pairA').onchange=()=>{task=num('pairA')%2;draw()}
 active=op=>{
  if(op==='switch'){task=1-task;return draw()}
  const r=decisions[num('pairA')]
  document.querySelectorAll('.answerA').forEach((x,k)=>x.textContent=r[4+k])
  $('#choiceResult').textContent=(+op.at(-1)===task?'✓ Good fit. ':'Reconsider this constraint. ')+r[task]+' fits this brief. '+r[4+task]
 }
 draw()
}
const evidence=`
list.txt · saved 2 items|RAM · 2 items + 1 unsaved edit|Restart · 2 saved items remain
shop.test → 192.0.2.1|TCP 443 → TLS established|GET /products → 200 OK
GET /shop|Shared HTML · 1 cached copy|Private cart · customer 7
Need · lunch before class|Rule · 1 portion remaining|Receipt P24 · 0 portions left
Team · 2 people|1 release or 4 services?|Record decision · 1 release
Click · add book 42 twice|Items · [42, 42]|Badge · 2
article → image + button|Image box · 240 × 180|Paint · button stays at y = 180
POST /discount · book 42|₹250 less 10%|Stored total · ₹225
GET /orders/81|Order 81 · packed|Webhook · order.shipped
POST /orders · key buy-81|Saved 81 · reply lost|Retry buy-81 → same order 81
Customers · id 7|Orders · 81 and 82 → customer 7|Lines · 81 → book 42 × 2
Book 42 · stock 1|Buyer A · 1 → 0|Buyer B · 409 · stock remains 0
Visitor · signed out|Provider · identity verified|Session · expires in 15 min
Mira · user 7|Order 81 · owner 7|7 matches 7 → 200 OK
Review · 42 characters|Validated · limit 200|Rendered as text · 1 review
Book 42 × 2|201 · total 500|Receipt · ₹500
Cover · 2 MB|Thumbnail · 48 KB|Public edge copy · 48 KB
Courier · event 81|Delivered · 81 then 80|Map · 81 retained
GET /books/42|Miss → fetch → store|Second read · hit · 0 extra origin reads
Paid · order 81|Queued · receipt 81|Sent once · queue 0
Rule · stock > 0|2 attempts · 1 seat|1 success · 1 conflict
P95 · 2.1 seconds|Request R7 · DB 1.8 seconds|Log R7 · inspect query plan
Branch · returns|Pull request · tests passed|Main · updated policy
Build · release 12|Staging · smoke test passed|Public host · release 12
Image · v13|5% traffic · errors rising|Rollback · v12 at 100%
Incoming · 80 requests/s|Two copies · 40 requests/s each|One shared session store
Product page · book 42|Checkout · stock 0|Search index · update pending
Deletion copied to replica|Restore point · 09:00|Verify counts before switching
Demand · 120 requests/s|3 copies minus 1 → 100/s|4 copies minus 1 → 150/s
Goal · one seat per student|Student → Booking → Seats|Verify two simultaneous requests
`.trim().split('\n').map(s=>s.split('|'))
function caseNotes(j){
 const x=journeys[j],s=x.steps,find=cap=>s.find(v=>v.cap===cap)
 return [
 ['Problem',x.goal],['User action',x.action],['Roles and access',find('Access').body],['First release',x.initial+' → '+x.view],['Failure to prevent',projects[j][5]],['Success measure','Verify the transition to “'+x.view+'” and check how often “'+find('Failure').title+'” occurs.'],
 ['Frontend state',find('Input').body],['Request',find('Send').payload],['Handler',find('Route').body],['Data model',s.filter(v=>v.group==='Backend').map(v=>v.body).join(' ')],
 ['Response',find('Reply').payload],['Visible result',find('Render').body],['Failure',find('Failure').body],['Recovery',find('Recover').body],['Integration test',find('Test').body],['Deployment',find('Release').body],
 ['Load experiment','Model a surge in “'+x.action+'”. Start at 100 requests/s and double the active users. Which dependency fills first?'],
 ['Cost decision','Compare a larger instance with two smaller copies. Include the cost of storing '+x.actors.d[0].toLowerCase()+' data.'],
 ['Monitoring','Trace '+x.endpoint+' from the gateway to '+x.actors.a[0]+'. Record status counts without personal data.'],
 ['Independent challenge','Redesign “'+x.name+'” for a team of two. Explain how your design handles '+projects[j][5]+' and verify it with a second user.']]
}


const labs=['Path','Plan','Canvas','Data & API','Operations','Review','Compare']
const url=(tab='',id='')=>'#/architect/'+tab+(id!==''?'/'+id:'')
const link=(t,tab,id='')=>'<a href="'+url(tab,id)+'">'+esc(t)+'</a>'
const stamp=read('levels',{})
let timer,active,main
function stop(){clearInterval(timer);timer=null}
const btn=(label,id,extra='')=>'<button type="button" data-act="'+id+'" '+extra+'>'+esc(label)+'</button>'
const select=(id,label,values,i=0)=>'<label>'+esc(label)+'<select id="'+id+'">'+values.map((v,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'
const num=id=>Number($('#'+id).value)
const dots=['hard-drive memory-stick monitor','globe lock-keyhole server','user cloud server','user clipboard-list package','list-checks scale file','mouse-pointer-2 shopping-cart monitor','list-tree layout-grid paintbrush','route settings database','send workflow radio','laptop server file-text','user database package','database lock-keyhole file','user badge-check key-round','key-round shield-check database','file-text shield-check monitor','shopping-cart server monitor','send hard-drive cloud','user radio route','monitor memory-stick database','file inbox settings','flask-conical workflow monitor','activity route logs','git-branch list-checks git-branch','package server globe','container gauge cloud','cloud server database','monitor shopping-cart search','database hard-drive rotate-ccw','gauge server activity','file workflow badge-check']
function art(type,color='mint'){
 return '<svg aria-hidden="true" viewBox="-85 -75 170 155">'+block('',type,color,'a',false)+'</svg>'
}
function index(){
 const first=rows.findIndex((r,i)=>!stamp[i])
 return `<section class="heroA"><div><small>ARCHITECTURE / NO CODING REQUIRED</small><h1>How does an app work?</h1><p>Start with one file. Follow an order from a screen to a server and back. Then design a system of your own and see how it handles a failure.</p><div class="controlsA"><a class="goA" href="${url('level',first<0?0:first)}">${first<0?'Revisit the path':first?'Continue learning':'Start at level 00'} →</a>${link('Design my project','plan')}<a href="#/projects">Real-world projects ↗</a></div></div><div class="heroSketch">${['monitor','server','database'].map((t,i)=>art(t,['mint','gold','purple'][i])).join('')}</div></section>
 <div class="lineA"><h2>Learning path</h2><span>${rows.filter((r,i)=>stamp[i]).length} / 30 decisions solved</span></div>
 <div class="chapterGrid">${['First principles','Inside an app','Data & trust','Connected services','Ship with confidence','Operate & design'].map((name,j)=>'<section><h2>'+name+'</h2>'+rows.slice(j*5,j*5+5).map((r,k)=>link((stamp[j*5+k]?'✓ ':pad(j*5+k)+'  ')+r[0],'level',j*5+k)).join('')+'</section>').join('')}</div>
 <p><a href="#/roadmap">New to full stack? Begin with the guided course →</a></p><p>Already have an idea? Complete three independent designs under Review. For editing practice, visit <a href="#/build">ShopNest</a>.</p>`
}
function lesson(i){
 const [title,m,example,stages,changes,compare,failure,fix,wrong]=rows[i]
 const names=stages.split(','),notes=changes.split('~')
 let frame=0,z=1
 const choices=(i*7%5<2)?[fix,wrong]:[wrong,fix]
 const project=[0,13,15,1,12,0,22,21,1,7,0,14,8,8,4,0,10,2,15,23,14,16,9,15,9,10,24,17,5,1][i]
 main.innerHTML=`<div class="lineA">${link('← All levels','')}<span>${pad(i)} / 29 · ${stamp[i]?'Solved':'Practice'}</span></div>
 <div class="lessonA"><section><small>FOLLOW THE JOURNEY</small><h1>${esc(title)}</h1><p>${esc(example)}. Select a component to see what changes.</p>
 <div class="sceneA"><div class="trackA">${names.map((name,k)=>'<button data-act="step'+k+'">'+art(dots[i].split(' ')[k],['mint','gold','purple'][k])+'<b>'+esc(name)+'</b></button>').join('')}</div></div>
 <div class="controlsA">${btn('←','prev','aria-label="Previous step"')}${btn('Play','play')}${btn('→','next','aria-label="Next step"')}<input type="range" aria-label="Step" id="scrub" min="0" max="2" value="0">${select('rateA','Speed',['0.5×','1×','2×'],1)}${btn('Zoom +','in')}${btn('Reset','reset')}${btn('Expand','expand')}</div>
 <div class="recordA"></div><div class="noteA" aria-live="polite"></div>
 <details><summary>Compare the alternatives</summary><p>${esc(compare)}</p></details>
 <details><summary>Explore this topic in depth</summary><div class="moreA">${modules[m].items.map(l=>'<a href="'+href(l,0)+'">'+esc(l.name)+' ↗</a>').join('')}</div></details></section>
 <section><small>WHAT COULD GO WRONG?</small><h2>${esc(failure)}</h2><p>Choose a recovery. What would you check afterwards?</p>${choices.map((s,k)=>btn(s,'answer'+k)).join('')}<p role="status" id="resultA"></p>
 <details><summary>Give me a clue</summary><p>${esc(compare)}</p></details>
 <div class="moreA"><a href="#/projects/${project+1}/1">Watch · ${projects[project][0]} ↗</a>${link('Try the '+(i<5?'planner':i<10?'canvas':i<20?'data lab':'operations lab'),i<5?'plan':i<10?'canvas':i<20?'data':i===29?'review':'ops')}</div>
 <div class="lineA">${i?link('← Previous','level',i-1):''}${i<29?link('Next level →','level',i+1):link('Design a project →','plan')}</div></section></div>`
 function show(k){
  $('.trackA').style.setProperty('--durationA',[8.5,4.3,2.15][num('rateA')]+'s')
  frame=k;$('#scrub').value=k
  document.querySelectorAll('.trackA button').forEach((b,j)=>b.setAttribute('aria-pressed',String(k===j)))
  $('.recordA').innerHTML=evidence[i].slice(0,k+1).map((t,j)=>'<div class="entryA"><small>'+esc(names[j])+'</small><br>'+esc(t)+'</div>').join('')
  $('.noteA').innerHTML='<b>'+(k+1)+'/3 · '+esc(names[k])+'</b><p>'+esc(notes[k])+'</p>'
 }
 const play=$('[data-act="play"]')
 function pause(){stop();$('.trackA').classList.remove('playingA');play.textContent='Play'}
 function start(){$('.trackA').classList.add('playingA');if(frame===2)show(0);play.textContent='Pause';timer=setInterval(()=>{show(frame+1);if(frame===2)pause()},[8500,4300,2150][num('rateA')])}
 $('#scrub').oninput=()=>{pause();show(num('scrub'))}
 $('#rateA').onchange=()=>{if(timer){pause();start()}}
 active=op=>{
  if(op==='play')return timer?pause():start()
  pause()
  if(op==='expand')$('.lessonA section').classList.toggle('bigA')
  if(op==='in'||op==='reset'){
   z=op==='reset'?1:Math.min(2.5,z+.5);$('.trackA').style.width=z*100+'%'
   if(z===1)show(0)
  }
  if(op.startsWith('step'))show(+op.at(-1))
  if(op==='next'||op==='prev')show((frame+(op==='next'?1:2))%3)
  if(op.startsWith('answer')){
   const ok=choices[+op.at(-1)]===fix
   $('#resultA').textContent=ok?'✓ Correct. '+compare:'Reconsider. '+compare
   if(ok){stamp[i]=true;save('levels',stamp);$('.lineA span').textContent=pad(i)+' / 29 · Solved'}
  }
 }
 show(0)
}
const types=['Browser','Mobile','Frontend','DNS','CDN','Balancer','Gateway','Identity','Service','Database','Cache','Queue','Worker','Objects','Monitoring','Backup','Pipeline','Container','Secrets','Event bus','Replica','Firewall','Scheduler','Function']
const iconsA='monitor laptop panels-top-left globe cloud network route key-round server database memory-stick inbox settings hard-drive activity hard-drive git-branch container lock-keyhole radio database shield-check clock zap'.split(' ')
const inside=[
'Starts requests and renders responses. Inspect the address, headers and response status.',
'Use a local view for offline state. Reconcile pending writes after reconnecting.',
'View → state → request → updated view. Show loading, retry and empty states.',
'Translates the host name before a connection. It is separate from application traffic.',
'Edge location → cache key → hit or fetch. Cache public responses only.',
'Health checks → available pool → selected instance. Remove unhealthy copies.',
'Match method and path, apply request limits and route to a service.',
'Verify the session, expiry and user. Check permission on each resource in the service.',
'Router → validation → controller → business rule → repository. Trust stored prices.',
'Table → key → index → transaction → commit. Inspect relationships under Data & API.',
'Key → lookup → expiry. On a miss read the source and refresh the copy.',
'Accept a job, hold it until delivery and track acknowledgement. Expect retries.',
'Claim a job, perform it once per key, then acknowledge or schedule recovery.',
'Store file bytes by object ID. Control reads and verify uploaded content.',
'Collect a request ID, latency and status. Alert on sustained errors.',
'Keep recoverable copies separately. Prove recovery with a restore drill.',
'Build a reviewed version, test it in staging and monitor the rollout.',
'Run an image with explicit limits. Keep persistent data outside the container.',
'Supply credentials to authorized services. Never put secrets in client bundles.',
'Publish a named event to interested consumers. Keep event versions compatible.',
'Apply committed changes from a primary. Reads may lag behind recent writes.',
'Restrict network access to intended paths and keep the default policy narrow.',
'Trigger a task on a timetable. Prevent overlapping runs for the same period.',
'Start a short-lived handler for an event. Place durable state elsewhere.'
]
const fields=[
 ['name','Project name','Campus pickup'],['goal','Problem and measurable outcome','Students need lunch pickup in under five minutes.'],['users','Who uses it?','Students, kitchen staff, campus manager'],['scope','First release and exclusions','Reserve and collect lunch. Postpone delivery.'],['stack','Technology choice and trade-off','One app and SQL for consistent orders. Revisit at higher load.'],['front','Screens and state','Menu → pending → receipt or retry'],['back','Business rules','Reserve one portion only while stock remains.'],['schema','Data and relationships','A student has many orders. Each order has one owner.'],['access','Permissions and privacy','Only the owner or assigned kitchen can see an order.'],['test','Tests and expected results','Two buyers for one portion. Expect one confirmation.'],['release','Deployment and rollback','Review → test → staging → small rollout → revert on errors.'],['scale','Capacity and expected load','120 requests a second at lunch. Survive one unavailable instance.'],['recover','Failure and recovery drill','Restore the last backup and reconcile receipts within 15 minutes.'],['watch','Signals and alert threshold','Alert if errors exceed 1% for five minutes.'],['notes','Decision log and budget','Keep costs under ₹5000 per month. Review after the first rush.']]
const defaults={path:'/orders',method:1,entity:'Customers',child:'Orders',relation:1,traffic:1000,per:6,copies:3,capacity:50,db:200,hit:0,price:600,fixed:900,budget:5000,incident:0,scenario:0}
const blank=()=>({...defaults,nodes:[],edges:[]})
function clean(x){
 let v=blank()
 if(!x||typeof x!=='object')return v
 for(const k of [...fields.map(f=>f[0]),'entity','child','path'])if(typeof x[k]==='string')v[k]=x[k].slice(0,1400)
 for(const [k,max] of Object.entries({method:4,relation:2,traffic:1e7,per:600,copies:10000,capacity:100000,db:1e7,hit:100,price:1e6,fixed:1e8,budget:1e9,incident:15,scenario:journeys.length}))if(Number.isInteger(x[k])&&x[k]>=((['traffic','per','copies','capacity','db'].includes(k))?1:0)&&x[k]<=max)v[k]=x[k]
 if(Array.isArray(x.nodes))for(const a of x.nodes.slice(0,36)){
  if(!Array.isArray(a)||a.length!==3||!a.every(Number.isInteger)||!types[a[0]]||a[1]<0||a[1]>800||a[2]<0||a[2]>500)return blank()
  v.nodes.push(a)
 }
 if(Array.isArray(x.edges))for(const e of x.edges.slice(0,200))if(Array.isArray(e)&&e.length===2&&e.every(i=>Number.isInteger(i)&&v.nodes[i])&&e[0]!==e[1]&&!v.edges.some(f=>f.join()==e.join()))v.edges.push(e)
 for(const flag of ['apiTest','denied','rehearsed'])v[flag]=x[flag]===true
 return v
}
let slot=0,plans=Array.from({length:3},(_,i)=>clean(read('design'+i,null))),p=plans[0]
const storePlan=()=>save('design'+slot,p)
function slots(){return '<div class="lineA">'+select('slotA','Independent project',plans.map((v,i)=>(i+1)+' · '+(v.name||'Untitled')),slot)+'<span>Use sample data only · <a href="guide.html">Saving preferences</a></span></div>'}
function plan(){
 const selected=journeys[p.scenario-1]
 main.innerHTML=slots()+'<h1>Plan your project</h1><p>Describe one complete user journey. Start blank or use a case study for guidance. Each slot has its own diagram, settings and review.</p>'+select('caseA','Case study',['My own idea',...projects.map(a=>a[0])],p.scenario)+
 (selected?'<section class="briefA"><h2>'+selected.name+'</h2><p>'+esc(selected.goal)+'</p><a href="#/projects/'+p.scenario+'/1">Watch the complete journey →</a><details><summary>Study the design · 20 checkpoints</summary>'+caseNotes(p.scenario-1).map(([t,v],k)=>'<p><b>'+(k+1)+' · '+esc(t)+'</b><br>'+esc(v)+'</p>').join('')+'</details></section>':'')+
 '<div class="formsA">'+fields.map(([key,label,ph])=>'<label>'+label+'<textarea maxlength="1400" data-field="'+key+'" placeholder="'+esc(ph)+'">'+esc(p[key]||'')+'</textarea></label>').join('')+'</div><div class="lineA">'+link('Next · Draw the system →','canvas')+link('Review and export','review')+'</div>'
 $('#caseA').onchange=()=>{p.scenario=num('caseA');storePlan();render('plan')}
 main.querySelectorAll('[data-field]').forEach(el=>el.oninput=()=>{p[el.dataset.field]=el.value;storePlan()})
}
function pathTo(v,targets){
 const queue=v.nodes.flatMap(([t],i)=>t<=2?[[i]]:[]),seen=new Set()
 for(const seq of queue){
  const last=seq.at(-1)
  if(seen.has(last))continue
  seen.add(last)
  if(targets.includes(v.nodes[last][0]))return seq
  for(const [a,b] of v.edges)if(a===last&&!seen.has(b))queue.push([...seq,b])
 }
 return []
}
function audit(v){
 const path=pathTo(v,[9,13]),has=t=>v.nodes.some(n=>n[0]===t)
 const linked=new Set(path)
 for(let i=0;i<v.nodes.length;i++)for(const [a,b] of v.edges)if(linked.has(a)||linked.has(b)){linked.add(a);linked.add(b)}
 const checks=[
 [!path.length||linked.size===v.nodes.length,'Join disconnected groups to the main system.'],
 [path.length>0,'Connect a client to persistent storage in the request direction.'],
 [path.some(i=>[8,23].includes(v.nodes[i][0])),'Put a service or function on the data path.'],
 [!v.edges.some(([a,b])=>v.nodes[a][0]<=2&&[9,18,20].includes(v.nodes[b][0])),'Avoid direct client access to a private database, replica or secrets.'],
 [v.nodes.length&&v.nodes.every((_,i)=>v.edges.some(e=>e.includes(i))),'Connect or remove isolated components.'],
 [!has(11)||v.edges.some(([a,b])=>v.nodes[a][0]===11&&v.nodes[b][0]===12),'Connect the queue to a worker.']
 ]
 return {path,errors:checks.filter(([ok])=>!ok).map(x=>x[1])}
}
const labelNode=(v,i)=>types[v.nodes[i][0]]+' '+(i+1)
let historyA=[],future=[],chosen=-1,connecting=false
function snapshot(){historyA.push(structuredClone(p));if(historyA.length>45)historyA.shift();future=[]}
function canvas(){
 main.innerHTML=slots()+'<h1>Design a system</h1><p>Add components by clicking or dragging. Select a source, choose Connect, then select the destination. Arrows show dependencies. Try Browser → Service → Database.</p><div class="paletteA">'+types.map((t,i)=>btn(t,'add'+i,'draggable="true"')).join('')+'</div><div class="controlsA">'+['Connect','Duplicate','Delete','Undo','Redo','Simulate','Zoom','Fit'].map(t=>btn(t,t)).join('')+'</div><div class="viewportA"><div class="mapA" tabindex="0" aria-label="Architecture canvas"></div></div><div class="noteA" role="status" id="inspectA"></div><div id="edgesA" class="controlsA"></div><div class="lineA">'+link('Data & API →','data')+link('Test capacity →','ops')+'</div>'
 const map=$('.mapA'),note=$('#inspectA')
 let dragging,scale=1
 function draw(msg=''){
  stop()
  map.innerHTML='<svg width="920" height="600" aria-hidden="true"><defs><marker id="tipA" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path fill="var(--focus)" d="M0 0L8 4L0 8Z"/></marker></defs>'+p.edges.map(([a,b])=>{
   const [,x,y]=p.nodes[a],[,X,Y]=p.nodes[b],len=Math.hypot(X-x,Y-y)||1,r=Math.min(.45,55/len)
   return '<line x1="'+(60+x)+'" y1="'+(50+y)+'" x2="'+(60+X-(X-x)*r)+'" y2="'+(50+Y-(Y-y)*r)+'" stroke="var(--focus)" stroke-width="2" marker-end="url(#tipA)"/>'
  }).join('')+'</svg>'+p.nodes.map(([t,x,y],i)=>'<button draggable="true" data-act="pick'+i+'" aria-pressed="'+(i===chosen)+'" style="left:'+x+'px;top:'+y+'px">'+art(iconsA[t],['mint','gold','purple','blue'][t%4])+labelNode(p,i)+'</button>').join('')
  $('#edgesA').innerHTML=p.edges.map(([a,b],j)=>btn(labelNode(p,a)+' → '+labelNode(p,b)+' ×','cut'+j)).join('')
  note.textContent=msg||(chosen>=0?inside[p.nodes[chosen][0]]:'Select a component to inspect it. Click a connection below to remove it.')
  storePlan()
 }
 function add(t,x,y){
  if(p.nodes.length>=36){note.textContent='Canvas limit reached. Remove a component first.';return}
  snapshot()
  const i=p.nodes.length
  const spot=Array.from({length:36},(_,k)=>[5+k%6*150,Math.floor(k/6)*100]).find(([a,b])=>!p.nodes.some(([,X,Y])=>Math.abs(a-X)<115&&Math.abs(b-Y)<95))||[0,0]
  p.nodes.push([t,x??spot[0],y??spot[1]]);chosen=i;connecting=false;draw()
 }
 main.ondragstart=e=>{dragging=e.target.closest('[data-act]')?.dataset.act;e.dataTransfer.setData('text/plain',dragging||'')}
 main.ondragend=()=>dragging=null
 map.ondragover=e=>e.preventDefault()
 map.ondrop=e=>{
  e.preventDefault();if(!dragging)return
  const rect=map.getBoundingClientRect(),x=Math.max(0,Math.min(800,Math.round((e.clientX-rect.left)/scale-60))),y=Math.max(0,Math.min(500,Math.round((e.clientY-rect.top)/scale-50)))
  if(dragging.startsWith('add'))add(+dragging.slice(3),x,y)
  if(dragging.startsWith('pick')){snapshot();chosen=+dragging.slice(4);p.nodes[chosen].splice(1,2,x,y);draw()}
  dragging=null
 }
 map.onkeydown=e=>{
  const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key]
  if(!delta||chosen<0)return
  e.preventDefault();snapshot()
  const a=p.nodes[chosen];a[1]=Math.max(0,Math.min(800,a[1]+delta[0]));a[2]=Math.max(0,Math.min(500,a[2]+delta[1]));draw();map.focus()
 }
 active=op=>{
  stop()
  if(op.startsWith('add'))return add(+op.slice(3))
  if(op.startsWith('pick')){
   const j=+op.slice(4)
   if(connecting&&j!==chosen&&!p.edges.some(([a,b])=>a===chosen&&b===j)&&p.edges.length<200){snapshot();p.edges.push([chosen,j])}
   chosen=j;connecting=false;draw();map.focus();return
  }
  map.querySelector('.packetA')?.remove()
  if(op==='Zoom'||op==='Fit'){scale=op==='Zoom'?Math.min(2,scale+.2):Math.min(1,$('.viewportA').clientWidth/920);map.style.zoom=scale;return}
  if(op==='Simulate'){
   const {path,errors}=audit(p)
   if(errors.length)return draw(errors.join(' '))
   const trip=path.concat(path.slice(0,-1).reverse())
   let i=0
   function move(){
    chosen=trip[i];draw((i<path.length?'Request':'Response')+' · '+labelNode(p,chosen)+' · '+inside[p.nodes[chosen][0]])
    if(++i<trip.length){
     const [,x,y]=p.nodes[chosen],[,X,Y]=p.nodes[trip[i]]
     if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const dot=document.createElement('i');dot.className='packetA';map.append(dot)
      dot.animate?.([{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate('+X+'px,'+Y+'px)'}],{duration:1300,fill:'forwards'})
     }
     timer=setTimeout(move,1350)
    }
    else note.textContent='Round trip complete · '+trip.map(k=>labelNode(p,k)).join(' → ')
   }
   connecting=false;return move()
  }
  if(op.startsWith('cut')){snapshot();p.edges.splice(+op.slice(3),1)}
  if(op==='Undo'&&historyA.length){future.push(p);p=plans[slot]=historyA.pop()}
  if(op==='Redo'&&future.length){historyA.push(p);p=plans[slot]=future.pop()}
  if(['Connect','Duplicate','Delete'].includes(op)&&chosen<0)return draw('Select a source component first.')
  if(op==='Connect'){connecting=true;note.textContent='Connecting from '+labelNode(p,chosen)+'. Select a destination.';return}
  if(op==='Duplicate')return add(p.nodes[chosen][0])
  if(op==='Delete'){snapshot();p.nodes.splice(chosen,1);p.edges=p.edges.filter(e=>!e.includes(chosen)).map(e=>e.map(i=>i>chosen?i-1:i))}
  chosen=-1;connecting=false;draw()
 }
 draw()
}
const methods=['GET','POST','PATCH','DELETE','PUT'],relations=['One to one','One to many','Many to many']
const inputA=(key,title)=>'<label>'+title+'<input id="'+key+'" maxlength="80" value="'+esc(p[key])+'"></label>'
function data(){
 main.innerHTML=slots()+'<h1>Data & API lab</h1><p>Model two related records. Test the selected endpoint against the sample private resource owned by Mira. Each request starts fresh.</p><div class="formsA"><section>'+inputA('entity','Parent table')+inputA('child','Related table')+select('relation','Relationship',relations,p.relation)+'<div id="erA"></div></section><section>'+select('method','Method',methods,p.method)+inputA('path','Endpoint path')+select('identityA','Session',['Mira · owner','Arun · other user','Guest'])+select('caseData','Test condition',['Valid request','Invalid body','Missing record','Duplicate operation key','Rate limit exceeded','Service unavailable'])+btn('Send request','send')+'<div class="noteA" id="replyA" role="status"></div></section></div><div class="lineA"><a href="#/build/13">Explore SQL queries ↗</a>'+link('Stress the system →','ops')+'</div>'
 function update(){
  if(p.path!==$('#path').value||p.method!==num('method'))p.apiTest=p.denied=false
  for(const key of ['entity','child','path'])p[key]=$('#'+key).value
  p.relation=num('relation');p.method=num('method');storePlan()
  $('#erA').innerHTML='<div class="erA"><b>'+esc(p.entity)+'<br>id · PK</b><span>'+(p.relation===2?'↔ link ↔':p.relation?'1 → N':'1 → 1')+'</span><b>'+esc(p.child)+'<br>id · PK'+(p.relation<2?'<br>parent_id · FK':'')+'</b></div><p>'+['A unique reference allows at most one related row per parent.','Several rows may point to one parent. Index the reference for frequent lookups.','Create a link table with both IDs as foreign keys. Make the pair unique.'][p.relation]+'</p><p>PK means primary key, a unique row ID. FK means foreign key, a reference to an existing row.</p>'
  $('#replyA').textContent='Ready · '+methods[p.method]+' '+p.path
 }
 main.querySelectorAll('input,select:not(#slotA)').forEach(el=>el.oninput=update)
 active=()=>{
  const [code,msg]=response(p,num('identityA'),num('caseData'))
  if(code<300)p.apiTest=true
  if(code===401||code===403)p.denied=true
  storePlan()
  $('#replyA').textContent=methods[p.method]+' '+p.path+' → '+code+' · '+msg
 }
 update()
}
function validPath(s){return /^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(s)}
function response(v,user,test){
 if(!validPath(v.path))return [400,'Use a path like /orders/42']
 if(user===2)return [401,'Sign in first. No private record was read.']
 if(user===1)return [403,'Ownership check failed. No change made.']
 if(test===4)return [429,'Wait before sending another request.']
 if(test===5)return [503,'Service offline. Preserve the request and check status before retrying.']
 if(test===2)return [404,'The referenced resource was not found.']
 if(test===1&&v.method!==0&&v.method!==3)return [422,'Reject invalid fields before writing.']
 if(test===3&&v.method===1)return [200,'Same key and body. Return the previous receipt without writing twice.']
 return [[200,201,200,204,200][v.method],['Read the current record.','Created one record.','Updated selected fields.','Deleted the record. No response body.','Replaced the record.'][v.method]]
}
const faults=[
 ['Healthy','Stable request flow','Keep monitoring'],
 ['Server unavailable','One application instance stopped','Route to healthy copies'],
 ['Database offline','Persistent reads and writes stopped','Restore a verified database and reconnect'],
 ['Cache offline','Every read reaches storage','Reduce read pressure and warm the cache'],
 ['Payment timeout','The provider outcome is unknown','Reconcile the original payment reference'],
 ['Duplicate order','Two deliveries share one purchase key','Deduplicate on the operation key'],
 ['Inventory conflict','Two buyers claimed the last unit','Reserve stock in one conditional transaction'],
 ['Server overload','Demand exceeds the available service rate','Reduce demand or add capacity'],
 ['Network interruption','A reply was lost after submission','Check status and retry safely with backoff'],
 ['Expired session','Private data request rejected','Reauthenticate before retrying'],
 ['Queue backlog','Work enters faster than workers finish','Scale workers within downstream limits'],
 ['Release regression','Only the new release reports errors','Roll back to the verified package'],
 ['Data loss','Records are missing from the primary','Restore a tested backup and reconcile'],
 ['Region outage','The active region is unreachable','Switch to the prepared recovery region'],
 ['Partner unavailable','External calls repeatedly time out','Open the circuit and defer dependent work'],
 ['Stale cache','A product changed at the source','Invalidate the old key and reload']
]
const settings=[['traffic','Active users',1e7],['per','Requests per user per minute',600],['copies','App instances',10000],['capacity','Requests/s per instance',100000],['db','Database reads/s',1e7],['hit','Cache hits (%)',100],['price','₹ per instance / month',1e6],['fixed','₹ other services / month',1e8],['budget','₹ monthly budget',1e9]]
function metrics(v){
 const demand=v.traffic*v.per/60
 const app=Math.max(0,v.copies-(v.incident===1?1:0))*v.capacity
 const misses=1-(v.incident===3?0:v.hit)/100
 const database=v.incident===2?0:misses?v.db/misses:Infinity
 const rate=[2,8,13].includes(v.incident)?0:Math.min(app,database)
 const served=Math.min(rate,demand)
 return {demand,rate,served,short:Math.max(0,demand-served),cost:v.copies*v.price+v.fixed,bottleneck:rate===0?'Unavailable':rate>=demand?'Within capacity':app<database?'Application':'Database'}
}
function ops(){
 main.innerHTML=slots()+'<h1>What breaks under load?</h1><p>Model a busy minute of reads. Each cache miss requires one database read. Prices are editable examples in rupees. The counts here are independent of the diagram.</p><div class="formsA"><section><label>Traffic · 1 to 1 crore users<input id="demandA" type="range" min="0" max="7" step=".01" value="'+Math.log10(p.traffic)+'"></label><div class="numbersA">'+settings.map(([k,label,max])=>'<label>'+label+'<input type="number" min="'+(['hit','price','fixed','budget'].includes(k)?0:1)+'" max="'+max+'" id="'+k+'" value="'+p[k]+'"></label>').join('')+'</div></section><section><div id="monitorA" aria-live="polite"></div>'+select('incident','Incident drill',faults.map(r=>r[0]),p.incident)+'<div id="incidentA"></div></section></div><details><summary>Model and limits</summary><p>Demand = users × requests per minute ÷ 60. Served = minimum of demand, healthy application capacity and database capacity divided by the miss fraction. At 100% hits the cache absorbs all reads, except during a full outage. Shortfall assumes no buffering. Monthly total = instance count × unit cost + other services. Include storage, bandwidth, monitoring, backups and external APIs in other services. Only server, database, cache, network and region outages change read capacity. Other incidents are decision exercises.</p></details>'+link('Review this design →','review')
 function update(){
  const q=metrics(p),fmt=x=>Number(x.toFixed(2)).toLocaleString('en-IN')
  $('#monitorA').innerHTML='<small>SIMULATED READ TRAFFIC</small><h2>'+q.bottleneck+'</h2><progress max="100" value="'+q.served/q.demand*100+'"></progress><p>Demand · '+fmt(q.demand)+'/s<br>Capacity · '+fmt(q.rate)+'/s<br>Served · '+fmt(q.served)+'/s<br>Unserved · '+fmt(q.short)+'/s<br>Shortfall · '+fmt(100*q.short/q.demand)+'%<br>Monthly estimate · ₹'+fmt(q.cost)+'<br>'+ (q.cost>p.budget?'Over budget by ₹':'Budget left ₹')+fmt(Math.abs(q.cost-p.budget))+'</p><p>'+(q.short?'Check healthy copies, cache misses and database capacity. Increase the limiting resource and compare.':'Try losing an instance. Does the service still keep up?')+'</p>'
  const j=p.incident
  $('#incidentA').innerHTML=j?'<p>'+faults[j][1]+'. Choose the first response.</p>'+[j,j%15+1,(j+5)%15+1].sort((a,b)=>a%4-b%4).map(k=>btn(faults[k][2],'fix'+k)).join('')+'<p id="judgeA" role="status"></p>':'<p>Pick an incident to rehearse a recovery.</p>'
  storePlan()
 }
 $('#demandA').oninput=()=>{$('#traffic').value=p.traffic=Math.round(10**num('demandA'));update()}
 for(const [k] of settings){
  const el=$('#'+k)
  el.oninput=()=>{if(el.value&&el.validity.valid){p[k]=num(k);$('#demandA').value=Math.log10(p.traffic);update()}}
  el.onchange=()=>el.value=p[k]
 }
 $('#incident').onchange=()=>{p.incident=num('incident');update()}
 active=op=>{
  if(op==='fix1'&&p.incident===1){
   $('#incidentA').innerHTML='<p>Traffic now bypasses the failed instance. The remaining copies still have the same capacity. Replace the lost instance and verify its health before restoring it.</p>'+btn('Replace instance and verify health','restore')
   return
  }
  if(op==='restore'||+op.slice(3)===p.incident){const fix=faults[p.incident][2];p.rehearsed=true;p.incident=0;$('#incident').value=0;update();$('#incidentA').textContent='✓ Rehearsed · '+fix+'. Incident cleared. Recheck the baseline for remaining overload.'}
  else $('#judgeA').textContent='That targets a different symptom. Look again at what failed.'
 }
 update()
}
function grade(v){
 const fields='goal scope stack front back schema access test release scale recover watch notes'.split(' ')
 const normalized=k=>(v[k]||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 const filled=k=>{
  const text=normalized(k)
  return text.length>=24&&new Set(text.split(' ')).size>=5&&!fields.some(other=>other!==k&&normalized(other)===text)
 }
 const a=audit(v),q=metrics(v),ok=!a.errors.length
 return [
 ['Requirements',10,filled('goal')&&filled('scope')&&!!v.users?.trim(),'Define the user, outcome and excluded scope.'],
 ['Technology',5,filled('stack'),'Explain one trade-off.'],
 ['Frontend',5,filled('front')&&v.nodes.some(n=>n[0]<=2),'Show the user-facing screen and its states.'],
 ['Backend',10,filled('back')&&a.path.some(i=>[8,23].includes(v.nodes[i][0])),'Connect the business service and describe its rule.'],
 ['Database',10,filled('schema')&&v.entity.trim()&&v.child.trim()&&v.entity.toLowerCase().trim()!==v.child.toLowerCase().trim()&&a.path.some(i=>v.nodes[i][0]===9),'Connect the database and describe two related records.'],
 ['API',10,validPath(v.path)&&v.apiTest===true&&v.denied===true,'Send a successful owner request and a denied request in Data & API.'],
 ['Security',10,filled('access')&&ok&&v.denied===true,'Record the permissions and test a guest or other account.'],
 ['Integration',5,ok,a.errors.join(' ')],
 ['Testing',5,filled('test'),'State an input and expected outcome.'],
 ['Release',5,filled('release'),'Include a rollback plan.'],
 ['Scalability',5,filled('scale')&&!q.short&&v.incident===0,'Plan for peak traffic and resolve shortfalls.'],
 ['Recovery',5,filled('recover')&&v.rehearsed===true,'Record a recovery test and complete a drill.'],
 ['Monitoring',5,filled('watch'),'Define an alert threshold.'],
 ['Budget',5,q.cost<=v.budget&&filled('notes'),'Record a budget decision and fit the estimate.'],
 ['Documentation',5,!!v.name?.trim()&&filled('notes')&&!!v.users?.trim(),'Name the design and document decisions.']]
}
const score=v=>grade(v).reduce((a,[,w,ok])=>a+(ok?w:0),0)
function documents(v){
 const q=metrics(v),node=i=>labelNode(v,i)
 const section=keys=>fields.filter(([k])=>keys.includes(k)).map(([k,title])=>'## '+title+'\n\n'+(v[k]||'To decide')).join('\n\n')
 const graph='flowchart TD\n'+v.nodes.map((_,i)=>'    n'+i+'["'+node(i)+'"]').join('\n')+'\n'+v.edges.map(([a,b])=>'    n'+a+' --> n'+b).join('\n')
 const route=audit(v).path
 const spec={openapi:'3.0.3',info:{title:v.name||'My project',version:'1.0.0'},paths:{}}
 if(validPath(v.path))spec.paths[v.path]={[methods[v.method].toLowerCase()]:{responses:Object.fromEntries([response(v,0,0),response(v,1,0),response(v,2,0)].map(([status,description])=>[status,{description}]))}}
 return {
 'README.md':section(['name','goal','notes'])+'\n\nDraft design. Review technical assumptions before implementation.',
 'REQUIREMENTS.md':section(['goal','users','scope']),
 'ARCHITECTURE.md':section(['front','back','stack'])+'\n\n'+v.edges.map(([a,b])=>node(a)+' → '+node(b)).join('\n'),
 'DATABASE.md':section(['schema'])+'\n\n'+v.entity+' → '+v.child+' · '+relations[v.relation],
 'API-SPECIFICATION.yaml':JSON.stringify(spec,null,2),
 'SECURITY.md':section(['access']),'TESTING.md':section(['test','recover']),
 'DEPLOYMENT.md':section(['release','watch']),'SCALABILITY.md':section(['scale'])+'\n\n'+q.demand.toFixed(2)+' requests/s demanded, '+q.rate.toFixed(2)+' capacity.',
 'COST-ESTIMATION.md':section(['notes'])+'\n\nIllustrative monthly estimate ₹'+q.cost+' for '+v.copies+' instances at ₹'+v.price+' plus ₹'+v.fixed+' fixed.',
 'architecture.mmd':graph,
 'sequence.mmd':'sequenceDiagram\n'+route.map(i=>'    participant n'+i+' as '+node(i)).join('\n')+'\n'+route.slice(1).map((j,i)=>'    n'+route[i]+'->>n'+j+': Request').join('\n')+'\n'+route.slice(1).map((j,i)=>'    n'+j+'-->>n'+route[i]+': Response').reverse().join('\n'),
 'relationships.mmd':'erDiagram\n    '+(v.entity.replace(/[^a-zA-Z0-9]/g,'')||'Parent')+' '+['||--o|','||--o{','}o--o{'][v.relation]+' '+(v.child.replace(/[^a-zA-Z0-9]/g,'')||'Child')+' : relates',
 'design.json':JSON.stringify(v,null,2)}
}
function download(name,text){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function review(){
 const docs=documents(p)
 main.innerHTML=slots()+'<h1>Defend your design</h1><p>These 100 points measure checklist coverage only. Each narrative needs at least five distinct words and 24 characters. Duplicate entries earn no credit. This checks completion only. Site simulations cannot validate a production system. Ask a peer to review correctness, security and trade-offs. Prepare three different systems, for example a booking app, a live chat and a media library.</p><div class="controlsA">'+plans.map((v,i)=>btn((v.name||'Project '+(i+1))+' · '+score(v)+'/100','slot'+i)).join('')+'</div><progress max="100" value="'+score(p)+'"></progress><div class="formsA">'+grade(p).map(([title,w,ok,msg],j)=>'<div class="gradeA">'+link((ok?'✓ ':'○ ')+title+' · '+(ok?w:0)+'/'+w,[2,3,7].includes(j)?'canvas':[4,5,6].includes(j)?'data':[10,11,13].includes(j)?'ops':'plan')+(ok?'':'<p>'+esc(msg)+'</p>')+'</div>').join('')+'</div><h2>Export your blueprint</h2><p>Save design.json to reopen the editable draft. The API file describes one operation. Complete the diagram and endpoint first. Diagram files use Mermaid syntax. Use Print to save a PDF report.</p><div class="controlsA">'+Object.keys(docs).map((k,i)=>btn(k,'doc'+i)).join('')+btn('Print report / PDF','print')+'</div><label>Import a design into this slot<input type="file" accept=".json" id="importA"></label><p id="errorA" role="status"></p><div class="reportA">'+Object.entries(docs).filter(([k])=>k!=='design.json').map(([k,t])=>'<h2>'+k+'</h2><pre>'+esc(t)+'</pre>').join('')+'</div>'
 active=op=>{
  if(op.startsWith('slot'))return switchPlan(+op.at(-1),'review')
  if(op==='print')return window.print()
  const k=Object.keys(docs)[+op.slice(3)]
  if((k==='sequence.mmd'&&!audit(p).path.length)||(k==='architecture.mmd'&&!p.nodes.length)){$('#errorA').textContent='Connect a client to storage before exporting this diagram.';return}
  if(k==='API-SPECIFICATION.yaml'&&!validPath(p.path)){$('#errorA').textContent='Enter an endpoint path in Data & API first.';return}
  $('#errorA').textContent='';download(k,docs[k])
 }
 const which=slot
 $('#importA').onchange=async e=>{
  try{
   const file=e.target.files[0];if(!file||file.size>150000)throw Error()
   const value=JSON.parse(await file.text())
   if(!Array.isArray(value.nodes)||!Array.isArray(value.edges)||!value.path)throw Error()
   if(which!==slot||!$('#importA')||!confirm('Replace this project slot with the imported draft?'))return
   plans[slot]=p=clean(value);storePlan();render('review')
  }catch{if($('#errorA'))$('#errorA').textContent='Choose a design.json file exported from this workspace.'}
 }
}
function switchPlan(i,tab){slot=i;p=plans[slot];render(tab)}
function render(tab,id){
 stop();chosen=-1;connecting=false;historyA=[];future=[];active=()=>{}
 $('main').className='architect'
 const keys=['','plan','canvas','data','ops','review','compare']
 $('main').innerHTML='<div class="navA">'+labs.map((v,i)=>'<a href="'+url(keys[i])+'" '+((tab==='level'?0:Math.max(0,keys.indexOf(tab)))===i?'aria-current="page"':'')+'>'+v+'</a>').join('')+'</div><div id="workA"></div>'
 main=$('#workA')
 main.onclick=e=>{const b=e.target.closest('[data-act]');if(b)active(b.dataset.act)}
 if(tab==='plan'&&/^\d+$/.test(id)&&journeys[+id-1]){p.scenario=+id;storePlan()}
 if(tab==='level'&&/^(?:\d|[12]\d)$/.test(id))lesson(+id)
 else if(keys.indexOf(tab)>0)({plan,canvas,data,ops,review,compare:compareLab})[tab]()
 else main.innerHTML=index()
 if($('#slotA'))$('#slotA').onchange=()=>switchPlan(num('slotA'),tab)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.bigA')?.classList.remove('bigA')})
return {render,stop,rows,caseNotes,decisions,evidence,clean,blank,grade,score,audit,metrics,documents,response,search:rows.map(([t],i)=>['architect/level/'+i,t])}
})()
