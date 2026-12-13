// One self-contained experiment per reference. Numbers use bounded controls.
const experiments=(()=>{
const cases={
"study-cpu-instructions":["m",["Load register","ADD 5","Write back"],"Register A",7,13,x=>x+5,"in register"],
"study-ram-and-storage":["m",["Read file","Copy into RAM","Power off"],"Unsaved edit","yes","no","Edit lost on restart","Disk copy survives"],
"study-processes":["m",["Launch editors","Isolate memory","Count processes"],"Editors (one process each)",2,4,x=>x,"address spaces"],
"study-threads":["m",["Read zero","Increment twice","Store counter"],"Counter update","interleaved","locked","Both write 1","Counter reaches 2"],
"study-scheduling":["q",["Queue jobs","Slice 5 ms","Count slices"],"CPU time per job in ms",7,12,x=>Math.ceil(x/5),"slices per job"],
"study-file-systems":["d",["Open /docs","Look up name","Return handle"],"File name","readme","absent","Open file","No such entry"],
"study-binary-and-bytes":["m",["Set low bits","Sum powers of 2","Decode byte"],"Low bits set (1–8)",8,4,x=>2**x-1,"decimal"],
"study-memory-allocation":["m",["Drop reference","Check roots","GC eligibility"],"Still reachable","yes","no","Keep object","Can reclaim"],
"study-internet-routing":["n",["Send packet","Check route","Forward"],"Routing entry","matches","no matching path","Next hop","Unreachable"],
"study-private-and-public-ip":["n",["Home device","Router NAT","Server sees"],"Observation point","before NAT","after NAT","Private source IP","Public source IP"],
"study-ports-and-sockets":["n",["Open sockets","Compare tuples","Count flows"],"Distinct client ports",2,5,x=>x,"TCP flows to 443"],
"study-tcp-delivery":["q",["Wait for 1","Buffer 2","Deliver bytes"],"First segment","arrives","still missing","Release 1 then 2","Hold 2"],
"study-udp-datagrams":["q",["Send ten","Drop packets","Receive"],"Lost datagrams out of ten",1,4,x=>10-x,"delivered"],
"study-localhost":["n",["Resolve localhost","Loopback 3000","Connect"],"Local service","listening","stopped","Connected locally","Connection refused"],
"study-client-and-server":["n",["Load pages","One GET each","Count requests"],"Clients",3,7,x=>x,"requests"],
"study-browser-processes":["m",["Hang renderer","Check isolation","Other tab"],"Other tab process","same","separate","Shares the stall","Can keep running"],
"dns":["n",["DNS answer","Connect with TCP","Verify TLS"],"Certificate for host","valid","expired","Send HTTPS request","Stop before HTTP"],
"fetch":["u",["Show loading","Check response","Render view"],"HTTP status","200 OK","404 missing","Display content","Show missing state"],
"cdn":["c",["Ask edge","Check freshness","Serve asset"],"Edge copy","fresh","missing","Reuse cached bytes","Fetch origin copy"],
"request-journey":["n",["Browser request","Service lookup","Build reply"],"Book record","present","missing","200 with book","404 with notice"],
"http":["n",["Read request","Parse JSON","Validate"],"JSON body","well formed","truncated","Continue to handler","400 bad request"],
"status":["n",["GET resource","Check existence","Set status"],"Public resource","exists","absent","200 OK","404 missing"],
"render":["u",["Parse HTML","Match CSS","Paint title"],"Heading display","block","none","Paint heading","Skip its box"],
"components":["u",["Click cart","Update state","Render badge"],"Cart count before one add",1,4,x=>x+1,"items"],
"forms":["u",["Type email","Check format","Submit"],"Email field","valid","missing at sign","Send request","Show field error"],
"study-semantic-html":["u",["Focus element","Press Enter","Activate"],"Element without custom handlers","button","span","Native click","No activation"],
"study-css-cascade":["u",["Match rules","Compare priority","Paint"],"Class rule vs element in same layer","normal rules","element important","Class wins","Element wins"],
"study-box-model":["u",["Content width","Add 10 each side","Outer width"],"Content pixels",100,160,x=>x+20,"px"],
"study-flexbox":["u",["Measure row","Divide equally","Size child"],"Row pixels with two equal items",300,420,x=>x/2,"px each"],
"study-css-grid":["u",["Measure grid","Remove two gaps","Size 3 tracks"],"Available pixels",320,500,x=>(x-20)/3,"px each"],
"study-media-queries":["u",["Read viewport","Check max 600","Apply rule"],"Viewport width",390,960,x=>x<=600?'compact':'wide',"layout"],
"study-accessible-forms":["u",["Read label","Match input ID","Accessible name"],"Label target","matches","wrong ID","Email announced","No name from label"],
"study-keyboard-focus":["u",["Open dialog","Close dialog","Restore focus"],"Opener element","present","removed","Focus opener","Choose next control"],
"study-cookies":["c",["Read cookies","Check scope","Build headers"],"Cookie scope and policy","matches","outside path","Attach cookie","Omit cookie"],
"study-local-storage":["c",["Save theme","Reload page","Read key"],"Same origin storage","retained","cleared","Dark theme","Use default"],
"study-session-storage":["c",["Save draft","Open context","Read tab store"],"Action","reload tab","independent new tab","Draft restored","No shared draft"],
"study-indexeddb":["d",["Write draft","Finish transaction","Reload"],"Transaction","commits","aborts","Draft found","Write undone"],
"study-service-workers":["c",["Offline fetch","Check cache","Respond"],"Controlled page","cached","never saved","Serve copy","Offline fallback"],
"study-history-api":["q",["Open A","Push B","Read address"],"After pushState","stay","Back","URL B","URL A"],
"study-lazy-loading":["u",["Scroll page","Observe image","Load decision"],"Image near viewport under custom observer","yes","no","Start download","Defer"],
"study-web-workers":["q",["Post data","Run worker","Receive result"],"Worker response","ready","pending","Update view","Keep UI interactive"],
"study-javascript-engine":["m",["Parse expression","Multiply 3 by 4","Add first term"],"First term",2,5,x=>x+3*4,"result"],
"study-call-stack":["m",["Enter main","Call load","Inspect top"],"parse frame","running","returned","parse on top","load on top"],
"study-event-loop":["q",["Finish script","Check ready callbacks","Compare execution order"],"Promise before timer","already resolved","pending until later","Promise runs first","Timer runs first"],
"study-promises":["q",["Pending","Settle once","Schedule handler"],"First settlement","resolve","reject","Fulfilment handler","Rejection handler"],
"study-async-and-await":["q",["Start request","Suspend async fn","Resume"],"Awaited promise","fulfilled","rejected","Continue after await","Throw into handler"],
"study-closures":["m",["Capture count","Call closure","Read count"],"Calls since zero",2,5,x=>x,"increments retained"],
"study-dom-updates":["u",["Find heading","Set textContent","Read text"],"New heading","Books","Orders","Books","Orders"],
"study-typescript":["m",["Read argument","Check type","Compile check"],"Parameter expects number","42 as number","42 as string","Type matches","Type error"],
"study-props":["u",["Parent render","Pass title","Child text"],"Title prop","Library","My loans","Library","My loans"],
"study-state-hooks":["q",["Read count","Queue two +1","Render"],"Initial count",0,9,x=>x+2,"after updater functions"],
"study-effect-lifecycle":["q",["Subscribe","Compare ID","Run effect"],"Subscription ID","changed","same","Clean up then subscribe","Keep subscription"],
"study-reconciliation":["u",["Reorder list","Match keys","Reuse state"],"Keys","stable IDs","positions","Follows item","Stays at slot"],
"study-context-api":["u",["Provider","Read context","Render theme"],"Theme","dark","light","Dark palette","Light palette"],
"study-redux":["q",["Dispatch add","Reduce state","Read store"],"Books before adding one",3,6,x=>x+1,"books"],
"study-zustand":["u",["Publish store","Compare count","Subscriber"],"Changed field","count","title only","Count view updates","No count update"],
"study-client-side-routing":["u",["Click link","Match route","Mount page"],"Client path","/books/42","/unknown","Book detail","Fallback view"],
"study-csr":["u",["Load shell","Run script","Build screen"],"Client script","loaded","failed","Interactive list","Empty shell"],
"study-ssr":["n",["Request page","Server renders","HTML sent"],"Session","signed in","guest","Personalized HTML","Public HTML"],
"study-ssg":["c",["Build site","Publish files","Read headline"],"After edit","rebuilt","no rebuild","New headline","Previous headline"],
"study-isr":["c",["Load page","Check TTL","Revalidation"],"Cached copy","fresh","stale","Reuse immediately","Serve stale and refresh"],
"study-hydration":["u",["Show HTML","Attach handlers","Try button"],"Hydration","finished","pending","App handler runs","Handler unavailable"],
"study-react-server-components":["n",["Run component","Read records","Serialize props"],"Selected field","public title","private note","Send title","Exclude private data"],
"study-next-js-layouts":["u",["Open section","Navigate","Layout state"],"Destination","same shared layout","new root layout","Preserve shared state","New layout mounts"],
"study-code-splitting":["n",["Open editor","Check chunk","Start editor"],"Code chunk","cached","missing","Reuse code","Download chunk"],
"routing":["n",["Receive path","Match route","Dispatch"],"Path","/books","/unknown","Books service","404 no route"],
"layers":["n",["Parse quantity","Apply stock rule","Repository"],"Request for 3","stock 4","stock 1","Reserve 3","Reject before write"],
"fanout":["t",["Start together","Wait for both","Combine"],"Second call ms (first 40 ms)",20,90,x=>Math.max(40,x),"ms total"],
"study-node-js-runtime":["q",["Start read","Run other work","Callback"],"File read","successful","failed","Use bytes","Handle error"],
"study-web-server":["n",["GET image","Find file","Return bytes"],"Asset","found","missing","200 image","404"],
"study-middleware":["n",["Read headers","Check session","Continue"],"Session","required and valid","absent","Call handler","Stop with 401"],
"study-controllers":["n",["Read route","Parse ID","Call service"],"Order ID","17","letters","Lookup 17","400 invalid ID"],
"study-models":["d",["Create loan","Check fields","Save"],"Borrower","provided","missing","New loan row","Reject incomplete row"],
"study-environment-variables":["m",["Start service","Read config","Initialize"],"Database setting","present","missing","Create client","Stop startup"],
"study-file-uploads":["n",["Receive metadata","Check size","Accept file"],"MB with 5 MB limit",3,8,x=>x<=5?'store':'reject',"upload"],
"study-concurrency":["t",["Start two reads","Schedule work","Finish"],"Two 30 ms reads","parallel","sequential","30 ms ideal","60 ms ideal"],
"rest":["n",["Parse method","Read resource","Return result"],"GET /books/42","present","deleted","200 with body","404"],
"graphql":["n",["Read selection","Resolve fields","Return JSON"],"Fields","title","title and author","Title only","Both fields"],
"rpc":["q",["Open stream","Send records","Close stream"],"Messages delivered",2,6,x=>x,"stream events"],
"study-crud":["d",["Find book","Change title","Commit"],"Operation","update","delete","New title stored","Book removed"],
"study-query-parameters":["d",["Read lang","Filter rows","List IDs"],"42=en and 51=fr","en","fr","Book 42","Book 51"],
"study-sorting":["d",["Tie on price","Sort by ID","First row"],"ID order for 42 and 51","ascending","descending","42","51"],
"study-request-bodies":["n",["Parse JSON","Validate fields","Create booking"],"Book ID","valid","missing","201 created","422 required"],
"study-openapi":["n",["Read spec","Check path ID","Validate"],"ID type required integer","integer","text","Contract matches","Invalid parameter"],
"study-swagger-ui":["n",["Load spec","Choose operation","Try request"],"Required field","provided","empty","Send sample","Show validation"],
"study-api-deprecation":["n",["Count v1 users","Check migration","Retire v1"],"Active old clients","none","some","Ready after notice","Keep compatibility"],
"study-error-handling":["n",["Call dependency","Classify error","Respond"],"Gateway outcome","timeout","bad response","504 timeout","502 bad gateway"],
"sql":["d",["Read loans","Join books","Return matches"],"Matching book IDs in inner join",2,5,x=>x,"matching loans"],
"indexes":["d",["Find ID","Choose plan","Rows examined"],"100 rows, last item","full scan","unique lookup","100 data rows","1 data row"],
"transactions":["d",["Begin debit","Credit peer","End transaction"],"Second write","succeeds","fails","Both changes commit","Rollback both"],
"study-primary-keys":["d",["Insert row","Check primary key","Finish"],"Key 42","already used","free","Duplicate rejected","Insert succeeds"],
"study-foreign-keys":["d",["Write loan","Check book ID","Finish"],"Parent book","exists","absent","Reference valid","Reject orphan"],
"study-normalization":["d",["Edit address","Find author row","Update"],"Book copies of one address",3,12,x=>x-1,"writes saved by normalization"],
"study-constraints":["d",["Insert order","Check qty ≥ 1","Finish"],"Quantity",2,0,x=>x>0?'accepted':'rejected',"by constraint"],
"study-stored-procedures":["d",["Call routine","Apply 10 fee","Return total"],"Subtotal",80,145,x=>x+10,"including fee"],
"study-connection-pools":["q",["Acquire","Fill 10 slots","Queue excess"],"Callers",11,18,x=>Math.max(0,x-10),"waiting"],
"study-orm":["d",["List authors","Fetch per author","Count queries"],"Authors",20,6,x=>x+1,"queries"],
"study-migrations":["d",["Add column","Backfill rows","Require value"],"Remaining nulls","none","some","Apply constraint","Backfill first"],
"auth":["n",["Read session","Check permission","Reply"],"Signed-in reader","allowed","denied","200 record","403 forbidden"],
"tenants":["d",["Read tenant","Scope query","Return rows"],"Record tenant","same","different","Visible","Excluded"],
"validation":["n",["Parse field","Validate format","Save"],"Required field","valid","empty","Continue","Show error"],
"study-registration":["d",["Create account","Check uniqueness","Persist"],"Email","new","already used","Create account","Prevent duplicate"],
"study-password-hashing":["m",["Generate salts","Hash separately","Store"],"Same password for two accounts","fresh salts","shared salt","Different hashes expected","Matching hashes reveal reuse"],
"study-jwt-verification":["n",["Verify signature","Check expiry","Accept token"],"Signed token","current","expired","Continue checks","Request sign-in or renewal"],
"study-refresh-tokens":["q",["Access expires","Check renewal","Resume"],"Refresh token","valid","revoked","Issue new access token","Sign in again"],
"study-oauth-2-0":["n",["Request access","Check scope","Read calendar"],"Read permission","granted","declined","Read events","No access"],
"study-openid-connect":["n",["Provider reply","Validate identity","Start session"],"ID token validation","passes","fails","Identify account","Reject login"],
"study-mfa":["q",["Check password","Second factor","Open account"],"Second factor","confirmed","pending","Allow session","Wait for confirmation"],
"study-rbac-and-abac":["n",["Verify editor","Check branch","Update"],"Branch","assigned","other","Allow edit","Deny edit"],
"study-cors":["n",["Request data","Check origin","Read response"],"Simple cross-origin GET, browser policy","allowed","missing permission","Script can read","Script cannot read"],
"study-csrf-protection":["n",["Receive form","Verify CSRF token","Write"],"Required token","matches","missing","Continue checks","Reject change"],
"study-bound-sql-parameters":["d",["Prepare SQL","Bind value","Store literal"],"Book title","O'Brien","A and B","O'Brien","A and B"],
"study-safe-html-rendering":["u",["Receive text","Use textContent","Display literal"],"Comment","<b>Hi</b>","Welcome","Visible tags as text","Plain greeting"],
"study-encryption-at-rest":["d",["Write backup","Request restore","Decrypt"],"Authorized key","available","unavailable","Recover data","Cannot restore"],
"study-secrets-management":["m",["Rotate key","Load version","Connect"],"After old key retired","new config","old config","Connect","Authentication fails"],
"study-zero-trust":["n",["Identify service","Check policy","Return data"],"Internal caller","verified and permitted","unknown","Allow","Deny"],
"study-audit-records":["d",["Change role","Append event","Review"],"Actor field","recorded","missing","Trace who changed it","Attribution incomplete"],
"study-soap":["n",["Read envelope","Validate XML","Dispatch"],"Envelope","valid","malformed","Call operation","Parsing error"],
"study-websockets":["q",["Open socket","Send chat","Receive reply"],"Connection","open","closed","Live message","Queue for reconnect"],
"study-server-sent-events":["q",["Subscribe","Receive events","Reconnect"],"Last event ID saved","yes","no","Request resume after ID","Need fresh snapshot"],
"study-public-and-partner-apis":["n",["Read partner","Check entitlement","Set price"],"Caller","partner","public","Contract rate","Public rate"],
"study-private-apis":["n",["Call inventory","Check service ID","Read stock"],"Caller","approved","other","Return stock","Deny"],
"study-json-and-xml":["n",["Read title","Serialize","Send"],"Format","JSON","XML","{\"title\":\"Sky\"}","<title>Sky</title>"],
"study-protocol-buffers":["m",["Read schema","Decode field","Map value"],"Field number","known","unknown","Use typed field","Skip unknown field"],
"study-grpc":["n",["Prepare request","Encode ID","Call GetBook"],"Local input","integer","invalid text","Send typed message","Reject before call"],
"study-postgresql":["d",["Begin edit","Read committed","Read price"],"Change 10 to 12","pending","committed before read","See 10","See 12"],
"study-mysql-innodb":["d",["Find secondary key","Get primary ID","Fetch data"],"Query columns","covered by index","full record needed","Read from index","Read clustered row"],
"study-mongodb":["d",["Find profile","Read address","Return"],"Address model","embedded","separate reference","Inside document","Resolve reference"],
"study-redis":["c",["Set TTL 60","Advance clock","GET key"],"Elapsed seconds",35,65,x=>x<60?'hit':'expired',"key"],
"study-elasticsearch":["d",["Analyze term","Read postings","Return IDs"],"Term in sample","river","ocean","Docs 2 and 5","No matches"],
"study-vector-databases":["d",["Embed query","Rank candidates","Take top k"],"k among ten candidates",2,5,x=>Math.min(x,10),"nearest records"],
"study-object-storage":["d",["Choose key","Upload cover","Read key"],"Put if absent","new key","exists","New object stored","Precondition failed"],
"study-sql-vs-nosql":["d",["Study access","Choose structure","Keep consistent"],"Common read","shared loans","single profile","Related tables fit","Embedded document fits"],
"pagination":["d",["Sort by ID","After cursor","Return next"],"Last consecutive ID",12,45,x=>x+1,"first next ID"],
"etag":["c",["Send validator","Compare ETag","Reply"],"If-None-Match on GET","matches","different","304 reuse","200 new body"],
"invalidation":["c",["Commit update","Invalidate key","Next read"],"Invalidation","delivered","lost","Fetch new copy","May serve old copy"],
"study-acid-properties":["d",["Start transfer","Crash","Recover"],"Durable commit","before crash","never reached","Replay committed change","Undo partial writes"],
"study-replication":["d",["Write primary","Read replica","Check revision"],"Replication","caught up","lagging","New value","Previous value"],
"study-sharding":["d",["Read user ID","Modulo four","Route"],"User ID",17,31,x=>x%4,"shard"],
"study-partitioning":["d",["Filter by date","Prune months","Scan"],"Month range in 12 partitions",1,6,x=>12-x,"partitions skipped"],
"study-cap-theorem":["n",["Network split","Read isolated side","Policy"],"Two replicas during split","require quorum","serve local","Refuse isolated read","May return old data"],
"study-query-optimization":["d",["Estimate 10","Measure rows","Compare"],"Actual rows",20,800,x=>x/10,"times estimate"],
"study-failover":["n",["Detect failure","Check quorum","Promote"],"Replica eligible and quorum","yes","no","Promote after fencing","Pause writes"],
"study-backup-and-recovery":["d",["Load snapshot","Replay logs","Recover"],"100 rows plus inserts",6,23,x=>100+x,"restored rows"],
"limits":["q",["Receive burst","Admit ten","Reject excess"],"Requests per window",8,14,x=>Math.max(0,x-10),"rate limited"],
"retries":["t",["First timeout","Wait 100 ms","Retry"],"Timeout ms plus wait",200,400,x=>x+100,"ms to retry"],
"idempotency":["d",["Store order","Check retry key","Respond"],"Repeat purchase","same key","new key","Replay receipt","Create another order"],
"jobs":["q",["Enqueue job","Start worker","Finish"],"Worker","online","paused","Job processed","Waiting in queue"],
"webhooks":["q",["Receive event","Read event ID","Acknowledge"],"Callback","new","repeat","Record event","Skip side effect"],
"queues":["q",["Queue 20","Take jobs","Check backlog"],"Jobs completed",7,16,x=>20-x,"pending"],
"study-monolith":["m",["Change module","Build unit","Release"],"Modules in single deployable",3,8,x=>x,"modules shipped together"],
"study-modular-monolith":["m",["Replace internals","Check interface","Build"],"Module contract","unchanged","breaking","Consumers still work","Update consumers"],
"study-microservices":["n",["Count checkouts","Scale service","Route"],"Checkouts per second at 50 per worker",80,220,x=>Math.ceil(x/50),"workers"],
"study-mvc":["u",["Submit form","Controller validates","Render"],"Edit","valid","invalid","Update model and view","Show form errors"],
"study-clean-architecture":["m",["Switch driver","Check port","Run use case"],"New driver","compatible","incompatible","Keep use case","Adapt driver first"],
"study-hexagonal-architecture":["q",["Send mail","Resolve adapter","Deliver"],"Adapter","fake","real","Record in test inbox","Send to provider"],
"study-domain-driven-design":["d",["Read order","Select context","Interpret"],"Context","sales","shipping","Payment and total","Address and parcel"],
"study-service-mesh":["n",["Call service","Proxy policy","Route"],"Destination policy","allowed","denied","Forward to peer","Reject at proxy"],
"study-event-driven-design":["q",["Place order","Publish event","Notify"],"Publication","succeeds","deferred","Subscribers can react","Retry publication"],
"study-cqrs":["d",["Accept write","Project event","Read model"],"Projection","caught up","behind","New order visible","Wait for update"],
"study-event-sourcing":["d",["Deposit 10","Replay deposit","Read balance"],"Second deposit",15,40,x=>10+x,"balance"],
"study-saga-compensation":["q",["Reserve stock","Charge","Resolve saga"],"Payment","approved","declined","Confirm reservation","Release stock"],
"study-distributed-transactions":["d",["Request prepare","Collect votes","Decide"],"Participants","all ready","one refused","Commit decision","Abort decision"],
"study-circuit-breakers":["q",["Record failure","Compare limit 3","Next request"],"Consecutive failures",1,4,x=>x>=3?'open':'closed',"circuit"],
"study-pub-and-sub":["q",["Publish once","Fan out","Count recipients"],"Active subscriptions",2,7,x=>x,"message copies"],
"study-transactional-outbox":["d",["Insert order","Add outbox row","Commit"],"Event insert","succeeds","fails","Both durable","Roll back both"],
"study-linux-paths":["m",["Start in /app","Resolve path","Open"],"Path","./src","/src","/app/src","/src"],
"study-shell-pipelines":["q",["Emit lines","Pipe to wc -l","Count"],"Newline-terminated lines",3,9,x=>x,"lines"],
"study-package-managers":["d",["Read lockfile","Compare manifest","Clean install"],"Manifest","matches","drifted","Use locked versions","Stop frozen install"],
"study-build-tools":["m",["Trace imports","Drop unused","Bundle"],"Unused removable modules of 10",3,8,x=>10-x,"included modules"],
"study-git-staging":["d",["Edit five files","Stage subset","Commit"],"Files staged",1,3,x=>5-x,"unstaged files"],
"study-git-branches":["d",["Create branch","Commit change","Check main"],"Active branch","feature","main","Main unchanged","Main advances"],
"study-github-pull-requests":["q",["Open PR","Required review","Merge policy"],"Required review","approved","changes requested","Eligible if checks pass","Wait for revision"],
"study-github-actions":["q",["Push commit","Match workflow","Run job"],"Path filter","matches","excluded","Schedule job","Skip trigger"],
"ci":["q",["Push commit","Run tests","Publish"],"Test suite","passed","failed","Build release","Block release"],
"rollout":["t",["Sample traffic","Route canary","Count requests"],"Canary percent of 1000",5,20,x=>10*x,"canary requests"],
"tracing":["n",["Create root span","Send context","Inspect trace"],"Context","propagated","missing","Linked spans","Separate traces"],
"unit":["m",["Arrange inputs","Run sum","Assert 5"],"First operand plus 3",2,6,x=>x+3===5?'pass':'fail',"assertion"],
"integration":["d",["Call API","Store row","Read back"],"Database","available","offline","Integration passes","Write fails"],
"e2e":["u",["Click order","Wait for API","Check receipt"],"Receipt visible","yes","no","Journey passes","End-to-end failure"],
"study-jest-unit-tests":["m",["Call sum 2 + 3","Compare expected","Report"],"Expected number",5,6,x=>x===5?'pass':'fail',"test"],
"study-vitest-mocking":["t",["Mock clock","Advance time","Check expiry"],"Seconds with 60s TTL",30,61,x=>x>=60?'expired':'valid',"session"],
"study-playwright-browser-tests":["u",["Click Reserve","Reload","Check record"],"Reservation","persisted","UI only","Still reserved","Test fails"],
"study-cypress-component-tests":["u",["Mount card","Set stock","Inspect button"],"Stock",0,3,x=>x?'enabled':'disabled',"buy button"],
"study-postman-api-tests":["n",["POST resource","Check status","Assert 201"],"Response","201 created","400 invalid","Pass","Fail"],
"study-contract-testing":["n",["Read response","Validate shape","Check contract"],"Required ID","present","missing","Compatible","Breaking change"],
"study-regression-testing":["q",["Replay old case","Check receipt","Report"],"Duplicate charge","prevented","returned","Regression test passes","Regression detected"],
"study-code-coverage":["t",["Run tests","Count lines","Coverage"],"Executed statements of 100",80,65,x=>x,"percent covered"],
"study-load-testing-with-k6":["t",["Apply traffic","Measure p95","Check 250 ms"],"p95 ms",210,320,x=>x<=250?'within':'over',"target"],
"study-stress-testing":["q",["Raise demand","Serve 100/s","Backlog"],"Arrival rate per second",80,150,x=>Math.max(0,x-100),"queued per second"],
"study-spike-testing":["q",["Sudden burst","Process 30","Count waiting"],"Burst size",40,120,x=>x-30,"waiting after first batch"],
"study-endurance-testing":["t",["Run one hour","Measure growth","Compare"],"MB retained each minute",1,4,x=>x*60,"MB added"],
"study-database-testing":["d",["Seed 5 rows","Insert 2","Read count"],"End transaction","rollback","commit","5 rows","7 rows"],
"study-accessibility-testing":["u",["Tab to submit","Press Enter","Verify"],"Submit reachable","yes","no","Action available","Keyboard test fails"],
"study-security-regression-tests":["n",["Read role","Attempt edit","Expect denial"],"Reader receives","403","200","Permission test passes","Permission test fails"],
"study-test-doubles":["q",["Stub charge","Run checkout","Observe"],"Fake reply","accepted","declined","Show test receipt","Show payment error"],
"study-docker-images":["m",["Read build steps","Change source","Reuse layers"],"Changed file","late source","base image","Reuse dependency layer","Rebuild dependent layers"],
"study-containers":["m",["Choose image","Start instances","Check isolation"],"Container count",2,5,x=>x,"writable layers"],
"study-volumes":["d",["Write file","Replace container","Read file"],"Storage","mounted volume","container layer","File retained","File lost"],
"study-docker-compose":["q",["Start database","Wait for health","Start web"],"Required health check","passes","pending","Start web","Keep waiting"],
"study-container-registries":["d",["Pull digest","Verify content","Use image"],"Hash","matches","different","Use verified bytes","Reject mismatch"],
"study-kubernetes-pods":["m",["Request pod","Find node","Place containers"],"Capacity for whole pod","enough","insufficient","Schedule together","Pod pending"],
"study-kubernetes-services":["n",["Replace pod","Update endpoints","Send traffic"],"New pod ready","yes","no","Route to new pod","Wait for readiness"],
"study-autoscaling":["t",["Measure load","Target 40 per pod","Desired pods"],"Work units",100,200,x=>Math.ceil(x/40),"pods"],
"study-aws-fundamentals":["n",["EC2 app","Ask S3","Read object"],"Read permission","granted","missing","Object returned","Access denied"],
"study-azure-fundamentals":["n",["App identity","Check blob role","Read blob"],"Data reader role","assigned","missing","Download allowed","Access denied"],
"study-google-cloud-basics":["n",["Push image","Start revision","Route traffic"],"Revision","healthy","startup failed","Eligible for traffic","Keep previous"],
"study-serverless-functions":["q",["Upload file","Trigger function","Write resize"],"Image format","supported","invalid","Thumbnail stored","Report invalid file"],
"study-virtual-private-clouds":["n",["Select route","Check firewall","Reach DB"],"Source with internal route","allowed app","unapproved host","Connect","Denied"],
"study-nginx-reverse-proxy":["n",["Request /api","Proxy forwards","Read reply"],"Upstream","healthy","refuses connection","Forward reply","502 bad gateway"],
"study-load-balancing":["n",["Receive traffic","Round robin","First server"],"Requests over three servers",6,10,x=>Math.ceil(x/3),"requests on first"],
"study-domain-configuration":["n",["Resolve alias","Read target","Connect"],"Alias target","resolves","missing","Use target address","DNS fails"],
"study-infrastructure-as-code":["m",["Edit declaration","Review plan","Classify"],"Planned action","add","destroy","New resource","Review data loss risk"],
"study-terraform-state":["d",["Read state","Refresh resources","Compare"],"Tracked resource","present","deleted outside tool","No drift here","Plan recreation if required"],
"study-environment-separation":["d",["Select staging","Check settings","Run test"],"Configured DB","staging","production","Use staging data","Stop wrong target"],
"study-tls-certificates":["n",["Read certificate","Check validity","Handshake"],"Time window","current","expired","Continue checks","Reject certificate"],
"study-blue-green-releases":["n",["Warm green","Health gate","Route"],"Green checks","pass","fail","Switch to green","Keep blue"],
"study-rolling-updates":["q",["Start 10 old","Replace batch","Inspect fleet"],"Replaced replicas",2,7,x=>10-x,"old replicas"],
"study-schema-rollback":["d",["Restore app","Read old column","Compatibility"],"Column","retained","dropped","Read works","Restore compatible schema"],
"study-feature-flags":["u",["Open checkout","Check flag","Render"],"Feature","enabled","disabled","New checkout","Previous checkout"],
"study-application-logs":["d",["Log request","Filter entries","Inspect"],"Level filter","errors","all","Only errors","All levels"],
"study-request-ids":["n",["Assign ID","Forward ID","Correlate logs"],"ID reuse across services","same ID","missing ID","Link three logs","Missing link"],
"study-opentelemetry":["t",["Start span","Record child","Export"],"Span exporter","healthy","unavailable","Trace received","Delivery at risk"],
"study-prometheus":["t",["Counter at 40","Scrape again","Delta"],"New count with no reset",55,90,x=>x-40,"new events"],
"study-grafana":["t",["Compare panels","Inspect spikes","Investigate"],"Errors and latency","rise together","independent","Check shared causes","Inspect separate traces"],
"study-percentiles":["t",["Sort samples","Nearest rank","Find p95"],"Sample count",20,100,x=>Math.ceil(x*0.95),"rank from one"],
"study-cpu-and-memory":["t",["Sample process","Read CPU","Classify"],"CPU with stable memory","high","low","Profile CPU work","Check other waits"],
"study-error-tracking":["d",["Capture errors","Group by stack","Count issues"],"Ten events with distinct signatures",2,5,x=>x,"groups"],
"study-throughput":["t",["Count in 30 s","Divide by time","Report"],"Requests completed",600,900,x=>x/30,"requests per second"],
"study-network-latency":["t",["Start call","Wait twice","Network time"],"Each round trip ms",50,90,x=>x*2,"ms sequential"],
"study-sli-and-slo":["t",["Check 1000","Count good","Compare 99.9%"],"Failures",1,5,x=>(1000-x)/10,"percent good"],
"study-sla-and-error-budgets":["t",["Budget 10","Subtract errors","Remaining"],"Failures in 10000 requests",3,9,x=>10-x,"allowed failures left"],
"study-health-checks":["n",["Probe replica","Read readiness","Update pool"],"Readiness","ready","unready","Include replica","Remove from routing"],
"study-high-availability":["n",["Lose one zone","Reroute","Check survivors"],"Independent zones",2,4,x=>x-1,"zones left"],
"study-incident-response":["q",["Detect errors","Check impact","Mitigate"],"Change correlated and rollback safe","yes","no","Revert and verify","Contain and investigate"],
"study-cloud-cost":["t",["Count hours","Rate 0.10","Bill"],"Instance hours",100,250,x=>x/10,"currency units"],
"study-critical-rendering-path":["t",["Load HTML","Wait for CSS","Paint"],"Blocking CSS ms after 50ms HTML",80,300,x=>50+x,"ms earliest paint"],
"study-bundle-budgets":["m",["Measure bundle","Budget 200 KB","Overage"],"Transfer size KB",180,240,x=>Math.max(0,x-200),"KB over"],
"study-debouncing":["q",["Type five keys","Wait 300 ms","Count calls"],"Every key gap ms",100,500,x=>x<300?1:5,"search calls"],
"study-request-cancellation":["q",["Search again","Cancel old","Render"],"Old request","aborted","already finished late","Use latest response","Discard stale result"],
"study-cache-stampede":["c",["Miss together","Combine requests","Query origin"],"20 simultaneous readers","single flight","independent","1 origin call","20 origin calls"],
"study-backpressure":["q",["Produce jobs","Consume 90/s","Backlog"],"Jobs per second",120,80,x=>Math.max(0,x-90),"added per second"],
"study-capacity-planning":["n",["Estimate traffic","300 per replica","Provision"],"Requests per second",900,1300,x=>Math.ceil(x/300),"replicas before headroom"],
"study-disaster-recovery":["t",["Take backup","Failure before next","Loss window"],"Backup interval minutes",60,15,x=>x,"minutes maximum exposure"],
"study-tokens-and-context":["m",["Budget 1200","Count input","Reserve output"],"Input tokens",900,1150,x=>1200-x,"tokens left"],
"study-embeddings":["d",["Embed query","Rank by cosine","Select"],"Candidate scores","A .8 B .5","A .2 B .7","Choose A","Choose B"],
"study-chunking":["m",["Split text","500 token blocks","Store"],"Tokens with no overlap",1200,600,x=>Math.ceil(x/500),"chunks"],
"study-retrieval-augmented-generation":["d",["Find passages","Check support","Answer"],"Evidence","supports claim","unrelated","Cite passage","Abstain"],
"study-streaming-output":["q",["Open stream","Read chunks","Finish"],"Stream","completed","interrupted","Final answer","Mark partial"],
"study-conversation-memory":["m",["Budget 1000","Keep last turn","Trim history"],"New turn tokens",200,700,x=>1000-x,"history tokens available"],
"study-model-evaluation":["t",["Score 10 cases","Count correct","Report"],"Correct responses",8,6,x=>x*10,"percent accuracy"],
"study-ai-cost-control":["c",["Repeat query","Check answer cache","Count model calls"],"Same public answer 5 times","valid cache after first","no cache","1 call","5 calls"],
}
const modes={
 m:['Memory','cpu','settings','layers'],q:['Work queue','list-ordered','clock','check'],
 d:['Records','database','settings','database'],n:['Network','monitor','server','layers'],
 c:['Cached state','monitor','database','check'],u:['Interface','file-text','settings','monitor'],
 t:['Measurement','timer','activity','chart-no-axes-column']
}
const numeric=r=>typeof r[5]==='function'
const describe=x=>typeof x==='number'?String(+x.toFixed(3)):String(x)
const rule=r=>numeric(r)?r[5].toString().split('=>')[1]:'x === '+JSON.stringify(r[3])+' ? '+JSON.stringify(r[5])+' : '+JSON.stringify(r[6])
function compute(id,x){
 const r=cases[id]
 return numeric(r)?describe(r[5](x))+' '+r[6]:x===r[3]?r[5]:r[6]
}
function url(l,i=0){return '#/trace/'+l.id+'/'+(i+1)}
function chip(l){
 const r=cases[l.id]
 return '<a class="miniX" href="'+url(l)+'" aria-label="Try changing the input in '+esc(l.name)+'">'+r[1].map((s,i)=>'<span>'+icon(modes[r[0]][1+i],21)+esc(s)+'</span>').join('')+'</a>'
}
let timer
function leave(){clearTimeout(timer)}
function illustration(id,x,k){
 const view=picture(id,x,k)
 return k===2?view+'<div class="summaryF"><b>'+esc(cases[id][1][2])+'</b> · '+esc(compute(id,x))+'</div>':view
}
function picture(id,x,k){
 const [kind,,,a,b]=cases[id],end=k===2,on=k>0
 const row=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 const tile=(v,active=false)=>'<b class="'+(active?'litX':'')+'">'+esc(String(v))+'</b>'
 const stack=(s)=>'<div class="cellsX">'+s+'</div>'
 const first=x===a
 const lane=(title,items)=>'<div class="laneX"><small>'+esc(title)+'</small>'+stack(items)+'</div>'
 const meter=(title,portion)=>'<div class="measureX"><div><span style="width:'+Math.min(100,100*portion)+'%"></span><b>'+esc(title)+'</b></div></div>'
 if(id==='study-ram-and-storage')return lane('Disk',tile('v1',end))+lane('RAM',tile(end?'Empty after power loss':on&&first?'v2 · unsaved':'v1',on&&!end))
 if(id==='study-processes')return stack(row(on?x:1,i=>tile('PID '+(101+i)+' · private RAM',end)))
 if(id==='study-memory-allocation')return lane('Reachability',tile('Root')+tile(!on||first?'→ object':'× no path',on))+lane('Heap',tile(end&&!first?'Reclaimable':'Allocated',end))
 if(id==='study-tcp-delivery')return lane('Receive buffer',tile(end&&first?'1':'Missing 1',end&&first)+tile(on?'2':'In transit',on))+lane('App reads',tile(end&&first?'1 → 2':'Waiting',end&&first))
 if(id==='study-udp-datagrams')return stack(row(10,j=>tile(on&&j>=10-x?'×':j+1,end&&j<10-x)))
 if(id==='study-call-stack')return '<div class="stackX">'+(on&&(!end||first)?tile('parse',true):'')+(on?tile('load',end&&!first):'')+tile('main',!on)+'</div>'
 if(id==='study-javascript-engine')return stack(tile(x)+tile('+')+tile(on?'12':'3 × 4',on)+tile(end?'= '+(x+12):'?',end))
 if(id==='study-state-hooks')return stack(row(3,i=>tile(i<=k?x+i:'Queued +1',i===k)))
 if(id==='study-dom-updates')return lane('DOM node',tile('h1')+tile(on?x:'Home',on))+'<div class="windowX"><strong>'+esc(end?x:'Home')+'</strong></div>'
 if(id==='study-media-queries')return '<div class="windowX" style="width:'+(x<=600?'50':'100')+'%"><small>'+x+' px</small><div class="cellsX" style="flex-direction:'+(on&&x<=600?'column':'row')+'">'+tile('Menu',k===1)+tile('Books',end)+'</div></div>'
 if(id==='study-reconciliation')return lane('Before',tile('Row A · red')+tile('Row B · blue'))+lane('After',!on?tile('Waiting'):tile(first?'Row B · blue':'Row B · red',end)+tile(first?'Row A · red':'Row A · blue',end))
 if(id==='study-concurrency'||id==='fanout'){
  const parallel=id==='fanout'||first,d1=id==='fanout'?40:30,d2=id==='fanout'?x:30,total=parallel?Math.max(d1,d2):60
  return '<div class="laneX"><small>Start at 0 ms</small>'+meter('Read A · '+d1+' ms',d1/total)+(on?'<div style="width:'+(parallel?100:50)+'%;margin-left:'+(parallel?0:50)+'%">'+meter('B · '+d2+' ms',parallel?d2/total:1)+'</div>':'')+'</div>'+tile(end?total+' ms':'Waiting for both',end)
 }
 // Keep values, arrows and captions on the same frame when stepping backwards.
 const scene=(title,body,caption)=>'<div class="modelF"><small>'+esc(title)+'</small>'+body+'<p>'+esc(caption)+'</p></div>'
 const item=(name,value,state='')=>'<div class="blockF '+state+'"><small>'+esc(name)+'</small><strong>'+esc(value)+'</strong></div>'
 const path=(left,right,direction='forward')=>'<div class="pathF">'+left+'<span class="wireF '+direction+'" aria-hidden="true">'+(direction==='return'?'←':direction==='stop'?'×':direction==='wait'?'…':'→')+'</span>'+right+'</div>'
 if(id==='transactions'){
  const failed=end&&!first
  return scene('One transfer · 10 credits',
   path(item('Account A',failed?50:40,'outF'),item('Account B',on&&first?20:10,failed?'failF':'inF'),failed?'return':on&&!first?'stop':end?'wait':'forward'),
   !on?'A starts at 50. A debit of 10 is pending. Other readers still see 50 and 10.':!end?(first?'B receives 10 in the same transaction. Neither write has committed.':'The credit fails. The debit is still pending.'):(first?'Commit publishes both balances. 40 + 20 = 60.':'Rollback discards the debit. 50 + 10 = 60.'))
 }
 if(id==='study-acid-properties'){
  return scene('Recovery log · transfer 10',
   lane('Persistent log',tile('A −10')+tile('B +10')+tile(!on?'Writing…':first?'COMMIT ✓':'No commit record',on&&first))+
   item(end?'After restart':on?'Power lost':'Working memory',end?(first?'A 40 · B 20':'A 50 · B 10'):on?'Offline':'A 40 · B 20',end?'inF':on?'failF':'outF'),
   !on?'Start with 50 and 10. Stage both changes.':!end?'The process stops. Only the persistent log survives in this example.':first?'Durability means the committed result survives a crash. Replay restores it.':'Atomicity means no partial transfer survives. Recovery restores the old balances.')
 }
 if(id==='study-replication'){
  return scene('Two copies of one record',
   path(item('Primary','v2 · 5 left','outF'),item('Replica',on&&first?'v2 · 5 left':'v1 · 8 left',end&&!first?'failF':'inF'),!on?'forward':first?'wait':'stop'),
   !on?'Order saved on the primary. The replica still has the earlier value.':!end?(first?'The replica has applied revision 2.':'Revision 2 is still queued for delivery.'):first?'Read returns 5. Both copies agree.':'Read returns 8. A successful write can be followed by a stale read.')
 }
 if(id==='study-cqrs'){
  return scene('Command and query use different models',
   lane('Command · Place order',tile('Order 42 accepted',!on)+tile('OrderPlaced',k===1))+
   item('Query · Order history',!on?'0 orders':first?'1 order · #42':'0 orders · update pending',end&&!first?'failF':'inF'),
   !on?'The write side accepts order 42. The list is built separately.':!end?(first?'The projector adds a summary to the list.':'The projector has not processed the event yet.'):first?'A query reads the new summary without replaying the command.':'Refresh the list later. Sending the command again risks a duplicate order.')
 }
 if(['request-journey','rest','status','auth','graphql','http','routing','study-nginx-reverse-proxy','study-error-handling','study-private-apis'].includes(id)){
  const [steps,label]=cases[id].slice(1,3)
  const target=id==='routing'||id==='study-nginx-reverse-proxy'?'Proxy':'Service'
  const response=compute(id,x)
  const stops=/^(404|403|400|502|504|Deny)/.test(response)
  return scene(steps[k],path(item('Client',end?response:!on?x:'Waiting','outF'),item(target,!on?'Ready':end?'Decision made':steps[1],end&&stops?'failF':'inF'),end?'return':on?'wait':'forward'),
   [label+' · '+x,'Processing · '+steps[1],(stops?'Failure path · ':'Result · ')+response][k])
 }
 if(id==='layers'||id==='validation'){
  const inventory=id==='layers'
  return scene('Before the write',lane('Input',tile(inventory?'Order 3':x,!on)+tile(inventory?x:'Required field',on))+
   item(inventory?'Stock':'Validation',!on?'Unchecked':!end?(first?'Allowed':'Rejected'):inventory?(first?'4 − 3 = 1':'1 · no change'):(first?'Ready to save':'No write'),on&&!first?'failF':'inF'),cases[id][1][k])
 }
 if(id==='study-client-and-server')return lane('One request per client',row(x,j=>tile('C'+(j+1),on)))+item('Server',end?x+' requests':'Waiting for requests','inF')
 if(id==='dns')return scene('Before HTTP',lane('Connection',tile('IP found',!on)+tile(on?'TCP open':'TCP waiting',k===1)+tile(end?(first?'TLS verified':'TLS rejected'):'TLS pending',end)),
  end?compute(id,x):'Check the host certificate after establishing a connection.')

 if(id==='study-redis')return meter('Time · '+(on?x:0)+' s',on?x/60:0)+stack(tile('TTL · '+(on?Math.max(0,60-x):60)+' s')+tile(end&&x>=60?'Evicted':'Cached',end))
 if(id==='study-orm')return lane('List authors',tile('1 query',!on))+lane('Related reads',on?row(x,i=>tile(i+1,end)):tile('Pending'))
 if(id==='study-partitioning')return stack(row(12,i=>tile('M'+(i+1),on&&i<x)))
 if(id==='study-event-sourcing')return lane('Append-only ledger',tile('+10')+(on?tile('+'+x,true):''))+lane('Replayed sum',tile(end?x+10:10,end))
 if(id==='study-saga-compensation')return lane('Stock',tile(end&&!first?'Released':'Reserved',end))+lane('Payment',tile(!on?'Pending':first?'Approved':'Declined',on))
 if(id==='study-circuit-breakers')return meter('Failures · '+x+' / 3',on?x/3:0)+stack(tile(end&&x>=3?'Gate open · skip call':'Gate closed',end))
 if(id==='study-git-branches')return lane('main',tile('A')+tile(end&&!first?'→ B':'HEAD at A',end&&!first))+lane('feature',on?tile(end&&first?'A → B':'A',end&&first):tile('Uncreated'))
 if(id==='study-rolling-updates')return stack(row(10,i=>tile(on&&i<x?'v2':'v1',on&&i<x)))
 if(id==='study-autoscaling'||id==='study-capacity-planning'){
  const cap=id==='study-autoscaling'?40:300
  return stack(row(on?Math.ceil(x/cap):1,i=>tile(Math.min(x-cap*i,cap)+' / '+cap,end)))
 }
 if(id==='study-code-coverage'||id==='study-model-evaluation')return meter('Measured · '+x+' / '+(id==='study-code-coverage'?100:10),on?x/(id==='study-code-coverage'?100:10):0)
 if(id==='study-tokens-and-context')return meter('Input · '+x,x/1200)+(on?meter('Available · '+(1200-x),(1200-x)/1200):'')
 if(id==='study-chunking')return stack(row(on?Math.ceil(x/500):1,i=>tile((on?Math.min(500,x-i*500):x)+' tokens',on)))

 if(id==='study-binary-and-bytes')return stack(row(8,j=>tile(j>=8-x?(on?2**(7-j):1):0,on&&j>=8-x)))
 if(id==='study-cpu-instructions')return stack(tile('A = '+x)+tile('+ 5',on)+tile(end?'A = '+(x+5):'A = ?',end))
 if(id==='study-threads')return stack(tile(on?'Thread A · 0 → 1':'A reads 0',on)+tile(!end?(first?'B reads 0':'B waits for lock'):first?'B · 0 → 1':'B · 1 → 2',end))
 if(id==='study-sharding')return stack(row(4,j=>tile('Shard '+j,on&&j===x%4)))
 if(id==='study-css-grid'||id==='study-flexbox'||id==='study-box-model'){
  const cols=id.endsWith('grid')?3:id.endsWith('flexbox')?2:1,width=cols===1?x+20:x
  return '<div class="layoutX" style="width:'+width+'px;max-width:100%;gap:'+(cols===3?10:0)+'px;padding-inline:'+(cols===1?10:0)+'px">'+row(cols,j=>tile(end?describe((width-(cols===2?0:20))/cols)+' px':'#'+(j+1),on))+'</div><small>Scaled to fit · '+width+' px total</small>'
 }
 if(id==='study-scheduling')return stack(row(Math.ceil(x/5),j=>tile(Math.min(5,x-j*5)+' ms',on&&end||on&&!j)))
 if(id==='study-event-loop')return stack(tile('Script',!on)+tile(x===a?'Promise':'Timer',k===1)+tile(x===a?'Timer':'Promise',end))
 if(id==='study-load-balancing')return stack(row(3,j=>tile('Host '+(j+1)+' · '+(on?Math.ceil((x-j)/3):0),on)))
 if(id==='study-git-staging')return stack(row(5,j=>tile('File '+(j+1)+(on&&j<x?(end?' ✓':' +'):''),on&&j<x)))
 if(id==='study-connection-pools')return stack(tile('Busy · '+(on?10:0),on)+tile('Wait · '+(on?x-10:x),end))
 const formulas={
  retries:()=>[x+' ms timeout','Wait another 100 ms',x+' + 100'],
  rollout:()=>['1,000 requests',x+'% to the canary','1,000 × '+x+' / 100'],
  'study-vitest-mocking':()=>['Lifetime 60 seconds','Advance '+x+' s',x+(x>=60?' ≥ ':' < ')+'60'],
  'study-load-testing-with-k6':()=>['Limit 250 ms','p95 = '+x+' ms',x+(x<=250?' ≤ ':' > ')+'250'],
  'study-endurance-testing':()=>['60 minutes',x+' MB/min',x+' × 60'],
  'study-prometheus':()=>['Counter 40','Next reading '+x,x+' − 40'],
  'study-percentiles':()=>[x+' sorted items','95% of '+x,'Round up '+describe(x*.95)],
  'study-throughput':()=>[x+' requests','30 seconds',x+' / 30'],
  'study-network-latency':()=>['First trip '+x+' ms','Second trip '+x+' ms',x+' + '+x],
  'study-sli-and-slo':()=>['1,000 requests',x+' failures',(1000-x)+' / 1,000 × 100'],
  'study-sla-and-error-budgets':()=>['10 permitted',x+' used','10 − '+x],
  'study-cloud-cost':()=>[x+' hours','0.10 per hour',x+' × 0.10'],
  'study-critical-rendering-path':()=>['HTML · 50 ms','CSS · '+x+' ms','50 + '+x],
  'study-disaster-recovery':()=>['Snapshot saved','Next copy in '+x+' min','Worst case · just before the next copy']
 }
 if(formulas[id]){
  const parts=formulas[id]()
  return scene(cases[id][1][k],lane(cases[id][2],parts.slice(0,k+1).map((text,j)=>tile(text,j===k)).join('')),end?compute(id,x):'Input · '+x)
 }
 if(id==='study-props')return scene('Pass a value to the child',path(item('Parent',x,'outF'),item('Child',end?x:on?'Received prop':'Waiting','inF'),k===1?'forward':'wait'),cases[id][1][k])

 const [,,label]=cases[id],result=compute(id,x)
 if(kind==='d')return '<table><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td>'+esc(label)+'</td><td>'+esc(String(x))+'</td></tr><tr><td>'+esc(cases[id][1][2])+'</td><td>'+esc(end?result:on?cases[id][1][1]:'Pending')+'</td></tr></tbody></table>'
 if(kind==='u')return '<div class="windowX"><small>● ● ● &nbsp; Browser</small><p>'+esc(end?result:on?cases[id][1][1]:String(x))+'</p></div>'
 if(kind==='m')return lane(cases[id][1][k],tile(label+' · '+x,!on)+tile(on?(end?result:cases[id][1][1]):'Waiting',on))
 if(kind==='c')return stack(tile(String(x),!on)+tile(cases[id][1][1],on)+tile(end?result:'Waiting',end))
 if(kind==='q')return lane(label+' · '+x,cases[id][1].map((s,i)=>tile((i<k?'✓ ':i===k?'▶ ':'… ')+s,i===k)).join(''))+(end?stack(tile(result,true)):'')
 return scene(cases[id][1][k],lane(label,tile(x,!on)+tile(cases[id][1][1],k===1))+item('Outcome',end?result:'Pending',end?'inF':''),on?cases[id][1][k]:'Inspect the input before advancing.')

}
function render(path){
 const l=lessons.find(z=>z.id===path[1])||firstLesson,r=cases[l.id],root=$('main')
 const [kind,steps,label,a,b]=r,num=numeric(r)
 const back=href(l,Math.max(0,Math.min(l.steps.length-1,Math.floor(Number(path[2])||1)-1)))
 root.className='architect traceX'
 const keys=pathway.referenceOrder
 const next=keys[keys.indexOf(l)+1]
 root.innerHTML='<div class="lineA"><a href="'+back+'">← Back to lesson</a><a href="#/plan">My plan</a></div><small>EXPERIMENT · '+modes[kind][0].toUpperCase()+'</small><h1>'+esc(l.name)+'</h1><p>'+esc(l.meaning)+'</p><div class="gridX"><section class="panel"><label>'+esc(label)+(num?'<input type="range" min="'+Math.min(a,b)+'" max="'+Math.max(a,b)+'" value="'+a+'">':'<select>'+[a,b].map(v=>'<option>'+esc(v)+'</option>').join('')+'</select>')+'</label><output></output><div class="flowX">'+steps.map((s,j)=>'<button>'+icon(modes[kind][j+1],24)+esc(s)+'</button>').join('')+'</div><div class="drawX" role="group" aria-label="Current system state"></div><button type="button" id="inspectF">Enlarge and inspect</button><div class="controlsA"><button>Back</button><button class="goA">Play</button><button>Next</button><button>Reset</button><select aria-label="Playback speed"><option>0.5×</option><option selected>1×</option><option>2×</option></select></div><label>Timeline<input id="seekX" type="range" min="0" max="2" value="0"></label></section><section class="panel"><small>STEP INSPECTOR</small><h2></h2><div class="inspectX" role="status"></div><details class="helpF"><summary>Explain this more simply</summary>'+plan.simple(l)+'</details><h3>Compare outcomes</h3><div class="compareX"></div><p>Choose a case to replay it. Explain which part of the rule changes the result.</p></section></div><p><a href="'+back+'">Resume '+esc(l.name)+'</a>'+(next?' · <a href="'+url(next)+'">Next experiment → '+esc(next.name)+'</a>':'')+'</p>'
 const input=root.querySelector('label > *'),seek=root.querySelector('#seekX')
 const speed=root.querySelector('.controlsA select'),[prev,play,nextBtn,reset]=root.querySelectorAll('.controlsA button'),nodes=[...root.querySelectorAll('.flowX button')]
 let k=0,x=a,playing=false
 const compare=root.querySelector('.compareX')
 compare.innerHTML=[a,b].map(v=>'<button>'+esc(String(v))+' → '+esc(compute(l.id,v))+'</button>').join('')
 const stop=()=>{leave();playing=false;play.textContent=k===2?'Replay':'Play'}
 function show(j){
  k=j;seek.value=k
  seek.setAttribute('aria-valuetext','Step '+(k+1)+' of 3, '+steps[k])
  root.querySelector('output').textContent=String(x)
  prev.disabled=!k;nextBtn.disabled=k===2
  nodes.forEach((n,i)=>n.setAttribute('aria-pressed',k===i))
  root.querySelector('h2').textContent=(k+1)+' / 3 · '+steps[k]
  root.querySelector('.drawX').innerHTML=illustration(l.id,x,k)
  if($('#info')?.open&&$('#focusF')){
   $('#focusF .drawX').innerHTML=root.querySelector('.drawX').innerHTML
   $('#focusF [role=status]').textContent=(k+1)+' / 3 · '+steps[k]+' · '+(k===2?compute(l.id,x):label+' = '+x)
   $('#rewindF').disabled=k===0
   $('#advanceF').disabled=k===2
  }
  const lines=['const x = '+JSON.stringify(x),'const result = '+rule(r),'return result']
  root.querySelector('.inspectX').innerHTML='<p>'+esc([label+' → '+x,steps[1]+' · '+(l.rule||l.question||l.meaning),compute(l.id,x)][k])+'</p><small>JavaScript model</small><pre>'+lines.map((v,i)=>'<code class="'+(i===k?'litX':'')+'">'+esc(v)+'</code>').join('')+'</pre><p>Result · '+esc(k===2?compute(l.id,x):'Pending')+'</p>'
  ;[...compare.children].forEach((el,i)=>el.setAttribute('aria-pressed',x===[a,b][i]))
  if(k===2||!playing)stop()
  else timer=setTimeout(()=>show(k+1),1650/parseFloat(speed.value))
 }
 function set(v){stop();x=v;input.value=x;show(2)}
 input.oninput=()=>set(num?+input.value:input.value)
 ;[...compare.children].forEach((el,i)=>el.onclick=()=>{set([a,b][i]);show(0);if(!reduce)play.click()})
 nodes.forEach((node,i)=>node.onclick=()=>{stop();show(i)})
 seek.oninput=()=>{stop();show(+seek.value)}
 prev.onclick=()=>{stop();show(k-1)}
 nextBtn.onclick=()=>{stop();show(k+1)}
 reset.onclick=()=>{set(a);show(0)}
 $('#inspectF').onclick=()=>{
  stop()
  info(l.name,'<div id="focusF" class="architect"><p role="status"></p><div class="drawX"></div><div class="controlsA"><button id="rewindF">← Back</button><button id="advanceF">Next →</button><button id="smallerF" aria-label="Zoom out">−</button><button id="largerF" aria-label="Zoom in">+</button><output>100%</output></div></div>')
  let zoom=100
  function scale(delta){
   zoom=Math.min(200,Math.max(75,zoom+delta))
   $('#focusF .drawX').style.fontSize=zoom*0.15+'px'
   $('#focusF output').textContent=zoom+'%'
   $('#smallerF').disabled=zoom===75
   $('#largerF').disabled=zoom===200
  }
  $('#rewindF').onclick=()=>show(k-1)
  $('#advanceF').onclick=()=>show(k+1)
  $('#smallerF').onclick=()=>scale(-25)
  $('#largerF').onclick=()=>scale(25)
  $('#info').onclose=()=>{$('#focusF')?.remove();$('#info').onclose=null}
  scale(0);show(k)
 }
 play.onclick=()=>{if(playing)return stop();playing=true;play.textContent='Pause';show(k===2?0:k)}
 show(0)
}
return {cases,compute,illustration,render,chip,url,leave}
})()
