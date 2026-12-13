// Each row specifies the observable states, values or branches for one worked example.
const visuals=(()=>{
const script=`
#1
sum|7|5|12
pair|Drive · 4 KB saved|RAM · 4 KB loaded|Power off · file stays
split|Open editor twice|Process A · own pages|Process B · own pages
duel|Counter starts at 5|Unsafe · both write 6|Locked · 6 then 7
time|Task A:5|Task B:5|Task A:5
flow|/docs/readme|Find directory entry|Return file handle
bits|128|64|32|16|8|4|2|1
gate|Object in use|Still reachable? |Yes · keep|No · eligible for collection
#2
flow|Phone|Home router|Provider network|Web host
pair|Private · 192.168.1.8:5100|Router records mapping|Public · 192.0.2.5:9020
split|Server port 443|Client A · port 5001|Client B · port 5002
order|2 arrives · wait|1 arrives · release|Read 1 then 2
loss|Datagram 1|2 missing|Datagram 3
split|localhost:3000|Laptop → laptop|Phone → phone
split|One web server|Reader A · book 7|Reader B · book 9|Reader C · book 4
split|Browser manager|Tab A · stopped|Tab B · still working
#4
flow|Tab to button|Press Enter|Action runs
duel|Same origin and layer|Element · 0,0,1|Class · 0,1,0 wins
box|Left:10|Content:100|Right:10
box|Item A:150|Item B:150
box|Column 1:100|Gap:10|Column 2:100|Gap:10|Column 3:100
duel|Rule at 600px or less|800px · wide|390px · narrow
pair|Label · Email|for = email|Input · id = email
order|Open dialog|Focus moves inside|Close → trigger focused
#5
order|2 + 3 × 4|2 + 12|14
stack|main|load|parse
order|Current task ends|Promise microtask|Timer task
flow|Pending|Fulfilled with 42|Callback reads 42
duel|Waiting for a reply|Function · suspended|Browser · handles click
order|Counter created · 0|Call 1 · retains 1|Call 2 · retains 2
pair|Heading · Loading|Set text|Heading · Ready
gate|Input “2”|Expected number?|2 · accepted|“2” · type error
#6
gate|Saved cookie|Eligible for request?|Attach cookie|Omit cookie
pair|Theme · dark|Reload same origin|Theme · dark
split|Same site|Independent tab A · draft|Independent tab B · blank
flow|Draft 42|Write transaction|Key 42 · saved
gate|Offline request|Cached response?|Show saved page|Offline fallback
pair|/books|Add history entry|/books/42 · app redraws
duel|Image loading|In view · load now|Far below · defer
split|Large calculation|Main thread · clicks|Worker · computation
#7
split|Product list|Card A · title “Sea”|Card B · title “Sky”
order|Initial count 0|Updater 1 → 1|Updater 2 → 2
flow|Listening · room A|Unsubscribe A|Subscribe B
pair|A · draft 7 / B · draft 8|Move B first|B · draft 8 / A · draft 7
split|Theme provider · dark|Header reads dark|Menu reads dark
flow|Action · addBook|Reducer uses old list|New list · 1 more
gate|Store updated|Count changed?|Redraw badge|Keep badge
flow|/books/42|Route parameter · 42|Book detail view
#8
flow|HTML shell|Browser loads script|View appears
flow|Page requested|Server prepares HTML|Browser displays page
flow|Build site once|Save HTML file|Serve many visits
gate|Stored page|Refresh due?|Eligible to regenerate|Reuse current copy
pair|Button visible|Client attaches behaviour|Button responds
flow|Server reads book|Serialized UI|Client places result
split|Shared player stays|Page A · library|Page B · playlist
order|Main page loaded|Click Edit|Load editor only
#11
split|File read started|I/O · pending|Event loop · other work
flow|GET /cover|Find static file|Return bytes
gate|Private page|Session present?|Continue checks|401 · stop
flow|/orders/17|Extract ID 17|Ask for order 17
gate|Loan record|Due after checkout?|Keep valid loan|Reject invalid dates
gate|Start service|Required setting present?|Continue startup|Stop with error
order|Chunk 1 stored|Chunk 2 stored|Finalize file
bars|Serial ms:60|Overlapped ms:30
#13
stack|Envelope|Header · optional|Body · operation
duel|Same open connection|Client → server · message|Server → client · reply
order|Connected|Event 1 · packed|Event 2 · shipped
gate|Partner prices|Pricing scope?|Return prices|Deny access
gate|Inventory request|Trusted and permitted?|Read count|Reject caller
duel|One title|JSON · {"title":"Sea"}|XML · <title>Sea</title>
flow|title = Sea|Field 1 · length 3|Decode title = Sea
flow|GetBook · ID 42|Service checks ID|Book reply
#14
pair|Book 42 · Sea|Update title|Book 42 · Ocean
split|GET /books?lang=en|Keep · English|Omit · French
order|₹99 · ID 2|₹99 · ID 8|₹140 · ID 1
flow|JSON · qty 2|Check type and value|Accept quantity 2
stack|GET /books/{id}|Required ID|Response · book
flow|OpenAPI document|Generate form|Display example
bars|Old calls · May:100|June:30|July:0
split|Service error|Customer · reference R1|Log · R1 with cause
#16
gate|Insert ID 7|ID unused?|Save row|Duplicate · reject
gate|Loan for book 42|Book 42 exists?|Link loan|Reject reference
split|Author 7 · one address|Title A · author 7|Title B · author 7
gate|Save quantity|At least one?|1 · accepted|0 · rejected
flow|Call report|Run stored routine|Return totals
bars|Pool slots:10|Requests:11|Waiting:1
bars|Individual reads:21|Batched reads:2
order|Optional column|Fill existing rows|Require new values
#17
duel|Price change pending|Other reader · ₹200|Writer · ₹250 pending
flow|Secondary key|Primary key 42|Find complete row
stack|Profile 7|Home address|Work address
time|Key available:60|Expired:0
split|Index · river|Document 4|Document 9
bars|Distance A:2|Distance B:7|Distance C:4
flow|Cover bytes|Key · covers/42|Read by key
duel|Store a catalogue|Tables · shared authors|Document · one profile
#18
gate|Transfer in progress|Durably committed?|Both entries persist|Undo partial work
duel|After primary write|Primary · version 8|Replica · version 7
order|User 10|10 = 2 × 4 + 2|Shard 2
split|Query June only|May · skipped|June · scanned|July · skipped
duel|Disconnected replicas|Refuse uncertain read|Answer with possibly old data
bars|Estimated rows:10|Actual rows:1000
flow|Primary fails|Fence previous writer|Promote replica
order|09:00 snapshot|Replay to 09:42|Verify restored rows
#21
gate|New registration|Email available?|Create account|Handle duplicate
split|Same password|Salt A · hash A|Salt B · hash B
gate|Signed token|All checks pass?|Proceed to permission|Expired · reject
gate|Access expired|Valid refresh grant?|Renew access|Sign in again
split|Calendar consent|Read events · granted|Edit events · withheld
flow|User signs in|Verify ID token|Local session
gate|Password accepted|Second factor verified?|Complete sign-in|Still pending
gate|Editor role|Matches branch?|Edit allowed|Access denied
#22
gate|Cross-origin response|Origin allowed?|Script can read|Browser blocks read
gate|Change requested|Valid required token?|Continue checks|Reject submission
split|Parameterized statement|Fixed query structure|Bound value · O’Neill
pair|Typed <b>Hi</b>|Insert as text|Visible <b>Hi</b>
flow|Backup data|Encrypt with key|Protected bytes
order|Issue replacement|Verify new access|Retire old credential
gate|Internal request|Permission verified?|Allow scoped action|Deny by default
stack|Actor · admin 7|Action · role change|Outcome · recorded
#26
pair|Unit input · 2 + 3|Expected 5|Actual 5 · pass
pair|Clock · fixed noon|Run again|Clock · fixed noon
flow|Reserve book|Reload browser|Reservation visible
gate|Product card|Stock available?|Enable purchase|Disable purchase
flow|Create record|201 Created|Check Location
gate|Provider updated|Required field retained?|Contract passes|Fail the check
pair|Original bug case|Apply fix|Replay · symptom absent
box|Executed:80|Unvisited:20
#27
bars|Minute 1:100|Minute 2:100|Minute 3:100
bars|Capacity:100|Arrivals:140|Backlog added:40
bars|Before:20|Spike:180|After:20
bars|Hour 1 MB:80|Hour 2 MB:110|Hour 3 MB:150
pair|Before · 8 rows|Test insert · 9|Rollback · 8
order|Tab to field|Tab to submit|Enter · submitted
gate|Change requested|Editor permission?|Run validation|403 · zero writes
split|Test checkout|Stub · decline|Provider · no call
#28
flow|Current · /app|Relative · ./src|Resolved · /app/src
flow|3 terminated lines|Pipe to counter|3 newline characters
flow|Read lockfile|Resolve exact versions|Install dependencies
flow|Source modules|Follow imports|Deliver browser files
split|Two edits|Selected · staged|Other edit · local
split|Commit C1|main · C1|feature · C1
flow|Proposed change|Review differences|Decide on merge
flow|Matching push|Runner picks up job|Steps execute
#30
flow|Dockerfile|Build layers|Image v1
split|One image|Instance A|Instance B
pair|Container A · data saved|Replace container|B mounts same volume
split|Shared network|Web service|Database service
flow|Image digest|Registry lookup|Matching image
stack|Pod network|App · port 8080|Sidecar · port 9000
pair|Service → pod A|Pod A replaced|Service → pod B
bars|Current replicas:2|Desired replicas:4
#31
split|Shop workload|EC2 · requests|S3 · pictures
flow|Hosted app|Managed identity|Blob Storage
flow|Incoming request|Cloud Run instance|Service response
flow|Upload event|Resize function|Thumbnail saved
gate|Private database|Permitted network path?|Application can connect|Public route blocked
flow|Browser /api|Reverse proxy|Application server
split|6 requests|Server A · 1,3,5|Server B · 2,4,6
flow|App alias|Target name|Resolved address
#32
pair|Current infrastructure|Proposed update|Review changes
duel|Plan changes|Desired configuration|Tracked and observed state
split|One release|Staging · test records|Production · live records
gate|HTTPS connection|Certificate checks pass?|Continue handshake|Expired · stop
duel|Switch traffic|Blue · standby|Green · live
order|A1 B1 C1|A2 B1 C1|A2 B2 C2
gate|Restore old build|Required column present?|Read succeeds|Old query fails
gate|Checkout|Flag enabled?|New screen|Previous screen
#33
stack|One deployable unit|Catalogue module|Checkout module
pair|Checkout calls reserve|Replace inventory internals|Same interface
split|Independent deployment|Search · 1 copy|Checkout · 3 copies
flow|Controller accepts edit|Model updates|View displays result
split|Business rules|Interface contract|Driver implements contract
split|Send receipt port|Real mail adapter|Test adapter
split|Order|Sales · amount|Shipping · destination
flow|Service A|Proxy policy|Service B
#34
split|OrderPlaced|Email listener|Shipping listener
duel|Change committed|Write side · v2|Read side · v1 pending
sum|10|15|25
order|Reserve stock|Payment fails|Release stock
gate|Prepare transaction|All agree?|Commit decision|Abort decision
flow|Failure threshold|Open · fail fast|Limited recovery probe
split|One publication|Subscription A · copy|Subscription B · copy
stack|One transaction|Order row|Pending event row
#35
stack|Request R7|Status 500|Time 10:32
order|Gateway R7|Service R7|Query R7
flow|Start span|End and time span|Export trace
pair|Counter 100|30 seconds later · 160|60 ÷ 30 = 2/s
duel|Same minute|Latency rises|Errors rise
bars|P50 ms:80|P95 ms:240|P99 ms:480
duel|Same workload|CPU · high|Memory · steady
flow|50 failure reports|Same stack trace|One issue group
#36
order|600 completions|Divide by 30 seconds|20 per second
time|Trip 1:50|Trip 2:50
box|Successful:999|Failed:1
bars|Budget:10|Used:7|Remaining:3
gate|Process alive|Ready for traffic?|Route requests|Temporarily skip
duel|One zone lost|Zone A · offline|Zone B · serving
flow|Notice impact|Mitigate|Verify recovery
order|100 instance-hours|× 0.10 per hour|10 cost units
#37
box|Input:900|Remaining:300
split|Same encoder|Question vector|Passage vector
stack|Manual|Section A · returns|Section B · shipping
flow|Question|Retrieve evidence|Draft and verify
order|Your|Your book|Your book shipped
duel|Long history|Keep · recent facts|Omit · irrelevant turns
box|Correct:8|Incorrect:2
gate|Repeated question|Same access and fresh?|Reuse answer|Recompute safely
#38
flow|HTML arrives|Wait for required CSS|First paint
box|Budget:200|Excess:40
order|5 quick keys|Wait for quiet|1 search request
duel|Newest query wins|Old reply · ignored|New reply · displayed
flow|20 cache misses|1 shared lookup|20 readers served
bars|Arrivals/s:120|Completions/s:90|Growth/s:30
bars|Demand:900|Three copies:900|Four copies:1200
duel|Recovery plan|Data gap · up to 60 min|Restore duration · 20 min
`

const titles={sum:'Add the two values',pair:'Before and after',split:'One context, several parts',duel:'Compare the two cases',time:'Elapsed time',flow:'Follow the work',bits:'Place values of one byte',order:'In order',loss:'Delivery with a gap',gate:'Check the rule',box:'Divide the total',stack:'Inside the structure',bars:'Compare amounts'}
for(const section of script.trim().split('#').filter(Boolean)){
 const [m,...rows]=section.trim().split('\n')
 modules[m].items.forEach((l,i)=>{
  const [mode,...values]=rows[i].split('|')
  l.visual={mode,values}
  l.steps.forEach((s,j)=>{
   s.kind=s.caption;s.route=''
   s.nodes=''
   s.change=[l.name,l.input,'Predict the outcome',l.out,l.out,l.variation,'Apply the rule'][j]
   s.tag=s.change
   delete s.model
  })
 })
}
function boardHTML(){
 return '<div class="board studyViz"><div class="grid"></div><div class="vizTools"><button data-action="replay">↻ Replay</button><button data-action="pause"></button><select class="speed" aria-label="Animation speed">'+[.25,.5,1,1.5,2].map(v=>'<option value="'+v+'" '+(v===playbackRate?'selected':'')+'>'+v+'×</option>').join('')+'</select><button data-action="expand" aria-label="Expand diagram">'+icon('maximize-2',15)+'</button></div><div class="vizFrame"></div><div class="vizFoot"></div></div>'
}
// Compact worked examples use the same transport controls as the rest of the course.
function concrete(l,values){
 const key=l.m+'-'+modules[l.m].items.indexOf(l)
 const block=(inside,description)=>'<div class="workedD"><svg role="img" aria-label="'+esc(description)+'" viewBox="0 0 300 84">'+inside+'</svg>'+values.map((v,i)=>'<div class="piece" style="--order:'+i+'">'+esc(v)+'</div>').join('')+'</div>'
 const tag=(x,y,label)=>'<text x="'+x+'" y="'+y+'">'+esc(label)+'</text>'
 const rect=(x,y,w,h,color='mint')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="var(--'+color+')" stroke="currentColor"/>'
 const item=(x,y,w,label,color)=>rect(x,y,w,24,color)+tag(x+w/2,y+16,label)
 const fx=(name,html,delay=0)=>'<g class="fxD '+name+'D" style="--t:'+delay+'s">'+html+'</g>'
 const line=(x,y,u,v)=>'<path d="M'+x+' '+y+' L'+u+' '+v+'" fill="none" stroke="currentColor" stroke-dasharray="4 3"/>'
 const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 switch(key){
  case '1-1':return block(item(12,22,88,'Drive 4 KB')+line(100,34,200,34)+fx('copy',item(111,22,78,'4 KB','gold'))+fx('off',item(200,22,88,'RAM 4 KB','lav'),.7)+tag(240,74,'Power off'),'Four kilobytes are copied from disk to RAM. Only the disk copy survives power loss.')
  case '2-3':return block(tag(60,16,'Received')+tag(240,16,'Delivered')+line(93,48,207,48)+fx('down',item(24,32,32,2,'gold'))+fx('down',item(63,32,32,1),.5)+fx('slide',item(204,32,32,1),1.15)+fx('slide',item(242,32,32,2,'gold'),1.6),'Packet 2 waits for packet 1. The receiver delivers 1 followed by 2.')
  case '2-4':return block(row(3,i=>line(34,16+i*26,267,16+i*26)+fx(i===1?'lost':'travel',item(249,4+i*26,34,i+1,i===1?'rose':'mint'),i*.38))+tag(150,46,'×'),'Datagrams 1 and 3 arrive. Datagram 2 is lost.')
  case '5-1':return block(line(58,79,242,79)+values.map((v,i)=>fx('push',item(83,53-26*i,134,v,['mint','gold','lav'][i]),i*.65)).join(''),'Call frames stack from bottom to top.')
  case '16-5':return block(row(10,i=>fx('down',item(4+29*i,8,26,i+1),i*.105))+fx('pulse',item(87,51,126,'11 · waiting','gold'),1.1),'Ten occupied connections and one waiting request.')
  case '16-6':return block(row(21,i=>fx('down',rect(5+14*i,7,10,20,'gold'),i*.055))+fx('wide',rect(7,46,138,20)+rect(152,46,138,20),1.3),'Twenty-one round trips compared with two batched reads.')
  case '27-4':return block(row(8,i=>rect(12+i*31,22,26,32))+fx('undo',item(262,26,30,9,'rose'))+tag(150,76,'Rollback'),'The ninth row is inserted for the test and removed on rollback.')
  case '30-7':return block(row(4,i=>fx('down',item(6+i*73,27,66,'Pod '+(i+1),i<2?'mint':'gold'),i<2?0:i*.5)),'Two existing pods joined by two newly requested pods.')
  case '31-6':return block(item(3,30,60,'Router','lav')+line(63,42,168,14)+line(63,42,168,69)+tag(150,15,'A')+tag(150,74,'B')+row(6,i=>fx(i%2?'lower':'upper',item(171+Math.floor(i/2)*41,i%2?56:2,36,i+1,i%2?'gold':'mint'),i*.37)),'Odd requests route to server A. Even requests route to B.')
  case '32-5':return block(row(3,i=>row(3,j=>fx('push',item(25+j*86,2+i*27,78,'ABC'[j]+(j<=i?'2':'1'),j<=i?'mint':'gold'),i*.65))),'One instance changes version per wave.')
  case '34-3':return block(item(4,26,86,'Stock')+item(209,26,86,'Held','gold')+line(90,38,209,38)+fx('revert',item(97,26,50,'1','lav'))+tag(150,75,'Payment failed'),'The held unit returns to available stock after the payment failure.')
  case '35-1':return block(['Gateway','Service','SQL'].map((v,i)=>fx('wide',item(4+i*43,2+i*27,292-i*86,v+' · R7',['mint','gold','lav'][i]),i*.6)).join(''),'A gateway span encloses service and query spans with one shared request ID. Widths are illustrative.')
  case '38-2':return block(row(5,i=>fx('down',item(5+33*i,12,28,i+1),.17*i))+fx('wide',rect(8,50,162,9,'gold'),1.1)+fx('slide',item(196,30,97,'1 search','lav'),1.9),'Five keystrokes share a quiet period before a single search.')
  case '38-4':return block(row(20,i=>fx('down',rect(4+14*i,4,10,10),i*.03)+line(9+14*i,15,150,48))+fx('down',item(87,48,126,'1 lookup','lav'),.85),'Twenty requests converge on one backend lookup.')
 }
 return ''
}
function picture(l,conceal=false){
 const {mode,values}=l.visual
 if(!conceal){const detail=concrete(l,values);if(detail)return detail}
 const hide=(i)=>conceal&&i>0
 const numeric=['time','bars','box'].includes(mode)
 const nums=numeric?values.map(v=>Number(v.split(':').at(-1))):[]
 const total=nums.reduce((a,b)=>a+b,0),max=Math.max(...nums)
 const cell=(label,i,style='')=>'<div class="piece" style="--order:'+i+';'+style+'">'+esc(hide(i)?'？':label)+'</div>'
 let html=''
 if(l.id==='study-css-grid'||l.id==='study-flexbox'||l.id==='study-box-model'){
   const grid=l.id==='study-css-grid',flex=l.id==='study-flexbox'
   const size=grid?320:flex?300:120
   const inside=nums.map((n,i)=>'<span class="piece" style="--order:'+i+';flex:'+n+'">'+(conceal?'?':n)+'</span>').join('')
   return '<div class="realLayout"><div class="dimension">'+size+' px</div><div class="rowModel">'+inside+'</div><small>'+(grid?'Columns and two 10 px gaps':flex?'Equal flexible items':'Padding on both sides')+'</small></div>'
 }
 if(numeric){
  const bars=mode==='bars'
  html='<div class="meterWrap">'+values.map((v,i)=>'<div class="piece" style="--order:'+i+';--offsetX:'+(hide(i)?0:100*nums.slice(0,i).reduce((a,b)=>a+b,0)/total)+'%;--amount:'+(hide(i)?0:100*nums[i]/(bars?max:total))+'%"><span>'+esc(hide(i)?'？':v.replace(':',' · '))+'</span><i></i></div>').join('')+'</div>'
  if(!conceal&&!bars)html+='<b>Total · '+total+(mode==='time'?(l.name==='Redis'?' s':' ms'):'')+'</b>'
 }else if(mode==='sum'||mode==='bits'){
  html=values.map((v,i)=>((i&&mode==='sum')?'<b>'+(i===1?'+':'=')+'</b>':'')+cell(v,i)).join('')
  if(mode==='bits')html+='<p>'+(conceal?'Each set bit adds its place value.':'11111111 → 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255')+'</p>'
 }else if(['gate','split','duel'].includes(mode)){
  const root=mode==='gate'?2:1
  html='<div class="trunk">'+values.slice(0,root).map((v,i)=>cell(v,i)).join('')+'</div><div class="branches">'+values.slice(root).map((v,i)=>cell(v,root+i)).join('')+'</div>'
 }else html=values.map((v,i)=>cell(v,i)).join('')
 return '<div class="sampleViz v-'+mode+'">'+html+'</div>'
}
function scene(l,j){
 cancelAnimationFrame(raf)
 events=[];activeStep=l.steps[j];sceneId=l.id
 const hidden=j===1||j===2||j===6
 const {mode,values}=l.visual
 const stage=$('.vizFrame')
 const compare=j===5
 stage.innerHTML='<div class="vizInner"><small>'+esc(modules[l.m].name)+' / '+esc(titles[mode])+'</small><h2>'+esc(j===0?l.name:j===6?'New case':l.input)+'</h2>'+(j===0?'<div class="studySymbol">'+icon(l.symbol,54)+'</div>':j===5?'<div class="pairCompare"><p><b>Original</b><br>'+esc(l.input)+' → '+esc(l.out)+'</p><p><b>Second case</b><br>'+esc(l.variation)+'</p></div>':j===6?'<div class="pairCompare"><p class="piece" style="--order:0">'+esc(l.questions[2][0])+'</p></div>':j===2?'<div class="piece predictTile" style="--order:0">What happens next?</div>':j===4?'<div class="pairCompare"><p class="piece" style="--order:0">'+esc(l.input)+'</p><p class="piece" style="--order:1">'+esc(l.out)+'</p></div>':picture(l,hidden))+'<p class="vizNote">'+esc(j===1?'Predict the result before revealing the remaining values.':hidden?(j===6?assessments.status(l):'Choose an answer in the guide.'):compare?'Which rule stays the same?':j===0?l.meaning:j===4?'Which rule connects these states?':l.out)+'</p></div>'
 $('.vizFoot').innerHTML='<button data-explain>Review example</button><span>'+[0,1,2].filter(k=>scores[l.id+k]).length+' / 3 checks</span>'
 $('[data-explain]').onclick=()=>{assessments.help(l);info(l.name,'<p>'+esc(l.meaning)+'</p><h3>Worked example</h3><p>'+esc(l.input)+' → '+esc(l.out)+'</p><p>'+esc(l.why)+'</p><h3>Another case</h3><p>'+esc(l.variation)+'</p>')}
 const movable=!!stage.querySelector('.piece')
 $('.vizTools').hidden=!movable
 if(!movable){$('.vizFoot').insertAdjacentHTML('afterbegin','<button data-action="expand" aria-label="Expand diagram">'+icon('maximize-2',15)+'</button>')}
 play(true)
}
function play(reset){
 const b=$('.studyViz')
 if(!b)return
 const effects=b.getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith('unfoldViz'))
 if(!effects.length)return
 const button=b.querySelector('[data-action=pause]')
 const last=effects.reduce((a,v)=>v.effect.getComputedTiming().endTime>a.effect.getComputedTiming().endTime?v:a)
 const finish=()=>{
  if(last.playState!=='finished'||!last.effect.target.isConnected)return
  b.dataset.ended='yes';button.innerHTML=icon('play',13)+'Play again'
 }
 if(!reset&&b.dataset.ended==='yes')return
 b.dataset.ended='no'
 syncPlay()
 last.onfinish=finish
 for(const a of effects){
  a.playbackRate=playbackRate
  if(reset)a.currentTime=0
  if(paused||reduce){if(reset)a.finish();else a.pause()}
  else if(reset||a.playState==='paused')a.play()
 }
 finish()
}
return {boardHTML,scene,play,picture}
})()
