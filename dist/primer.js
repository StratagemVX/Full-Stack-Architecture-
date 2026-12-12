// One definition and one contrasting example for every reference lesson.
// Each module is keyed separately so a missing row fails the course checks.
const primer=(()=>{
const source=`
#0
A full stack is the set of parts that make an app work, from the screen you touch to the records it saves. The frontend draws the screen. A backend handles requests and a database keeps facts.|A book may appear available on yesterday’s screen. Only a fresh reservation can confirm the last copy.
HTTP is a set of rules for asking for something on the web. A request names an action and a destination. A response carries a status, descriptive headers and sometimes a body containing data.|A response can succeed with no body. After a deletion, 204 tells the screen to remove the item without reading a new one.
A resource is something the service makes available at an address. A status code is a three-digit summary of what happened to the request.|A search returning an empty list can succeed with 200. A request for one missing book can return 404.
#1
The central processing unit (CPU) carries out small instructions. A register is a tiny workspace inside it that holds the numbers an instruction needs.|Change the second number from 5 to 0. The addition still runs, but the result stays 7.
Random access memory (RAM) is temporary working space. Storage is where saved files remain after power is turned off.|Edit a saved shopping list and close without saving. The original file still has the old items.
A process is a running copy of a program. The operating system (OS) manages its resources and gives it a private view of memory.|Two editors can use the same apparent memory address for different text because their memory maps differ.
A thread is one line of execution inside a process. Threads can share data, so two updates may interfere.|Two readers both read 5 and each writes 6. One increment vanished. Taking turns through a protected update gives 7.
A scheduler decides which ready task gets time on a processor core, a unit that can execute instructions.|If a task waits for a file, another can use the core before the usual time slice ends.
A file system organizes saved bytes into named files and folders. A path tells the system which file to open.|A path is like a shelf address. The returned handle is like holding the book after finding it.
A bit is a zero or one. Eight bits form a byte. Each position is worth twice the position to its right.|In 00000101 only the 4 and 1 positions are set. The unsigned value is 5.
Allocation reserves memory for data. Some runtimes include a garbage collector that looks for data no running work can reach.|Removing a screen does not release its data if an active listener still refers to it.
#2
A packet is a small addressed piece of network data. A router forwards packets toward another network, one hop at a time.|Two packets for the same site can take different paths. Arrival order is a separate problem.
An Internet Protocol (IP) address identifies a network interface. A private address can be reused in separate homes. A public address can be routed over the internet.|A home router often uses network address translation (NAT) so two phones can share one public address.
A port is a numbered destination for a network service. A socket is a program’s communication endpoint.|Two customers can reach the same shop at port 443. Their source addresses or source ports distinguish their connections.
Transmission Control Protocol (TCP) presents an ordered stream of bytes and retries missing data while the connection is usable.|If the first bytes never arrive, later bytes can wait even though the receiver already has them.
User Datagram Protocol (UDP) sends separate messages without promising delivery or order. A datagram is one such message.|For live positions a newer sample may replace a lost one. A payment still needs reliable confirmation at the application level.
Localhost is a name for this device. Loopback is the route back to a program listening on the same machine.|Opening localhost on your phone will not reach the development server on your laptop.
A client is a program asking for work. A server is a program answering it. These are roles, and one computer can play both.|A shop server becomes a client when it asks a delivery service for a price.
A browser is the program that opens websites. A renderer is the part that lays out content and runs page work. Browsers often separate work across processes.|Two pages can share some resources. A frozen tab does not prove the network failed.
#3
HTML describes page structure. CSS describes its appearance. The Document Object Model (DOM) is the browser’s live tree of page elements.|Changing a heading in the live tree can update the page without changing the original file on the server.
A component is a reusable piece of a screen. State is the information it remembers between updates.|Two cart badges that keep independent counts can disagree after one item is removed.
A form collects input. Validation checks whether that input follows the rules before the application uses it.|A disabled button helps the visitor. The server still needs to reject a quantity of zero.
#4
Semantic HTML uses elements whose names tell the browser what they do. A real button has built-in interaction and an accessible role.|A box styled to look like a button does not automatically support keyboard activation.
The cascade resolves conflicting style rules. Specificity is how narrowly a selector describes a match when earlier priority rules tie.|Two equally specific rules at the same priority usually leave the later declaration in effect.
A CSS box contains content, inner space called padding, a border and outside space called margin.|With border-box width 100px and 10px padding on each side, 80px remains for content if there is no border.
Flexbox arranges items along one main direction and shares extra space according to growth rules.|With zero starting sizes, no minimums and a 2 to 1 growth ratio, 300px divides into 200px and 100px.
Grid lays items out in rows and columns. A track is one row or column. A gap takes space between tracks.|Three 100px columns and two 10px gaps need 320px. A 300px container leaves only 280px for columns.
A media query applies a style only when a condition such as available screen width matches. The viewport is the area the page can use.|A wide navigation bar can become a stacked menu when the window narrows, even on a desktop.
An accessible form names every input and explains errors so people can understand it with a keyboard or a screen reader.|A placeholder vanishes as you type. A persistent linked label still identifies the field.
Focus identifies the control that will receive keyboard input. A visible outline helps a visitor track it.|After closing a dialog, sending focus to the top of a long page makes the visitor navigate the whole list again.
#5
A JavaScript engine is the part of a browser or server runtime that reads instructions and executes them. Precedence determines which operation groups first.|Grouping 2 + 3 before multiplying by 4 gives 20 instead of 14.
The call stack keeps track of unfinished function calls. A function is a named or reusable piece of work. A frame remembers one call’s local information.|When parsing finishes, control returns to the caller that requested parsing, then to the caller above it.
The event loop picks the next piece of work when current work finishes. A microtask is a short follow-up processed before the next ordinary task.|A long synchronous calculation delays both a ready timer and a promise callback.
A promise represents an eventual success or failure. While waiting it is pending. A callback is work registered to run later.|A failed download can reject its promise. The screen needs an error state as well as a success state.
An asynchronous operation lets other work continue while it waits. Await pauses the surrounding asynchronous function until its result is ready.|Awaiting an image download can leave the page responsive. An expensive calculation on the main thread still blocks it.
A closure is a function that remembers variables from the place where it was created, even after the surrounding call has returned.|Two counters made by separate factory calls can remember independent totals.
A DOM update changes the live representation of the page. A text node holds ordinary characters inside an element.|Changing a price label can require new layout if the new text is wider.
TypeScript adds checks for expected kinds of values before JavaScript runs. A string represents text and a number represents a numeric value.|A reply from another system can still contain the text “two” where the screen expects a number. Check it when received.
#6
A cookie is a small value a browser stores for a site. It can accompany eligible requests automatically, often to identify a signed-in session.|A cookie restricted to secure connections is generally omitted from an ordinary non-secure request.
Local storage is a browser-managed collection of text values. An origin combines the scheme, host and port that define a site boundary.|The same host on two different ports gets separate local storage. Clearing site data also clears the saved theme.
Session storage keeps temporary values for a site within one top-level tab’s page session.|Reloading the same tab normally keeps a draft. A new independent tab does not share later edits.
IndexedDB is a browser database for structured records. A key identifies a record. A transaction groups reads or changes.|A draft can survive going offline but stays on that device until the application synchronizes it.
A service worker is a browser-managed script that can handle network requests for controlled pages even when the page is not actively running its own logic.|A first visit with no network and no saved copy cannot produce an uncached page.
The history API lets a page manage entries for the browser’s Back and Forward buttons without fetching a full page every time.|If the address changes but the app never redraws, the URL and content describe different screens.
Lazy loading delays work until it is likely to be useful. The fold is the bottom edge of the visible page.|Deferring the main image already in view can make the first screen feel slower.
A web worker handles computation in a separate execution context and communicates through messages. It cannot directly edit the visible page.|A worker can sort thousands of items. The main thread still has to display the result.
#7
React is a library for composing screens from components. Props are inputs a parent gives a child component.|Two cards can use the same layout with different book titles because each receives its own inputs.
A state hook lets a React component remember a value and request a new rendering when it changes.|Replacing the same snapshot value with 1 twice can leave 1. Two queued increment operations can reach 2.
An effect synchronizes a component with something external, such as a live connection. Cleanup stops the previous connection.|Changing chat rooms without unsubscribing can leave messages arriving from the old room.
Reconciliation matches new component descriptions to earlier ones. A key tells React which sibling represents the same item after a change.|Using list positions as identity after sorting may leave an edit attached to the wrong row.
Context shares a value with components below a provider in a tree. A consumer reads that value.|A locally overridden theme affects the subtree that reads the closer provider.
Redux stores shared application state. An action describes an event and a reducer computes the next state from the previous one and the event.|Removing a book should produce a new cart state. Keeping the old one unchanged makes changes easier to trace.
Zustand is a state library. A selector chooses the portion of shared data that a component observes.|A badge selecting just the count need not redraw when the product description changes.
Client-side routing matches the current web address to a view inside a running page.|A directly opened deep link still needs the web host to return a usable page for that path.
#8
Client-side rendering (CSR) builds most visible content in the browser after it receives the application files.|A slow script download can leave only an empty shell visible for several seconds.
Server-side rendering (SSR) creates page markup on the server for an incoming request.|Two visitors can receive different initial pages. Shared caching must respect those differences.
Static site generation (SSG) creates pages ahead of visits during a build, a preparation step that produces deliverable files.|Editing the original article does not necessarily update the published HTML until it is rebuilt.
Incremental static regeneration (ISR) refreshes previously generated pages individually according to a freshness policy.|The first visitor after a time threshold may see an older copy while the replacement is prepared.
Hydration attaches application behaviour to markup already displayed by the browser.|A visible button may not respond to an application-specific click until the necessary scripts load.
React Server Components run on the server and describe a UI result to React. Interactive parts can be separate client components.|Book details can be read on the server while the favourite button keeps local interactive state.
A Next.js layout is a shared wrapper around pages in part of the route tree.|A music player in a shared layout can keep playing while the visitor switches between child pages.
Code splitting divides application files into pieces that can be requested separately. A chunk is one emitted piece.|Opening a rarely used editor may incur a small wait, but users who never open it avoid that download.
#9
DNS translates a domain name into network information. TCP can connect two endpoints. TLS protects the exchange and checks the server identity for HTTPS.|A reused connection can skip setup. HTTP/3 uses QUIC over UDP with TLS integrated instead of a separate TCP connection.
Fetch is a browser interface for making requests. The UI is the visible user interface that shows waiting, success, empty or error states.|An HTTP 404 is still a received response. The client must inspect its status as well as handle network failures.
A static asset is a file like an image or stylesheet. A content delivery network (CDN) can keep public copies near visitors.|A new versioned filename allows a changed image to load even while the old file remains cached.
#10
A gateway is a common entrance to services. Routing chooses a destination by looking at request information such as the method and path.|Two paths on the same domain can reach entirely different backends.
A handler translates a request into application work. A business rule defines what the product allows independently of how the request arrived.|An unavailable book must stay unavailable whether the request comes from a mobile app or a desktop browser.
Independent service calls can overlap. The critical path is the chain of work the page must wait for.|Calls lasting 40 and 70 ms take about 70 ms together if started simultaneously with no overhead. Sequential calls take 110 ms.
#11
Node.js is an environment that runs JavaScript outside a browser. Its event loop can continue while the operating system handles a file read.|A long calculation on the event loop can still delay unrelated requests.
A web server is software that receives web requests and returns files or delegates work to application code.|A missing image can produce a 404 even when the home page loads correctly.
Middleware is shared processing around a request handler. It can verify identity, record timings or end the request early.|A public catalogue may allow guests even though the private orders route stops them.
A controller converts details such as a path or submitted fields into inputs for the application’s rules.|The controller can read the number 17. A separate rule decides whether this user may view order 17.
A model describes the facts and constraints that represent a business object such as a loan.|A loan might require both a reader and a due date. An incomplete record should be refused before saving.
An environment variable is a named setting supplied to a running program from outside its source files.|The same build can connect to test data in staging and separate data in production.
An upload sends file bytes from a client to a server. Streaming handles pieces as they arrive to limit memory use.|A size limit protects capacity even if the file arrives in many small pieces.
Concurrency means multiple tasks can be in progress at the same time. It does not guarantee simultaneous execution.|If a second lookup depends on the first result, two 30 ms reads require about 60 ms before overhead.
#12
REST is an architectural style that can represent resources at URLs and use standard HTTP operations with defined meanings.|Reading a single book and creating a reservation are different actions, even if both involve the same book.
GraphQL lets a client describe the exact fields it needs from a typed collection of available operations called a schema.|A list may ask only for titles while a detail screen asks for author and availability. Both still need access checks.
A remote procedure call (RPC) asks another program to perform a named action. A stream delivers a sequence of messages over time.|A single price lookup needs one reply. A live score feed may deliver updates until the viewer leaves.

#13
SOAP is a messaging protocol. An XML envelope wraps structured content, optional headers and a body describing a request or result.|A failed operation can return a structured fault that the receiving application can interpret.
A WebSocket is an open connection that lets either endpoint send messages independently once established.|If the connection drops, application logic still has to recover any chat messages missed while offline.
Server-sent events (SSE) let a server send a sequence of text events over an HTTP response.|A customer can receive shipping updates over the stream and submit a separate request to change an address.
A public API is intended for outside users. A partner API limits participation to approved organizations. A scope names an allowed capability.|A partner allowed to read prices does not automatically have permission to change them.
A private API is intended for internal use. A service identity tells the receiver which program is requesting work.|A reporting service can have permission to read totals without permission to change stock.
JSON represents values with objects and lists. XML describes nested elements with named tags. Both are ways to exchange structured information.|The same title can appear as a named field in JSON or as element text in XML. Agree on the format before sending.
Protocol Buffers encode data as compact bytes using a shared description of numbered fields.|Adding an optional field can preserve older readers. Reusing an old field number for a different meaning can corrupt interpretation.
gRPC is a framework for calling named operations across a network using a shared service definition, often with Protocol Buffers.|A unary method returns one result. A streaming method can send several results during the same call.
#14
CRUD names four basic data operations. Create adds a record, read retrieves it, update changes it and delete removes it.|Viewing a title is a read. Correcting its spelling is an update.
Query parameters are named values after the question mark in an address. They can describe a filter or display option.|Removing the language filter may return books in several languages while the collection address stays the same.
Sorting puts results in a defined order. A tie-breaker gives equal values a predictable secondary order.|Two books at ₹250 can change places between pages unless a second stable value such as ID orders them.
A request body is the content sent with an operation. A content type tells the receiver how to interpret those bytes.|A correctly formatted reservation can still fail validation if its quantity is negative.
OpenAPI is a structured description of HTTP operations, accepted inputs and possible responses. A schema describes the shape of a value.|Documenting an ID as a number lets a tool flag a text value before a request is sent.
Swagger UI turns an OpenAPI description into a browsable reference with request examples.|A generated form can be out of date when the running service changes without updating the description.
Deprecation is advance notice that an interface is being retired. A migration moves callers to its replacement.|If an old mobile version still calls the previous route, deleting it immediately can strand those users.
Error handling converts a failed operation into a predictable outcome that a client can respond to safely.|Show a useful retry message with a reference number while keeping internal diagnostics in restricted logs.
#15
A relational database organizes facts into tables. A row represents one record. A column is one field. A join matches related rows using shared values.|An inner join omits a reader without loans. A left join from readers can keep that reader with empty loan fields.
An index is a separate lookup structure that helps a database find records by a selected value. A query asks the database for information.|An index on book ID helps a lookup by ID. It may do little for a search by description.
A transaction is a group of database changes accepted together or undone together. Consistency means the stored result still follows the rules.|Checking stock and later writing an order without coordination can let both customers claim the same copy.
#16
A primary key uniquely identifies a row. It can be one column or a combination of columns.|Two people can share a name and still have different customer IDs.
A foreign key is a rule that connects a record to an existing record in a referenced table.|A loan for book 42 can be stored when book 42 exists. Removing that book may be blocked while its loans refer to it.
Normalization stores each fact in the place where it belongs and connects related records by keys.|If one author writes six books, a change to their current address should require only one edit.
A constraint is a rule enforced by the database. A check constraint tests a condition on a row.|A positive quantity check can reject zero. Add a requirement for a value as well if an empty field must be forbidden.
A stored procedure is a named operation kept and executed by the database. Callers supply agreed inputs.|A monthly summary might run close to the data and return totals instead of sending every row to the application.
A connection pool keeps a limited set of database connections ready to reuse. A caller borrows one and returns it after use.|If ten slots are busy, a new request may wait or time out. Releasing unused connections reduces that wait.
An object-relational mapper (ORM) maps program objects to database tables. It may generate queries when related data is accessed.|One list query followed by one batched author query can reduce 21 trips to two.
A migration is a planned change to stored structure or data. Backfilling means supplying missing values for existing rows.|Add an optional field, populate old records, update writers and only then require the field.
#17
PostgreSQL is a relational database. It keeps versions of rows so a reader can see a consistent snapshot while another transaction is editing.|A price being edited from ₹200 to ₹250 can still appear as ₹200 to another reader before the change commits.
InnoDB is a MySQL storage engine. Its primary index holds row data. Other indexes can point to rows through their primary keys.|If the secondary index already contains every requested field, the engine can avoid a second lookup.
MongoDB stores records as documents with named fields and nested structures such as an address list.|A constantly growing history can make one profile unwieldy. Storing history separately bounds the size of the profile.
Redis is a fast data store often used for short-lived values. A time to live (TTL) limits how long a key remains valid.|If a key expires after 60 seconds, the next read needs another source for the value.
Elasticsearch is a search engine. An inverted index maps a processed term to the documents that contain it.|Searching for river can return several document IDs. A newly indexed item might not appear until the search index refreshes.
A vector is a list of numbers. A vector database finds nearby lists under a chosen distance rule, often to retrieve similar content.|A similar paragraph can discuss the wrong product. Check identifiers and source text before presenting it as evidence.
Object storage keeps a file-like object and descriptive information under a key rather than organizing it as database rows.|The catalogue can store an image key while the object store holds the large image bytes.
SQL is a language for querying data, commonly in related tables. NoSQL groups several storage models including documents, key-value stores and graphs.|Frequent joins across authors and loans favour tables. A self-contained profile may fit a document.
#18
ACID means atomicity, consistency, isolation and durability. Changes succeed together, preserve rules, control interference and survive a completed commit under the configured durability guarantees.|A crash before commit must not leave only the debit. After a durable commit the matching debit and credit must both survive.
Replication copies data to another machine. Asynchronous replication lets the original write finish before the copy catches up.|Immediately reading a just-edited profile from a lagging copy may show the old name.
Sharding divides records across independent stores. A shard key is the value used to choose the store.|Dividing user ID 11 by 4 leaves remainder 3, so this example sends that user to shard 3.
Partitioning splits a logical dataset into smaller sections. Pruning skips sections that cannot contain a matching record.|A query crossing the end of June may require both the June and July partitions.
A network partition means machines cannot reliably communicate. CAP describes why a replicated system cannot guarantee both a single up-to-date view and a response to every request during that split.|A reservation system might refuse a booking until it can confirm ownership. A public feed may keep showing an older copy.
A query plan is the database’s chosen sequence of scans, lookups and joins. Optimization compares the expected and measured cost of that work.|A plan expecting ten rows but reading a million may need updated statistics or a different access path.
Failover transfers work from an unavailable primary machine to a replacement. Promotion gives a replica the primary role.|A replica missing recent changes needs care. Prevent the old primary from writing independently when it returns.
A backup is a separate recoverable copy. A snapshot captures a point in time. Later change records may allow a more precise restore.|Restore yesterday’s snapshot and replay changes up to just before a mistaken deletion. Verify the recovered data separately.
#19
Pagination divides long results into smaller pages. A cursor describes a position in a stable ordering from which to continue.|If two records share a timestamp, include a unique ID in the cursor so neither is skipped.
A cache stores a reusable answer. An entity tag (ETag) identifies a version of that answer so the browser can ask whether it has changed.|An unchanged result can return 304 with no replacement body. A changed result normally supplies fresh content.
Invalidation removes or marks a cached answer as stale after its underlying value changes.|Changing a title in the database may leave an old search card visible until its cached copy is refreshed.
#20
A session links several requests to the same signed-in identity. A permission describes an action that identity may take.|A signed-in reader can view a book without being allowed to edit it.
A tenant is an organization or customer sharing an application with others while keeping its records separate.|Two libraries can both have a record numbered 42. The server must also check which library is allowed.
Input validation checks whether data follows the rules. Output handling keeps data in the correct display context when presenting it to someone else.|A review containing angle brackets can be valid text. Display the characters as text instead of interpreting them as page structure.
#21
Registration creates an account and links it to an identity. A uniqueness rule prevents two accounts claiming the same identifier under the application’s policy.|Two simultaneous signups can pass an early availability check. An enforced unique constraint resolves the race.
A password hash is a one-way verification value. A salt is a unique random value used when computing it. A password-specific hashing function makes each check deliberately costly.|Two people choosing the same password should receive different stored verification values because their salts differ.
A JSON Web Token (JWT) can carry signed claims, or statements about an identity. Verify the intended issuer, recipient, signature and validity period before trusting them.|A valid signature alone cannot make an expired token acceptable. Signed contents are not necessarily private.
A refresh token is a credential used to request a new short-lived access token when permitted.|A revoked refresh token cannot renew the session. The user may need to sign in again.
OAuth 2.0 lets a user grant a client limited access to a resource through an authorization service.|Granting calendar read access does not grant permission to edit events.
OpenID Connect adds an identity layer to OAuth. An identity provider supplies a verifiable statement about the signed-in user.|An ID token tells the intended client about sign-in. Access to a separate API requires the appropriate access credential.
Multi-factor authentication (MFA) requires evidence from distinct categories, such as knowledge of a password and possession of a registered device.|Two passwords are still the same kind of evidence. A pending second factor means sign-in remains incomplete.
Role-based access control (RBAC) groups permissions by job. Attribute-based access control (ABAC) also considers properties such as department or record owner.|Two editors may have the same role but permission to change records in different branches.
#22
Cross-origin resource sharing (CORS) uses response headers to tell a browser when a script may read data from a different origin.|A browser allowing a response to be read does not decide who owns a record. The server must check permission.
Cross-site request forgery (CSRF) concerns unintended actions using automatically attached credentials. A verified request token helps confirm an intended submission.|A session cookie can establish identity while an absent required form token still makes a change unacceptable.
Bound parameters give the database a fixed query structure and supply values separately.|A surname containing an apostrophe remains a single value without changing the query.
HTML rendering turns markup into elements. A text-only output treats characters as content and preserves their literal meaning.|A book title containing the characters < and > should still appear exactly as written.
Encryption at rest protects stored bytes using a key. The application must be able to recover authorized data while keeping key access limited.|A backup without access to its required recovery key cannot be restored to readable records.
A secret is sensitive configuration such as a service credential. Rotation replaces an old credential with a new one under controlled access.|Verify the new credential works before retiring the previous one, then check that the previous one is no longer accepted.
Zero trust means checking each requested access against identity and policy even when it comes from inside the organization.|An internal reporting job should only receive the fields its report requires.
An audit record documents who performed an important action, what changed, when it happened and the outcome.|Record that an administrator changed a role without recording private credentials in the log.
#23
A rate limit restricts how much work a caller may request in a period. A token represents permission to spend one unit of that allowance.|A bucket with three tokens can admit three immediate requests. The fourth waits or receives a limit response until tokens return.
A timeout limits waiting. A retry attempts an operation again. Backoff increases the delay between attempts to avoid making overload worse.|A timed-out purchase could have succeeded. Check its status or reuse a safe operation key before trying again.
An idempotent operation has the same intended effect when repeated. A stored operation key can connect a retried purchase to its first result.|Two retries carrying one purchase key should yield one order. A genuinely new purchase needs a different key.
#24
A background job is work that continues independently after the immediate response. A worker is the program that performs it.|A 202 response for a report means it was accepted. The report may still fail, so the screen needs a way to check progress.
A webhook is an HTTP message sent to another application when an event occurs. Delivery may be attempted more than once.|If a receipt event arrives twice, a recorded event ID helps prevent a second receipt.
A queue holds work until consumers can handle it. A consumer acknowledges a message once the intended work is safe.|With 120 arrivals and 90 completions in a second, 30 additional jobs wait unless some are rejected or diverted.

#25
A test compares observed behaviour with an expected outcome. A unit test isolates a small rule. A component test exercises a piece of the screen.|A price calculation can pass even when the checkout button displays the wrong amount. Test both levels.
Integration tests check whether parts cooperate correctly, for example a server handler and a test database.|A rejected order must return the expected error and leave the stored order count unchanged.
An end-to-end test follows a user action across the running system to its visible outcome.|Checking a reservation after a reload can uncover a failure that an immediate success banner concealed.
#26
Jest is a test runner that executes checks and reports differences. An assertion states what result a test expects.|For three books at ₹100 each, expecting ₹300 catches a function that only returns the unit price.
Vitest is a test runner. Mocking replaces a dependency with a controlled substitute so the result is predictable.|A fixed clock makes a deadline test repeatable at midnight and in the afternoon.
Playwright can operate a real browser and check what a user sees after an action.|Reloading after a successful edit distinguishes a saved change from a temporary change on the screen.
Cypress can display a component in isolation and exercise it in a browser. Mounting means placing the component into the test page.|An unavailable product should disable purchasing and explain why. Check the message as well as the disabled state.
Postman is a tool for sending API requests and checking responses independently of a website.|An endpoint that promises a new resource address needs a check for that address as well as a successful status.
A contract test checks an agreement between a provider of data and a consumer that depends on particular fields or behaviour.|An optional extra field may be compatible. Removing a required order ID breaks the agreement.
A regression is a previously working behaviour that breaks after a change. A regression test repeats a known case.|Keep a test for the last available seat even after fixing the original double booking.
Coverage measures how much code a test run exercised. It can count statements, branches or other units.|Running a calculation without checking its answer can increase coverage while missing the bug.
#27
A load test models the amount of simultaneous work a service is expected to handle. k6 is one tool for generating controlled test traffic.|A steady rate can meet a throughput goal but still fail a response-time goal. Check both.
A stress test explores behaviour above expected capacity and during the return to normal conditions.|A service that rejects extra work cleanly may recover faster than one that queues everything indefinitely.
A spike test examines a sudden jump in demand that gives the system little time to adjust.|A ticket launch can overwhelm a service for one minute even if its hourly average is low.
An endurance or soak test runs a representative workload for an extended period to expose gradual changes.|A steadily increasing memory footprint deserves investigation even if a five-minute run passed.
Database tests check that saved records, relationships and transactions obey the intended rules.|Check specific record values after rollback. An unchanged count can hide an incorrect update.
Accessibility testing checks whether people with different ways of seeing, hearing and interacting can complete a task.|A visible button can still fail if the keyboard cannot reach it or its accessible name is missing.
A security regression test rechecks a protective rule in an isolated fixture after changes.|When an editor action is denied, verify the stored record is unchanged as well as checking the status.
A test double is a replacement for a dependency. A stub returns prepared answers. A fake can implement simplified working behaviour.|A stubbed payment decline can exercise recovery without contacting a real payment provider.
#28
A path identifies a location in a file system. An absolute path starts at the root. A relative path starts at the current folder.|From /shop, the relative path ./src points to /shop/src. From /admin it points somewhere else.
A shell is a program that runs text commands. A pipeline feeds the output of one program into the next.|A line counter that counts newline characters reports two for three lines when the final line has no terminating newline.
A package manager obtains and organizes reusable software dependencies. A lockfile records the exact versions selected.|Two machines following broad version ranges can select different updates when no lockfile is used.
A build prepares development files for delivery. A bundler follows references between files and packages the required pieces.|A missing import can stop a build before anything reaches the web host.
Git records project history. Staging selects the exact changes to include in the next saved version, called a commit.|Editing again after staging leaves the newer edits outside the next commit until they too are staged.
A branch is a movable name pointing to one commit. Creating one lets new work advance separately.|Creating a branch alone does not duplicate the project’s entire history or publish anything online.
GitHub hosts shared repositories. A pull request proposes combining changes and displays a comparison called a diff.|Opening a pull request does not automatically put the changes into the main branch or deploy the app.
GitHub Actions runs automated workflows. A runner is the machine that executes a job when a configured event occurs.|A workflow restricted to the main branch need not start for a push to a different branch.
#29
Continuous integration checks shared changes automatically. Continuous delivery prepares a releasable version. Continuous deployment can release passing changes automatically.|A team can require human approval before production even when testing and packaging are fully automated.
A rollout moves users to a new release. Compatibility means existing clients can still use the service while versions overlap.|Add a replacement field before removing the old one so older mobile apps have time to migrate.
Distributed tracing follows one operation across programs. A span is a timed piece of work inside that trace.|Two simultaneous 100 ms spans can finish within about 100 ms. Adding all span durations overstates elapsed time.
#30
A Docker image is a packaged filesystem and execution configuration. A Dockerfile describes the steps used to build that package.|Two builds can differ if their base image or dependencies change. Identify the exact built image when releasing.
A container runs an application from an image with isolated resources and a writable layer. It usually shares the host kernel.|Starting a second container creates another running instance. Its temporary writes are separate by default.
A volume stores data independently of a particular container’s writable layer.|Replacing the container can preserve a volume. Removing the volume can remove the data, so keep backups.
Docker Compose describes related services, networks and storage in one configuration.|A web service can reach a database by its service name on the shared network. Localhost inside the web container normally refers to itself.
A registry stores downloadable images. A tag is a changeable label. A digest identifies exact content.|The latest tag can point to a newer build tomorrow. The same verified digest selects the same content.
Kubernetes coordinates containers across machines. A pod is its basic unit of placement and can hold several cooperating containers.|Two containers in one pod can talk over localhost and must avoid listening on the same address and port.
A Kubernetes Service provides a stable network destination for a changing group of eligible pods.|A replacement pod may have a new IP address while callers continue using the same service name.
Autoscaling adjusts the amount of running capacity using measured demand and configured limits.|A sudden spike may end before new instances finish starting. Leave headroom for startup delay.
#31
Amazon Web Services (AWS) rents computing and storage. EC2 provides virtual machines and S3 stores objects such as images.|Replacing the machine serving the catalogue need not delete images held separately in object storage.
Azure is a cloud platform. A managed application host runs the app while Blob Storage holds objects such as uploads.|The app needs permission to read a private image even when both resources belong to one account.
Google Cloud provides managed infrastructure. Cloud Run can start and scale instances of a packaged application to handle requests.|A new instance may have no information from a previous request. Keep durable user records outside the instance.
A serverless function is a unit of work started by a request or event. The provider manages the machines running it.|An image arriving twice can trigger repeated processing. Use a stable output key or event history.
A virtual private cloud is an isolated logical network. A subnet divides the address space. Routing and access rules limit connections.|Putting data in a private subnet alone does not identify an authorized customer. Application-level checks still matter.
A reverse proxy receives requests on behalf of another server. Nginx can forward API calls and serve static files at the same host.|A working home page with failed API calls can point to the separate upstream application.
A load balancer distributes work among healthy servers. Round robin takes turns through the eligible list.|With two healthy servers, seven requests split four and three. Request counts alone do not measure work duration.
A domain is a human-readable name. DNS records link names to addresses or to other names. An alias points at another name.|Changing a DNS alias does not configure the application or supply a valid certificate for the original host.
#32
Infrastructure as Code records desired resources in reviewable configuration. A plan compares the desired outcome with the current system.|Adding a database in a plan creates no database until the change is applied.
Terraform state connects configuration entries to actual managed resources. Reconciliation brings tracked infrastructure toward the desired settings.|A manual change outside the configuration may appear as a difference during the next plan.
An environment is a running copy with its own settings and data. Staging rehearses a release before real users see it.|A staging app accidentally pointing at live data can change real records despite its test label.
A TLS certificate links a name to a public key. The client checks the name, validity and trust chain while establishing a protected connection.|An unexpired certificate for another domain still fails the name check.
Blue-green deployment keeps two environments so traffic can be switched from the current version to a prepared replacement.|A quick switch back still requires the earlier version to understand any new stored data.
A rolling update replaces a few instances at a time while the remaining ones keep serving traffic.|During the change, old and new instances may receive consecutive requests from the same customer.
A schema is the structure of stored data. Rolling back application code does not reverse a database change automatically.|Removing a column used by the previous version can break rollback. Retire old readers first.
A feature flag is a configurable choice between behaviours in a running release.|Turning a flag off may stop new use of a feature but cannot undo orders already created.
#33
A monolith is an application released as one unit. Its internal parts can still be carefully separated.|Changing one screen may require deploying the whole package even if only that screen changed.
A modular monolith divides one deployable application into parts with explicit responsibilities and interfaces.|Inventory can change how it stores stock while checkout uses the same reservation operation.
Microservices are independently deployable services communicating over a network. Each owns a business capability.|Scaling checkout separately helps a checkout surge, but the database it relies on can still be the limiting resource.
Model–View–Controller divides a user interaction into data and rules, presentation, and coordination of the request.|Changing how a receipt looks should need a different view without changing its pricing rule.
Clean architecture keeps business rules independent of details such as a web framework or storage driver. Outer details depend on inner interfaces.|Changing a storage adapter should not alter the test for who is allowed to borrow a book.
Hexagonal architecture gives the application named interfaces called ports. Adapters connect those ports to concrete tools.|A fake email adapter can capture outgoing receipts in a test without contacting a mail service.
Domain-driven design models the language and rules used by people in a business. A bounded context is the area in which one model has a precise meaning.|Sales cares about price and discounts. Shipping cares about weight and destination. Both may use the word order.
A service mesh is a layer that applies traffic, identity and observation rules to communication between services.|It can handle connection policies while the checkout service still decides which user owns an order.
#34
An event records something that already happened. Interested systems subscribe to that fact and react independently.|An order can be confirmed while the email listener is offline if the event remains available for later delivery.
Command Query Responsibility Segregation (CQRS) separates changes from reads. A projection is a view prepared for queries.|A newly confirmed order may briefly be missing from a report while the read view catches up.
Event sourcing keeps changes as ordered facts from which the current state can be reconstructed.|After deposits of 10 and 15, a withdrawal of 4 brings the replayed balance to 21. The earlier events remain.
A saga coordinates several local transactions. A compensating operation addresses work that already completed when a later step fails.|Releasing reserved stock restores availability but cannot erase an email the customer already read.
A distributed transaction coordinates changes across participants. In two-phase commit, participants first prepare and a coordinator decides whether to commit.|If a participant refuses to prepare, the group cannot commit. A missing final decision may leave prepared participants waiting.
A circuit breaker temporarily stops repeated calls to a failing dependency and later permits limited probes to test recovery.|If a probe succeeds, normal traffic can resume gradually. Repeated failures keep the circuit open.
Publish and subscribe lets one publisher send an event to several independent subscriptions, each with its own delivery.|Two workers competing for one queue normally divide the work. Two distinct subscriptions can each receive a copy.
A transactional outbox records a business update and a pending event in the same database transaction. A relay sends saved events later.|If the relay stops after publishing but before marking the event sent, consumers may see another copy.
#35
A log is a time-stamped record of something the application observed. Structured logs give facts consistent field names.|A status and request identifier help investigate a failed purchase without recording personal details.
A request ID is a label assigned to one operation and carried through related work so records can be linked.|Two simultaneous purchases by one customer need different request IDs to separate the investigations.
OpenTelemetry defines tools and conventions for collecting traces, metrics and logs. Instrumentation creates these observations within the app.|A missing trace link between services can make one slow operation look like two unrelated requests.
Prometheus collects numerical measurements over time. A counter normally grows until it resets. A rate describes change per time interval.|A counter moving from 100 to 160 over 30 seconds without a reset gives two events per second.
Grafana displays measurements from other systems as dashboards. Aligning the same time range makes changes easier to compare.|A rise in errors after deployment suggests a lead. Timing alone does not prove the release caused it.
A percentile is a threshold in sorted observations. P95 describes the point at or below which about 95 percent of observations fall.|Among 100 sorted timings the nearest-rank P95 is the 95th value. The five slower requests can still be very slow.
CPU utilization describes processor time in use. Memory usage describes working space currently occupied.|A service waiting for a database can respond slowly while using little processor time.
Error tracking groups similar failures by details such as where an error occurred. A stack trace lists the calls active at that point.|A single issue affecting 500 users deserves different attention from 500 retries in one test session.
#36
Throughput is completed work per unit of time. Offered traffic is work arriving, which can be higher than completed work.|If 30 requests arrive per second and 20 finish, ten more wait each second unless work is dropped.
Latency is elapsed time between an action and its outcome. One round trip includes sending a request and receiving a response.|Two independent 50 ms trips started together may take roughly 50 ms overall before other processing.
A service level indicator (SLI) is a measured outcome. A service level objective (SLO) sets a target for it over a stated period.|998 good requests out of 1,000 give 99.8%. That falls below a 99.9% objective for that window.
A service level agreement (SLA) describes an external commitment. An error budget is the amount of failure tolerated by an objective over its measurement window.|If the budget permits ten failures and seven have occurred, three remain for that fixed window.
Readiness asks whether a running instance can accept traffic. Liveness asks whether the process should be restarted.|A temporarily busy instance can be alive yet unready. Restarting all busy instances could make overload worse.
High availability means keeping a service usable despite failures. Independent zones reduce the risk of losing all copies together.|Two zones each able to handle 60 requests per second cannot maintain 100 per second after one disappears.
An incident is an unexpected event that degrades service. Response coordinates work to limit harm, restore service and prevent recurrence.|A successful rollback is only a candidate fix until user-visible errors and delayed work return to normal.
Cloud cost combines the quantities of resources used with their unit prices. Compute time is only one part of the bill.|Two machines running for 50 hours each consume 100 instance-hours. Add data transfer, storage and other fees separately.
#37
A token is a piece of text processed by a model. A context window is the amount of input and generated output a model can consider in one run.|With 300 units left in a combined budget, another 100 units of instructions leave 200 for the answer.
An embedding is a list of numbers describing an item so a system can compare it with other items in the same representation.|A question about borrowing can be close to a passage about loans even when the exact words differ.
Chunking divides long documents into smaller passages so a search can return the relevant section.|Splitting a refund rule from its exceptions can produce a misleading result. Keep the heading and necessary context.
Retrieval-augmented generation supplies retrieved material to a model before it answers. The answer still needs verification against that evidence.|A retrieved policy from the wrong year can produce an outdated answer even if the model summarizes it accurately.
Streaming displays pieces of generated text as they arrive so a reader can begin before the answer is finished.|Time to the first word can improve without any change in time to the final word.
Conversation memory is information selected from earlier turns and supplied to the current response. It can include recent messages or summaries.|A summary can lose an important exception. Confirm critical details against the original source.
Model evaluation compares outputs to an agreed standard on representative examples.|Eight successes out of ten do not show how the system handles a rare language or an unusual product.
AI cost control manages repeated work, input size and generated output while preserving quality and permissions.|A public help answer might be reusable. A private account summary cannot safely be shared between customers.
#38
The critical rendering path is the work a browser must finish before it can draw useful pixels. Blocking styles can delay that first display.|Deferring a nonessential stylesheet can help, but delaying necessary layout styles may cause a visible jump.
A bundle budget sets an upper size limit for delivered application files, measured using a specified size convention.|A 240 KB file exceeds a 200 KB limit by 20 percent. Compare both sizes using the same compression setting.
Debouncing delays an action until a period of quiet after repeated events, such as typing.|With a 300 ms wait, a half-second pause between words can trigger an intermediate search.
Cancellation asks for work to stop when its result is no longer useful. A freshness check prevents obsolete results from changing the view.|If the earlier search finishes last, its results should not replace the latest search.
A cache stampede happens when many readers try to refill the same missing value at once. Coalescing lets them share one lookup.|Twenty simultaneous misses can mean a single database read and nineteen waiting readers when work is shared.
Backpressure lets a busy consumer signal upstream producers to slow down or limit how much work enters a system.|A backlog growing by 30 jobs per second reaches 300 after ten seconds if nothing changes.
Capacity planning estimates how much work can be handled while keeping room for bursts, maintenance and failures.|Three copies serving 300 requests per second each have no spare capacity at 900. Four can lose one and just meet demand.
Disaster recovery prepares a way to restore service and data after serious disruption. How far back you restore and how long it takes are different measures.|Hourly backups can leave nearly an hour of changes at risk even when restoration itself takes only 20 minutes.
`

for(const section of source.trim().split('#').filter(Boolean)){
 const [index,...rows]=section.trim().split('\n').filter(Boolean)
 modules[+index].items.forEach((l,i)=>{
  const [meaning,variation]=rows[i].split('|')
  Object.assign(l,{meaning,variation})
  if(!l.labels)return
  const s=l.steps,other=modules[l.m].items[(i+1)%rows.length]
  l.question='How does this work in practice?'
  Object.assign(s[0],{caption:'Meaning',title:l.name,body:meaning,tip:'Follow the example, predict the result and try a changed condition. Finish all three checks in any order.'})
  Object.assign(s[1],{caption:'Example',title:'Starting condition',body:l.context+' In this example, start with “'+l.input+'”.',tip:l.verify})
  Object.assign(s[2],{body:'Start with “'+l.input+'”. Which outcome follows?',tip:'Make a prediction before viewing the result.'})
  Object.assign(s[3],{caption:'Result',tip:l.verify})
  Object.assign(s[4],{body:'Why did “'+l.input+'” lead to “'+l.out+'”?',tip:'Choose the explanation that accounts for the observed change.'})
  Object.assign(s[5],{caption:'Change',title:'Another case',body:variation,tip:'Related concept · '+other.name+'. '+rows[(i+1)%rows.length].split('|')[0]})
  Object.assign(s[6],{caption:'Apply',title:'Recognize a second case',body:'Which example also illustrates '+l.name+'?',tip:'Identify the underlying rule, then check it against the example.'})
 })
}
for(const l of catalogue){
 const m=modules[l.m].items
 l.questions[2]=['Which worked example belongs to this lesson?',l.variation,m[(l.pos+2)%m.length].variation,m[(l.pos+5)%m.length].variation]
}
return {complete:(l,results)=>[0,1,2].every(n=>results[l.id+n]===true)}
})()
