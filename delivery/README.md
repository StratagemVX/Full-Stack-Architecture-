# Independent assignment · Courier tracking

A restaurant has handed order 81 to a courier. The phone may lose connectivity. Markers must follow the newest accepted measurement. A delayed update cannot undo a completed handoff.

## Design the contract first

1. Draw a courier app, tracking service, data store and customer screen. Decide who may submit a location and who may read it. Use fictional positions.
2. Implement `createTracker(order, code)` in a new `tracker.mjs` next to a copy of `test.mjs`. Start with only the test file. Run `node --test test.mjs` after each change. Use the supplied tracker as a reference after your first attempt.
3. Return an object with three operations. `update({order, sequence, remaining, speed})` accepts a positive integer sequence, metres remaining and km/h. Reject wrong orders, nonfinite numbers and negative distances or speeds. Report accepted, invalid, duplicate, late or closed. Keep the highest valid sequence even when a detour increases distance.
4. `snapshot()` returns order, sequence, remaining, minutes and complete. Round the estimated minutes up. Use null for unknown arrival times while stopped. At 12 km/h, 1,200 m takes 6 minutes.
5. `handoff(code)` succeeds only once after reaching zero distance with the matching demo code. A real handoff would require verified identities and a server-side authorization decision.

## Go beyond the sample

The included solution models one order in memory. Extend it with an HTTP interface and durable storage. Add a customer page that shows the age of the last measurement, stale state and an accessible text equivalent to the marker. Have a reviewer interrupt the connection between samples, restart the service and replay the last update. Demonstrate correct ordering and one handoff across the restart. Save the observed trace, tests and the reviewer’s challenge.
