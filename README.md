# Full Stack Architecture

[Open the course](https://full-stack-architecture.vercel.app) · [Explore projects](https://full-stack-architecture.vercel.app/#/projects) · [Try a lab](https://full-stack-architecture.vercel.app/#/studio) · [Practice](https://full-stack-architecture.vercel.app/#/practice)

Follow a browser click through a frontend, a gateway, application services and storage. Pause an animated diagram to inspect one transfer, then see how a failed operation changes the response.

**32 guided lessons · 30 architecture levels · 20 guided builds · 39 modules · 252 lessons · 37 project walkthroughs · 525 project steps**

Maintained by **@the.suryaputraa**. This repository contains the browser application, course content, interactive exercises, local assets and tests. Open the [live course](https://full-stack-architecture.vercel.app) to play the animations.

## Level 2 · Build and maintain a project

[Choose a project](https://full-stack-architecture.vercel.app/#/workspace) · [Follow an order](https://full-stack-architecture.vercel.app/#/workspace/demo0) · [Implement delivery updates](https://full-stack-architecture.vercel.app/#/workspace/task1)

Choose **Explore app** for a working example, **Independent brief** for a missing handler or **Start from zero** for the same assignment with no source files. Each of the 37 projects gives you a 20-stage guide. The walkthrough shows the larger product. The code exercise implements one operation from it.

| Stages | Practice | What to keep |
|---|---|---|
| 01–04 · Define | Describe the user, compare two outcomes, draw the boundary and identify records | Acceptance test and data constraints |
| 05–08 · Build | Design the card, create a request, check the simulated role and implement the write | Working client and handler |
| 09–12 · Verify | Test a boundary, follow both responses, compare concurrent writes and diagnose a failure | Original input, observed state and a regression case |
| 13–16 · Ship | Check the revision, review a diff and run the exported server | Check report, reviewed source and release notes |
| 17–20 · Maintain | Monitor, restore data, evolve the contract and explain a change | Project notes and an independent demonstration |

### First independent run

1. Open **Level 2** in the workspace. Choose a stage for its action and evidence prompt. Notes count written responses only. Download them before switching devices.
2. Select **Create missing files** to get the expected paths. Implement the signatures in **How to build and run an app**. Set your seed and reset data. Search across files, switch tabs, rename helpers and edit fictional settings. Renaming a listed helper also updates `dependencies.json`.
3. Run the app. Inspect the request timeline and compare a write with a refusal. Save a **Data checkpoint** before changing records. Use the practice terminal to save source snapshots separately. Arrow keys revisit commands. Type `help` for the supported commands.
4. Use **API lab** for local, editable exercises in paging, versions, GraphQL selection, WebSocket sequence gaps, webhook retries, idempotency, competing writes, rate limits and cache invalidation. Play or step through the states. Inspect the OpenAPI contract for the exported service.
5. Open **Release checks** and add two distinct tests. This runs the test suite, additional cases, client contracts, the card rendering path and a basic markup check. The cases vary locally and are inspectable. The coverage count measures represented HTTP statuses. For source coverage follow `OPERATE.md`. Check keyboard use and screen readers manually.
6. Select **Reveal a change request** after the first release. This adds five cases to the release checks and the ZIP suite. Preserve existing behavior, add your own regression test and rerun. The report includes a source digest when available, self-reported notes and case output. Review it before sharing. Automated checks cannot verify authorship or judge design decisions.
7. Export the ZIP. Read `OPERATE.md` before running anything. Use `node git-lab.mjs` for real commits, a local remote, conflicting changes and a merge in disposable repositories. Follow the separate steps for issues, pull requests, Actions and releases on a practice repository you control. The course does not connect your GitHub account. The workflow example stays inactive until you review and install it.

The editor and browser scenarios store work locally. Source, snapshots, notes, data and configuration travel in project exports. Use fake inputs. No workspace runs a public production database or a general shell. The exported app uses a loopback HTTP server, a persistent SQLite file and simulated roles. Optional Redis, GraphQL and WebSocket exercises require the local services or packages listed in the operating guide.



## Level 3 · Production engineering

[Open the track](https://full-stack-architecture.vercel.app/#/industry) · [Local operating guide](examples/bookshop/OPERATE.md) · [Prepare a capstone](https://full-stack-architecture.vercel.app/#/industry/portfolio)

Start in **Engineering labs → Production engineering**. The track includes 40 practice checkpoints. They measure exercise completion. For a first project, build a working service in App workspace before starting the release exercises.

| Exercise | What to try | Evidence |
|---|---|---|
| [Cloud release](https://full-stack-architecture.vercel.app/#/industry/release) | Compare service names, size a replica pool, rehearse a canary or blue-green rollout and restore the working route. | Cost estimate, capacity gate, compatibility check and sample failure count |
| [Service health](https://full-stack-architecture.vercel.app/#/industry/health) | Change the SLO and failure count. Decide whether to pause optional releases. | Remaining error budget and a monitoring query |
| [On call](https://full-stack-architecture.vercel.app/#/industry/incident) | Change load, inspect the trace, compare a repair at two workloads and record a report. | 15 deterministic cases with local drafts. Scan, retry and response compatibility link to the live classroom API. |
| [Distributed systems](https://full-stack-architecture.vercel.app/#/industry/systems) | Decide who owns a stock write, how events are consumed and what happens during partitions. | Nine decisions with interview prompts |
| [Security](https://full-stack-architecture.vercel.app/#/industry/security) | Review access controls, input handling, credentials, dependency changes and privacy incidents. | Eight decisions with follow-up tests |
| [Team workflow](https://full-stack-architecture.vercel.app/#/industry/team) | Take a bug from issue triage through Git review and handover. | Five decisions and private notes |
| [Capstone](https://full-stack-architecture.vercel.app/#/industry/portfolio) | Pass an assignment with a custom test, complete one checkpoint in each preceding area and write seven evidence sections. | Revision-bound local test evidence, self-review, a downloadable packet and a separate response file |

**Rehearsal and deployment.** The provider selector, service metrics and incidents run locally using teaching models. No cloud resources are created. The [container lab](examples/bookshop/OPERATE.md) includes Docker, Terraform and local Kubernetes exercises. The [hosted preview exercise](https://full-stack-architecture.vercel.app/#/studio/desk/deploy) uses a learner-owned Vercel preview and real requests. Review usage costs first.

**Review loop.** Share the exported packet privately with a willing peer. On the capstone page they can open **Review a packet**, inspect the seven answers and download feedback for the learner to import. The packet omits source files. Arrange a separate demonstration. Feedback must match the reviewed answers and revision. The digest detects a mismatch, and does not authenticate the reviewer. Technical judgment, authorship, independent beginner sessions and device testing require people. The coach uses local rules. It gives priority to missed decisions and checks the current assignment against the last passing file snapshot.

Run `node tests/industry.cjs` for the incident, release, budget and review data checks. Browser tests cover the Level 3 screens and assignment handoff. Progress sync includes completion flags. Private exercise notes, code and review answers stay out of the sync packet.

## Interactive experiments and app development

[Browse app labs](https://full-stack-architecture.vercel.app/#/workspace) · [Try the CPU](https://full-stack-architecture.vercel.app/#/trace/study-cpu-instructions/1) · [Compare database transactions](https://full-stack-architecture.vercel.app/#/trace/transactions/1) · [Review all 252 experiments](docs/EXPERIMENTS.csv)

Open **Change input & inspect** from any reference. Predict what a change will do, run one case, then select the other case. Pause playback, move the timeline or select a step to see the current variable and JavaScript rule. Each model isolates one decision. Time estimates and example resources are illustrative. The lesson link returns to the step you left.

| Start here | Try this | Check the result |
|---|---|---|
| [E-commerce](https://full-stack-architecture.vercel.app/#/workspace/demo0) | From a fresh database, order three units, then ten. | The first order reduces stock from eight to five. The conflict leaves five. |
| [Delivery](https://full-stack-architecture.vercel.app/#/workspace/demo1) | Send sequence 21 followed by 17. | The map keeps 21 as its last update. |
| [Ticket booking](https://full-stack-architecture.vercel.app/#/workspace/demo14) | Request six seats when nine are free. | The per-request limit of four still applies. |
| [Independent warehouse assignment](https://full-stack-architecture.vercel.app/#/workspace/task19) | Implement the stock rule with an empty handler. | Removing three four-unit cases from 28 leaves 16. Check an oversized order too. |

Every project has a working demo and a separate assignment with a stub handler. Use **New empty project** to design a different service. Create files yourself or initialize the eight required paths. Select **How to build and run an app** for the function signatures. Use Ctrl+Space for suggestions.

- Edit `client.js`, `card.html` and `style.css` for the browser side. The card uses a restricted HTML preview and a single `{{result}}` placeholder.
- Implement `handle(req, db, env)` in `api.js`. Requests carry method, path, body and a simulated role. Successful 2xx responses commit a JSON document. All other responses preserve the previous data. The practice API tester sends a JSON envelope to this handler.
- Keep fictional settings in `config.json`. Start the database from `seed.json`. Reset data to apply a changed seed. Files, database and local history are saved per workspace in this browser when saving is available.
- List local helper paths in `dependencies.json`. The bundled helpers run before both scripts. The practice terminal supports a limited command set and ten local Git-style snapshots. Type `help` for commands. No external shell or package registry is connected.
- Use `tests.json` for up to twelve additional checks. Each test starts with a fresh copy of its seed. Add one boundary test of your own and explain the outcome to a reviewer. Service checks alone cannot establish independent authorship.
- Export **project.json** to move a workspace. A runnable ZIP contains source, compiled entry points, tests, the project snapshot and optional Git fast-import history. Review every file before executing it, especially after importing another person's work.

### Run an exported app locally

Extract the ZIP and use Node.js 24 in its directory.

```sh
node --test test.mjs database.test.mjs
node server.mjs
```

Open [the local app](http://127.0.0.1:3142/). The server accepts JSON at `POST /rpc` and persists records in SQLite. The `store`, `events` and `receipts` tables link writes to revisions and retry keys. Inspect `/v1/state`, `/v2/state` and `/v1/events?sort=desc&limit=2`. See `openapi.json` for the API description. The initial document comes from the seed. The saved browser state stays in project.json for reimport. Test one write, restart the server, then confirm the next request sees the saved record. These teaching projects use simulated access control, a JSON business record with a relational journal and local-only hosting. Keep real credentials and personal data out of projects and exports.

To import an exported history into an empty Git repository, run `git fast-import < history.fi` followed by `git switch course` in a compatible shell. History contains only explicit snapshots, with a local learner identity.



## New to full-stack development?

[Start from Zero](https://full-stack-architecture.vercel.app/#/plan) · [Starting check](https://full-stack-architecture.vercel.app/#/plan/level) · [Notebook](https://full-stack-architecture.vercel.app/#/plan/saved) · [Module exams](https://full-stack-architecture.vercel.app/#/plan/exams)

**My plan** breaks the 32 lessons into eight flexible weeks with four lessons, a practical lab and review time each week. The optional six-question check suggests a starting lesson. You can always start with lesson 01. The Course button opens the plan from any page.

- Use **Notes & terms** inside a reference to see prerequisites, look up vocabulary, bookmark the reference or write a note.
- Missed checks return immediately. After successful reviews the interval grows from one to three, seven, fourteen and thirty days. Reviewing early leaves the due date intact. Reminders appear in the notebook when you open it.
- A module counts as mastered after you complete all its references, correct outstanding misses and score 5/5 on its latest exam. Each attempt combines two transfer questions, a scenario with two correct choices, a calculation and an ordering task. Drag steps or use their arrow buttons. This is a practice indicator.
- Private notes, recent steps, review times and placement stay local. Bookmarks, exam results and selected milestones can travel with a progress export or folder sync.


[Begin with data and instructions](https://full-stack-architecture.vercel.app/#/learn/1) · [Read the curriculum audit](docs/CURRICULUM-AUDIT.md) · [Browse the lesson inventory](docs/CURRICULUM.csv)

Follow a library reservation from the reader’s screen to a saved loan. Each of four stages has eight lessons. Make a prediction, check the explanation and complete the independent task. The course remembers solved decisions in this browser when storage is enabled. Follow **Go deeper** for related reference material. Use **Architect** for simulations and **Build** for optional implementation practice.

## Project Studio

[Open the Bookshop example on Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FStratagemVX%2FFull-Stack-Architecture-%2Ftree%2Fmain%2Fexamples%2Fbookshop) · [Inspect the source](examples/bookshop/)

The Vercel setup flow offers to copy this example into your own account. Review costs and access before creating anything. Your local drafts stay in this browser.

[Start a project](https://full-stack-architecture.vercel.app/#/studio/desk/project) · [Deploy](https://full-stack-architecture.vercel.app/#/studio/desk/deploy) · [Debug](https://full-stack-architecture.vercel.app/#/studio/desk/diagnose) · [Review](https://full-stack-architecture.vercel.app/#/studio/desk/review) · [Sync progress](https://full-stack-architecture.vercel.app/#/studio/desk/sync) · [First-visit study](https://full-stack-architecture.vercel.app/#/studio/desk/study)

Find **Project Studio** in Engineering labs. For a first visit, start with the roadmap and follow the library example through a successful request. Project Studio is a later exercise that assumes basic JavaScript.

1. Choose Bookshop, Courier or Tickets. Run the starter, identify which request breaks the contract, repair the quantity check and rerun the boundary tests. Verify the exact customer message as well as the HTTP status and total. Courier charges per pair of parcels and Tickets waives the fee for groups of three or more. Editing a file invalidates that version’s verification. Customize the card, stylesheet, display function, service and JSON catalog. A browser worker runs the two functions. The preview limits markup and styles. The project uses a read-only catalog and never charges a card.
2. Download the ZIP, inspect all files and extract it. With Node 24, run `node --test test.mjs`, then `node server.mjs`. Open [the local service](http://127.0.0.1:3138/) and inspect POST /api/quote. Keep private data out of all drafts. Only deploy code you understand and own.
3. Use an isolated practice project on your own hosting account to preview two releases. Check any usage charges first. Record request IDs, the successful total and the over-limit status. The receipt checker runs locally. Optional live verification checks your own public Vercel origin using the latest exported template. It sends sample quantities and fresh challenges from the production course without credentials and checks the release, response, amount and distinct request IDs. Offline receipts do not earn live verification. A pasted response cannot prove who deployed the app. Demonstrate the working preview and recovery to a reviewer.
4. Reproduce a slow parcel lookup, a repeated order after a lost response, and an incompatible response change. Compare request IDs, measured operations and the SQLite plan or client output. Change one factor, verify the result and replay the baseline. Each classroom request starts with fresh fixtures.
5. In Project review, inspect the suggested practice plan, fill in the seven evidence sections shared with roadmap lesson 32 and download the review packet. Local rules highlight possible gaps. Ask a peer to test a new case and record their observations. No automated score certifies competence.

### Learner profiles and offline study

[Profiles, sync and offline lessons](https://full-stack-architecture.vercel.app/#/studio/desk/sync) · [Glossary](https://full-stack-architecture.vercel.app/#/plan/terms)

Keep learning as a guest or choose **Create profile** for a separate local workspace with encrypted transfers. Save the generated recovery code in a password manager before continuing. The code is a bearer secret held in this tab’s session. Local browser data remains readable on that device. Use your own browser profile. Select **Return to guest** before leaving a shared computer.

On another device, select **Open existing profile**, provide the same code, then connect the folder or import your encrypted progress file. Recovery requires both the code and a backup. The code identifies a profile without contacting a central account server. Keep separate copies of project exports and notes. Guest exports remain readable and older progress files still work in guest mode.

Use **Save lessons offline** while connected to install the public course pages and assets in a compatible browser. Reopen the root URL for local practice. Live requests, hosted previews and external links need a connection. The browser may evict its offline copy. Choose **Remove offline files** to unregister the worker and delete cached files. The worker ignores APIs, uploads, URLs with query parameters and non-course assets.

### Moving between devices

Choose **Course → Progress → Sync progress** or open the sync page. Use a new, private folder already synchronized by your own cloud drive. Connect it on both computers in a desktop browser with directory access. Each browser writes a separate readable progress file. Sync runs on connection, on demand and every 20 seconds while the course is open. Use **Sync now** before closing, allow your drive to finish, then sync on the other device. Reload to refresh incoming achievements. Browser permissions and file access are requested again on the next visit.

For other browsers, download the progress JSON, transfer it privately and merge it on the receiving device. The operation combines achievements, bookmarks and exam results. The latest timestamp wins for each bookmark and exam. A tie keeps a removal or the lower score. Keep device clocks accurate. It excludes project code, private notes, position, theme and inventory. Turn off syncing and disconnect every device before deleting shared files. Clearing browser storage alone leaves external copies untouched.

### Independent learner sessions

Invite a willing first-time learner to open the [session guide](https://full-stack-architecture.vercel.app/#/studio/desk/study) in a fresh profile. Let them work unprompted. The participant can record task outcomes, approximate elapsed time, their input method and notes, then choose whether to share the downloaded report. The site has no automatic submission. Use the [field protocol](docs/OPERATIONS.md#learner-and-accessibility-field-check) to distinguish an observed blocker from a suggested design change. Automated test fixtures are excluded from learner results.

## Run the workshop

[Requests](https://full-stack-architecture.vercel.app/#/studio/workshop/requests) · [SQL](https://full-stack-architecture.vercel.app/#/studio/workshop/sql) · [Access](https://full-stack-architecture.vercel.app/#/studio/workshop/access) · [Incidents](https://full-stack-architecture.vercel.app/#/studio/workshop/incidents) · [Code review](https://full-stack-architecture.vercel.app/#/studio/workshop/review) · [Release](https://full-stack-architecture.vercel.app/#/studio/workshop/release) · [My next steps](https://full-stack-architecture.vercel.app/#/studio/workshop/next)

Run the same frontend and classroom HTTP handler locally from the repository root. Use Node.js 24.2 or newer with built-in SQLite. These exercises need no packages, credentials or external services.

```sh
node tests/check.cjs
node serve.mjs
```

Open [the local workshop](http://127.0.0.1:3133/#/studio/workshop/requests). Open the Network tab in browser developer tools. Use **Send request** and select the lab request.

1. Start with product 42. Inspect the HTTP method, status, request ID, handler duration and returned JSON. Reserve two units and then four. Each request receives the same initial three copies. The first write commits within its database and the second request rolls back in a fresh database.
2. Edit the response template. Compare `{{name}} · {{stock}}` on a lookup with `{{name}} · {{remaining}}` on an order. Templates interpolate fields as text. To change actual frontend behavior edit [workshop.js](dist/workshop.js), reload and rerun the checks.
3. In [the API handler](api/lab.mjs), add a new field for out-of-stock items. Write a failing assertion in [the HTTP tests](tests/live.mjs) for product 91 before implementing it. Restart the server, rerun the tests and expose the field in the frontend.
4. Run the SQL examples. Compare the primary key lookup and an inventory filter. The parser accepts a small SELECT grammar over fictional products and sales, reconstructs allowed operations and binds numbers. Each valid statement runs against real SQLite. The results include the database query plan.
5. Use the access lab to verify six permission decisions. Reader choice simulates identity. This classroom endpoint has no accounts. Never use personal or private data. Payments, deployments and incidents are simulated. The Monitor lab measures real classroom requests.
6. Open **My next steps** to revisit missed checks. A successful retry removes that check. Export your independent design record from chapter 32. Workshop completion and saved results remain on this device.

### Four independent practice labs

Start with the guided course if you have never written a function. These optional labs are for applying what you learned. Use fictional inputs only.

| Lab | What to do | How to tell it worked |
| --- | --- | --- |
| [Code lab](https://full-stack-architecture.vercel.app/#/studio/workshop/editor) | Run the starter. Compare expected and received values. Repair checkout pricing, loan permissions, out-of-order delivery positions and the 95th percentile. | Pass every case in each challenge, then change the JSON example and inspect the HTML and CSS preview. Download your JavaScript before switching devices. |
| [Inventory](https://full-stack-architecture.vercel.app/#/studio/workshop/inventory) | Reserve two units of product 42. Run the failed transfer, then read the entire table. | Stock stays at 1 for item 42 and 2 for item 73. The earlier update in the failed batch was rolled back too. |
| [Monitor](https://full-stack-architecture.vercel.app/#/studio/workshop/monitor) | Collect three successful lookups and one missing item. Expand each measurement. | Identify the request ID and handler duration. Explain why a 404 alone cannot diagnose a slow server. |
| [Privacy](https://full-stack-architecture.vercel.app/#/studio/workshop/privacy) | Make five decisions about access, logging, rendering, permissions and credentials. | Explain the reason for each control, then repeat it with a different project. |

The JavaScript runner uses a disposable browser worker inside a sandboxed frame. The example and public checks run together with a two-second time limit. Your function should give the same output for the same input. The preview accepts a limited set of elements and classes. Treat the runner as a learning aid and execute only small examples you understand. Passing public tests is a practice milestone. Ask a reviewer to test an unfamiliar input and read the implementation.

The inventory API reconstructs a temporary SQLite table from the submitted numeric rows for each batch. It accepts a limited set of reads and writes with bound values. The browser remembers committed rows when saving is enabled. Separate tabs can overwrite each other's saved copies. For a shared server process with a database on disk, run [the local checkout](shopnest/README.md).

### Practice a real release on your own copy

Use an isolated copy of the repository. Record the starting commit and create a branch. Change one field, test both an older and a newer client and open a pull request. Have a reviewer examine the actual diff. Run the service tests and the full Chrome checks before promotion. A static file server alone cannot run the live API.

Use the hosting project’s preview URL to check the first lesson, a successful lookup, an unknown product and a rejected order. Record the preview commit, status codes and request IDs. Promote that same revision only after review. If an old client no longer renders, restore the previous compatible deployment, repeat the checks and record recovery time. This is independent practice. The on-screen release simulator does not operate a hosting account.

| Independent brief | Automated evidence | Further work for review |
|---|---|---|
| [ShopNest](shopnest/) | Pricing, stock protection and conflicting orders | Add purchase history and permission tests |
| [Equipment lending](capstone/) | Exclusive loans, receipt replay and local timing | Demonstrate a migration and recovery |
| [Courier tracking](delivery/) | Duplicate updates, out-of-order delivery and handoff | Implement durable storage and a live map view |


## How to work through the course

Open [Learn](https://full-stack-architecture.vercel.app/) to start with CPU instructions. Use **Roadmap** for the guided sequence. Returning to the root starts at the beginning. Follow a specific link to reopen a particular step or use the explicit resume link. Saved work stays in the current browser profile.

| Area | What to try | Evidence |
|---|---|---|
| 32 guided chapters | Step through the example and explain what changes. Use the related lab for practice. | Save a diagram or trace after each stage. |
| 216 study topics | Predict a result, explain it and apply the rule to a new case. | The last question distinguishes unaided first attempts from review. |
| 36 system diagrams | Follow each leg and answer the final case. On narrow displays inspect the two active endpoints or expand the map. | New completion requires all steps and a correct answer. Previous progress is retained. |
| 63 linked simulations and 164 additional worked examples with manual controls | Change an input and compare the snapshots. For example, [threads](https://full-stack-architecture.vercel.app/#/study-threads/1) can race or use a lock. | Explain why the states diverge. Related topics share a model where they teach the same mechanism. |
| 37 project challenges | Reconstruct the workflow, predict a number and repair a failure. | A saved challenge pass requires all three tasks. Earlier challenges remain available for a fresh attempt. |
| [Checkout](https://full-stack-architecture.vercel.app/#/projects/1) and [delivery](https://full-stack-architecture.vercel.app/#/projects/2) | Try two buyers, a lost reply and an older GPS sample. | Check the stock, payment total, map position and arrival time. These are deterministic simulations. |
| [Independent assignment](capstone/README.md) | Run real local HTTP and SQLite tests. Replace the sample service with your own. | Export the [final review record](https://full-stack-architecture.vercel.app/#/learn/32) with measured results, rollback evidence and reviewer feedback. |

The architecture score measures checklist coverage. Automated tests exercise the interface and examples. Neither can certify professional competence. A reviewer should change a requirement and inspect the learner’s implementation and evidence.

See the [original animation audit](docs/ANIMATION-AUDIT.md) for the baseline. The [browser regression suite](tests/motion.cjs) checks states, transfer direction, labels, collisions, controls, simulation inputs, project challenge outcomes and selected layout limits. Run it with `CHROME_BIN=/path/to/google-chrome node tests/check.cjs`. Run the two local service suites with `node --test shopnest/test.mjs capstone/test.mjs` on Node 24.2 or later.

## Design a system without writing code

[Start the learning path](https://full-stack-architecture.vercel.app/#/architect/) · [Plan a project](https://full-stack-architecture.vercel.app/#/architect/plan) · [Open the canvas](https://full-stack-architecture.vercel.app/#/architect/canvas)

1. Follow 30 decisions from opening a file to restoring a system after an outage. Each animation has a step slider, playback speed, component selection, a trade-off and a recovery question.
2. Use **Plan** to define a real user, a measurable goal and a first release. Select any of 37 walkthroughs as an example. Keep three drafts in this browser.
3. Under **Canvas**, add Browser, Service and Database. Select Browser, click Connect and select Service. Connect Service to Database in the same way. Run Simulate to trace a round trip. Drag nodes or select one and use the arrow keys. Click an edge label to remove it.
4. In **Data & API**, model a relationship and test a sample owner request, then switch to a guest. Compare successful and denied requests. This is a controlled, single-resource simulation.
5. In **Operations**, try 1,200 users at six requests per minute, three instances and 50 requests per second per instance. Lose one instance and observe the 20 requests/s shortfall. Capacity and cost assumptions are independent of canvas icons. These are estimates, not measured production results.
6. In **Review**, save design.json to reopen the project later. Export the planning documents, OpenAPI draft, and Mermaid diagrams or print to PDF. Use fictional data. Local browser preferences control persistence.

Use [Compare](https://full-stack-architecture.vercel.app/#/architect/compare) to switch between paired constraints across 16 technology decisions. Every project has a 20-checkpoint guide under Plan. The outage drill keeps capacity reduced until a replacement is verified.

The 15-part checklist measures structural coverage. It checks a client-to-store path, selected status and recovery exercises, budget and capacity, and minimum text length. It cannot assess the truth of written claims or certify production readiness. Have a peer review the assumptions and test an implementation.

## Start with a blank file

[Start ShopNest](https://full-stack-architecture.vercel.app/#/build/1) · [Choose a level](https://full-stack-architecture.vercel.app/#/build) · [Download the local shop](https://full-stack-architecture.vercel.app/shopnest.zip)

| Levels | What you do | How to check it |
|---|---|---|
| 00–02 | Write a file, resolve a practice address and navigate a terminal | List the new file in the right folder |
| 03–09 | Add markup and styling, compute totals, stage a change and model typed UI updates | Calculate more than one price and leave one file uncommitted |
| 10–14 | Validate orders, send JSON, query products, check ownership and connect a receipt | Compare the stored price with the amount shown to the customer |
| 15–19 | Write boundary tests, rehearse a release, plan access and calculate capacity | Check a second product and reproduce a failed checkout |

Use **Check my work** to record a pass. Reset restores the starting text for one exercise. A pass records that you solved the exercise at least once. The browser uses restricted teaching models, including a small expression parser, a read-only SQL subset and simulated Git commands. It never executes arbitrary submitted code or changes a remote repository. Each exercise has independent fixtures so you can retry freely.

For real HTTP requests and SQLite writes, use [shopnest](shopnest/README.md) with Node.js 24.2 or newer. From the repository root run `node --test shopnest/test.mjs`, then `node shopnest/server.mjs`. Open [the practice checkout](http://127.0.0.1:3000). It uses fictional inventory and has no payments. The downloadable ZIP contains the same four reference files. After editing those files rebuild it with `zip -j dist/shopnest.zip shopnest/README.md shopnest/index.html shopnest/server.mjs shopnest/test.mjs` from the repository root after removing the previous archive.

## Table of contents

| For learners | For developers | For reviewers |
|---|---|---|
| [Visual tour](#visual-tour) | [Technology stack](#technology-stack) | [Project overview](#project-overview) |
| [First session](#a-first-session) | [System architecture](#system-architecture) | [Feature verification](#feature-verification) |
| [Learning map](#learning-map) | [Animation engine](#animation-engine) | [Simulated API](#simulated-api) |
| [Project directory](#project-directory) | [Source files](#source-files) | [Tests and results](#tests-and-results) |
| [Practice and controls](#practice-and-controls) | [Run locally](#run-locally) | [Five-minute demo](#five-minute-demo) |
| [Troubleshooting](#troubleshooting) | [Deployment](#deployment) | [Contributing](#contributing) |

## Project overview

**Why does a checkout page still show “Processing” after a payment is authorized?** A screen can hide several independent operations. The course lets you follow each one, inspect the data it carries and replay the point where a different outcome becomes possible.

The application runs in a browser. It uses interactive diagrams to teach frontend development, API design, backend processing, data storage, testing and operations. Ordinary lessons use teaching models. The live workshop sends real requests to an isolated classroom API with a temporary SQLite database.

| Learning objective | How to explore it |
|---|---|
| Trace a request | Follow the packet from the browser to a service and back. Match each hop to the explanation. |
| Understand state | Compare a cache miss, a successful database read and a missing record. |
| Diagnose a failure | Replay a failed purchase and identify which component prevented a second sale. |
| Evaluate a design | Change the access path in the database lab, then explain the cost of maintaining an index. |
| Practice independently | Assemble a project path, attempt its challenge and review the feedback. |

## Visual tour

### 1. Follow a request through the stack

[![Lesson showing a browser, gateway, backend and cache with a cache miss for book 42](docs/screenshots/request.jpg)](https://full-stack-architecture.vercel.app/#/request-journey/4)

A reader asks for book 42. The gateway routes the request to the backend, which checks the cache. A **MISS** means the cache has no usable copy. Select **Next** to see where the service looks before deciding whether the book exists.

### 2. Choose an application

[![Project blueprints with cards for shopping, food delivery, ride booking, chat and other projects](docs/screenshots/projects.jpg)](https://full-stack-architecture.vercel.app/#/projects)

Each card identifies a problem and shows how many steps the walkthrough takes. Start with e-commerce for transactions, food delivery for live updates or chat for message delivery. The [project directory](#project-directory) links to all 25.

### 3. Trace payment authorization

[![Checkout service requesting payment authorization for order O81 at step 9 of 18](docs/screenshots/checkout.jpg)](https://full-stack-architecture.vercel.app/#/projects/1/9)

Look at the amount in the request. The customer sees ₹2,499 and the payment service receives 249,900 paise. Authorization reserves spending capacity. Advance to capture and confirmation to see why the order still says **Processing** at this point.

### 4. Investigate a competing purchase

[![Checkout conflict path returning HTTP 409 from inventory through checkout and gateway to the browser](docs/screenshots/failure.jpg)](https://full-stack-architecture.vercel.app/#/projects/1/15)

Replay the alternative outcome where a second buyer loses the race for the last item. Follow the response back to the browser. The next step explains how to refresh availability and prevent a charge for stock that could not be reserved.

### 5. Track a courier

[![Tracking worker forwarding a courier position through dispatch and the gateway to the browser](docs/screenshots/delivery.jpg)](https://full-stack-architecture.vercel.app/#/projects/2/14)

A position update travels from the tracking worker to the client. At a constant 12 km/h, the remaining 1.2 km takes **1.2 ÷ 12 × 60 = 6 minutes**. Compare the normal update with the delayed-location scenario to see why a timestamp matters.

### 6. Compare database access paths

[![Book lookup lab with the B-tree index option selected for one million records](docs/screenshots/database.jpg)](https://full-stack-architecture.vercel.app/#/studio/database)

Choose **Use B-tree index** to reproduce this screen. The model reads a root, an internal page, a leaf and a data page. Compare those four reads with a scan and a cached answer. The numbers are illustrative. A real index also uses space and adds work to writes.

## A first session

1. Open [Request journey](https://full-stack-architecture.vercel.app/#/request-journey/1). Follow the moving packet and compare the outgoing request with the return path.
2. Try [Click to render](https://full-stack-architecture.vercel.app/#/studio/fetch). Identify the point where the browser has data but still needs to update the screen.
3. Open [E-commerce](https://full-stack-architecture.vercel.app/#/projects/1). Select **Play walkthrough** or move one step at a time. Use **Inspect** to read the sample data. Click a component to see its role.
4. Jump to the conflict step. Predict what the second buyer should see when two customers try to buy the last pair of headphones.
5. Choose [Build it yourself](https://full-stack-architecture.vercel.app/#/projects/1/challenge) to assemble a path and test a design choice.

### Worked example — the last item in stock

The catalogue shows one unit of H42 for ₹2,499. The cart holds a SKU and quantity. The service must check availability again because another buyer may have submitted an order since the page loaded.

```mermaid
sequenceDiagram
    participant UI as Browser
    participant API as Checkout service
    participant DB as Inventory
    participant Pay as Payments
    UI->>API: Submit H42, quantity 1, key buy-81
    API->>DB: Reserve one unit if available
    alt Reservation succeeds
        DB-->>API: Order O81 pending
        API->>Pay: Authorize 249900 paise
        Pay-->>API: Authorized
        API->>Pay: Capture for O81
        Pay-->>API: Paid
        API->>DB: Confirm order
        API-->>UI: 201 Created
    else Last unit already reserved
        DB-->>API: No matching row
        API-->>UI: 409 Conflict
    end
```

The diagram simplifies the path. In the animation, inspect the gateway, the receipt worker and the UI update separately. The conditional stock update addresses contention. The operation key identifies a retry of the same checkout. These solve different problems.

## Learning map

Each link opens the first lesson in its module. The catalog below uses the original module numbers. The Learn tab groups these modules by prerequisite.

<details>
<summary>All 39 modules and lesson counts</summary>

| # | Module | Lessons |
|---:|---|---:|
| 1 | [Foundations](https://full-stack-architecture.vercel.app/#/request-journey/1) | 3 |
| 2 | [Computer basics](https://full-stack-architecture.vercel.app/#/study-cpu-instructions/1) | 8 |
| 3 | [Internet basics](https://full-stack-architecture.vercel.app/#/study-internet-routing/1) | 8 |
| 4 | [Frontend](https://full-stack-architecture.vercel.app/#/render/1) | 3 |
| 5 | [Layout and accessibility](https://full-stack-architecture.vercel.app/#/study-semantic-html/1) | 8 |
| 6 | [JavaScript runtime](https://full-stack-architecture.vercel.app/#/study-javascript-engine/1) | 8 |
| 7 | [Browser storage](https://full-stack-architecture.vercel.app/#/study-cookies/1) | 8 |
| 8 | [React engineering](https://full-stack-architecture.vercel.app/#/study-props/1) | 8 |
| 9 | [Rendering strategies](https://full-stack-architecture.vercel.app/#/study-csr/1) | 8 |
| 10 | [Browser & network](https://full-stack-architecture.vercel.app/#/dns/1) | 3 |
| 11 | [Backend](https://full-stack-architecture.vercel.app/#/routing/1) | 3 |
| 12 | [Server runtime](https://full-stack-architecture.vercel.app/#/study-node-js-runtime/1) | 8 |
| 13 | [API contracts](https://full-stack-architecture.vercel.app/#/rest/1) | 3 |
| 14 | [API formats](https://full-stack-architecture.vercel.app/#/study-soap/1) | 8 |
| 15 | [API design](https://full-stack-architecture.vercel.app/#/study-crud/1) | 8 |
| 16 | [Databases](https://full-stack-architecture.vercel.app/#/sql/1) | 3 |
| 17 | [Relational design](https://full-stack-architecture.vercel.app/#/study-primary-keys/1) | 8 |
| 18 | [Storage engines](https://full-stack-architecture.vercel.app/#/study-postgresql/1) | 8 |
| 19 | [Distributed data](https://full-stack-architecture.vercel.app/#/study-acid-properties/1) | 8 |
| 20 | [Data delivery](https://full-stack-architecture.vercel.app/#/pagination/1) | 3 |
| 21 | [Auth & security](https://full-stack-architecture.vercel.app/#/auth/1) | 3 |
| 22 | [Identity](https://full-stack-architecture.vercel.app/#/study-registration/1) | 8 |
| 23 | [Application safety](https://full-stack-architecture.vercel.app/#/study-cors/1) | 8 |
| 24 | [Reliability](https://full-stack-architecture.vercel.app/#/limits/1) | 3 |
| 25 | [Background work](https://full-stack-architecture.vercel.app/#/jobs/1) | 3 |
| 26 | [Testing](https://full-stack-architecture.vercel.app/#/unit/1) | 3 |
| 27 | [Test engineering](https://full-stack-architecture.vercel.app/#/study-jest-unit-tests/1) | 8 |
| 28 | [Quality labs](https://full-stack-architecture.vercel.app/#/study-load-testing-with-k6/1) | 8 |
| 29 | [Developer workflow](https://full-stack-architecture.vercel.app/#/study-linux-paths/1) | 8 |
| 30 | [Deployment](https://full-stack-architecture.vercel.app/#/ci/1) | 3 |
| 31 | [Containers](https://full-stack-architecture.vercel.app/#/study-docker-images/1) | 8 |
| 32 | [Cloud platforms](https://full-stack-architecture.vercel.app/#/study-aws-fundamentals/1) | 8 |
| 33 | [Release engineering](https://full-stack-architecture.vercel.app/#/study-infrastructure-as-code/1) | 8 |
| 34 | [Architecture patterns](https://full-stack-architecture.vercel.app/#/study-monolith/1) | 8 |
| 35 | [Distributed workflows](https://full-stack-architecture.vercel.app/#/study-event-driven-design/1) | 8 |
| 36 | [Observability](https://full-stack-architecture.vercel.app/#/study-application-logs/1) | 8 |
| 37 | [Reliability and cost](https://full-stack-architecture.vercel.app/#/study-throughput/1) | 8 |
| 38 | [AI applications](https://full-stack-architecture.vercel.app/#/study-tokens-and-context/1) | 8 |
| 39 | [Performance design](https://full-stack-architecture.vercel.app/#/study-critical-rendering-path/1) | 8 |
</details>

## Project directory

Every walkthrough combines an example user action, a request trace, a response, a failure and recovery case, a test and a release check. Use the timeline to revisit any step.

| Project | Design problem | Steps |
|---|---|---:|
| [E-commerce](https://full-stack-architecture.vercel.app/#/projects/1) | Reserve stock before confirming a purchase | 18 |
| [Food delivery](https://full-stack-architecture.vercel.app/#/projects/2) | Update the delivery estimate after pickup | 19 |
| [Ride booking](https://full-stack-architecture.vercel.app/#/projects/3) | Assign the nearest available driver | 15 |
| [Chat](https://full-stack-architecture.vercel.app/#/projects/4) | Deliver messages after reconnect | 14 |
| [Social feed](https://full-stack-architecture.vercel.app/#/projects/5) | Order posts using a stable cursor | 14 |
| [Video streaming](https://full-stack-architecture.vercel.app/#/projects/6) | Switch bitrate as bandwidth changes | 15 |
| [Learning platform](https://full-stack-architecture.vercel.app/#/projects/7) | Resume a lesson on another device | 14 |
| [Bank simulator](https://full-stack-architecture.vercel.app/#/projects/8) | Commit a debit and credit atomically | 14 |
| [Hospital portal](https://full-stack-architecture.vercel.app/#/projects/9) | Check permission before showing a record | 14 |
| [Git hosting](https://full-stack-architecture.vercel.app/#/projects/10) | Run checks on a proposed commit | 15 |
| [Cloud drive](https://full-stack-architecture.vercel.app/#/projects/11) | Resume a multipart file upload | 15 |
| [AI assistant](https://full-stack-architecture.vercel.app/#/projects/12) | Stream an answer with supporting sources | 15 |
| [Smart campus](https://full-stack-architecture.vercel.app/#/projects/13) | Enrol a student in an open course | 14 |
| [URL shortener](https://full-stack-architecture.vercel.app/#/projects/14) | Resolve a short key to its destination | 14 |
| [Ticket booking](https://full-stack-architecture.vercel.app/#/projects/15) | Expire an unpaid seat hold | 15 |
| [News publishing](https://full-stack-architecture.vercel.app/#/projects/16) | Publish a corrected article | 14 |
| [Weather dashboard](https://full-stack-architecture.vercel.app/#/projects/17) | Show the latest reading with a timestamp | 14 |
| [Document editor](https://full-stack-architecture.vercel.app/#/projects/18) | Merge edits from two participants | 15 |
| [Music streaming](https://full-stack-architecture.vercel.app/#/projects/19) | Resume playback from a saved position | 15 |
| [Warehouse](https://full-stack-architecture.vercel.app/#/projects/20) | Apply a barcode scan once | 14 |
| [Appointment planner](https://full-stack-architecture.vercel.app/#/projects/21) | Reserve an appointment across time zones | 14 |
| [Expense tracker](https://full-stack-architecture.vercel.app/#/projects/22) | Confirm a parsed receipt before saving | 14 |
| [Image gallery](https://full-stack-architecture.vercel.app/#/projects/23) | Generate thumbnails in the background | 15 |
| [Notifications](https://full-stack-architecture.vercel.app/#/projects/24) | Deliver an alert to each subscriber | 15 |
| [Search engine](https://full-stack-architecture.vercel.app/#/projects/25) | Rank results for a typed query | 14 |
| [Digital wallet](https://full-stack-architecture.vercel.app/#/projects/26) | Move credits between accounts | 13 |
| [Hotel booking](https://full-stack-architecture.vercel.app/#/projects/27) | Reserve a room for two nights | 13 |
| [Job portal](https://full-stack-architecture.vercel.app/#/projects/28) | Submit an application once | 13 |
| [Email delivery](https://full-stack-architecture.vercel.app/#/projects/29) | Deliver a message in the background | 13 |
| [Online examination](https://full-stack-architecture.vercel.app/#/projects/30) | Submit answers before a deadline | 13 |
| [SaaS workspace](https://full-stack-architecture.vercel.app/#/projects/31) | Invite a member to one organization | 13 |
| [Multiplayer room](https://full-stack-architecture.vercel.app/#/projects/32) | Synchronize a shared puzzle | 13 |
| [IoT dashboard](https://full-stack-architecture.vercel.app/#/projects/33) | Collect a temperature sample | 13 |
| [Logistics](https://full-stack-architecture.vercel.app/#/projects/34) | Record a parcel handoff | 13 |
| [Marketplace](https://full-stack-architecture.vercel.app/#/projects/35) | Release seller earnings once | 13 |
| [Support desk](https://full-stack-architecture.vercel.app/#/projects/36) | Assign an open support ticket | 13 |
| [Analytics](https://full-stack-architecture.vercel.app/#/projects/37) | Count unique visits per hour | 13 |

## Practice and controls

| Area | Activity |
|---|---|
| [Database lab](https://full-stack-architecture.vercel.app/#/studio/database) | Compare a scan of one million records with an index and a cache hit. |
| [Code lab](https://full-stack-architecture.vercel.app/#/studio/code) | Change sample inputs and step through the calculation. |
| [Terminal](https://full-stack-architecture.vercel.app/#/studio/terminal) | Practice supported commands in a simulator. |
| [Debugging](https://full-stack-architecture.vercel.app/#/studio/debug) | Inspect symptoms and choose a fix. |
| [Scale lab](https://full-stack-architecture.vercel.app/#/studio/scale) | Examine how load changes the design. |
| [Interview](https://full-stack-architecture.vercel.app/#/interview) | Check understanding with assessment questions. |
| [Cheatsheets](https://full-stack-architecture.vercel.app/#/cheatsheets) | Review concepts between exercises. |

Use **Ctrl/⌘ + K** to search, arrow keys to step through a scene, **R** to replay, **Space** to pause or resume the animation and **Esc** to leave an expanded view. Shortcuts depend on focus. On narrow screens, open the menu for the step list and scroll below the diagram for the explanation.

## Run locally

Use Git and Node.js 24.2 or later. SQLite is included with Node. No package install, API key or separate database server is required.

```sh
git clone https://github.com/StratagemVX/Full-Stack-Architecture-.git full-stack-architecture
cd full-stack-architecture
node serve.mjs
```

Open [localhost](http://127.0.0.1:3133/) and stop the server with Ctrl+C.

## Technology stack

| Technology | Where it is used | Why it fits |
|---|---|---|
| HTML5 | Page structure, native dialogs, controls and navigation | Provides the document structure and built-in interaction patterns. |
| CSS | Responsive layouts, themes, transitions and focus states | Adapts the same lesson to desktop and mobile screens. |
| Vanilla JavaScript (ES6+) | Routing, scenario data, state, quizzes and playback | Runs directly in the browser without a framework or bundler. |
| SVG | Isometric components, connectors, labels and moving packets | Keeps the 2.5D diagrams sharp at different sizes and makes individual nodes selectable. |
| `requestAnimationFrame` | Playback loop in [stage.js](dist/stage.js) | Updates packet position in sync with browser rendering. |
| Web Storage (`localStorage`) | Theme, progress, quiz results and last lesson | Supports returning learners without an account or remote database. |
| Lucide and JetBrains Mono | Interface icons and locally hosted type | Keeps controls recognizable and code examples aligned. |
| Node.js | [Integrity tests](tests/check.cjs) with built-in modules | Validates course data without installing a test framework. |
| Python 3 | Optional local HTTP server | Serves the static files during development. |
| Git, GitHub and Vercel | Version history, documentation, web hosting and classroom functions | Keeps the published course separate from tests and documentation assets. |

## System architecture

```mermaid
flowchart TD
    Host["Vercel static files"] --> UI["Browser interface"]
    UI --> Router["Hash router"]
    Router --> Lessons["Lessons and models"]
    Router --> Projects["Project walkthroughs"]
    Router --> Labs["Practice labs"]
    Lessons --> Scene["SVG scene and timeline"]
    Projects --> Scene
    Labs --> Scene
    Labs --> Workshop["Live classroom requests"]
    Workshop --> API["Node HTTP handler"]
    API --> SQLite["Per-request SQLite database"]
    Scene --> Guide["Packet trace and guide"]
    UI <--> Progress["Browser local storage"]
```

The checkout sequence earlier in this guide describes the **system being taught**. This diagram describes the **software running the lesson**. A visitor can play the entire checkout scenario without creating a real order.

### Routes

| URL fragment | Meaning |
|---|---|
| `#/request-journey/4` | Open step four of the request lesson. |
| `#/projects/1/9` | Inspect payment authorization in the first project. |
| `#/projects/1/challenge` | Reconstruct the selected workflow, predict an outcome and choose a recovery. |
| `#/studio/database` | Compare the three book lookup strategies. |
| `#/interview` | Open the assessment view. |

The browser keeps the fragment after `#` on the client. A direct link loads the same HTML entry point, then [app.js](dist/app.js) selects the requested view.

## Animation engine

[stage.js](dist/stage.js) draws SVG objects and moves packets along their connecting paths. The raised faces and shadows give the scene depth without a 3D rendering engine.

1. **Describe the transfer.** The route `c>g g>a a<g g<c` sends a request from the browser to the gateway, then to the application. A response returns along the same chain.
2. **Build the scene.** The renderer places the actors, creates connectors and measures each path with `getTotalLength()`.
3. **Schedule the motion.** Each transfer receives a start time and duration. Parallel transfers share a start time. The next group waits for the longest transfer in the current group.
4. **Move the packet.** Each frame converts elapsed time into a fraction of the path. The renderer calls `getPointAtLength()` and moves the SVG token to that coordinate.
5. **Update the explanation.** The active hop highlights in the guide. The destination briefly changes appearance when a packet arrives.

| Symbol | Visual | Meaning |
|---|---|---|
| `>` | Orange dot | Request |
| `<` | Green dot | Response |
| `~` | Purple envelope | Event |
| `!` | Red cross | Error |

**Worked timing example.** A 200-unit SVG path takes `max(570, 200 × 4.2) = 840 ms`. At 420 ms after departure, the token is halfway along the path. This duration controls readability. It does not measure real network latency.

## Simulated API

The [checkout story](dist/journeys.js) contains the following example exchange. These values are fixtures for the inspector. There is no live ordering endpoint on this site.

**Request** · `POST /api/orders`

```json
{
  "sku": "H42",
  "qty": 1,
  "key": "buy-81"
}
```

**Successful response** · `201 Created`

```json
{
  "order": "O81",
  "total": 2499,
  "state": "paid"
}
```

The service looks up the catalogue price instead of trusting a client-supplied amount. In the alternative `409 Conflict` path, the final unit is unavailable. Compare [reservation](https://full-stack-architecture.vercel.app/#/projects/1/8) with [the conflict](https://full-stack-architecture.vercel.app/#/projects/1/15) to see why checkout needs both a stock check and a retry key.

## Source files

The browser loads classic scripts in the order specified in the HTML. Hash navigation selects a lesson or project without a server round trip. Each step supplies named actors, a route and example data. The renderer turns each transfer into timed motion on an SVG scene. The guide highlights the active transfer.

| File | Responsibility |
|---|---|
| [index.html](dist/index.html) | Entry point, dialogs, footer and script order |
| [site.css](dist/site.css) | Responsive panels, theme, diagram and controls |
| [course.js](dist/course.js) · [atlas.js](dist/atlas.js) | Course definitions, module ordering and lesson data |
| [models.js](dist/models.js) | Lesson scenario generation |
| [stage.js](dist/stage.js) | Scene geometry, SVG components, packet movement and timing |
| [journeys.js](dist/journeys.js) | Project stories, per-step actors, inspector data and playback |
| [studio.js](dist/studio.js) | Labs, assessments, project catalogue and builder |
| [build.js](dist/build.js) · [build.css](dist/build.css) | ShopNest path, practice checks and editor layout |
| [storage.js](dist/storage.js) · [app.js](dist/app.js) | Preferences, progress, navigation, search and input handling |
| [icons.js](dist/icons.js) · [stack.svg](dist/stack.svg) · [mono.woff2](dist/mono.woff2) | Icons, site mark and locally served typography |
| [tests/check.cjs](tests/check.cjs) | Dependency-free integrity check |
| [desk.js](dist/desk.js) · [Bookshop template](examples/bookshop/) | Multi-file project editor, ZIP export, cloud deployment exercise, debugging, review, progress sync and first-visit sessions |
| [independent.js](dist/independent.js) · [runner.js](dist/runner.js) | JavaScript practice, preview, transaction replay, timing samples and defensive decisions |
| [workshop.js](dist/workshop.js) · [workshop.css](dist/workshop.css) | Live request editor, SQL results, incident drills and personalized revision |
| [lab.mjs](api/lab.mjs) · [serve.mjs](serve.mjs) | Classroom API and local server |
| [vercel.json](vercel.json) | Deployment settings |

### Simulation boundaries and saved data

The live API handles requests against fictional data. Payment events, identity selection, terminal exercises and release actions are teaching models. They do not contact a bank, run a shell or provision infrastructure. Use fictional data. Timings illustrate execution order and should not be used as performance benchmarks.

App workspace files, project databases, local history, project source drafts, studio milestones, code drafts, coding challenge passes, committed practice inventory, workshop progress, missed checks, project evidence drafts, ShopNest drafts and passes, preferences, the last lesson, completed lessons, practice answers, scores and solved challenges use browser local storage with the `stack-` prefix. Different domains and browser profiles have separate progress. Clearing site data erases local progress. If storage is disabled, the app can run without persisting changes.

### Privacy and limitations

- Use fictional inputs. The simulated terminal supports selected exercises and cannot administer a machine.
- There is no hosted password reset. Save your recovery code and progress backup separately. Clearing all site storage removes local records for every learner.
- The lab cost models simplify hardware, contention and network behavior. Use real measurements before choosing an architecture for production.
- The course includes reduced-motion handling. Use the step controls to review the explanation at your own pace.

## Feature verification

| Feature | Reproduce it | Expected result |
|---|---|---|
| Deep links | Open [checkout step nine](https://full-stack-architecture.vercel.app/#/projects/1/9) in a new tab. | Payment authorization opens directly. |
| Packet inspection | Select **Inspect** during a transfer. | Playback pauses and the current transfer data appears. |
| Recovery | Select **Next** from the conflict step. | The guide explains what to do after inventory runs out. |
| Database comparison | Select **Use B-tree index** in the database lab. | The illustration describes four page reads under the model assumptions. |
| Persistence | Switch themes and refresh in the same browser profile. | The selected theme returns when local storage is available. |

## Tests and results

Run the integrity check from the repository root with Node.js 24.2 or later.

```sh
node tests/check.cjs
```

The check produced this output under Node.js 24.24.0.

```text
Passed: 39 modules, 252 lessons, 37 projects, 525 steps
```

The check reads HTML assets, loads the scripts in a minimal context, checks lesson IDs, project ordering, coordinates, route endpoints and published counts. Update expected counts when intentionally expanding the course. It skips DOM rendering.

For browser QA, load a deep link directly, play and pause a walkthrough, inspect a transfer, open a challenge, switch themes and refresh. Check desktop and phone widths for obscured labels.

## Deployment

The [production site](https://full-stack-architecture.vercel.app) runs on the Vercel project `full-stack-architecture`. The release source is the `main` branch of [StratagemVX/Full-Stack-Architecture-](https://github.com/StratagemVX/Full-Stack-Architecture-). Vercel serves `dist/` and the classroom function at `/api/lab`. Screenshots and tests stay in the repository.

For a manual release with the Vercel CLI, check out `main`, run the integrity test and link the repository root to the existing **full-stack-architecture** project. Verify the selected account and project before publishing.

```sh
vercel link --project full-stack-architecture
vercel
# Review the preview before promoting the same source.
vercel --prod
```

Keep the repository root as the project root and `dist` as the output directory. Check both GET and POST for the classroom function. The hash routes need no rewrite rule. For rollback, redeploy a previously verified version of this project. Keep the site configuration and credentials outside version control.

## Five-minute demo

| Time | Demonstration | Question to answer |
|---|---|---|
| 0:00–1:00 | Step through the book request. | Why does a cache miss still allow a successful response? |
| 1:00–2:00 | Inspect payment authorization and capture. | Why is the amount represented in paise? |
| 2:00–3:00 | Replay the last-item conflict. | Which operation prevents overselling? |
| 3:00–4:00 | Trace the courier update. | How should the interface handle an old position? |
| 4:00–5:00 | Switch between a scan, an index and a cached result. | Which cost does the index add when data changes? |

## Troubleshooting

| Symptom | Check |
|---|---|
| Local server shows a directory listing | Serve `dist` using the command in [Run locally](#run-locally). |
| A link opens the first lesson | Check the lesson ID and keep the `#/` prefix. |
| Animation appears stationary | Check pause and reduced-motion settings. Try manual stepping or replay. |
| Progress is missing | Check the browser profile, site origin and storage settings. Localhost and Vercel have separate storage. |
| The integrity test fails after a content edit | Check for duplicate IDs, missing actors, invalid routes and a mismatch between the project catalogue and walkthrough order. |

## Contributing

1. Create a focused branch from `main`. Keep existing lesson IDs stable so saved links continue to work. Append new projects to preserve the one-based URLs.
2. Update related stories, failure routes, challenge answers and project metadata together. Assign coordinates to each actor.
3. Run `node tests/check.cjs`. If the course size changes, review the expected totals and update the directories in this README.
4. Verify a successful path and a failure path in a browser. Include reproduction steps and screenshots for visible changes in the pull request. Store documentation images in [docs/screenshots](docs/screenshots).
5. Keep private data, credentials and local hosting configuration out of commits.

## Rights and acknowledgements

Designed & Developed by **@the.suryaputraa**  
© 2026 Full Stack Architecture. All rights reserved.

This release includes [JetBrains Mono under the SIL Open Font License](dist/JetBrains-LICENSE.txt) and [Lucide icons under their included license terms](dist/Lucide-LICENSE.txt). Preserve these notices when distributing the corresponding assets. No additional open-source license is granted for the project-specific material.

## Playback and privacy

The animation speed selector offers 0.25×, 0.5×, 1×, 1.5× and 2× playback. This setting lasts for the current page session. Use [Privacy and use](https://full-stack-architecture.vercel.app/guide.html) to pause saved progress or clear this course’s data. Reload other open tabs when changing these settings. Local progress is specific to the browser and site origin.

With Chrome installed, run `node tests/browser.cjs` for the workshop integration test under the deployment content policies. Set `CHROME_BIN` to your browser executable if needed. Run `node tests/motion.cjs` for the four viewport checks. Both run in GitHub Actions.

The integrity suite also checks malformed storage, exercise bounds, speed selection, static links and response policy configuration. See [release and recovery procedures](docs/OPERATIONS.md) and the [component inventory](docs/COMPONENTS.csv).
