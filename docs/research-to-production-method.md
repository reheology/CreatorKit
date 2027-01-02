# CreatorKit Research-to-Production Method

Status: active development standard
Last reviewed: 2027-01-02
Working branch: `creatorkit-3-block-2`

This method turns product, design, engineering, privacy and QA research into implementation decisions and release gates. It is the required workflow for major CreatorKit changes.

## 1. Evidence intake

For each workstream, collect and record:
- User goals, constraints, existing behaviour and compatibility requirements.
- Current repository state, relevant files, dependencies, data keys and deployment boundaries.
- Official platform and browser documentation.
- Applicable law, regulator guidance and accessibility standards.
- Competitor and product examples, used as patterns rather than copied designs.
- Relevant open-source implementations and their licences, maintenance status and security posture.

Record source title, URL, access date, the claim it supports, and any uncertainty. Prefer primary sources for legal, platform and technical claims. Do not turn a roadmap or vendor claim into a verified capability.

## 2. Baseline and impact map

Before editing:
- Confirm branch and HEAD commit.
- Inventory pages, scripts, styles, assets, tool registry entries and external requests.
- Trace navigation, data flow, localStorage keys, file handling and permission requests.
- Record current behaviour and known bugs.
- Identify data migration and backwards-compatibility risks.
- Define what must not change.

## 3. Specialist review

Review each proposal through the perspectives relevant to the task:
- Product strategy and creator workflow.
- UX, information architecture and visual design.
- Front-end engineering and architecture.
- Performance and browser compatibility.
- Privacy, security and legal risk.
- Accessibility.
- Quality assurance.

These are coordinated review perspectives, not separate human reviewers. Each perspective must state evidence, trade-offs, risks and acceptance criteria.

## 4. Adversarial critique and decision

Challenge the preferred option:
- What fails on low-powered devices or narrow screens?
- Does it duplicate an existing tool or data record?
- Does it create new data collection, third-party requests or permissions?
- Can it be tested and maintained with the current free static-hosting architecture?
- Does it preserve existing user data?
- Is there a simpler or safer option?

Resolve disagreements in a decision record. Choose the option with the best balance of usefulness, reliability, privacy, accessibility, cost and maintainability.

## 5. Convert research into production

Every accepted decision becomes:
- A user outcome.
- A specific implementation scope.
- Files and components affected.
- Data and privacy implications.
- Acceptance criteria.
- Automated checks.
- Manual test cases.
- Rollback or recovery approach.

Implement in small, reviewable commits on the authorised development branch. Do not make production changes or merge/deploy without explicit user approval.

## 6. Verification gates

A feature is not complete merely because code was written. Use the relevant gates:
1. Static checks: syntax, linting where available, broken references, duplicate IDs, invalid markup and dependency review.
2. Functional checks: inputs, outputs, validation, errors, empty states, save/load, undo and cancellation.
3. Data checks: existing records survive; migrations are reversible or export-protected.
4. Security checks: unsafe DOM insertion, untrusted input handling, URL validation, dependency integrity, permissions, storage and network requests.
5. Accessibility checks: keyboard-only use, visible focus, semantic structure, labels, contrast, zoom and reduced motion.
6. Responsive checks: small mobile, large mobile, tablet and desktop.
7. Performance checks: initial payload, render responsiveness, expensive work off the main thread, memory and cleanup.
8. Privacy checks: observed network traffic matches disclosures; no unsupported local-only claims.
9. Regression checks: existing pages and tools continue to work.

Report each test as passed, failed, blocked or not run. State whether it was automated, independently browser-tested or user-tested. Never label an unrun test as passed.

## 7. Defect handling

Maintain `docs/quality-issues.md` as the source of truth. Each finding includes:
- ID and severity.
- Status: open, in progress, fixed, verified or accepted limitation.
- Exact file and line/section where possible.
- Reproduction or evidence.
- User impact and risk.
- Proposed fix.
- Verification evidence and commit.

Keep failing checks visible. Do not silently suppress errors or claim that a fix is verified before re-running the relevant test.

## 8. Release readiness

Before proposing release:
- All critical/high findings must be fixed and verified or explicitly accepted by the owner.
- Legal and privacy disclosures must match observed product behaviour.
- Contact and operator details must be real and monitored, without exposing private home information.
- Accessibility and responsive checks must be complete to the agreed scope.
- Data export/recovery and migration safety must be tested.
- Build and test results must be recorded.
- Provide a concise change log, limitations, test matrix and rollback plan.

Production release remains a separate user-approved decision.
