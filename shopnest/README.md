# ShopNest local lab

Use Node.js 24.2 or newer. Extract all files into one folder and open a terminal there. Run `node --test test.mjs` to check your setup. Run `node server.mjs` and visit http://127.0.0.1:3000 in your browser. Stop with Ctrl+C. No packages or credentials are required.

1. Open developer tools and select Network. Refresh. Inspect GET /products and find stock for book 42.
2. Order two copies. Inspect the POST body, the 201 response and the updated stock. Find the fetch call in index.html, then follow /orders in server.mjs. Why does the server look up the price?
3. Try two more copies. The response is 409. Confirm that the last copy is still available after a reload. The browser lab starts fresh on each run. This version remembers successful purchases in shop.db. Stop the server and rename shop.db to start a fresh shop.
4. Read test.mjs. Add a test for product 91 with one copy at ₹125. First check that two are rejected and one succeeds. Watch the test fail, add a row in server.mjs, run again and restart the server. Tests use a separate in-memory database.
5. Explain how the transaction handles competing purchases. Extend the project with a read-only order history for a fictional customer and tests for missing permissions before adding any users.

This is a loopback-only learning app with fictional data and no accounts or payment processing. Keep it local. The React, TypeScript, cloud and permissions lessons are separate simulations.
