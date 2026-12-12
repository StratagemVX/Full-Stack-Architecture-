# Independent assignment · The last camera

A college has one camera and two students need it. Give each active loan a single owner. A learner may read only their own loans. The original submission may succeed even when its response disappears.

## Start with a prediction

Draw the two clients, one service and the loan records. Mark exactly where a second claim becomes impossible. Write down what the two screens should display if the first response is lost. Try the assignment before reading the example solution.

## Run a real experiment

Download this repository and open a terminal in the capstone directory with Node.js 24.2 or later. No package installation or service account is required.

```sh
node --test test.mjs
```

The runner creates a fresh in-memory database and a local HTTP server for each test. It prints the observed status, trace identifier and timing. Look for these results.

| Experiment | Evidence |
|---|---|
| Two clients submit together | Exactly one 201 Created and one 409 Conflict. The winning student can read the record. Another student receives 404 with no private fields. A guest receives 401. |
| The client ignores its first reply | A retry using the original operation key returns 200 and the original loan ID. The request ID changes. Reusing the key for a different item returns 409. |
| Five clients in 20 batches | The test checks 100 new loans and prints local elapsed time, throughput, errors and the 95th shortest response time out of 100. Repeat for a baseline and record your environment. |

These measurements include startup effects on a local machine. They cannot predict the capacity of a public deployment. The retry test discards a successful response at the client. It does not interrupt a live network.

## Implement the contract independently

Keep the test file and replace the imported server factory with your own implementation. The factory must return an unstarted Node HTTP server. Alternatively, implement this HTTP contract in another stack and adapt the test setup.

- `POST /loans` accepts a JSON body such as `{"item":42}`, an `Idempotency-Key` and an `X-Demo-Reader` of maya or raj. Use the reader and key together to identify the intended operation. Return id, item, reader and replay.
- `GET /loans/1` returns the matching loan only to its owner. Include an `X-Request-Id` in every response.
- The demo reader header is a classroom stand-in for identity. Anyone can set it. Keep the server on loopback with fictional data. All state disappears when it stops.
- Start the example manually with `node lending.mjs` for inspection on port 3132. The tests run their own copy on an available loopback port.

## Extend and defend

1. Add a return operation. After a return, allow a new borrower. Replay the original claim and show that the earlier receipt still identifies the original loan.
2. Add one nullable field, deploy a compatible reader and writer locally, backfill the field and test the previous reader. Record the rollback decision.
3. Measure the same workload before and after your change. State an acceptable error fraction and latency threshold before testing.
4. Ask a peer to choose an unexpected condition, such as two campuses operating offline. Explain the unavailable operations and how to reconcile records.
5. Save your diagram, test output, measurements and peer feedback in the [chapter 32 project record](https://full-stack-architecture.vercel.app/#/learn/32). Remove any sensitive data before sharing.

The reference implementation uses a synchronous SQLite operation and a partial unique index in a single process. It demonstrates one way to maintain the invariant. Production identity, multi-process coordination, persistent storage and failover remain design work.
