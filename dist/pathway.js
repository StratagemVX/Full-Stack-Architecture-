// Title | starting idea | working example | decision | preferred answer | alternative | explanation | reference modules | practice
const pathway=(()=>{
const stages=['Beginner','Intermediate','Advanced','Industry practice']
const chapters=`
What is an app made of?|A computer follows instructions. A program is a set of those instructions. Data is the information they work on. A web app is a program you use through a browser such as Chrome. A website can contain pages you read as well as actions you perform.|Open a campus library page and type “River” into its search box. The text you typed is data. The rule that finds matching books is an instruction. The screen showing the titles is the result.|If the library adds a new book without changing how search works, what changed?|The stored data|The search instructions|The same rule can run again over a different collection. A full stack connects what you can see, the work behind it and the facts that survive after you leave.|1|architect/level/0
Your device and another computer|A device can run several programs. A file is a named collection of data. A folder groups files. A network lets separate devices send information to one another. The internet connects many networks. The web is one way to use the internet.|Save a book list on your laptop. A second student cannot see that file just by typing its name. A server can listen for requests and share an allowed copy. A browser asking for that copy acts as a client.|If the laptop is switched off, can a separate library server still answer?|Yes, if it has its own available copy|No, every visitor depends on that laptop|A server is a role played by a running program. It can run on another machine with independent power and storage.|2|architect/level/1
Read an address from left to right|A URL is a web address. The scheme describes how to connect, the host names the destination, the path identifies the resource, the query adds options and a fragment points to a place within the page.|In https://library.test/books?lang=en#reviews the browser contacts library.test over HTTPS. It requests /books?lang=en. The #reviews part stays with the browser. The example uses a fictional host.|Which part would you change to ask the same collection for Kannada titles?|The query, such as lang=kn|The fragment alone|The fragment can move the visible page without changing the request. A service must also support the chosen language filter.|9|architect/level/1
A click and a reply|The frontend is what a person interacts with. The backend is the program that responds behind the scenes. A database keeps organized records. An API is the agreement describing the questions a program can ask and the replies it understands.|A reader taps book 42. The browser asks for its details. The service finds the saved record and returns a title and availability. The browser replaces a waiting message with the answer. HTTP names the rules used for that exchange.|Which part should decide whether the last copy is still free?|The service using current stored records|The green button displayed earlier|Another reader could have borrowed the book since the page loaded. The server has to check again at the moment of reservation.|0|request-journey/1
Sketch a useful first screen|A screen is easier to plan as a set of tasks. Draw the content, the controls people can use and the feedback they receive. A component is one reusable part, such as a book card. State means the current values behind it.|Draw four versions of a search results panel. Show a waiting message, a populated list, an empty result and a connection error. Each version should tell a reader what to do next.|The server replied successfully with no matches. What should appear?|A no-results message and an option to change the search|A connection error|An empty result means the question was answered. A connection failure means the browser might never have received an answer.|3|architect/level/5
Make the page usable by everyone|Accessibility means people can use the same service with different abilities, devices and tools. A screen reader speaks the names and roles of controls. Keyboard focus identifies where the next key press goes.|Tab from the search field to the Search button. Press Enter, then move through the results. At twice the usual text size, check that titles wrap and the Reserve control stays reachable. Announce a saved reservation with text as well as colour.|A reader cannot tell a red dot from a green dot. What helps?|Display Available or On loan alongside the indicator|Use two more shades of green|A written status works without colour. A named control and visible focus also help someone navigate without a mouse.|4|study-keyboard-focus/1
What survives a refresh?|Memory holds the current work. A browser can also keep data on the device. A server can keep a separate copy for a signed-in account. Decide how long each fact should live and who needs it.|A student closes their laptop after saving a reading list. On a phone, the server can return the saved list once the student signs in. A theme stored only in the laptop browser stays on the laptop.|Where should a shared reading list live if two devices must see the latest version?|An account-backed store with access checks|Only in the first tab’s memory|Local preferences can be convenient. Shared facts need a common source and an explicit policy for offline edits.|6|study-local-storage/1
Define a project before choosing tools|A requirement describes something the system must do or a quality it must have. A minimum viable product is the smallest complete version that can test whether users benefit. An acceptance criterion describes what would count as success.|For library pickup, the first version lets a student reserve one available copy and a librarian confirm collection. Recommendations can wait. Set a measurable target such as 95 of 100 test reservations confirmed within two seconds.|Which test best checks the first release?|Reserve the last copy, verify a second request fails and collect the first reservation|Count the number of screens|A project succeeds when a person completes a useful task under its actual constraints. Record the user, goal, excluded features and a measurable outcome in Plan.||architect/plan
Why a screen can feel frozen|The browser has a main thread, a sequence of work that handles many page updates and user actions. Work that takes too long can delay a click even when a server is fast. Waiting for a network response can leave time for other work.|A search starts at 0 ms. Its result arrives at 50 ms. If a large local calculation occupies the main thread until 300 ms, the page cannot display that answer immediately.|What would you investigate if the network is fast but typing still lags?|Long tasks on the browser’s main thread|The database alone|Measure time spent on the device separately from time spent waiting on the server. Break up large tasks or move suitable computation off the main thread.|5|study-event-loop/1
One fact, several screens|State ownership means deciding which part can change a value and which parts read it. Derived values can be calculated from that original value. A component library is optional for this idea.|The reading list contains IDs 42 and 73. Both the badge and the list read from it. Removing 42 leaves one item. A separately saved count could still say two.|Which value can be derived instead of stored separately?|The number of list entries|The identity of each selected book|A count cannot tell you which books were selected. Keep the smallest source that can reconstruct every display.|7|architect/level/5
From document to interactive screen|Rendering turns information into a visible page. A host can serve a prepared file, create a page per request or send an application that builds the view on the device. Some sites combine all three.|Build the public opening-hours page once. Create a private loan summary for each reader. Let the browser filter the already loaded items when a reader types.|Which content is easiest to share unchanged between readers?|Public opening hours|A private loan summary|Shared delivery is safe only when everyone is entitled to the same content. Personal data needs a separate access decision and cache policy.|8|architect/level/2
Design a server boundary|A boundary separates parts with different responsibilities. A router chooses the operation. Shared checks establish the caller. A service applies business rules. A repository handles reading or writing data. A small app can keep these roles in the same program.|A kiosk and a phone both request a loan. The router accepts two different screen designs. The service still applies the same rule of at most three open loans per student.|Where does the shared borrowing limit belong?|In the backend rule used by both clients|In the phone screen alone|A client can give immediate guidance. One authoritative server rule protects every entry point, including future clients.|10,11|architect/level/7
Design an API that can evolve|A contract describes a request, possible results and their meanings. A field is a named piece of information. Compatibility means existing users of a contract continue to work when a new version appears.|An older app reads a field called title. A new design wants displayName. For a transition period return both, test both readers and measure who still needs the old name. Publish a retirement date.|What should happen before removing title?|Check that supported clients have migrated|Remove it as soon as one new client works|A successful new release proves little about older installed clients. Document the transition and test the supported versions.|12,14|architect/data
Draw a database from a sentence|An entity is a kind of thing such as a reader or book. A relationship describes how two kinds are connected. Cardinality means how many records may participate on each side. A key identifies one record.|One reader can make many loans. One title can have many physical copies. Each loan links one reader to one physical copy and records its due date. Two copies can share a title while having different availability.|Which identifier belongs on a loan for one physical item?|The copy ID|The title text alone|The same title can refer to several physical objects. A separate loan record keeps the history even after a copy returns.|15,16|architect/data
Prove identity, then check access|Authentication checks who is acting. Authorization checks what that identity may do. The system must also consider ownership, organizational boundaries and whether the session is still valid.|Mira requests loan 17. The service checks her session and finds the loan belongs to Arun. A policy that allows only the owner rejects the request before displaying the record.|Can a successful sign-in still lead to a denied request?|Yes, when a required permission is missing|No, sign-in grants all record access|A guest may receive 401. A known user without permission may receive 403. Some services hide the existence of private records using 404.|20,21|architect/level/13
Handle personal data across its lifetime|Data minimization means collecting only what a feature needs. Retention sets how long to keep it. A privacy review follows every copy, including exports, backups, logs and test environments.|A pickup reminder needs contact details and a due time. A public dashboard only needs totals. Separate those uses. Set an approved deletion schedule and decide how a restored backup will respect later deletions.|What belongs in a public usage report?|Aggregated counts with small groups protected|Each student’s email and full loan history|Removing names alone may leave identifiable combinations. Review who can use the report and the smallest amount of detail that serves the goal.|22|architect/plan
Choose a communication pattern|A request asks for a reply. A stream keeps delivering updates. A webhook is a later message from one service to another. Select a pattern by who needs to send, how quickly and what to do after a disconnect.|A reader requests the current pickup time once. An open screen can subscribe to later changes. A separate delivery partner can receive confirmed handoffs at an agreed endpoint.|After a reconnect, how should the screen catch missed changes?|Read the current state or resume from a known event position|Assume the next event contains the entire history|Live delivery alone does not guarantee completeness. Keep a way to rebuild the view from accepted records.|13|architect/compare
Data placement and freshness|The authoritative store owns the fact. A cache is a temporary copy. A search index organizes content for discovery. Object storage holds media. Different copies may become current at different times.|A librarian changes a title. The database updates immediately, the search index follows later and the cover image has a new versioned key. A stale list should never decide who receives the last copy.|What needs a fresh authoritative decision?|Confirming a reservation|Showing a previously saved public cover|Choose a freshness tolerance separately for each use. Expire cached summaries, refresh indexes and use a guarded write for scarce stock.|17,19|architect/level/18
Concurrent writes and isolation|Concurrency means work overlaps. Isolation determines what one transaction can observe while another is active. A lost update occurs when a later write accidentally erases an earlier one.|Two clerks read a count of 5 at version 7. The first saves 6 and advances to version 8. The second must supply version 7 as a condition. Its stale update affects no rows. Re-read and apply the intended change to reach 7.|Why check the version during the write?|To detect a change between the read and the save|To make every query run faster|An earlier check alone leaves a gap. A conditional write or appropriate locking makes the decision at the point of change.|18|transactions/1
Budget time across dependencies|A dependency is another part needed to finish work. A deadline limits the total time available. A timeout limits a single wait. A retry consumes some of the same deadline.|A screen has 800 ms. The gateway and rendering reserve 200 ms. One attempt takes 350 ms and a delay takes 100 ms. Only 150 ms remains for another attempt. A repeated purchase also needs deduplication.|Does a second 350 ms attempt fit?|No, it exceeds the remaining 150 ms|Yes, each attempt gets a new 800 ms|Propagate the remaining deadline. Stop retrying when the remaining time cannot fit useful work, and show a recoverable status.|23|retries/1
Design a reliable background job|A queue stores work for later. Delivery guarantees describe how often work can arrive. With at-least-once delivery, a worker can see a job again after a lost acknowledgement. A dead-letter queue holds repeatedly failing jobs for investigation.|Receipt 81 is sent, then the worker stops before acknowledging it. Another worker receives 81. Using a stable provider key and recorded delivery outcome lets it determine whether another send is needed.|Which fact survives a worker restart?|A durable receipt ID and delivery outcome|A variable stored only in the crashed worker|Recording an ID and performing an external action can fail separately. Use provider support for deduplication or reconcile uncertain outcomes before resending.|24|architect/level/19
Pick a boundary before splitting a service|A domain is a business area with its own rules. Coupling describes how much one part depends on another. A good boundary groups decisions that must change together and limits what other parts need to know.|Search can temporarily serve older book descriptions. A loan and its stock update must agree immediately. Keep the stock decision with reservations and update the search view separately.|Which split creates the most coordination risk?|Separating the reservation from its mandatory stock update|Separating public search from the checkout screen|Splitting a transaction across services creates additional failure points. A single modular application can be an appropriate first design.|33|architect/canvas
Repair a partially completed workflow|A distributed workflow crosses independently failing components. Compensation is a new action that addresses work already done. Reconciliation compares two records to resolve an uncertain result.|A shop holds inventory and contacts a payment provider. The connection drops. Record a pending outcome and check the original provider reference. A confirmed decline releases stock. A confirmed payment completes the order.|Should a timeout immediately trigger another charge?|No, resolve the state of the original payment first|Yes, a lost response proves the charge failed|The network failure describes the reply, not the provider’s final decision. Preserve the operation identity across recovery.|34|projects/1/1
Design for unreliable connections|An offline-first design allows selected actions without a network. A local queue records pending changes. A conflict policy decides what to do if another device changed the same record before reconnection.|A student edits a draft offline while a tutor updates the same paragraph. On reconnect compare the original version with the server version. Keep both changes available and ask for a merge if the edits conflict.|What should happen to an offline reservation for the last seat?|Show it as pending until the server confirms availability|Immediately promise the seat to the user|Drafts can be saved locally. A scarce shared resource requires a decision against current shared state. Show synchronization status explicitly.||projects/18/1
Move from a task to a reviewed release|A repository holds project history. A branch isolates work. A review checks the intended change, risk, tests and recovery. Continuous integration runs checks on shared revisions.|A change to the borrowing limit needs an explanation, a test for the previous limit, tests at the new boundary and a deployment plan. Keep the tested version identifiable through every stage.|Which version should be promoted after staging succeeds?|The exact reviewed and tested build|An untracked rebuild from a changed folder|Recording the source revision and package identity helps reproduce the result and return to the last known working build.|28,29|architect/level/22
Choose evidence for a release|A test strategy maps risks to specific observations. Unit checks isolate rules. Integration checks exercise connections. End-to-end checks follow a user. Acceptance testing asks real users whether the feature solves the intended problem.|For pickup, test an expired code, two clerks scanning one code, a successful handoff after refresh and whether a librarian can complete it using only the keyboard.|Which result would block release even if every unit test passes?|A second scan hands out the same item twice|A test suite finishes faster than before|The system-level invariant matters more than an isolated green check. Record reproduction steps and add a regression case after the fix.|25,26,27|architect/level/20
Host and isolate a workload|Compute runs instructions, networking connects services and storage retains data. A deployment package specifies what runs. A health check decides whether a running copy is ready to serve users.|Two copies run the same image. One starts before its configuration is available. Keep it out of rotation until ready. Store sessions and uploaded files where both healthy copies can reach them.|What happens if uploads exist only on a replaced instance?|The replacement may have no access to those uploads|The replacement image automatically contains user uploads|A packaged image describes the app at build time. Persist changing data independently and test a replacement before relying on it.|30,31|architect/level/25
Change a database without downtime|An expand-and-contract migration introduces a compatible structure, moves readers and writers in stages, then retires the old structure. A rollback window is the time during which a previous release must still work.|Add a new pickup field, support both versions, populate older records, compare results, move readers and monitor old usage. Remove the old field only after old versions are no longer needed.|The canary fails after the new column is added. What keeps rollback possible?|The previous fields and compatible writes are still available|The old column was already dropped|Reverting a package does not automatically restore removed data. Rehearse both forward migration and recovery on a safe copy.|32|study-migrations/1
Measure customer impact|An indicator measures a customer-visible outcome. An objective sets its target over time. A budget tells you how much failure that target permits. A trace follows one request while metrics describe a population.|A fixed window has 10,000 eligible requests and a 99.9% success target. Ten failures are allowed. Seven failures leave three. If a new release adds four more failures the target is missed.|Which signal best captures the impact of failed reservations?|Successful reservations divided by eligible attempts|The number of servers still powered on|Healthy machines can return incorrect results. Define eligible traffic and count the outcome the user actually needs.|35|study-sli-and-slo/1
Recover, communicate and learn|Incident response restores the service and informs the people affected. Recovery time is how long restoration takes. Recovery point describes how far back usable data goes. A post-incident review records contributing conditions and follow-up owners.|At 10:15 a bad change damages data. A verified copy exists from 10:00. Restoring it takes 20 minutes. Reconcile the 15 minutes of changes before reopening writes and publish an impact update.|Which measure describes the potentially missing 15 minutes?|The recovery point gap|The time spent performing the restore|Track both measures separately. Include detection, verification and communication in the full service recovery timeline.|36|architect/ops
Set performance and cost limits|Capacity is a sustainable service rate under stated conditions. Peak demand can exceed an average. Headroom is spare capacity. Unit cost compares spending with a useful outcome such as a completed order.|A shop needs 120 requests per second. Each instance handles 50. Three instances meet demand, but losing one leaves 100. Four leave 150 after failure. At ₹600 each plus ₹900 fixed, the monthly example is ₹3,300.|Does a fourth instance fix a database limited to 80 reads per second with one read per request?|No, the database is still the limiting part|Yes, app capacity is now 200 requests per second|Calculate each dependency’s limit. Measure the actual workload, then compare the cost of reducing reads with increasing database capacity.|38|architect/ops
Defend an independent production design|An architecture decision record captures a constraint, alternatives, a choice and its consequences. A design review tests assumptions using evidence. Optional AI features require their own quality, privacy and cost checks.|Design a booking system, a messaging service and a media library. For each, diagram a normal request, a denied request and a failure. Write a measurable acceptance test. Change one constraint and defend a revised design. If adding a help assistant, test answers against current approved sources.|What evidence would justify saying a design is ready to implement?|A reviewed decision record, tested failure cases and unresolved risks with owners|A diagram containing every available technology|The checklist can find omissions. Only independent review, implementation and measured outcomes can establish whether a design meets its goals. The AI reference topics are optional.|37|architect/review
`.trim().split('\n').map(line=>line.split('|'))

const tasks=`
Write one search term, the instruction that uses it and two possible results. Change the term. Which part stays the same?
Draw two devices. Mark where the saved list lives and which device can close without losing the list.
Label the parts of https://library.example/books?q=river#results. Cross out the part the browser keeps to itself.
Draw one arrow for the request and one for the reply. Label both. Add what the reader sees when there is no reply.
Sketch search before typing, while waiting, after a match and when nothing matches. Give each state a useful next action.
Use Tab and Enter to reach a lesson. Repeat at 200% zoom. Record any missing focus indicator or unreachable control.
Compare a search draft and a confirmed reservation. Predict what survives a refresh and what appears on another device.
Pick your own project. Name one user, a task, a visible success condition and one feature to leave out of version one.
Draw a timeline for a click during a long calculation. Mark when the next screen update can happen and where work could yield.
Show two screens with the same loan count. Change one loan and label how the other screen learns of the change.
Compare a page that arrives with its title already present to one that fetches the title later. Predict the result on a slow connection.
List the fields a reader submits. Cross out any field the server must decide, such as the official due date.
Write one sample request, a success response and a rejection. Add an optional response field and explain how old clients behave.
Draw Reader, Copy and Loan. Give each an identifier. Connect one reader to two loans and prevent two active loans for one copy.
Make an access table for a guest, the owner and a different reader. Choose a response for each request to view a private loan.
Trace a phone number from a reminder form to storage and deletion. Identify one copy you can eliminate.
Choose a one-time lookup and a live update in your project. Describe how a reconnect fills any gap.
Mark which store decides availability. Set a freshness limit for the search page and test what happens when that limit expires.
Act out two readers claiming the final copy. Write the sequence that lets both win, then add one guarded change and show the loser’s reply.
Divide a 900 ms limit into two attempts, a wait and time for the reply. Check the sum and decide when a retry would be unsafe.
Draw a worker stopping just after sending a receipt. Name the identifier a retry can reuse and how duplicate sends are detected.
Mark one owner for each fact on your diagram. Explain one benefit and one new failure that a separate service would introduce.
Trace an accepted payment followed by failed fulfillment. Specify who owns the refund, how the customer sees progress and what happens if reversal fails.
Edit the same record offline on two devices. Reconnect in reverse order and describe a rule that preserves the user’s work.
Write a small change request, a reviewer’s question, a passing check and a reason to stop the release.
For one feature, propose a rule test, a database test and a complete user journey. State the expected outcome of each.
Draw the public entry point and private data store. Explain how a replacement instance starts without relying on files from the old instance.
Plan a field rename. Show when old and new versions can run together, how to check copied records and when the old field can be removed.
Out of 10,000 eligible searches, 25 fail. Calculate success and compare with 99.9%. Explain why a healthy server alone is insufficient.
Write a five-line incident record covering impact, detection, immediate action, verified recovery and a follow-up owner.
Estimate cost per successful order for ₹3,000 spent on 1,500 orders. Repeat with 1,000 orders and explain the difference.
Choose a different domain. Present a plan, data model, request trace, failed request, recovery procedure, release checks and cost estimate. Ask a peer to challenge one assumption and revise your decision.
`.trim().split('\n')
const passed=read('pathChecks',{})
const url=i=>'#/learn/'+(i+1)
const byModule=m=>chapters.findIndex(row=>row[7]&&row[7].split(',').includes(String(m)))
const titles=i=>stages[Math.floor(i/8)]
const link=(i,title)=>'<a href="'+url(i)+'">'+esc(title)+'</a>'
const topics=row=>row[7]?row[7].split(',').map(m=>modules[m]):[]
const referenceOrder=chapters.flatMap(r=>topics(r).flatMap(m=>m.items))
function reference(l,dir){return referenceOrder[referenceOrder.indexOf(l)+dir]}
function index(){
 const next=chapters.findIndex((_,i)=>!passed[i])
 const count=chapters.filter((_,i)=>passed[i]).length
 return `<section class="heroA"><div><small>FULL STACK / FROM THE BEGINNING</small><h1>From your first click to a running service</h1><p>How does a library know the last book is available? Follow a reader’s request from the screen to the saved record. Then design a service of your own. No programming experience required.</p>
 <div class="controlsA"><a class="goA" href="${url(next<0?31:next)}">${next===0?'Start with lesson 01':next<0?'Review the final project':'Continue · '+pad(next+1)} →</a><a href="#/plan">My plan ↗</a><a href="#/architect/">Visual labs ↗</a><a href="${esc(lastRoute)}">Resume reference ↗</a></div></div><div class="heroSketch">${['monitor','server','database'].map((t,i)=>'<svg aria-hidden="true" viewBox="-85 -75 170 155">'+block('',t,['mint','gold','purple'][i],'a',false)+'</svg>').join('')}</div></section>
 <div class="lineA"><h2>Four stages · 32 lessons</h2><span>${count} / 32 decisions solved</span></div><div class="chapterGrid courseGrid">${stages.map((s,k)=>'<section><small>STAGE '+(k+1)+'</small><h2>'+s+'</h2>'+chapters.slice(k*8,k*8+8).map(([t],j)=>link(k*8+j,(passed[k*8+j]?'✓ ':'')+pad(k*8+j+1)+' · '+t)).join('')+'</section>').join('')}</div>
 <details><summary>Browse all 252 reference lessons</summary><div class="moreA">${chapters.flatMap(topics).map(m=>'<h2>'+esc(m.name)+'</h2>'+m.items.map(l=>'<a href="'+href(l,0)+'">'+esc(l.name)+'</a>').join('')).join('')}</div></details>`
}
function render(id){
 guidedPractice.dispose()
 const main=$('main')
 main.className='architect curriculum'
 if(!/^(?:[1-9]|[12]\d|3[0-2])$/.test(id)){
  main.innerHTML=index()
  document.title='Roadmap · Full Stack Architecture'
  return
 }
 const i=+id-1,r=chapters[i],[title,basic,caseText,prompt,correct,distractor,reason,,lab]=r
 document.title=title+' · Full Stack Architecture'
 const choices=Math.random()<0.5?[distractor,correct]:[correct,distractor]
 const deeper=topics(r)
 main.innerHTML=`<div class="lineA"><a href="#/roadmap">← Roadmap</a><a href="#/plan">My plan</a><span>${titles(i)} · ${pad(i+1)} of 32</span></div>
 <div class="lessonA"><section><small>${i?'BUILD ON LESSON '+pad(i):'START HERE · NO PREREQUISITES'}</small><h1>${esc(title)}</h1>
 ${plan.intro(i,basic)}<p>${esc(basic)}</p><div class="noteA"><small>WORKED EXAMPLE</small><p>${esc(caseText)}</p></div>
 <div class="traceLesson"></div><h2>Try it yourself</h2><p>${esc(tasks[i])}</p>
 <div class="controlsA"><a class="goA" href="#/${lab}">Open related lab ↗</a><a href="#/architect/plan">Use it in my project</a>${workshop.related(i)}</div>
 ${deeper.length?'<details><summary>Go deeper · '+deeper.map(m=>esc(m.name)).join(' / ')+'</summary><div class="moreA">'+deeper.map(m=>'<h2>'+esc(m.name)+'</h2>'+m.items.map(l=>'<a href="'+href(l,0)+'">'+esc(l.name)+' ↗</a>').join('')).join('')+'</div></details>':''}
 <details><summary>What should I be able to explain?</summary><p>${esc(reason)}</p></details></section>
 <section><small>CHECK YOUR UNDERSTANDING</small><h2>${esc(prompt)}</h2>${choices.map((v,k)=>'<button data-reason="'+k+'">'+esc(v)+'</button>').join('')}
 <p id="pathFeedback" role="status">${passed[i]?'✓ Previously solved. '+esc(reason):'Choose one answer to see the reasoning.'}</p>
 <div class="lineA">${i?link(i-1,'← Previous'):''}${i<31?link(i+1,'Next lesson →'):'<a href="#/architect/review">Review my design →</a>'}</div>
 <small>${i<31?'NEXT · '+esc(chapters[i+1][0]):'INDEPENDENT PRACTICE'}</small></section></div>`
 guidedPractice.mount(i)
 main.querySelectorAll('[data-reason]').forEach((b,k)=>b.onclick=()=>{
  const ok=choices[k]===correct
  if(ok){passed[i]=true;save('pathChecks',passed)}
  main.querySelectorAll('[data-reason]').forEach(x=>x.classList.remove('answerYes','answerNo'))
  b.classList.add(ok?'answerYes':'answerNo')
  $('#pathFeedback').textContent=(ok?'✓ Correct. ':'Try again. ')+reason
 })
}
return {passed,render,tasks,chapters,orderedModules:chapters.flatMap(topics),byModule,url,titles,reference,referenceOrder,search:[['roadmap','Roadmap · 32 guided lessons']].concat(chapters.map((r,i)=>['learn/'+(i+1),r[0]]))}
})()
const guidedPractice=(()=>{
const traces=`Search for a book|You type “River”. This text is data.|A program follows instructions to find titles containing River.|The screen displays the matches, or an empty list if none match.
Save on one device|A phone shows one bookmarked book.|The server stores its ID under your account and confirms the save.|A laptop signed in to that account reads the same ID.
Open a link|Start with https://library.example/books?q=river#results|The browser contacts library.example and requests /books?q=river over HTTPS.|The browser uses #results locally to find a section in the returned page.
Read the network log|Open Developer Tools and select Network. Reload this site and select the document request.|In Headers find the method, status and content type. A typical fresh document uses GET and returns 200 with text/html.|In Response look for the HTML. Compare it with a script response. A cached request may show 304 and reuse a stored body.
Search with no results|The search box waits for a term.|Submit “ZZZ”. Show a busy state and keep the term visible.|Zero matches. Offer Clear search so the reader can try again.
Move keyboard focus|Press Tab to reach the dialog trigger.|Enter opens the dialog and moves focus inside.|Escape closes the dialog. Focus should return to the trigger.
Refresh a browser|A draft exists only in the open page. A reservation has a server confirmation.|Reload. The browser discards the in-memory draft.|Reopen the account. The server still holds the reservation.
Scope a first release|A visitor needs to reserve one available copy.|Agree that success means one confirmed reservation number.|Leave reminders for later. Test two visitors requesting the last copy.
Observe the main thread|A calculation starts at 0 ms and runs for 120 ms.|A tap arrives at 20 ms. Its handler waits at least 100 ms.|When calculation finishes, the handler can run. Split long work to reduce waiting.
Update two screens|Two devices display version 7, with one available copy.|The first device reserves it. The server commits version 8.|The second refreshes. Replace version 7 with version 8 and disable Reserve.
Load a page|The browser parses a document containing a book title.|The title can appear before the script that controls Reserve has loaded.|Attach the handler and enable Reserve. Test a tap on a slow connection.
Choose trusted values|A reader submits copy 42 and a proposed due date.|The service checks the session and looks up the loan policy.|The server computes the actual date. Save only approved fields.
Evolve a response|An older screen reads {"id":42,"available":true}.|A release adds an optional shelf field. The older screen ignores it.|Removing available would break that screen. Run the old reader against the new response.
Link records|Reader R1 and copy C7 have permanent identifiers.|Create loan L8 referencing R1 and C7. Leave its return date empty.|A second open loan for C7 fails the unique active-loan constraint.
Check ownership|A signed-in reader requests loan L8.|The server loads L8 and compares its owner to the authenticated reader.|A different reader gets a denial. The response omits loan details.
Delete personal data|An account supplies email for reminders.|Closing the account stops new reminders and removes the address from active queues.|Expire retained copies under the retention plan. Test that restoring a backup does not revive reminders.
Choose asynchronous work|A reservation must be confirmed while the reader waits.|Store an event with the confirmed reservation. A worker sends the reminder later.|If mail fails, retry the reminder without creating a new reservation.
Observe replica lag|The primary holds version 8 while a replica still holds 7.|The reader who just wrote needs at least 8. Route that read to the primary.|After replay reaches 8 the replica can serve that version.
Resolve a deadlock|Transaction A holds copy 1. B holds copy 2.|A waits for 2 and B waits for 1. Neither can advance.|The database aborts one transaction. Retry its entire operation with a limit and lock copies in a consistent order.
Spend a deadline|The caller allows 500 ms. One attempt uses 150 ms.|Backoff uses another 100 ms. Only 250 ms remain.|Reserve 50 ms for the response. A second attempt has at most 200 ms.
Redeliver a job|A worker receives job J9 and records its effect.|The worker stops before acknowledging delivery. J9 returns to the queue.|The next worker sees the recorded ID, skips the effect and acknowledges J9.
Split a service|Reservations and reminders share a release cycle.|Measure contention. Reminder bursts slow interactive requests.|Move mail to a separately scaled worker. Keep the reservation invariant in one transaction.
Undo a failed workflow|A hold succeeds. A payment attempt times out.|Check the provider using the same operation key. Timeout alone does not prove failure.|On confirmed failure release the hold. On confirmed payment finalize the order once.
Go offline|Submit a reservation with key K8 and lose the connection.|The device shows Pending. The server may already have committed.|Reconnect and reconcile K8. Show the one confirmed result or a conflict.
Review a change|Open a task with the requirement that two simultaneous bookings produce one winner.|A pull request includes the change and a reproducible race test.|Review the result on that revision. Release gradually with an explicit rollback condition.
Investigate a flaky check|The same revision fails once and then passes without a change.|Record the random seed and timing. Reproduce the order dependence with a controlled clock.|Isolate shared fixtures and repeat the original failing order before relying on the test.
Isolate a service|A web process and a worker run with different service identities.|Only the worker needs permission to send mail. Remove it from the web role.|Test an allowed worker send and a denied web send in staging.
Migrate without downtime|Add a nullable new field. Keep old readers working and write both formats.|Backfill older rows in batches. Compare counts and values before switching reads.|Roll back reads if they disagree. Retire the old field only after old readers and rollback needs are gone.
Measure failures|In a window of 1,000 valid attempts, 12 fail.|988 succeed. Success is 98.8% against a 99% objective.|The allowance is 10 failures. Investigate the two beyond budget and pause risky releases.
Control an incident|Reports show bookings failing after release. Assign a lead and record the first impact time.|Halt rollout and restore a compatible revision. Give customers a time for the next update.|Confirm writes and reads with a synthetic booking. Record impact, owner and a dated prevention task.
Size a service|A test instance sustains 80 requests per second at the target delay.|At 200 requests per second, three instances meet the rate with all healthy.|Use four to tolerate losing one under this simple model. Measure the database limit before committing.
Defend a new design|Choose an equipment lending service. Require one active loan per item even if two people submit together.|Produce a diagram, a trace, a race test, measured load results and a rollback record.|Ask a reviewer to introduce an unexpected failure. Record what changed and repeat the test.`.split('\n').map(row=>row.split('|'))
const labs='study-cpu-instructions study-ram-and-storage - tracing - study-keyboard-focus study-file-systems - study-event-loop study-replication study-javascript-engine - - study-constraints - - queues study-replication transactions retries jobs study-backpressure study-saga-compensation idempotency ci study-database-testing study-load-balancing study-migrations study-percentiles study-incident-response study-capacity-planning -'.split(' ')
let active
function dispose(){clearInterval(active);active=null}
function mount(i){
 dispose()
 const root=$('.traceLesson')
 const [name,...frames]=traces[i]
 root.innerHTML='<h3>'+esc(name)+'</h3><div class="traceTrack" aria-hidden="true"><span></span></div><p role="status"></p><div class="controlsA"><button>Back</button><button>Play</button><button>Next</button>'+simulations.button(labs[i])+'</div>'
 const [back,play,next]=root.querySelectorAll('button')
 let k=0
 function show(n){
  k=n
  back.disabled=k===0;next.disabled=k===frames.length-1
  if(next.disabled)dispose()
  play.textContent=active?'Pause':next.disabled?'Replay':'Play'
  root.querySelector('span').style.left=(50*k)+'%'
  root.querySelector('[role=status]').textContent=(k+1)+' / 3 · '+frames[k]
 }
 back.onclick=()=>{dispose();show(k-1)}
 next.onclick=()=>{dispose();show(k+1)}
 play.onclick=()=>{
  if(active){dispose();show(k);return}
  if(next.disabled)show(0)
  active=setInterval(()=>show(k+1),5200)
  play.textContent='Pause'
 }
 root.querySelector('[data-sim]')?.addEventListener('click',()=>{dispose();show(k)})
 show(0)
 if(i===31)evidence(root)
}
const prompts=[
 ['User and scope','Who needs the loan, what counts as success and what is out of scope?'],
 ['System and data','Link a diagram and schema. Explain who can read or change each loan.'],
 ['Request trace','Record a sanitized method, path, status, request ID and data change. Compare a denied request.'],
 ['Two simultaneous claims','Give the initial state, observed responses and final row count. Explain why a retry is safe.'],
 ['Load and cost','Record test duration, request rate, p95 latency, error fraction, hardware and cost assumption. Identify the first bottleneck.'],
 ['Release and recovery','Record versions, rollback trigger, older reader test, recovery time and restored data check.'],
 ['Peer review','Record reviewer feedback, the failure they introduced, your change and the second test result.']
]
function evidence(root){
 const form=document.createElement('div')
 form.className='evidence'
 const choices=[['Equipment lending','portfolio','capstone'],['ShopNest checkout','shopProof','shopnest'],['Courier tracking','deliveryProof','delivery']]
 const drafts=choices.map(([,key])=>read(key,{}))
 let selected=0
 form.innerHTML='<h2>Independent project record</h2><label>Project <select>'+choices.map(([name])=>'<option>'+name+'</option>').join('')+'</select></label><a target="_blank" rel="noopener">Open this assignment and tests ↗</a><p>Build and test your own service in a test environment. Record actual measurements here. Keep secrets and personal data out. Drafts stay in this browser when local saving is enabled. Export a copy for peer review.</p>'+prompts.map(([name,hint],i)=>'<label>'+name+'<small>'+hint+'</small><textarea maxlength="8000" rows="3"></textarea></label>').join('')+'<p role="status"></p><button>Export project record</button>'
 root.after(form)
 const boxes=[...form.querySelectorAll('textarea')]
 const update=()=>{
  const n=boxes.filter(el=>el.value.trim()).length
  form.querySelector('p[role]').textContent=n+' of 7 sections drafted · Evidence requires human review.'
 }
 const menu=form.querySelector('select')
 const labels=form.querySelectorAll('label small')
 const sections=()=>selected===2?prompts.map((row,j)=>j===3?['Out-of-order updates','Show a late position, duplicate, detour and completion. Record which position survives a restart.']:row):prompts
 menu.onchange=()=>{
  selected=menu.selectedIndex
  form.querySelector('a').href='https://github.com/StratagemVX/Full-Stack-Architecture-/tree/main/'+choices[selected][2]
  boxes.forEach((box,i)=>{
   box.value=drafts[selected][i]||''
   labels[i].textContent=sections()[i][1]
   labels[i].previousSibling.textContent=sections()[i][0]
  })
  update()
 }
 boxes.forEach((box,i)=>{box.oninput=()=>{drafts[selected][i]=box.value;save(choices[selected][1],drafts[selected]);update()}})
 menu.onchange()
 form.querySelector('button').onclick=()=>{
  const url=URL.createObjectURL(new Blob(['# '+choices[selected][0]+' — design review\n\n'+boxes.map((box,i)=>'## '+sections()[i][0]+'\n\n'+(box.value.trim()||'Evidence pending')).join('\n\n')],{type:'text/markdown'}))
  const a=document.createElement('a');a.href=url;a.download=choices[selected][2]+'-review.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
}
return {mount,dispose,traces,labs}
})()
