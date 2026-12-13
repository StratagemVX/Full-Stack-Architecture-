// One misconception, a causal distinction and a new problem per reference.
// The lesson keys bind rows to the curriculum even if the navigation order changes.
const assessments=(()=>{
const entries=`
study-cpu-instructions|17|ADD combines register values|ADD joins the written digits|Load 8 and 6, then ADD. What is written back?|14|86
study-ram-and-storage|8 KB buffer|Reading makes a working copy|Reading moves the saved file away|An unsaved edit vanishes after power loss. What remains?|Last saved version|Latest edit
study-processes|One shared address space|Processes have independent mappings|An address always names one physical cell|Close one of two separate editors. What can happen?|The other keeps running|Both must close
study-threads|Read and write separately|The whole increment must be protected|Protecting only the read prevents lost writes|Both workers read 9 then both store 10. Final count?|10|11
study-scheduling|Finish A before switching|A time limit allows another ready task to run|Each task owns the CPU until completion|A and B alternate 4 ms slices starting with A. Who runs at 5 ms?|B|A
study-file-systems|File contents|Opening returns a reference for later reads|Opening always loads all bytes|A video is open. What locates the next bytes?|A read through its handle|Another full directory scan
study-binary-and-bytes|256 unsigned|Place values start at one on the right|The rightmost position contributes zero|Unsigned 00001001 equals what?|9|10
study-memory-allocation|Immediately freed in every runtime|Reachability determines eligibility|An unused variable always frees its object immediately|A cache still references a picture. Can tracing collect it now?|No|Yes
study-internet-routing|Packets stay on the home network|Routers forward toward the next hop|Only the first router chooses every hop|One path fails and a second route is learned. What can change?|The path|The destination must change
study-private-and-public-ip|Unchanged private endpoint|A mapping lets replies return to a device|All devices share one indistinguishable flow|Two phones use one public address. What separates simultaneous flows to the same endpoint?|Distinct mappings|The public IP alone
study-ports-and-sockets|One shared TCP connection|Connection identity includes both ends|The service port uniquely identifies a connection|Same client IP, different source ports to one server. How many connections?|Two|One
study-tcp-delivery|Arrival order|Sequence numbers locate missing bytes|The application receives whichever byte arrived first|Byte 3 is missing before 4. What happens to 4?|Wait for 3|Deliver 4 first
study-udp-datagrams|Automatic repair|Delivery guarantees need another layer|UDP retransmits every gap|A voice packet is lost. What can the app do?|Conceal the gap|Assume transport repairs it
study-localhost|Service on the developer laptop|Loopback belongs to the calling device|Loopback is shared across Wi-Fi|A phone visits localhost. Which machine receives it?|Phone|Laptop
study-client-and-server|One reply for every reader to share|Responses correspond to requests|The last request replaces earlier ones|Two readers ask for different books. Which reply belongs to reader A?|A’s requested book|Only the last book
study-browser-processes|Every tab always exits|Some renderers are isolated|All tabs must use one process|An isolated renderer hangs. Can another process keep drawing?|Yes|No
study-semantic-html|Pointer interaction only|A native control has keyboard behavior|Visible styling creates semantics|Use a native button with focus. Which key activates it?|Enter|Tab
study-css-cascade|Type selector wins|Specificity breaks an otherwise equal contest|The last rule always wins regardless of specificity|Same origin, layer and specificity. Which normal declaration wins?|Later declaration|Earlier declaration
study-box-model|110px total|Both sides add to content width|Horizontal padding is added only once|80px content, 5px padding on each side, no border. Total?|90px|85px
study-flexbox|300px each|Items share available main-axis space|Every flexible item gets the entire line|Two equal zero-basis items share 240px without constraints or gaps. Each?|120px|240px
study-css-grid|106.67px tracks|Gaps consume available space|Gaps sit outside the grid width|Three equal tracks in 350px with two 10px gaps. Each?|110px|116.67px
study-media-queries|Rule skipped|A matching condition enables its declarations|A query checks the physical screen only|A 480px viewport meets max-width 500px?|Yes|No
study-accessible-forms|Unnamed control|A linked label supplies an accessible name|Color alone supplies an accessible name|A visible label points to the wrong ID. What should change?|Label association|Text color
study-keyboard-focus|Focus jumps to page start|Returning focus preserves the user’s place|Closing should restart the tab sequence|A dialog closes and the opener still exists. Where should focus go?|Opener|Address bar
study-javascript-engine|20|Operator precedence groups the product first|All operators evaluate strictly left to right|What is (2 + 3) × 4?|20|14
study-call-stack|main returns first|The latest active call completes first|The caller exits before the callee|A calls B which calls C. After C returns, which resumes?|B|A
study-event-loop|Timer callback first|Microtasks drain before the next task|Timers always outrank settled promises|A timer runs before an unresolved promise settles. Which callback can run first?|Timer|Promise
study-promises|Still pending|Resolution with a plain value fulfills the promise|A then handler is required for fulfillment|A handler is attached to an already fulfilled promise. When does it run?|A microtask|Inside the registration call
study-async-and-await|Entire browser stops|Await suspends the current async function|Await blocks every event handler|While a request is pending can another click run?|Yes|No
study-closures|Reset on each call|The returned function retains its surrounding bindings|Local bindings never outlive a return|Two independent counter factories start at zero. Increment A. What is B?|0|1
study-dom-updates|Entire document reloads|A node’s children can change locally|All text changes require navigation|Set textContent to angle-bracket text. What appears?|Literal text|A new HTML element
study-typescript|Automatic conversion|The checker compares declared types|Static types convert incoming data|Untrusted JSON arrives after compilation. Is its shape guaranteed?|No|Yes
study-cookies|Cookie attached to every request|Cookie rules constrain eligible requests|Cookies go to every host on a device|A Secure cookie targets a remote site over plain HTTP. Send it?|No|Yes
study-local-storage|Cleared on normal reload|Storage belongs to an origin across visits|Each reload erases saved keys|A second origin reads the same key name. Does it see the first origin's value?|No|Yes
study-session-storage|One global session area|A tab has a separate page session|All tabs share one page session|Reload the same tab. Can its session value survive?|Yes|No
study-indexeddb|Only a flat string|Transactions can hold structured records|IndexedDB requires all values to be plain text|Store a list of drafts with keys. Which fits?|An object store|A single URL fragment
study-service-workers|Network always required|A worker can intercept a controlled fetch|All offline URLs are automatically cached|An uncached page opens offline without fallback. Is success guaranteed?|No|Yes
study-history-api|New document required|History entries can update a URL locally|Every URL change downloads a document|Call pushState twice. Which navigates back one entry?|Back|Reload
study-lazy-loading|All images fetched immediately|Loading can depend on proximity|Lazy content can never be loaded|Which should usually load first?|Visible hero|Offscreen footer
study-web-workers|Every calculation blocks the UI|A worker can run computation off the main thread|Workers synchronously edit the page|A worker finishes parsing. How should it update a label?|Message the main thread|Directly change the DOM
study-props|Child changes parent by assignment|Data flows into the child|The child owns all incoming values|Child asks to change parent state. Use what?|Callback|Mutate the incoming prop
study-state-hooks|1|Queued updater functions receive prior results|All updaters use the original value|Start at 4. Queue two increments using previous state. Result?|6|5
study-effect-lifecycle|Keep both subscriptions|Cleanup releases a previous subscription|Rerender automatically removes external listeners|Unmount a connected component. What should cleanup do?|Unsubscribe|Subscribe again
study-reconciliation|Rows reset on every reorder|Stable keys identify sibling rows|Position always represents identity|A task moves to the top. What key keeps its draft?|Task ID|New position
study-context-api|Every component remounts|Consumers read the provider value|Context only applies on first mount|Two nested theme providers. Which one does a child read?|Nearest matching provider|Outermost provider
study-redux|Mutate store from the view|An action describes a state transition|Actions directly redraw the entire DOM|Where should a pure state transition happen?|Reducer|Network callback only
study-zustand|Any store write forces an update|Selected values determine subscriptions|Subscribers always watch every field|A count-only selector sees just a name change. Count changed?|No|Yes
study-client-side-routing|Full page reload required|The router selects UI from the URL|Only a web server can choose views|Use Back after a local route change. What should the router restore?|Previous view|Last form forever
study-csr|Complete page HTML required|Client code constructs the screen|The host renders every component on demand|A pure client app has an empty shell and scripts fail. What appears?|Shell only|Complete data view
study-ssr|Browser alone creates markup|Markup can be built at request time|All requests must share a fixed file|A personalized server page needs current data. When is it read?|Request time|Only at build
study-ssg|New HTML generated per visitor|A build can prepare shared output|Static files require a live template per visitor|Change an article with no regeneration. What updates the output?|Rebuild|Another ordinary read
study-isr|Every request forces a rebuild|An expiry can permit a refresh|Cached pages must always be current|A cached page is still within its window. Is reuse possible?|Yes|No
study-hydration|Only a static image|Client logic connects to existing markup|HTML alone installs application handlers|Server text appears but a custom click does nothing. What might be missing?|Client hydration|An extra text heading
study-react-server-components|All server code downloads|Server execution returns a representation|Server components send their runtime to the browser|Where does a server-only query execute?|Server|Browser
study-next-js-layouts|Shared layout resets every click|Matching layouts can survive child navigation|Child changes always replace the full shell|Two siblings use the same persistent layout. Which part changes?|Child content|Entire document required
study-code-splitting|Editor in the first bundle|An import boundary can defer code|Splitting always loads every module sooner|A visitor never opens a deferred editor with no prefetch. Is its code needed?|No|Yes
study-node-js-runtime|All clients must wait|An asynchronous wait frees the event loop|Waiting for network data always consumes CPU|A long synchronous loop begins. What suffers?|Other callbacks|Only disk size
study-web-server|A database row returned|A static route can return a file|All assets require a database query|A file route has no matching asset. Expected status?|404|201
study-middleware|Handler creates the order|A shared guard can stop dispatch|Every handler runs before access checks|A required session is missing. Should a write run?|No|Yes
study-controllers|Order ID from unrelated field|A path parameter identifies a resource|Every identifier belongs to the body|GET /loans/23 matches /loans/:id. What ID?|23|17
study-models|Raw bytes only|A model represents domain data|The network format defines every rule|A loan requires a due date. Which helps enforce this?|A field constraint|A button color
study-environment-variables|Silent fallback to production|Required settings can be checked at startup|Missing settings must be ignored|A mandatory value is absent. When should failure surface?|Before accepting traffic|After the first order is lost
study-file-uploads|Entire file in RAM first|Chunks bound working memory|Uploads must always fit in one buffer|A receiver slows down. How should a sender react?|Slow down too|Buffer without limit
study-concurrency|About 60 ms even if fully overlapped|Independent waits can overlap|Every wait depends on the prior result|Independent reads take 40 and 70 ms. Ideal overlap time?|70 ms|110 ms
study-soap|Unstructured text required|An envelope carries a structured message|SOAP has no defined error structure|A SOAP operation reports a protocol error. Which structure describes it?|Fault|CSS selector
study-websockets|New request per message|Both peers can send over one connection|Only the client can initiate each message|A chat room needs continuous two-way updates. Which fits?|WebSocket|One static response
study-server-sent-events|Client messages on the same event stream|The server pushes a stream to the client|An event stream is fully bidirectional|A news ticker needs a separate write. Use what?|An HTTP request|A reverse SSE message
study-public-and-partner-apis|Allow every signed partner|Scope limits permitted operations|Partner identity grants all access|A read-only partner requests a write. Decision?|Deny|Allow
study-private-apis|Trust all internal callers|Internal services still need permission|A network location proves identity|A known service asks outside its role. Decision?|Deny|Allow
study-json-and-xml|Identical wire bytes|Equivalent records can use different encodings|Matching data implies matching bytes|Which uses named tags around content?|XML|JSON
study-protocol-buffers|Field names required in every value|Field numbers identify values|Position alone identifies each field|An old client still reads field 2. Reuse 2 for unrelated data?|No|Yes
study-grpc|Untyped text only|A service definition specifies messages|Each call must discover types by guessing|A client is generated from what?|Service contract|Response timing
study-crud|Create operation|A change modifies an existing record|Every edit creates a new resource|Remove an existing note. Which action?|Delete|Read
study-query-parameters|Entire catalog|A filter narrows matching records|A query string only changes presentation|Filter 10 books to 4 matches. How many before pagination?|4|10
study-sorting|Equal values always unique|A second key resolves ties|Sorting one nonunique column removes ties|Two equal dates. Which tie-breaker is reliable?|Unique ID|Same date again
study-request-bodies|Raw text used without validation|A parser recovers structured fields|Successful parsing guarantees business validity|Quantity is a parsed negative number. What is still needed?|Business validation|Another JSON parse
study-openapi|Running implementation|A specification describes permitted shapes|Documentation automatically enforces every rule|Response omits a required field. Which check catches it?|Contract validation|Checking only the URL
study-swagger-ui|A new backend is generated|The UI reads the interface definition|The UI implements the service logic|Trying a write against a live endpoint can change data?|Yes|No
study-api-deprecation|Retire on first new client|Usage evidence identifies remaining callers|Publishing a replacement migrates clients automatically|Legacy traffic remains. What next?|Contact remaining owners|Assume zero dependencies
study-error-handling|Return internal stack details|Clients need predictable error codes|Every error should report success|Invalid form submission. What helps the user recover?|Field-specific guidance|A raw stack dump
study-primary-keys|Duplicate accepted|An identifier must be unique|A matching name permits duplicate keys|Two rows have different IDs and equal names with no other constraint. Allowed?|Yes|No
study-foreign-keys|Orphan accepted|A non-null child key must reference a parent|Every reference creates its target|Insert a child for existing parent 7. Is that relationship valid?|Yes|No
study-normalization|Copy the address for every title|One fact has one authoritative home|Each repeated fact remains synchronized automatically|An author moves. How many author rows should change?|One|One per title
study-constraints|Invalid row committed|The database enforces its rule|Only the UI checks data|Quantity must exceed zero. Does zero pass?|No|Yes
study-stored-procedures|Browser execution|A database routine executes close to data|All routines run in the UI|Which server runs a stored SQL routine?|Database|Static host
study-connection-pools|All 11 run immediately|Busy slots limit simultaneous use|A pool always creates extra slots|8 busy slots and 11 callers in total. How many wait?|3|8
study-orm|20 total queries|The initial list query also counts|A mapping tool guarantees one query|One list plus one lookup per 6 books. Total?|7|6
study-migrations|Enforce before populating|Old rows must satisfy the new rule|New constraints silently fill old values|Some rows still lack required data. Tighten now?|No|Yes
study-postgresql|Uncommitted version|Readers see a transaction snapshot|All uncommitted updates become public|An update rolls back. What should later readers see?|Previous committed value|Aborted value
study-mysql-innodb|Read unrelated rows|A secondary entry can identify the clustered row|A secondary index duplicates every data column|A covering index has every requested field. Is an extra lookup always needed?|No|Yes
study-mongodb|Join always required|Related values can be embedded|Each field must be stored separately|A bounded address belongs to one user. Can it be embedded?|Yes|No
study-redis|Key never expires|Expiry limits useful lifetime|Reads always restart the expiry|TTL 40 seconds with no writes. At second 60 is the old value readable?|No|Yes
study-elasticsearch|Every document returned|An inverted index links terms to documents|A term lookup must scan all files|One term maps to IDs 2 and 9. Candidate count?|2|9
study-vector-databases|Largest distance first|A distance metric orders neighbors|Distance always increases with similarity|Distances 3 and 8. Which is nearer?|3|8
study-object-storage|A new relational table|A key identifies a stored object|Object names always create local folders|Two versions have distinct keys. Can both exist?|Yes|No
study-sql-vs-nosql|Always avoid relationships|Relational joins combine linked facts|Document storage always removes duplication|Many-to-many enrollment with integrity rules. Natural starting point?|Relational tables|Unlinked blobs
study-acid-properties|Half of a transaction persists|A transaction groups effects and commits durably|Each statement must survive a rollback|A debit and credit roll back together. Posted entries?|Zero|One
study-replication|Always latest|Replication can lag behind a commit|A primary commit proves all copies updated|Primary v12, replica v10. Which has the just-written data?|Primary|Replica
study-sharding|User 10 goes to shard 0|Remainders distribute keys|Division uses only the quotient|17 modulo 4 selects which shard?|1|4
study-partitioning|Read every partition|The partition key excludes irrelevant ranges|All filters force every partition to load|A June query matches the monthly key. Which partition matters?|June|Every month
study-cap-theorem|Always guarantee both during a split|Disconnected peers cannot always agree and answer every request|A timeout restores agreement|A separated replica cannot verify a current value. What preserves strong consistency?|Reject the uncertain read|Return its old value as current
study-query-optimization|Add servers before measuring|Bad estimates can drive poor choices|Plans never depend on row counts|Actual rows greatly exceed estimates. What to examine first?|Statistics and plan|Button styling
study-failover|Enable two uncoordinated writers|Promotion must avoid competing writers|All replicas must accept writes at once|Old primary returns after promotion. First step?|Prevent conflicting writes|Let both lead
study-backup-and-recovery|Always restore the newest damaged state|Recovery can replay changes to a safe point|Every backup includes all later writes|Accidental deletion at noon. With full logs choose which point?|Just before noon|Just after deletion
study-registration|Create a second identical account|Uniqueness handles concurrent signups|Checking availability once prevents every race|Two users claim the same unique handle. Successful claims?|One|Two
study-password-hashing|Recoverable plain password|A unique salt separates identical inputs|All equal passwords require the same stored bytes|Two independently salted records for the same password. Expected hashes?|Different|Identical
study-jwt-verification|Trust decoded fields|Claims need verification before use|Decoding proves authenticity|A valid signature accompanies an expired access token. Accept it?|No|Yes
study-refresh-tokens|Extend indefinitely|Renewal depends on a valid grant|An expired access token renews itself|Renewal was revoked. What next?|Request sign-in|Assume a new grant
study-oauth-2-0|Permission to every resource|A grant delegates limited actions|Delegation always proves user identity|Only calendar read was authorized. Can this grant send mail?|No|Yes
study-openid-connect|Only resource write permissions|Identity claims identify the signed-in subject|A profile name is unique proof|Which identifies a subject within its issuer?|Subject identifier|Display name
study-mfa|Complete after one required factor|Independent factors must satisfy policy|A repeated password supplies another factor|A required device check is outstanding. Grant a session?|No|Yes
study-rbac-and-abac|Role alone permits access|Context can further restrict a role|Matching titles always imply access|Policy requires team A and reviewer. A team B reviewer qualifies?|No|Yes
study-cors|Origin policy replaces login|The browser enforces response sharing|Sharing permission authorizes every user|An allowed origin sends a request without required credentials. Authorized?|No|Yes
study-csrf-protection|Apply an unverified change|State changes need request validation|A cookie alone proves intent|Required request proof is absent. Process the edit?|No|Yes
study-bound-sql-parameters|Text interpreted as query syntax|Parameters separate values from SQL|String joining keeps code and data separate|A name contains an apostrophe. How should it be supplied?|Bound value|Manual SQL concatenation
study-safe-html-rendering|Markup executed|Text insertion preserves literal content|All DOM setters interpret markup|A heading should show literal angle brackets. Choose what?|Text content|HTML interpretation
study-encryption-at-rest|Readable raw records|Storage protection uses controlled keys|Transport protection automatically encrypts disks|A backup leaves its host. Should the backup also be protected?|Yes|No
study-secrets-management|Keep using an obsolete value|Rotation requires consumers to adopt a replacement|Changing a value updates every running process automatically|A service caches old configuration. What should rotation include?|Refresh and verify|Change documentation only
study-zero-trust|Trust network location|Permission depends on evaluated identity and context|Internal traffic is always allowed|A role is removed. Should old privileges remain by default?|No|Yes
study-audit-records|Only a success count|An audit event records who did what|A total alone explains each change|A user disputes a change. Which evidence helps?|Actor, time and outcome|Average page time
study-jest-unit-tests|Assertion fails|The observed result meets the expectation|Any execution proves correctness|Expected 4 and observed 5. What happens?|Assertion fails|Assertion passes
study-vitest-mocking|Depend on today’s date|A controlled clock removes time variation|A mock needs the real clock|Midnight changes the result. What stabilizes the test?|Fixed clock|Random delays
study-playwright-browser-tests|Reservation lost after reload|Reload checks observable persistence|A temporary badge proves storage|An item disappears after refresh. Which check exposes it?|Reload and inspect|Check the first toast
study-cypress-component-tests|Buy button enabled|The control should reflect stock|Component tests require production traffic|Stock returns and all other checks pass. Expected control?|Enabled|Still disabled
study-postman-api-tests|Check only response time|Status and location describe creation|Any HTTP response means creation|A contract requires Location and it is missing. Does the test pass?|No|Yes
study-contract-testing|Contract passes|Required fields bind provider and consumer|Extra fields replace missing required fields|Add an optional field for tolerant clients. Usually compatible?|Yes|No
study-regression-testing|Original symptom returns|A regression test protects previous behavior|A passing build covers every old defect|An old defect returns. Which test should fail?|Original reproducer|Unrelated smoke check
study-code-coverage|20 percent coverage|Executed statements form the numerator|Only missed statements count|30 of 50 statements ran. Coverage?|60%|40%
study-load-testing-with-k6|Measure only peak users|Demand needs response metrics|Request count alone proves quality|Same traffic but errors double. What changed?|Reliability|Arrival rate
study-stress-testing|Queue shrinks|Arrivals exceed completion capacity|Overload always clears itself|120 arrive and 85 finish in a second. Net growth?|35|205
study-spike-testing|Permanent growth guaranteed|A finite burst can drain later|Any burst permanently exhausts capacity|Queue 40, spare capacity 10/s. Drain time?|4 seconds|40 seconds
study-endurance-testing|Raise traffic first|Memory growth at steady load needs investigation|Stable request rate proves stable memory|Memory rises every hour at fixed load. What to compare?|Retained objects|Only request count
study-database-testing|Inserted row remains|Rollback discards changes inside the transaction|Rollback discards every earlier commit|Start with 12, add 3 then roll back. Final count?|12|15
study-accessibility-testing|Only mouse actions work|Keyboard users need equivalent interactions|A visible control is always reachable|Tab skips a required action. Test result?|Fail|Pass
study-security-regression-tests|403 with a committed change|Denial must prevent mutation|The response code alone proves no side effect|Access is denied. Which evidence is still required?|Unchanged record|Only a warning banner
study-test-doubles|Real payment captured|A substitute isolates the external effect|A test must bill a real account|Model a provider timeout safely. Use what?|A controlled fake|A live charge
study-linux-paths|/app/app/src|A relative path starts from the working directory|All paths begin at root|Inside /home/shop, enter img. Result?|/home/shop/img|/img
study-shell-pipelines|4 newline characters|A line count counts newline delimiters|Every last character is a newline|Text contains two newline characters. What does wc -l count?|2|3
study-package-managers|Newest release every install|A lockfile pins resolved versions|A version range alone fixes every dependency|Two builds use a frozen lockfile. What should match?|Resolved versions|Build timestamps
study-build-tools|Only source folders|A build produces deployable output|A browser automatically compiles every source format|What should a static host serve?|Generated assets|Dependency lockfile alone
study-git-staging|Both edits enter the index|Staging selects a snapshot|Editing automatically stages every change|Stage A then edit it again. Which version enters a normal commit?|Staged snapshot|Newest unstaged edit
study-git-branches|A copied remote repository|A branch points to a commit|A branch duplicates every stored file|Two branches start together. Can one advance independently?|Yes|No
study-github-pull-requests|Immediate production release|A proposal lets reviewers inspect changes|Opening a request guarantees approval|A reviewer requests changes. What should the author do?|Revise the branch|Assume it merged
study-github-actions|Push always ignored|Matching events start configured jobs|Every event runs every workflow|Only main pushes trigger a workflow. A draft branch is pushed. Run it?|No|Yes
study-docker-images|Already running process|An image is a reusable package|Building starts a permanent process|Start the same image three times. How many instances?|Three|One
study-containers|One shared process guaranteed|Instances have separate writable layers|Sharing an image merges runtime state|Stop one independent instance. Must the other stop?|No|Yes
study-volumes|Always removed with the container|Volume lifetime can outlast a process|All writes belong to the image|Replace a container and remount its existing volume. Where are saved files?|On the volume|Only inside the old process
study-docker-compose|Every service shares localhost|Service names resolve on a shared network|Every container has the same loopback address|Separate web and db services. Which host normally locates the database?|db|localhost
study-container-registries|Whatever latest resolves to|A digest identifies specific content|A tag cannot move|Which can point to a new build tomorrow?|Tag|Content digest
study-kubernetes-pods|Every container has a separate pod IP|Containers in a pod share networking|Containers always have isolated ports|Can two ordinary servers bind the same address and port in one pod simultaneously?|No|Yes
study-kubernetes-services|Clients must track each replica|The service abstracts changing endpoints|A pod IP survives every replacement|A ready replica is replaced. Which address should clients keep using?|Service address|Deleted pod address
study-autoscaling|Immediate reduction|A controller adjusts desired capacity|Replicas appear with no startup delay|A new copy is still warming. Is it ready for traffic yet?|No|Yes
study-aws-fundamentals|Use only a local instance disk|Compute and object storage have different lifetimes|Replacing compute always preserves its local files|Where should shared images survive instance replacement?|Object store|Temporary directory
study-azure-fundamentals|Only local files on each process|Managed services separate hosting and storage|All services share a process filesystem|Which can multiple app copies share for uploads?|Blob storage|One replica’s memory
study-google-cloud-basics|A separate always-on VM per call|A managed runtime schedules work|A managed runtime guarantees permanent local state|A request needs durable state. Keep it where?|External data store|Temporary process variable
study-serverless-functions|A permanent dedicated server|Events can invoke short-lived work|A function always runs exactly once|An upload event repeats. How should the resize behave?|Produce the same intended object|Create duplicates unconditionally
study-virtual-private-clouds|Direct public database access|Network policy limits reachable destinations|Private addressing grants universal access|Only the app needs database access. Which path should be allowed?|App to database|Every visitor to database
study-nginx-reverse-proxy|A public port per service|A proxy routes incoming paths|Every upstream must be directly public|Two paths on one origin need different services. What decides?|Proxy route|Browser storage
study-load-balancing|Six per server|Round robin rotates eligible targets|Every request is copied to each server|Eight turns across two healthy servers. Each gets?|Four|Eight
study-domain-configuration|An HTTP redirect is mandatory|An alias points to another DNS name|A DNS alias changes the URL path|Changing a DNS record rewrites /cart to /books?|No|Yes
study-infrastructure-as-code|Live edits without a preview|A plan compares desired and actual state|A plan always applies itself|A plan proposes destructive changes. What first?|Review the diff|Assume no impact
study-terraform-state|Drift automatically ignored|State maps resources to managed objects|State replaces every provider read|A resource changed outside code. Which action reveals drift?|Refresh and plan|Rename the file
study-environment-separation|Production rows modified|Separate resources isolate rehearsals|Labels alone isolate data|Staging shares the production database. Is a destructive rehearsal isolated?|No|Yes
study-tls-certificates|Expired certificate accepted|Validation checks time and identity|Encryption alone identifies the intended host|The name does not match the requested host. Should verification succeed?|No|Yes
study-blue-green-releases|Old pool removed immediately|Keeping the previous pool enables traffic reversal|Rollback always requires rebuilding from scratch|A compatible green version fails. Where to redirect?|Healthy blue pool|More failing green instances
study-rolling-updates|All copies change simultaneously|Batches leave old and new copies active|Only one version can exist during replacement|During a rollout, must formats work with both versions?|Yes|No
study-schema-rollback|Old application always safe|Old readers can require removed fields|Code rollback recreates discarded data|Old clients still read a column. Drop it now?|No|Yes
study-feature-flags|A rebuild is always required|A flag separates exposure from deployment|A toggle removes the underlying code|An experiment is disabled. Is its implementation necessarily gone?|No|Yes
study-monolith|Every feature ships independently|A deployment unit bundles modules|Shared deployment removes every module boundary|One feature changes in a single deployable. What ships?|Whole build|Only a standalone service
study-modular-monolith|Direct private table edits required|Interfaces protect module boundaries|Same process requires shared internals|Which reduces coupling between modules?|Public operation|Access to private fields
study-microservices|Replicate every service equally|Independent services can scale separately|All services share one replica count|Search alone is overloaded. Which capacity to examine first?|Search|Email
study-mvc|View writes storage directly|Responsibilities are separated by role|Presentation must own persistence|Which part renders a prepared result?|View|Router
study-clean-architecture|Price rule rewritten automatically|Business rules depend on abstractions|A database choice defines every business rule|Replace storage with an equivalent adapter. Should pricing change?|No|Yes
study-hexagonal-architecture|A new business rule for each interface|Adapters translate into a common operation|Transport and domain must be inseparable|Web and CLI use the same operation. What differs?|Adapters|The invariant
study-domain-driven-design|One definition required everywhere|Words can mean different things across domains|A shared noun proves identical rules|Shipping and billing use different addresses. What should be explicit?|Context|One global meaning
study-service-mesh|Domain data automatically synchronized|The mesh can enforce service traffic policy|The mesh replaces application rules|Where should checkout pricing remain?|Domain logic|Proxy retry rule
study-event-driven-design|All consumers must finish before publishing|Consumers process notifications on separate schedules|Events imply instantaneous completion|A receipt handler lags. Is the saved order necessarily lost?|No|Yes
study-cqrs|All reads immediately updated|The read projection may update later|Command acceptance proves every projection is current|Write succeeds but report lags. Inspect what?|Projection delay|Only browser font
study-event-sourcing|Balance 15|Events rebuild state in order|Only the latest deposit matters|Start at zero, deposit 30 then withdraw 8. Balance?|22|8
study-saga-compensation|Keep reservation forever|Compensation offsets an earlier committed effect|A remote failure automatically reverses every service|Hotel booked but flight rejected. Which action frees the room?|Cancel the hold|Create another booking
study-distributed-transactions|Commit despite a no vote|Every participant must prepare successfully|A majority always suffices for two-phase commit|One participant refuses to prepare. Commit all?|No|Yes
study-circuit-breakers|Continue every call|Opening limits calls to a failing dependency|A breaker forces unlimited retries|Which state allows a limited recovery probe?|Half-open|Fully open
study-pub-and-sub|Only one subscription receives it|Subscriptions can receive independent copies|All subscribers compete for one delivery|Three independent subscriptions receive one publication once each. Deliveries?|Three|One
study-transactional-outbox|Committed order loses the pending message|Business data and pending event commit together|A database commit guarantees external delivery|Relay stops after publishing before marking sent. Consumer must handle what?|Duplicates|Guaranteed single delivery
study-application-logs|Only an aggregate count|Structured fields support filtering|A chart alone records every request|Which value links a log to one operation?|Request identifier|Average latency
study-request-ids|Unrelated records only|Forwarding an ID connects events|A timestamp uniquely identifies every request|Two simultaneous requests arrive. What should differ?|Their request IDs|Their service name must differ
study-opentelemetry|Only a CPU total|Spans describe timed operations|All operations share one span ID|One trace has two sibling calls. What identifier is shared?|Trace ID|Span ID
study-prometheus|Use the lifetime total as a rate|Change over time measures rate|An increasing total proves a rising rate|100 to 160 in 30 seconds with no reset. Per second?|2|60
study-grafana|A causal explanation is guaranteed|Aligned signals help form a hypothesis|Correlation guarantees cause|Errors and traffic rise together. What next?|Test the hypothesis|Declare the cause proven
study-percentiles|Every request took 240 ms|Percentiles describe a distribution|The 95th percentile equals the maximum|Can a request exceed p95?|Yes|No
study-cpu-and-memory|Only increase disk space|Different resources need different evidence|Memory and CPU measure identical work|Memory grows while CPU is stable. What to inspect first?|Retained allocations|Only CPU clocks
study-error-tracking|A unique bug per occurrence|Similar failures can share a fingerprint|A group contains exactly one user|One issue has 30 events. Does it prove 30 root causes?|No|Yes
study-throughput|200 requests per second|Throughput divides completions by elapsed time|The raw count is already a rate|450 completions in 15 seconds. Rate?|30/s|450/s
study-network-latency|50 ms transit|Sequential waits accumulate|Sequential trips always overlap|Three sequential 20 ms trips. Total?|60 ms|20 ms
study-sli-and-slo|99 percent success|The indicator uses eligible requests|The target and the observed rate must match|995 of 1,000 succeed against 99.9%. Target met?|No|Yes
study-sla-and-error-budgets|100 failures allowed|The failure fraction is one minus the objective|A 99.9% goal permits 1% failure|99% target over 2,000 calls. Allowed failures?|20|2
study-health-checks|Unready replicas receive new traffic|Readiness controls eligibility|An alive process must be ready|An instance is loading data. Is liveness sufficient to route requests?|No|Yes
study-high-availability|Service must stop|Independent capacity can survive one failure|Duplicating within one failed zone protects every zone|Two zones each handle 60/s, demand is 100/s. Can one cope alone?|No|Yes
study-incident-response|Declare success on deployment|Recovery needs customer-visible evidence|A finished deployment proves health|A rollback completes. What to verify?|Customer success rate|Only the version name
study-cloud-cost|5 currency units for compute|Usage and unit price determine cost|Unit price is always the full bill|Three instances at 2 per hour for four hours. Cost?|24|8
study-tokens-and-context|1,200 tokens remain|Input and output share capacity|Input consumes no context|Window 2,000 and input 1,600. Remaining?|400|600
study-embeddings|Exact keyword equality only|Vectors encode relative similarity|A vector guarantees factual truth|Two close passages disagree. Should you verify the claim?|Yes|No
study-chunking|One indivisible file|Smaller passages can localize evidence|Every split preserves all context|A sentence spans two chunks. What may help?|Small overlap|Discard the boundary
study-retrieval-augmented-generation|Response without retrieval|Retrieved passages can ground the answer|Retrieval guarantees correctness|No supporting passage is found. What should the answer disclose?|Insufficient evidence|Invented attribution
study-streaming-output|Wait for all output first|Partial output can arrive before completion|First token means success is final|The stream ends unexpectedly. How should the display be marked?|Incomplete|Verified complete
study-conversation-memory|Send every message always|Relevant context fits limited capacity|A model retains every past session by default|History exceeds context. What should be preserved?|Relevant commitments|Only filler
study-model-evaluation|8 percent sample accuracy|Correct answers are divided by sample size|Sample accuracy guarantees future accuracy|18 correct on 20 examples. Accuracy?|90%|80%
study-ai-cost-control|Regenerate every identical eligible result|Safe reuse reduces repeated work|A cache may ignore user boundaries|Two users have distinct private context. Share their private response?|No|Yes
study-critical-rendering-path|Styles never affect paint|Blocking resources can delay drawing|All downloads block the UI equally|Which should load early for the first screen?|Critical styles|Offscreen gallery
study-bundle-budgets|40 KB below budget|Excess equals actual size minus allowance|The budget grows with every dependency|175 KB used of 200 KB. Headroom?|25 KB|75 KB
study-debouncing|Every key sends a request|A new event restarts the quiet period|Debounce always runs once per key|Two bursts separated by a long pause. Trailing searches?|Two|One
study-request-cancellation|Overwrite with older results|The latest intent should own the screen|Arrival order equals intent order|B replaces A, then A arrives late. Which should remain?|B|A
study-cache-stampede|One origin call per waiting reader|One in-flight lookup can serve multiple readers|Expiry prevents simultaneous misses|Ten identical misses share one fetch. Origin calls?|One|Ten
study-backpressure|Backlog shrinks by 30/s|Net arrivals determine growth|Queued work vanishes when capacity is reached|80/s in and 50/s out for 4 seconds. Added backlog?|120|30
study-capacity-planning|Two copies at full utilization|Demand divided by capacity gives a lower bound|Redundancy needs no spare capacity|600/s at 300 per copy. Minimum to lose one and cope?|Three|Two
study-disaster-recovery|Exactly 20 minutes of lost data|Restore duration and data loss measure different things|Restoration time determines missing records|A backup at 10:00, outage at 10:40 and no later log. Potential data loss?|40 minutes|Time needed to restart
`.trim().split('\n').map(s=>s.split('|'))
const cases=new Map(entries.map(([id,...fields])=>[id,fields]))
const attempts=read('tries',{}),independent=read('transfer',{}),assisted=read('assisted',{})
function help(l){
 if(!independent[l.id]){assisted[l.id]=true;save('assisted',assisted)}
}
function mark(l,n,ok){
 if(n!==2)return
 if(!attempts[l.id]&&ok&&!assisted[l.id]){independent[l.id]=true;save('transfer',independent)}
 attempts[l.id]=true;save('tries',attempts)
}
function status(l){
 return independent[l.id]?'New case · first try':attempts[l.id]&&scores[l.id+'2']?'New case · practiced':assisted[l.id]?'Review mode':'New case · untested'
}
for(const l of catalogue){
 const [mistake,rule,trap,problem,answer,foil]=cases.get(l.id)
 const s=l.steps
 l.questions=[['Which result fits this input?',l.out,mistake],['What explains this result?',rule,trap],[problem,answer,foil]]
 l.rule=rule
 l.questions.forEach((q,i)=>s[i*2+2].quiz=q)
 s[1].body='Start with “'+l.input+'”. Decide what can change and what should stay the same.'
 s[1].tip='Write down one expected outcome. Step 3 checks your prediction.'
 s[3].tip=rule+'.'
 s[4].tip='Choose the explanation that accounts for the result. Test it on the next example.'
 s[5].tip='Which assumption changed? Use the same idea in a fresh situation next.'
 s[6].title='Try a new case'
 s[6].body='Apply '+l.name+' to a new input. Your first attempt is recorded separately from practice.'
 s[6].tip='Give a reason for your choice before checking it.'
 l.goals[2][1]='Solve a new case'
}
return {mark,status,help,independent,cases}
})()

// The diagram lessons have a final transfer check separate from viewing steps.
const diagramChecks=(()=>{
 const cases=new Map(`
request-journey|A browser receives a stale price even though the database changed. What should you compare first?|The cached response and the origin response|The browser window size and the server clock|A cache can serve an older copy without consulting the origin.
http|Two responses have the same JSON body. How do you tell whether a resource was created?|Read the status and the API contract|Check whether the JSON contains an ID|An ID can appear on reads too. A 201 response signals creation.
status|An item was available when listed but sold before checkout. Which response best describes that conflict?|409 Conflict|201 Created|The request is valid but the current state prevents fulfillment.
render|A title appears but its button does nothing until scripts load. What can already be present?|HTML and styles|All event handlers|Painting a document can precede attaching behavior.
components|A cart and badge disagree. Where should the shared count come from?|One shared cart state|Independent counters in each component|Derive both displays from the same items to avoid drift.
forms|A payment form times out during submission. What should the next screen show?|An uncertain status and a way to check|A definite decline and an empty form|A lost reply can hide a successful submission.
dns|A hostname resolves correctly but the service is down. What did the lookup establish?|A record for the host|A successful checkout connection|Name resolution is separate from connecting to an application.
fetch|A server answers a fetch with 404. Which check identifies the HTTP error?|Read response.ok or status|Rely only on a network exception|Receiving a valid HTTP reply can fulfill the fetch promise even on a 404.
cdn|A public logo changes on release. How can you avoid reusing the old cached file?|Reference a versioned asset URL|Keep the URL and extend the old cache lifetime|The new URL gives the changed asset a different cache key.
routing|Two handlers share /orders. What separates reading and creating in a typical HTTP router?|The request method|The screen title|The router can match the method and path together.
layers|The API and a scheduled importer must enforce the same stock rule. Where should it live?|A shared business operation|Only in the API route|All callers must reach the same rule.
fanout|Two independent requests take 80 and 120 ms in parallel. Ignoring overhead, when are both ready?|120 ms|200 ms|Parallel calls overlap and the slower response limits completion.
rest|The client needs a single existing loan by ID. Which operation matches that intent?|GET /loans/8|POST /loans|The URI identifies the resource and GET retrieves its representation.
graphql|A query asks for a title and author. Why might it still be slow?|A resolver queries once per book|A single HTTP request guarantees a single database call|Inspect the work done by each resolver.
rpc|A remote call expires. Can the caller conclude that the server stopped work?|No, reconcile the outcome|Yes, the local deadline cancels every side effect|A deadline limits waiting. A remote operation may already have committed.
sql|A reader has two loans. How many matching pairs does an inner join by reader ID return for that reader?|Two|One|Each matching loan contributes a pair.
indexes|A query returns nearly the whole table. Which plan can be cheaper?|A sequential scan|An index lookup is always cheaper|Repeated lookups may cost more than reading the table once.
transactions|A debit succeeds but its paired credit fails inside one transaction. What should persist after rollback?|Neither change|Only the debit|The transaction commits or rolls back as one unit.
pagination|Items share the same timestamp. What keeps a cursor deterministic?|Include a unique ID as a tie-breaker|Use only the shared timestamp|A cursor needs unambiguous ordering at the boundary.
etag|A conditional GET matches the current validator. Which response lets a browser reuse its stored body?|304|201|A matching validator lets the browser reuse the cached representation.
invalidation|An entry expires at noon. The source changes at 11:55. Without invalidation, how long might it stay stale?|Five minutes|Zero minutes|An origin write need not update a separate cache.
auth|A reader signs in but asks for another reader’s private receipt. Which check matters next?|Permission to read that receipt|Whether the user has a session cookie|Authentication identifies the reader. Authorization checks this action on this object.
tenants|Two shops both have order 17. What should scope the lookup?|Verified shop membership and order ID|Order ID alone|An identifier may be unique only within a tenant.
validation|A basket submits its own total. Which amount should be charged?|The amount computed from trusted prices|The total sent by the form|Validate quantity and compute the actual price on the server.
limits|A caller exhausts its quota. How should it respond to 429 with a retry delay?|Wait for the stated interval|Immediately increase concurrency|Backoff gives capacity time to recover.
retries|A 300 ms budget has already spent 260 ms. Can a 60 ms backoff fit?|No, only 40 ms remain|Yes, each attempt restarts the budget|A single deadline covers all waits and attempts.
idempotency|A saved order loses its reply. Which key belongs on the retry?|The original operation key|A newly generated key|The same key identifies the same intended operation.
jobs|A report is queued with 202. What should the UI show?|Accepted, with status tracking|Report ready to download|Acceptance and completion happen at different times.
webhooks|The same paid event arrives twice. How many receipts should be issued?|One|Two|Persist a deduplication record with the effect.
queues|A worker fails before acknowledging a job. What should another worker expect?|The same job may arrive again|The broker must discard it|A delivery lease can expire and cause redelivery.
unit|A total is wrong when a discount applies. Which test isolates the arithmetic?|Pass fixed prices into the calculation|Run the whole browser checkout only|Controlling inputs narrows the cause of the error.
integration|A mocked repository passes but a real insert violates a constraint. What test would expose that?|Run against an isolated database with the same schema|Replace the database with another mock|Real constraints are part of the boundary.
e2e|An API test passes but clicking Pay never sends a request. What should you exercise?|A browser journey from cart to confirmation|Only the service function|The browser test includes the event handler and network boundary.
ci|A new commit follows a green build. What should gate its merge?|Run the required checks on the new revision|Reuse the previous build result|The earlier build tested different source code.
rollout|A canary has 8% errors and stable has 1% under comparable traffic. What is the prudent next action?|Pause expansion and investigate or roll back|Send all traffic to the canary|A limited rollout bounds impact while comparing versions.
tracing|Two services log different local request numbers. How can you follow the same distributed operation?|Propagate a shared trace context|Match the nearest timestamps alone|Related spans identify the operation across services.
`.trim().split('\n').map(row=>{const [id,...q]=row.split('|');return [id,q]}))
 function mount(l){
  const [question,right,wrong,reason]=cases.get(l.id)
  const key='diagram-'+l.id
  const root=document.createElement('section')
  root.className='quiz'
  root.innerHTML='<b>'+esc(question)+'</b><div class="choices"></div><p role="status"></p>'
  const feedback=root.querySelector('p')
  feedback.textContent=scores[key]?'Previously solved · '+reason:'Check your understanding before moving on.'
  for(const text of Math.random()<0.5?[right,wrong]:[wrong,right]){
   const b=document.createElement('button')
   b.textContent=text
   b.onclick=()=>{
    const ok=text===right
    workshop.attempt(l,0,ok)
    b.className=ok?'chosen':'danger'
    feedback.textContent=(ok?'Correct. ':'Try again. ')+reason
    if(ok){
     record(key)
     if(l.steps.every((_,j)=>visitedSteps[l.id+'-'+j])){
      done.add(l.id);save('completed',[...done]);sidebar()
     }else feedback.textContent+=' Visit the remaining steps for completion.'
    }
    plan.coaching(l,ok)
   }
   root.querySelector('.choices').append(b)
  }
  $('.guide-copy .fresh h2').after(root)
 }
 return {mount,cases}
})()
