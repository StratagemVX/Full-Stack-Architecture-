# Can a beginner become an independent full-stack designer here?

**Engineering and teaching audit · 13 December 2026**  
[Production revision efb71e6](https://github.com/StratagemVX/Full-Stack-Architecture-/tree/efb71e6ccc174aa98c7d11f5f7d4cfa6535906a3) · [383-row coverage and exercise guide](ANIMATION-COVERAGE.csv) · [Reproducible browser test](../tests/motion.cjs)

**Verdict — good guided introduction, insufficient evidence of independent professional competence.** A learner can follow a request, find the relevant components and rehearse many decisions. The largest gaps appear when a learner must predict a result without hints, interpret a real failure and verify a fix on a project they have never seen. The evaluation focuses on architecture and delivery skills. Programming-language fluency is outside the intended scope.

Keep the illustrated interface, prominent Course menu, separate Roadmap and stable first lesson. Fix the learning interactions inside these screens. This document records the earlier baseline at efb71e6. Its counts and deficiencies describe that revision. The current implementation adds compact transfer cards, corrected paths and playback, new assessments, project-specific challenges and guided practice. See the [current course guide](../README.md#how-to-work-through-the-course) and [independent assignment](../capstone/README.md). The accompanying CSV is a historical inventory.

## What was tested

[Browser run and logs](https://github.com/StratagemVX/Full-Stack-Architecture-/actions/runs/49011803178) · [Live site](https://full-stack-architecture.vercel.app/) · [Application tests](../tests/check.cjs)

The audit ran the production frontend files in isolated headless Chrome profiles at **1366 × 800** and **390 × 844** CSS pixels. The test server used loopback only. Chrome rendered **3,080 states per size** with no caught rendering exceptions in the successful sweep. This count includes intermediate and repeated states. It is not a count of unique lessons. The test directly invokes the app’s renderers for long sequences, avoiding browser history throttling. An earlier navigation-only attempt was discarded because it reused stale screens.

| Surface | States per viewport | What these represent |
|---|---:|---|
| Learn | 1,662 | 216 seven-step examples and 150 steps across 36 component diagrams |
| Roadmap | 33 | Outline and 32 guided chapters |
| Projects | 562 | 525 walkthrough steps and 37 accepted challenge paths |
| Architect | 90 | Three positions for each of 30 levels |
| ShopNest | 60 | Three highlighted positions for each of 20 labs |
| Comparison, blueprint and practice | 33 | Two additional cache cases, 18 blueprint stages and 13 practice states |
| Engineering labs | 626 | 400 code states, 100 terminal answers, 100 incident states, 7 scale settings, 3 lookup states and 16 fetch states |
| Other screens | 14 | Indexes and workspaces, including planning, review, data and operations |

Of these, 1,371 used SVG boards. The test sampled 2,838 animated transfers at 5%, 50% and 95%, giving **8,514 token positions per size**. It checked geometry and visibility, and looked for movement away from a destination or close to the center of a third node. Neither geometric warning fired. Of the SVG states, 212 had no active transfer, including initial and input states. Zero transfers can be correct. CSS tests sought 1,080 animated study steps to their middle and end. The remaining 432 study steps showed definitions or comparisons without a moving example.

Reading code and sampling frames cannot prove that the animation explains the right mechanism. I also checked live production UI examples, including the CPU prediction, result and News publishing transfer inspector. The ShopNest local service test passed, including a race for the last copy where one order succeeds and one conflicts. The screenshot-sized viewports emulate layout only. Physical devices, continuous frame rate, screen-reader sessions, arbitrary user-created graphs, every possible sequence of inputs and actual learner outcomes remain unverified.

## Highest-priority findings

### 1. The mobile diagram loses its labels

At 390 px, **all 1,371 sampled SVG states** included at least one node label below 9 effective CSS pixels, including all 525 project steps. The opening e-commerce screen measured approximately 6 px for the smallest label. Some scale screens fell below 4 px. At 1366 px the same check flagged zero states. These are computed font sizes transformed by the SVG screen matrix in the default board, before expansion. The 9 px threshold is a screening heuristic, not a formal accessibility standard. No page-level horizontal overflow was detected. Fitting the page width can still leave unreadable text.

**Repair** — Render the active sender and receiver as a vertical pair on phones. Keep a readable text label, the payload and step controls in view. Collapse the wider topology into a secondary overview. Test at 320, 390, 768 and 1366 px, with zoom and long component names. Aim for at least 12 CSS px on essential labels at normal size as a product target, with no clipping. Check focus order and an equivalent text trace without animation.

### 2. All 216 study quizzes can be answered by recognition

[CPU prediction](https://full-stack-architecture.vercel.app/#/study-cpu-instructions/3) · [Timeline implementation](../dist/app.js) · [Question generation](../dist/atlas.js) · [Final question](../dist/primer.js)

- The Result marker's title contains the first answer in **216 of 216** lessons. The live CPU example exposes “12” as help before the learner answers. The alternatives are “4 KB buffer” and “Use a synchronized update”. A learner can select the only number.
- All 216 explanation questions reuse the preceding explanation verbatim as the right answer. All 216 final questions reuse the example immediately before them. Review with feedback is useful. This sequence does not test transfer to unfamiliar inputs.
- The goals list checks off objectives on reaching a step. Reference completion for these studies requires three correct answers, which is a separate signal. The other 36 reference lessons credit visits to every step. Guided chapters record one correct choice each.

**Repair** — Keep a review mode. Add a separate unseen assessment. Use “Result” as the marker title until the prediction is submitted. Show a worked 7 + 5, then test 8 + 4 with an intermediate register and plausible numeric distractors. For an event loop, have the learner order callbacks and explain what changes when a promise settles later. Display viewed, practiced and independently demonstrated as separate states. Explicitly mark assisted attempts.

### 3. Repeated motion often hides the actual mechanism

The 216 study lessons have distinct data across 13 display types. The underlying presentation is much less varied. In [visuals.js](../dist/visuals.js), steps 2, 3 and 7 use the same concealed picture. Steps 4 and 5 use the same revealed picture. Captions and questions change. There are only two picture states per seven-step topic, plus a symbol and a text comparison. The 216 examples use 27 distinct context strings and 27 verification prompts. The Threads exercise tells the learner to compare a saved file with a running program.

| Example | Current teaching gap | Demonstration that would close it |
|---|---|---|
| [CPU](https://full-stack-architecture.vercel.app/#/study-cpu-instructions/4) | The equation explains the sum. It skips how a small instruction changes the machine. | Show a register holding 7, an ADD operation using 5, and a write-back of 12. Change the operand, then step back. |
| [Threads](https://full-stack-architecture.vercel.app/#/study-threads/4) | Two final results are displayed without the sequence that loses an increment. | Both readers read 5, both compute 6, both write 6. Serialize the steps. The second reader now reads 6 and writes 7. |
| [CSS Grid](https://full-stack-architecture.vercel.app/#/study-css-grid/4) | The arithmetic is correct. The diagram stacks offset bars instead of showing adjacent columns. Steps 2, 3, 4, 5 and 7 require internal vertical scrolling at both tested sizes. | Render an actual 320 px grid with two 10 px gaps and three 100 px columns. Resize to 350 px and show 110 px per column. |
| [Keyboard focus](https://full-stack-architecture.vercel.app/#/study-keyboard-focus/4) | Labels describe focus movement without providing a dialog to operate in the example. | Open, navigate and dismiss a real practice dialog. Return focus to its trigger and explain failure. |
| [Event loop](https://full-stack-architecture.vercel.app/#/study-event-loop/4) | A list supplies one execution order. | Animate the call stack and separate queues. Make the promise settle after the timer in a second round. |
| [Transactions](https://full-stack-architecture.vercel.app/#/transactions/1) | A single request path leaves two buyers and the point of contention implicit. | Show two timelines sharing one stock record. Display the guarded write, affected rows, committed order and losing reply. |
| [Queues](https://full-stack-architecture.vercel.app/#/queues/1) | One moving symbol stands in for a batch of six. | Show six IDs moving through pending, in flight and acknowledged. Interrupt one worker and replay a duplicate safely. |
| [Retries](https://full-stack-architecture.vercel.app/#/retries/3) | The backoff step has no moving token or visible countdown. | Spend 150 ms waiting, 100 ms backing off and 80 ms on the successful retry. Leave 170 ms visible from the 500 ms budget. |
| [Replication](https://full-stack-architecture.vercel.app/#/study-replication/4) | Versions 8 and 7 are presented together. | Delay replication, route a read to each copy, apply the update, repeat the read. |
| [Load testing](https://full-stack-architecture.vercel.app/#/study-load-testing-with-k6/4) | Three identical load bars show the input only. | Keep the input steady, vary the service rate and inspect latency, errors and queue depth against a release threshold. |

### 4. Project variety is stronger in the writing than in the simulation

[Project definitions](../dist/journeys.js) · [Challenge validator](../dist/studio.js)

There are 68 distinct exact transfer strings across 525 project steps and 29 distinct complete sequences across 37 projects. Repeating a browser request is appropriate. The problem appears where different business rules should produce different state changes. Digital wallet, Hotel booking, Job portal, Online examination, Multiplayer room, Logistics, Marketplace and Support desk share one entire route sequence. IoT dashboard and Analytics share another. The previews of 86 backend steps use “Processing…” while the interesting work happens offscreen.

- **E-commerce** has useful detail across 18 steps, including reserve, authorize, capture, confirm and receipt. [Step 15](https://full-stack-architecture.vercel.app/#/projects/1/15) describes a zero-row conditional update. The error-colored return from inventory can look like a failed database call. Show “0 rows” as a normal database result, then show checkout choosing 409. Also branch after authorization into capture timeout, reconciliation and stock release.
- **Food delivery** has 19 steps. [Track](https://full-stack-architecture.vercel.app/#/projects/2/14) describes a map marker. The app preview is text. Add a location marker, timestamp, out-of-order update and stale-position indicator. Ask which position should be shown after an older update arrives.
- **News publishing** has a concrete semantic defect at [Verify](https://full-stack-architecture.vercel.app/#/projects/16/10). The CDN-to-Publisher fetch is encoded as `w<a`. In this renderer the left character sends and the middle character selects the transfer type. The fetch travels toward Publisher with the **response** color. Use `w>a` for that request and keep `a<w` for the reply. A direction-only test misses this.
- **Bank simulator** describes submitting twice at [Repeat submission](https://full-stack-architecture.vercel.app/#/projects/8/11). Only one submission appears. Recovery begins with a second ledger reply without animating the lookup. Show a lost response, the same request ID arriving again and a single ledger effect.
- **Multiplayer room** describes publishing the accepted move at [Apply the rule](https://full-stack-architecture.vercel.app/#/projects/32/7). Only the database exchange is visible. Add an update to the second client, a rejected stale move and a resync.

All 37 challenges accept the same four-position sequence, internally `cgat`, followed by a recovery choice. The two generic wrong answers propose ignoring the failure or retrying forever. Each project contains a meaningful written test idea. The animation does not execute those assertions. Replace the universal completion rule with domain invariants. For a wallet, show one transfer after a replay. For a hotel, show one winner for overlapping stays. For a campus portal, show one seat and one wait-list entry.

### 5. The path from guided reading to professional work breaks in several places

The separate Roadmap remains useful. Its 32 chapters explain terms, give a case and ask for a decision. The chapter itself does not animate the mechanism. The learner must follow another link. The 30 Architect levels share a three-position player. The 20 ShopNest exercises also share a three-position strip, but add editable inputs and checks. Expose the relevant animation in context and make the next activity explicit.

| Stage | Keep | Add before calling the stage complete |
|---|---|---|
| Beginner | First principles, ordinary examples, request and reply | Offer “New here? Follow the Roadmap” beside the first lesson. Introduce program, data, browser and server before a beginner must interpret CPU or network jargon. Give one continuous click-to-screen example. |
| Intermediate | Service boundaries, API contracts, data relations and permissions | Read an actual browser network trace. Match headers, JSON and status to a server log and a stored row. Diagnose a missing field, a failed validation and a denied request. |
| Advanced | Concurrency, retries, queues and compensation | Run controlled interleavings, deadlock recovery and duplicate delivery. Test reconciliation, retry deadlines, partial failure and offline conflict resolution with inputs the learner controls. |
| Professional practice | Design review, capacity estimates, operations and release vocabulary | Require a staged migration, measured load test, deployment evidence, rollback rehearsal, restored data check, incident timeline and a peer challenge to the design. |

The [migration chapter](https://full-stack-architecture.vercel.app/#/learn/28) links to a canary release exercise. Add an old reader, new writer, backfill and a safe rollback point. The [recovery chapter](https://full-stack-architecture.vercel.app/#/learn/30) needs a restore and verification exercise beyond changing capacity parameters. A scan of the teaching content found no explicit DevTools waterfall, isolation-level, flaky-test or on-call runbook lessons by those names. Related material may use other words. Evaluate the ability to perform each task.

The [design review score](../dist/architecture.js) is correctly described as checklist coverage in the interface. Several fields pass on four distinct words. A [test fixture](../tests/check.cjs) reaches 100 with the same generic phrase in multiple fields plus valid structural conditions. This confirms the score's limits. Similarly, 100 code activities use ten computations, 100 terminal activities use twenty command definitions and 50 debugging cases use ten failures. Repetition can build fluency. A new scenario is needed to assess independent reasoning.


## Playback and interaction findings

The [extended control run](https://github.com/StratagemVX/Full-Stack-Architecture-/actions/runs/49012113781) repeated the full sweep, then exercised the following controls separately. It stepped timers deterministically in disposable browser profiles. A green test means the suite executed and returned the required states. It records presentation problems as warnings so they remain measurable.

| Test | Observed | Release check |
|---|---|---|
| 216 study result boards | Pause and replay operated on CSS animations. All 216 still displayed Pause after their animations finished. The first click can therefore target a finished animation. | Use one player state for playing, paused and finished. On the last effect, show Replay. Confirm one click starts again from the first value. |
| 20 ShopNest labs | The highlighted step paused. The animated dot continued in all 20 labs. The CSS loop runs independently of the JavaScript timer. | Start the dot only during playback. Pause both the clock and the effect. Capture the position twice while paused and require zero movement. |
| 30 Architect levels | Start, advance, pause, resume and last position passed the stepped checks. The same dot carries every topic. Stopping removes the playing class, so the continuous fraction within a leg is not preserved. | Resume halfway along the current leg. Make the moving object represent a file, order, reservation, metric or deployment where appropriate. |
| 37 project players | Start and stop toggled across every project. All project steps were rendered and their transfers sampled separately. The stop action ends automatic advance. The current scene can continue looping. | Distinguish Stop auto-advance from Pause animation. Verify the final step stays readable and a replay begins at step one. |
| Request comparison | Cold, Warm and Missing switched and replayed. The separate “Play full journey” control in the first request lesson begins on the Send step and stops after Reply. Steps 8–10 remain manual. | Label it “Play successful request” or explicitly lead into Hit, Missing and Recap with a branch choice. |
| Custom canvas | A Browser → Service → Database design animated four legs and reached the round-trip result. | Add two competing routes, an unavailable dependency and a queue. Check that acknowledgements and later work remain distinct. |
| Reduced motion | Source review found CSS suppresses animation while the player can offer Play. On a study board that depends on CSS there may be no effect to play. | Use a text and step alternative, hide inapplicable controls and test with the operating system preference enabled. This mode did not receive a separate browser sweep. |

## Recommended sequence of repairs

1. **Make the diagrams trustworthy.** Fix mobile label sizing, the publishing fetch type, misleading database failure paths, the ShopNest pause loop, finished-state controls and premature answer hints. Keep all saved progress. Make the relevant warnings fail future regression checks once each issue is resolved.
2. **Teach the cause of each result.** Prioritize threads, grid sizing, event scheduling, transactions, queue acknowledgements, replication and retries. Give the learner an input, a prediction, a before-and-after state, a reversible step and a changed case. Keep static definitions where motion would add distraction.
3. **Connect the practice to the claim.** Replace the last two recognition checks with new examples. Add an independent task at the end of each stage. Separate guided completion from an assessed attempt. Let the learner reconnect to the exact step after following a lab link.
4. **Demonstrate professional work.** Develop the strongest projects first. Turn checkout and food delivery into runnable scenarios with deterministic success, conflict, timeout, duplicates and recovery. Build one unfamiliar capstone before adding more domains.

## Independent exit test

Use an equipment lending service the learner has never seen. Give a short product brief and an empty canvas. Provide a language-neutral harness or starter service if implementation syntax is outside the course. Record the help used. Do not show the worked design until the first attempt is complete.

| Milestone | Evidence expected | Failure to inject |
|---|---|---|
| Model the product | User story, loading/empty/error screens, data ownership and a request sequence | The connection disappears after submit. Explain whether the booking exists. |
| Protect the rule | Two user roles, a request contract, record relationships and a visible rejection | Two people claim the last item and a third person asks for another user’s record. Show one booking and no unintended disclosure. |
| Recover | A retry with the same operation identifier, duplicate receipt handling and an observable trace | Drop the reply after commit. Require one booking and one final receipt. |
| Operate | Test output, staged release, service target, rollback or restore evidence, incident note and cost assumptions | A change increases errors. Decide when to stop, recover, verify the data and communicate impact. |
| Transfer knowledge | A second design under a changed constraint and written reasons for one rejected option | A second campus with intermittent connectivity must share limited equipment. Revisit conflicts and ownership. |

A reviewer should ask the learner to explain the observed state at every boundary, then change one constraint without warning. A completed diagram alone cannot demonstrate that ability. A separate real implementation and supervised operational experience remain necessary to evaluate a full-stack developer beyond architecture.

## Reproduction and interpretation

Run from the repository root on this audit branch. Use a recent Node runtime with SQLite support and set the browser executable to the installed Chrome or Chromium binary.

```sh
node tests/check.cjs
node --test shopnest/test.mjs
CHROME_BIN=/usr/bin/google-chrome node tests/motion.cjs
```

Search workflow logs for `MOTION_TOTALS`, `MOTION_ERRORS` and `MOTION_FLAG`. Each viewport has its own totals. The CSV includes one row per primary teaching unit and groups Studio cases by exercise family. The project rows identify the exact test idea to implement. A suggested improvement in the CSV is a design recommendation, not an assertion that a runtime exception occurred.

