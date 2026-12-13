# Quote service

[Level 3 operating guide](OPERATE.md) · Build a container, test readiness, compare a Terraform plan and practise a Kubernetes rollback.

Review the source before running it. Only use your own trusted work and fictional data. The service calculates prices without charging money or reserving inventory.

1. With Node 24, open a terminal in this extracted directory. Run `node --test test.mjs`, then `node server.mjs`. Open http://127.0.0.1:3138/ and enter a quantity. Stop with Ctrl+C.
2. Edit the layout in public/index.html and public/style.css, presentation in public/present.mjs and public/app.js, prices and business rules in service.mjs, and response handling in api/quote.mjs. Restart the server after changing server code.
3. On a separate Vercel project, use `vercel deploy` for a preview. Check the destination project, visibility and usage costs. Keep the public directory as the output. No external credentials belong in these files.
4. Inspect the Network panel for POST /api/quote. Check the total for one unit and verify an over-limit order returns 409. Record the two response receipts. Change the release and price in service.mjs, adjust the expected total in the tests and run them again. Make a second preview, compare and rehearse restoring the previous build on your practice project.
5. This app uses read-only catalog data. For a follow-up, add a transaction-backed reservation and a test for simultaneous claims. Never depend on serverless process memory to store orders.