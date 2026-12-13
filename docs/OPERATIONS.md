# Course operations

## Data flow and trust boundaries

Vercel serves static files and the optional classroom function at /api/lab. Lessons, animation, progress, drafts and ordinary simulations run in the browser. The Requests, SQL and Access workshops submit fictional data to the function. Each run creates a new in-memory SQLite database. The demo reader selector has no connection to real identities. Query support is limited to the grammar defined in api/lab.mjs. Never connect it to a real database or send real records.

Treat URL fragments and stored JSON as untrusted. Validate stored types and lesson paths before rendering. Keep user input out of markup and shell interpreters. The content policy restricts scripts and browser data connections to this origin. Styles still allow inline placement for diagrams. Review template interpolation with every change. The host may process request metadata independently.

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
