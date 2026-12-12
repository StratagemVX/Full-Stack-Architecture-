# Can a first-time learner follow the course?

Audit baseline [4ea3042](https://github.com/StratagemVX/Full-Stack-Architecture-/tree/4ea3042359ed65aa326f68cf6ca528bf3ce6e8df). [Start lesson 1](https://full-stack-architecture.vercel.app/#/learn/1) · [Review the 252-row inventory](CURRICULUM.csv)

**The previous course assumed prior knowledge.** A reader could follow arrows without being able to name the two programs exchanging information. The revised starting path introduces terms through a campus library, asks for a decision and gives a separate task to perform. The reference catalog remains open for direct lookup. A beginner should take the guided lessons in order before exploring specialized topics.

## Findings and changes

| Area | Finding in the previous course | Change and observable check |
|---|---|---|
| Entry | The architecture track introduced several roles and protocols together. Multiple entry points made sequence unclear. | Learn begins with instructions, data, browser, file, network, client and server. A returning learner can continue at the first unanswered decision. |
| Explanations | A median of 12 words in the 216 study mechanism fields left little room for prerequisites. | Added a definition and another case for each of 252 references. Read the second case, then explain what stays the same. |
| Repetition | 205 of 252 references shared one step-route pattern. A four-label transport model was used for 216 topics, including arithmetic and layout. | 216 worked examples use 13 reusable structures. Inspect byte place values, time intervals, policy branches and stacks. The other 36 references retain component diagrams. The same teaching sequence still repeats deliberately. |
| Incorrect flows | Missing replies and misplaced rejection paths could imply that denied work continued or that a cache miss ended at the edge. | Revised stylesheet retrieval, cache misses, PATCH responses, source control automation and project failure paths. Trace the return to the requester and the stop at the decision point. |
| Progress | Jumping to a final step or solving only the last question could earn completion. | Study references require three successful answers. The other references track visited steps. Guided decisions are separate. Previously saved marks can differ after upgrading. |
| Applying knowledge | A successful walkthrough did not require creating a design for a different product. | Each guided lesson asks for a concrete output. The final review asks for an independent design and a revision after feedback. |

## Progression and review criteria

| Lessons | New or expanded practice | Before moving on |
|---|---|---|
| [01–08](https://full-stack-architecture.vercel.app/#/learn/1) | Files, networks, URL query and fragment, requests, screen states, focus and zoom, persistence and scope | Draw a round trip, show a failed screen and identify what survives refresh. |
| [09–16](https://full-stack-architecture.vercel.app/#/learn/9) | Responsiveness, shared state, rendering, server rules, API evolution, relationships, ownership, privacy and deletion | Show one accepted and one rejected request. Explain which record is authoritative and why. |
| [17–24](https://full-stack-architecture.vercel.app/#/learn/17) | Streams, freshness, competing writes, deadlines, worker retries, service boundaries, compensation and offline edits | Demonstrate two people requesting the last item. Explain the loser’s reply and recovery after a lost response. |
| [25–32](https://full-stack-architecture.vercel.app/#/learn/25) | Review, acceptance testing, isolation, staged migrations, service objectives, incident review, unit cost and decision records | Present a release plan with measurable stop conditions. Defend one compromise, demonstrate recovery and revise the design. |

## Verification and limits

Run `node tests/check.cjs`, syntax-check each script in dist and run `node --test shopnest/test.mjs`. The first suite loads the classic scripts in document order. It checks 39 modules, 252 references, 37 projects with 525 steps, 20 build labs, 30 architecture levels, 16 comparisons, 740 project notes, path links, quiz conditions, diagram data and exports. The checkout test exercises the local sample service.

The inventory records structural coverage. A distinct set of labels does not prove a distinct animation or accurate timing. The worked models simplify real systems. Some checks test recognition of examples learners have already seen. Specialist references can still assume vocabulary from earlier lessons. Open-ended exercises require a human reviewer. No learner study or exhaustive cross-browser accessibility review has been conducted.

For the next review, observe a first-time learner without hints. Ask them to find the first lesson, explain a request in their own words, model a new delivery service, handle a duplicate order, diagnose a failed release and recover. Record unfamiliar words, wrong predictions and points where navigation needs help. Repeat at narrow width with a keyboard, reduced motion and a screen reader. Treat independent performance on a new problem as the evidence of learning.

