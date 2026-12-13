# Course operations

## Data flow and trust boundaries

Vercel serves static files and the optional classroom function at /api/lab. Lessons, animation, progress, drafts and ordinary simulations run in the browser. The Requests, SQL, Access, Inventory, Monitor and Debug production exercises submit fictional data to the function. Each run creates a new in-memory SQLite database. The demo reader selector has no connection to real identities. Query support is limited to the grammar defined in api/lab.mjs. Never connect it to a real database or send real records.

Treat URL fragments and stored JSON as untrusted. Validate stored types and lesson paths before rendering. Keep user input out of markup and shell interpreters. The content policy restricts scripts and browser data connections to this origin. Styles still allow inline placement for diagrams. Review template interpolation with every change. The host may process request metadata independently.

Inventory initializes its table from at most twenty numeric rows. A successful transaction returns the committed rows for local saving. Failed statements roll back the entire batch. The monitor keeps only the last twenty timing samples during the visit. These are measurements of classroom requests, separate from production monitoring.

Run the editor integration test with node tests/browser.cjs under Chrome. Check the separate sandboxed preview and the JavaScript runner after any change to headers. Only the fixed runner script is loaded in the opaque frame. Learner JavaScript runs in a disposable blob worker with a two-second deadline and no DOM access. A parent timer releases the UI if the frame stops responding. Resource limits are best effort. Never submit private information or run untrusted programs.

The project workspace stores named drafts locally. Its worker evaluates the client formatter and quote service. The downloadable ZIP includes executable files supplied by the learner. Keep the downloadable project separate from the course runtime. The deployment link points to the reviewed Bookshop starter in examples/bookshop. Only the learner can initiate a deployment in their own account.

Folder sync uses the browser directory picker and does not upload to a course account. Only a learner-selected directory is accessed for this purpose. Guest sessions write course-UUID.json. Learner profiles write learner-PROFILE-UUID.json, encrypted with AES-GCM using a random 192-bit recovery secret. Browser storage remains readable locally. Devices combine completion marks and merge timestamped bookmark changes and exam scores. Future timestamps beyond one day are rejected. When updating offline assets, regenerate the manifest and change the cache name in dist/offline.js. Disconnect all active tabs before removing a progress file. The backup importer never loads executable drafts. Test merges across two independent profiles with the intended drive provider, including a delayed update, before recommending it for a class.

## Release procedure

1. Branch from the current main revision. Open a small pull request with the relevant lesson, screenshots, expected behaviour and a failing case. Have another maintainer review changes to templates or storage.
2. Run node tests/check.cjs from the root. Check changed JavaScript with node --check and refresh the component inventory. Review the diff for generated files and credentials.
3. Preview the repository with vercel.json. Verify product lookup, quantity conflicts, rejected reads and SQL results. Test a deep link, playback rate, replay, terminal exercise selector, privacy controls, reduced motion, theme and keyboard navigation. Verify that a nonexistent file returns 404.
4. Deploy the tested revision and check the public root, app.js, guide.html and a project lesson. Track revision and deployment ID. If a critical path breaks, restore the previous verified deployment on the same project. Re-test the above paths, revert the responsible commit with a reviewed change and record the incident.

## Incident handling

Report availability problems in the repository without personal data. For sensitive reports, use GitHub private vulnerability reporting if enabled. Otherwise ask the owner for a private channel without disclosing details. The owner should confirm that channel before inviting reports.

For potential exposure, restrict access to affected material, preserve minimal evidence privately, revoke affected access, rotate any affected credentials with the issuer, check consuming services, review access records and involve the responsible privacy contact. Determine any required notifications with qualified advisers. Document times, affected releases, mitigations, verification and prevention. Never paste secrets into a ticket.

## Proposed objectives and outstanding validation

- Target 99.5% monthly successful static page checks. Probe the homepage and a script every five minutes once an owner has selected a monitoring service and alert contact. This is a target, not measured uptime.
- Target restoration within one hour. Retain every released Git revision and a separately controlled backup. Aim for zero released source revisions lost. Browser-local progress has no server backup or guaranteed recovery. Rehearse rollback quarterly.
- Review monthly and after infrastructure changes. Test Safari and Firefox, small screens, keyboard and assistive technology, slow devices, field vitals and external links. Review hosting costs, access policies, security headers, new dependencies, privacy notice and incident routing.
- Open work includes independent educational review of repeated diagram structures and command fixtures, rights review, monitoring configuration, automated browser coverage and a dated restore exercise. Verify these before making claims about scale or compliance.

## Learner and accessibility field check

Run this exercise with a first-time learner and separately with an experienced developer. Ask permission before taking notes and use fictional examples. Keep the browser profile, screen size, input method and revision with the observations. Skip names and recordings. Record each task as independent, completed with a hint, or blocked. Write down the first confusing label and the action the participant expected.

1. Start on the root page in a fresh profile. Find lesson one without help. Explain the difference between a screen, a server and a saved record in the learner’s own words.
2. Follow one successful request. Pause, predict the next event and replay it. Switch to reduced motion, repeat and confirm that the same facts remain available in text. Try with keyboard only at 200% zoom and a narrow phone display. Check the drawer, visible focus, close action and return focus.
3. Predict what remains after reserving two of three books. Run the failed transfer. Ask which item briefly changed and why its value returned to two. Ask the learner to verify the final values independently.
4. With a screen reader, listen for the result on a failed test and confirm that every editor, output, navigation action and status is identifiable. Navigate away and back. Verify drafts with saving enabled and in a separate session with saving disabled.
5. Ask the experienced participant to add a new acceptance case in a project of their choice. Require a failure before the change, a passing result afterwards, a trade-off and a recovery plan. Test the same rule in an unfamiliar project without copying the sample.

Investigate any task blocked by input mode, a misleading animation, data loss or a missing next action. Record a reproducible example, fix it and repeat the failed task with the same input method. Automated checks alone cannot establish beginner comprehension or assistive technology usability.
