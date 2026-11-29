# Handoff
Repository qmaxtl/layzox-v2. Working branch feat/automation-platform. Read AGENTS.md, MASTER_PLAN.md, PROGRESS.md and TEST_RESULTS.md.

Active app: src/automation + src/App.tsx. Backend: api/leads.ts, api/notify-leads.ts. Database schema: docs/LEAD_DATABASE.sql. Runtime: Node 24 / npm. Commands: npm ci; npm run lint; npm run typecheck; npm test; npm run build.

The implemented site follows the approved navy/blue/white reference, with real components and interactive demos. Sources from the earlier procurement app remain for recovery, but are outside the active import graph. Do not reconnect demo CRM/auth or fake-success forms.

Current code includes 20 prerendered routes, four workflow simulations, discovery, ROI, form validation, durable-storage interface and an optional notification worker. It is not a completed production launch. Use the release gates in PROGRESS.md.

Before work, fetch origin and inspect branches/PRs to avoid duplicating another session. Main has not been modified by this implementation. Use git log for exact checkpoint IDs; update this file on the next substantive milestone.

Integrated concurrent feature/automation-platform-v1 commits through 75b6fec. Its earlier Hero.tsx remains preserved; published implementation checkpoint is 0e8705b. Documentation conflicts were reconciled using the more complete current state.

Review: https://github.com/qmaxtl/layzox-v2/pull/1 (draft). Preview deployment built successfully. Runtime smoke test found an emitted TypeScript import extension in the lead API; compiler rewrite enabled to emit JavaScript imports. Fix verified at 7fc7505: both API endpoints return expected 405 for GET; homepage returns 200. GitHub Actions failed before any job steps; cause not established.

## Owner review — 24 November 2026

Resume from the head of feat/automation-platform in PR #1. The responsive and integration-contract evidence is in TEST_RESULTS.md. Do not treat a READY preview as authorisation to release.

1. Resolve the GitHub account billing lock and rerun the Quality workflow.
2. Select the intended preview Supabase environment, apply docs/LEAD_DATABASE.sql as its administrator and configure the four server-only lead variables listed in .env.example. SITE_URL must match the actual test origin.
3. Use an approved test enquiry to verify persistence and retry deduplication. For email, configure the approved provider, mailbox and protected worker trigger, then verify arrival. The worker's submitted count and database status record provider acceptance only. A partial batch returns 503 and unacknowledged claims become eligible again after the lease.
4. Approve the privacy contact, retention terms, legal text and canonical domain. Then request a separate production release.

Review the homepage headed “From enquiry to approved.” Select Create CRM record, change the participant count, prepare the quotation, send for review and approve. Replay restores 12 participants. The sample uses ₹2,500 per participant. All interaction state is local and the demonstration sends no messages, approvals or leads to external systems. The full portrait remains in the implementation section.

The latest preview opens with “Connect the work between systems.” Use Explore the workflow to enter the enquiry-to-approval case study. The original product-style optical illustration is a visual metaphor for connected systems. It is stored locally as an optimized WebP.

The current opening reads “One enquiry. Every handoff.” Scroll through the workstation or use Enter the workflow. The scene uses an original illustrative office image. The interface in its monitor is interactive HTML and retains the local sample enquiry throughout.

Review “Business automation for the work between teams.” Scroll or use Watch a workflow, then select Play guided tour or step through manually. The guided tour stops at the human approval queue. Adjusting the participant count pauses playback. The experience lab has four team selectors linking to the corresponding full simulations.

## Cinematic release candidate

Review feat/cinematic-experience. Confirm the hosting project and verify durable lead capture and notification delivery before routing production traffic.

The cinematic stage now projects the interactive dashboard itself onto the laptop. Review the transition in both scroll directions. The same panel becomes interactive at the end. Short, narrow and reduced-motion viewports use the regular document layout.

Review Solutions from the desktop header or mobile navigation. Each of the six solution detail pages has a workflow example and a cross-product directory.

Review the homepage catalogue and the six solution mastheads on desktop and mobile. Production still requires owner review and verified lead delivery.
