
const models=`
ADD,Decode,ALU,Register|File,Disk,Buffer,RAM|Launch,Kernel,Process,Pages|Thread A,Lock,Counter,Thread B|Task A,Timer,Kernel,Task B|Path,Kernel,File,Handle|Bits,Weights,Sum,Unsigned|Reference,Heap,GC,Free space
Device,Router,ISP,Server|Device,NAT,Mapping,Internet|Client,IP pair,Port pair,Socket|Segment,Buffer,Reorder,Stream|Sender,Packet,Network,Receiver|Browser,Loopback,Port,Dev server|Clients,Listener,Handler,Replies|Tab,Browser,Renderer,Display
Button,Role,Focus,Action|Selector,Cascade,Priority,Style|Content,Padding,Border,Box|Row,Basis,Grow,Items|Grid,Gaps,Tracks,Cells|Viewport,Query,Rules,Layout|Label,For ID,Input,Name|Trigger,Dialog,Close,Focus
Source,Parser,Engine,Value|main,load,parse,Return|Stack,Promise,Microtask,Timer|Pending,Resolve,Queue,Callback|Function,Await,Promise,Resume|Factory,Scope,Closure,Count|String,DOM,Layout,Paint|Source,Types,Checker,Report
Origin,Scope,Policy,Request|Page,Origin,Local key,Reload|Window,Tab,Session,Value|Draft,Store,Txn,Record|Fetch,Worker,Cache,Response|Link,History,Router,View|Viewport,Image,Loader,Paint|Main,Message,Worker,Result
Parent,Props,Child,View|Click,Queue,Updater,Render|Props,Cleanup,Effect,Listener|Rows,Keys,Reconcile,DOM|Provider,Context,Consumer,Render|Action,Reducer,Store,View|Store,Selector,Compare,Render|URL,Router,Params,Component
Shell,Script,Render,DOM|Browser,Server,HTML,Paint|Source,Build,HTML,CDN|Request,Cache,Rebuild,Page|HTML,Bundle,Hydrate,Events|Data,Server,Payload,Client|URL,Layout,Route,Page|Editor,Import,Chunk,Render
Request,Runtime,File IO,Callback|Browser,Web host,File,Bytes|Request,Session,Policy,401|Request,Router,ID,Service|Values,Model,Rules,Loan|Config,Check,Startup,Status|Upload,Buffer,Stream,Object|Caller,Tasks,Join,Result
Client,XML,Service,Envelope|Client,Upgrade,Socket,Peer|Browser,Stream,Server,Event|Partner,Gateway,Scope,Price|Service,Identity,Policy,Records|Book,Encoder,Wire,Decoder|Fields,Schema,Binary,Message|Caller,Stub,Channel,Service
Action,Method,Handler,Record|URL,Query,Filter,Rows|Rows,Price,ID,Order|Body,Parser,Schema,Handler|Route,Schema,OpenAPI,Client|Spec,UI,Request,Example|Old API,Notice,Migration,Retire|Failure,Handler,Log,Response
Insert,Key,Unique,Reject|Loan,Book ID,Lookup,Reject|Books,Author ID,Author,Address|Row,Rule,Check,Reject|Call,Procedure,SQL,Result|Caller,Pool,Wait,Slot|List,ORM,Query,Authors|Schema,Column,Backfill,Enforce
Reader,Snapshot,Versions,Row|Query,Secondary,Primary,Row|Profile,Document,Address,Result|Key,TTL,Expiry,Miss|Term,Index,IDs,Documents|Query,Vector,Nearest,Matches|Upload,Key,Store,Bytes|Loan,Keys,Join,Rows
Transfer,Log,Commit,Recovery|Writer,Primary,Log,Replica|User ID,Hash,Router,Shard|Filter,Planner,Month,Rows|Client,Node A,Split,Node B|SQL,Estimate,Plan,Actual|Primary,Monitor,Elect,Replica|Snapshot,Logs,Restore,Verify
Signup,Validate,Unique,Account|Password,Salt,Hash,Storage|Token,Signature,Claims,Decision|Client,Refresh,Issuer,Access|Client,Consent,Scope,Resource|Browser,Provider,ID token,Session|Password,Factor,Verify,Session|Member,Role,Branch,Decision
Script,Origin,Headers,Browser|Form,Token,Check,Reject|Values,Binding,Query,Rows|Text,Text node,DOM,Screen|Backup,Key,Encrypt,Storage|Service,Identity,Vault,Runtime|Caller,Identity,Policy,Resource|Actor,Action,Outcome,Audit log
Fixture,Function,Result,Assert|Clock,Stub,Test,Assert|Browser,Reserve,Reload,Assert|Props,Mount,Button,Assert|Request,API,Response,Schema|Consumer,Contract,Provider,Report|Bug,Fixture,Replay,Assert|Tests,Counter,Lines,Coverage
Model,Load,Service,Latency|Demand,Capacity,Queue,Delay|Burst,Buffer,Scale,Drain|Time,Runtime,Memory,Trend|Fixture,Write,Rollback,Count|Keyboard,Focus,Control,Action|Reader,Policy,Deny,Verify|Client,Stub,Response,Assert
Shell,Directory,Resolve,Path|Input,Pipe,Count,Output|Manifest,Lockfile,Install,Modules|Source,Imports,Bundler,Files|Edits,Index,Commit,History|Commit,Branch,Pointer,HEAD|Branch,Diff,Review,Merge|Push,Workflow,Runner,Job
Source,Build,Layers,Image|Image,Runtime,Process,Layer|Container,Mount,Volume,Restart|Compose,Network,Web,Database|Tag,Digest,Registry,Image|Scheduler,Node,Pod,Containers|IP,Service,Selector,Pod|Demand,Metric,Control,Replicas
Request,EC2,API,S3|App,Identity,Blob,Files|Request,Cloud Run,Instance,Response|Upload,Event,Function,Thumbnail|Service,Subnet,Policy,Database|Client,Nginx,Route,Upstream|Client,Balancer,Server A,Server B|Hostname,Alias,DNS,Address
Config,Diff,Review,Apply|Config,State,Plan,Changes|Build,Staging,Tests,Approval|Hostname,Cert,Expiry,Decision|Traffic,Router,Blue,Green|Release,Pool,Old,New|Schema,Drop,Rollback,Failure|Request,Flag,Old UI,New UI
Change,Build,App,Release|Module,Interface,Module B,Result|Traffic,Gateway,Checkout,Replicas|Input,Controller,Model,View|Driver,Interface,Use case,Domain|App,Port,Adapter,Mail|Sales,Order,Translate,Shipping|Caller,Proxy,Policy,Service
Order,Event,Bus,Listener|Command,Write,Project,Read|Events,Replay,State,Balance|Reserve,Charge,Failure,Release|Begin,Prepare,Vote,Abort|Call,Breaker,Open,Probe|Event,Topic,Billing,Shipping|Order,Outbox,Relay,Topic
Service,Context,Log,Store|Request,ID,Logs,Trace|Call,Span,Collector,Backend|Counter,Scrape,Series,Rate|Metrics,Query,Panel,Operator|Samples,Sort,Rank,P95|CPU,Profile,Function,Cost|Exception,Stack,Group,Issue
Requests,Window,Count,Rate|Request,Trip 1,Trip 2,Total|Requests,Success,Ratio,Target|Target,Window,Budget,Misses|Probe,Ready,Router,Pool|Traffic,Router,Zone A,Zone B|Alert,Owner,Mitigate,Verify|Usage,Hours,Rate,Cost
Prompt,Tokens,Limit,Budget|Text,Encoder,Vector,Index|Manual,Headings,Chunks,Index|Question,Retrieve,Model,Answer|Prompt,Model,Stream,Display|Thread,Select,Context,Model|Dataset,Model,Compare,Score|Query,Policy,Cache,Answer
HTML,CSS,Layout,Paint|Code,Bundle,Limit,Report|Keys,Timer,Pause,Search|Search,New query,Cancel,Render|Readers,Key,One read,Cache|Producer,Queue,Consumer,Feedback|Demand,Rate,Instances,Headroom|Backup,Incident,Restore,Verify`.trim().split('\n').flatMap(row=>row.split('|'))
catalogue.forEach((l,i)=>{
 const names=models[i].split(',')
 l.labels=names
 const parallel=['Load balancing','Blue-green releases','Rolling updates','Feature flags','Pub and sub','High availability'].includes(l.name)
 const [a,b,c,d]=names
 const notes=[l.input,`${a} → ${b}`,`${b} → ${c}`,l.out,`${c} → ${d}`,l.alt[0],l.out]
 l.steps.forEach((s,j)=>{
 s.change=notes[j]
 if(j==1){s.title=`${a} → ${b}`;s.body=`Start with “${l.input}”. Follow the first two parts of the model, ${a} and ${b}.`;s.tip=`Next, consider the role of ${c} in ${l.name.toLowerCase()}.`}
 if(j==3)s.route=parallel?'g>a+g>t':'a>t'
 if(j==4)s.route=parallel?'a<g+t<g':'t<a a<g'
 if(j==5){s.route='';s.tag=l.alt[1]+' → '+l.alt[2]}
 if(j==6)s.route=parallel?'c>g g>a+g>t a<g+t<g g<c':'c>g g>a a>t'
 })
 l.parallel=parallel
})

// Give each group a concrete observation and a way to investigate mistakes.
const fieldwork={
1:['hard-drive','When the shop opens a file, the machine must turn stored information into work it can perform.','Compare the saved file with the running program. Restarting clears temporary working memory.'],
2:['network','A product page can fail before the shop receives a request.','Check the host name, then the connection, then the page response. A missing page means a server replied.'],
4:['layout-template','A shopper should be able to find and activate the purchase button on a narrow screen.','Try keyboard navigation and a narrow viewport. Check the computed styles of the affected element.'],
5:['braces','Clicking Add to cart starts work. Some results are available immediately and others arrive later.','Write down the order of the calls. Log the quantity before and after the update.'],
6:['hard-drive','A shopper expects to find the cart after leaving the page.','Compare refresh, a new tab and a new session. Record which values survive each change.'],
7:['layers','The cart badge and checkout screen must reflect the same quantity.','Find the component that owns the value. Check its inputs and the update that triggered the render.'],
8:['monitor','A shopper can sometimes see a product before its button responds.','Compare the initial HTML with the page after scripts run. Check when the first click works.'],
11:['server','The shop must keep responding to readers while another order waits for data.','Time the handler and its data calls separately. Check whether other requests slow down too.'],
13:['send','A stock update and a one-time order request have different delivery needs.','Identify who sends the first message, its format and whether the connection stays open.'],
14:['route','The mobile app and the shop website need to interpret the same product records.','Write down one valid request and one invalid request. Check the status and fields for both.'],
16:['database','Each order line must point to an existing book without duplicating the whole catalogue.','Compare row counts and keys before and after a change. Check what happens to missing references.'],
17:['database','Finding a title, retrieving an image and updating inventory have different storage needs.','Identify the lookup key, expected result and freshness requirement before choosing a store.'],
18:['network','Two shoppers may ask for the last copy at nearly the same time.','Trace both operations and inspect the final stock. Repeat with a delayed read.'],
21:['key-round','The shop must recognize a returning customer without exposing private details.','Use fictional accounts. Compare a signed-in session, an expired session and a different account.'],
22:['shield-check','An order crosses a boundary between customer-controlled data and trusted shop code.','Identify the value crossing the boundary. Check which layer enforces the rule and what happens on rejection.'],
26:['flask-conical','Before shipping checkout, reproduce one behaviour with known input and an expected result.','Change one expectation deliberately. A test that still passes may be checking the wrong thing.'],
27:['gauge','A checkout can pass a simple test and still be unusable during a sale.','Set a measurable target and compare the same task before and after one change.'],
28:['terminal','A teammate needs to reproduce a working checkout from the same source files.','Check the working directory, tracked files and tool versions in a clean copy.'],
30:['container','The shop should run consistently when moved to a new host.','Restart from a fresh image. Verify which files came from the image and which require persistent storage.'],
31:['cloud','An online shop needs public pages and restricted access to purchases.','Draw the public entry point and the private resources. Identify who can read each one.'],
32:['git-branch','A release can affect real purchases before a developer spots the mistake.','Record the version and a rollback condition. Check an order before and after deployment.'],
33:['boxes','Changing delivery estimates should have a predictable impact on checkout.','Trace which parts must change, be tested and be released together.'],
34:['workflow','A paid order may trigger a receipt and shipping at different times.','Follow one order ID. Check delayed, repeated and failed work before counting it complete.'],
35:['activity','A slow checkout needs evidence that identifies where time was spent.','Use a single request ID to connect timing and logs. Avoid recording private customer details.'],
36:['gauge','A sale changes both the waiting time for buyers and the cost of running the shop.','Check the unit and time window. Compare normal traffic with the busiest minute.'],
37:['sparkles','A book assistant should recommend real titles from the available catalogue.','Compare the answer with the retrieved records. Try a missing title and check for invented details.'],
38:['timer','A fast first page can still slow down while a shopper types or checks out.','Measure one action under the same conditions twice. Change one bottleneck and repeat.']
}
for(const l of catalogue){
 const [symbol,scene,verify]=fieldwork[l.m]
 const [a,b,c,d]=l.labels
 l.symbol=symbol
 const s=l.steps
 s[0].body=scene+' Here the starting condition is “'+l.input+'”.'
 s[0].tip='Watch '+a+' first. The diagram is a simplified model of '+l.name+'.'
 s[1].body='In this example, “'+l.input+'” is the starting point. Locate '+a+' and '+b+' before following the next change.'
 s[1].tip=verify
 s[2].body='Given “'+l.input+'”, what result would you expect as the model reaches '+c+'?'
 s[2].tip='Choose a result below. You can change your answer.'
 s[3].tip='Check the last label, '+d+'. The observed outcome is “'+l.out+'”.'
 s[4].tip=verify
 const other=catalogue.find(x=>x.name===l.alt[0]&&x.m===l.m)
 s[5].model=other.id
 s[5].route=other.steps[6].route
 s[5].tip='Earlier case · '+l.name+' · '+l.input+' → '+l.out
 s[6].body=scene+' '+l.why
 s[6].tip=verify
 l.questions[2][0]='Which starting condition led to “'+l.out+'”?'
}
