# CreatorKit Quality and Audit Issues

Audit date: 2027-01-02
Branch: `creatorkit-3-block-2`
Baseline commit observed before this audit record: `e256ef2e185f1e3a04ac5e5d019dee3721b6a589`
Status: implementation underway; repository-wide and browser verification are still in progress.

This is a visible issue register, not a declaration that every possible defect has been found. Findings remain open until a fix is verified.

## Confirmed findings

### CK-PRIV-001 — Placeholder privacy contact details
- Severity: High for public launch readiness.
- Status: Placeholder removed; verified monitored contact still required for launch.
- Location: `contact.html`, Contact section; `privacy.html`, Contact section.
- Evidence: The placeholder `hello@yourdomain.com` has been removed. Both pages now state that a verified privacy/support contact has not yet been configured.
- Impact: Visitors still have no confirmed monitored privacy/support contact.
- Action: The site operator must supply and verify a monitored contact route before public launch. Do not publish a private home address.

### CK-PRIV-002 — Privacy policy is explicitly a starter policy
- Severity: High for public launch readiness.
- Status: Open; legal/operator review required.
- Location: `privacy.html`, launch checklist and policy sections.
- Evidence: The page labels itself a starter policy and says jurisdiction-specific disclosures and operator contact details must be added.
- Impact: The page is not a complete, approved privacy notice for a public commercial service.
- Action: Map every actual data flow, storage location, third-party request, purpose, retention period, user choice and contact route. Obtain qualified review before public commercial launch. Do not invent a legal entity, address or retention period.

### CK-PERF-001 — Font loading implementation conflicts with the research record
- Severity: Medium.
- Status: Partially remediated; browser and network verification pending.
- Location: `assets/creatorkit-shell.css`, first @import; `privacy.html` and `contact.html`, Google Fonts links.
- Evidence before remediation: The shared stylesheet requested eleven font families while Appearance Settings offered three, and standalone pages duplicated larger font requests. The shared request now matches the three supported families and duplicate links were removed from the Privacy and Contact pages.
- Impact: Unnecessary external requests, inconsistent typography and inaccurate performance documentation. Font requests also disclose ordinary connection metadata to the font provider.
- Action: Verify typography across all themes/pages, inspect actual network requests, and check for any remaining page-specific font requests. Consider self-hosting only after licence and maintenance review.

### CK-QA-001 — Browser and device test coverage is incomplete
- Severity: High for release readiness.
- Status: Open.
- Location: `docs/creator-workspace-overhaul.md`, QA performed and Known remaining work.
- Evidence: The implementation record states that full browser, mobile-device, screen-reader, network-inspection and real video-processing tests have not been performed.
- Impact: Syntax checks and simulated tool executions do not establish end-to-end reliability.
- Action: Build and execute a repeatable browser/device matrix. Record each test as passed, failed, blocked or not run.

### CK-VIDEO-001 — Local AI video editing is not implemented
- Severity: Medium; planned feature incomplete.
- Status: Open; not a current runtime defect.
- Location: `docs/connected-workflows-local-video-ai-plan.md`.
- Evidence: The document explicitly describes a plan, not an implemented feature.
- Impact: The promised future workflow cannot yet be used.
- Action: Implement a manual local editor foundation first. Add AI only after codec capability, performance, cleanup and network behaviour are verified.

### CK-LEGAL-001 — Legal coverage and operator facts are not launch-ready
- Severity: High for public commercial launch.
- Status: Open; legal review required.
- Location: `privacy.html`, `contact.html`; no verified Terms page was found in the files inspected for this initial audit.
- Evidence: Starter privacy language and placeholder contact details remain. No approved terms or verified operator details were established by this audit.
- Impact: Users may not receive complete, accurate information about the service and its operator.
- Action: Determine the actual operator and business model, then have the applicable terms and disclosures reviewed. Do not copy boilerplate or claim a law applies without checking its scope and commencement.

## Research references to apply during remediation

- Office of the Privacy Commissioner of Canada, meaningful consent: https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_consent/
- Office of the Privacy Commissioner of Canada, guidelines for obtaining meaningful consent: https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/
- Office of the Privacy Commissioner of Canada, openness: https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_openness/
- Ontario, AODA website requirements and scope: https://www.ontario.ca/page/how-make-websites-accessible
- CRTC, CASL requirements: https://web.crtc.gc.ca/eng/internet/anti/reg.htm
- Ontario Consumer Protection Act, 2023: https://www.ontario.ca/laws/statute/23c23 (the official page currently says it is not yet in force; do not treat it as operative law unless commencement is confirmed).

## Remediation progress

### CK-PERF-001 — Partial remediation applied
- Status: Code change applied; static verification pending.
- Changes: Shared font request reduced from eleven families to the three families actually offered in Appearance Settings (DM Sans, Inter and Manrope). Duplicate Google Fonts links were removed from the Privacy and Contact pages.
- Additional accuracy change: Privacy notice now identifies Google Fonts as an external font provider and explains the connection metadata that may be disclosed.
- Verification still required: Confirm rendered typography, inspect live network requests, verify no other page-specific font requests remain, and run browser/device checks.
- Changed files: `assets/creatorkit-shell.css`, `privacy.html`, `contact.html`.

### CK-UX-001 — Toolbox workflow colours did not fully follow appearance themes
- Severity: Medium.
- Status: Code change applied; visual verification pending.
- Evidence: Workflow icon backgrounds and foregrounds used fixed green colours while the directory otherwise used theme variables.
- Change: Replaced those fixed colours with shared surface and accent variables in `tools.html`.
- Verification required: Compare all eight appearance themes at desktop and mobile widths.

### CK-STOR-001 — Legacy app storage parsing and writes were unguarded
- Severity: High for data reliability.
- Status: Partial remediation applied; syntax and runtime verification pending.
- Evidence: `app.js` parsed three localStorage arrays without try/catch and wrote directly without handling storage failures.
- Change: Added guarded array reads, best-effort preservation of malformed raw records under a `.recovery` key, and guarded writes with a user-visible failure message. Applied to legacy content, notes and metrics storage in `app.js`.
- Remaining scope: The workspace, planning, appearance and studio scripts have separate storage helpers and still require a unified audit, quota handling and migration tests.
- Verification required: malformed JSON, unavailable storage, quota errors, valid legacy data and reload persistence.

### CK-PRIV-001 — Placeholder privacy contact details
- Status: Placeholder address removed from `contact.html`; verified monitored contact is still not configured.
- Change: The page now states that contact details are not yet configured and warns visitors not to send sensitive information.
- Release status: Remains an open launch blocker until the operator supplies and verifies a monitored contact route.

## Not yet established

The following require deeper inspection or actual runtime testing and are not labelled defects yet:
- Whether every tool has correct validation, reset, copy, save and edge-case behaviour.
- Whether all pages render correctly across browsers, viewport sizes and themes.
- Whether localStorage writes handle quota errors, corrupt records and migration failures safely.
- Whether any additional third-party requests, trackers or unexpected network transfers occur at runtime.
- Whether user-controlled export/import is safe and preserves all existing records.
- Whether all generated DOM content safely handles untrusted text.
- Whether keyboard navigation, screen-reader output, contrast and zoom meet the selected accessibility target.
- Whether local video processing and exports work within real device memory and codec limits.

## Reporting rule

Do not remove a finding because a code change was made. Change it to Fixed only after the relevant check passes, and to Verified only after the required end-to-end evidence is recorded.


### CK-CI-001 — Automated baseline checks added
- Severity: Medium.
- Status: First full GitHub Actions run passed.
- Location: `.github/workflows/quality-checks.yml`, `scripts/validate-site.mjs`.
- Change: Added a dependency-free Node.js check for JavaScript syntax and local HTML `href`/`src` references, wired to GitHub Actions on development-branch pushes and pull requests to `main`.
- Verification: GitHub Actions run [#8](https://github.com/reheology/CreatorKit/actions/runs/53281586034) completed successfully. The JavaScript syntax and local HTML reference validation step passed.


### CK-DATA-001 — User-controlled local backup and restore added
- Severity: High for data portability and recovery.
- Status: Implemented in source; functional browser testing pending.
- Location: `settings.html`, `assets/creatorkit-backup.js`, `privacy.html`, `README.md`.
- Change: Added a user-initiated JSON export of `ck-` localStorage entries and a validated restore flow. Import is limited to 5 MB and 100 keys, accepts only CreatorKit-prefixed keys and string values, replaces matching keys only, asks for confirmation, and attempts to roll back if a storage write fails. Other browser storage keys are left unchanged.
- Privacy: Updated the privacy notice to explain the local download, restore behaviour and sensitivity of backup files.
- Verification required: Test export contents, invalid files, maximum-size handling, restore, rollback, reload persistence and data compatibility across current browsers. Do not mark verified until those tests pass.


### CK-OPS-001 — Temporary unintended file commit on main
- Severity: Low; deployment exposure not established.
- Status: File removed from main; deployment status unknown.
- Evidence: During backup implementation, the first create-file call omitted the development-branch argument and created `assets/creatorkit-backup.js` on `main` (commit [fa6def3](https://github.com/reheology/CreatorKit/commit/fa6def314de5adc5484211bcd34377b2f6c85993)). The file was immediately deleted from `main` in [6330677](https://github.com/reheology/CreatorKit/commit/6330677a092a60c128f1648d8c147fcd91de0a11). A subsequent repository fetch confirmed the file is absent from the current `main` tree. The file had no references from production pages, but whether Cloudflare Pages briefly deployed the transient commit has not been established.
- Resolution: The backup utility was recreated on `creatorkit-3-block-2` (commit [63af84a](https://github.com/reheology/CreatorKit/commit/63af84a1e22e3c52f58e33cbcf00184f6425c02c)). No further writes were made to `main`.
- Follow-up: Check Cloudflare Pages deployment history before any release. Continue to pass the branch explicitly on every GitHub write and verify the target branch after each change.


### CK-QA-002 — JavaScript source compile checks expanded after backup and storage changes
- Status: Manual parse/compile checks passed for ten JavaScript files, including the new backup utility and validator. The latest changes have not yet been confirmed by a new GitHub Actions run.
- Scope: `app.js`, shell, toolbox, workspace, planning, appearance, writing studio, writing tools, backup utility and validator.
- Limitation: Parsing does not execute code or establish browser behaviour.


### CK-CI-002 — Initial backup-settings workflow run failed because the referenced script was not yet committed
- Severity: Medium.
- Status: Resolved in the next commit; follow-up run passed.
- Affected run: [Run #4](https://github.com/reheology/CreatorKit/actions/runs/53281540549).
- Exact failure: `settings.html` referenced `assets/creatorkit-backup.js`, but that file had not yet been committed to the branch at the time run #4 checked out commit `5f487f1407cf058c2fcad2e55ac19d1e2632ba4a`. The validator correctly reported: `Missing local reference in settings.html: assets/creatorkit-backup.js` and exited with code 1.
- Resolution: The backup script was added in the subsequent commit [63af84a](https://github.com/reheology/CreatorKit/commit/63af84a1e22e3c52f58e33cbcf00184f6425c02c).
- Verification: [Run #5](https://github.com/reheology/CreatorKit/actions/runs/53281563579) passed. Its logs confirm all 13 JavaScript files passed syntax checks and all 20 HTML files passed local-reference checks.
- Separate warning: Run #4 also reported that `actions/checkout@v4` and `actions/setup-node@v4` target Node.js 20 and were being forced to run on Node.js 24. This was a deprecation warning, not the cause of the failure. Updating the action versions remains a maintenance task.


### CK-UX-TOOL-001 — Toolbox discovery controls and recent history added
- Severity: Medium.
- Status: Implemented in source; browser verification pending.
- Location: `tools.html`, `app.js`.
- Changes: Added live result counts for search/filter results, Expand all and Collapse all controls, and a Recently opened section showing up to five tools. Recent tool history is stored locally under `ck-recent-tools-v1`, can be cleared by the user, and fails quietly if browser storage is unavailable. Tool cards retain the existing workflow grouping and links.
- Accessibility: Result count uses a polite status region; controls are native buttons; recent history is hidden when empty.
- Verification: Source compilation passed for `app.js`; static HTML ID checks found no duplicate IDs and confirmed all new control IDs exist. Browser interaction, keyboard behaviour, mobile layout and persistence still require testing. A new GitHub Actions run for this latest commit has not yet been confirmed.


### CK-CI-003 — Update GitHub Actions runtimes
- Status: Updated in development branch; first run pending.
- Location: `.github/workflows/quality-checks.yml`.
- Change: Updated `actions/checkout` and `actions/setup-node` from v4 to v7. Their official repositories identify v7 as the current major and document Node.js 24 runtime support. The validator itself is configured to run on Node.js 22, which is sufficient for this dependency-free script.
- Rationale: Address the Node.js 20 deprecation warning from the earlier workflow run. See the official [checkout release documentation](https://github.com/actions/checkout) and [setup-node documentation](https://github.com/actions/setup-node).
- Verification: Awaiting a successful Actions run on the updated workflow.


### CK-UX-REDESIGN-001 — Shared CreatorKit 3.0 interface refinement
- Severity: Medium.
- Status: Implemented in development branch; visual/browser verification pending.
- Location: `assets/creatorkit-shell.css`.
- Scope: Added a shared visual refinement layer for workspace pages, navigation, dashboard widgets, project/note cards, planning surfaces, forms, buttons, dialogs, tool workflow directory, and calculator/template studios.
- Design changes: More consistent spacing and typography, restrained card borders and shadows, clearer hierarchy, improved control sizing, more consistent accent tokens, workflow card layout, hover/press feedback, and mobile responsive rules. Existing DOM structures, routes and local data keys were not changed by this CSS-only increment.
- Accessibility considerations: Existing focus-visible styling is retained and enhanced control states are added; reduced-motion preference is respected. Contrast and screen-reader review still required.
- Verification: Source changes committed. CSS syntax and visual rendering have not been independently browser-tested. Need verify all eight appearance themes, 320px–desktop widths, and the full page/tool inventory. Run the GitHub Actions workflow for syntax/reference checks, noting it does not parse CSS.


### CK-UX-DASH-001 — Keyboard-accessible dashboard section reordering
- Severity: Low.
- Status: Implemented; source checks passed; browser verification pending.
- Location: `assets/creatorkit-workspace.js`, `assets/creatorkit-workspace.css`.
- Change: Added explicit Move up and Move down buttons to every dashboard widget section. The controls update the same existing `ck-dashboard-v1` order setting used by drag-and-drop, so users do not need a pointer gesture to arrange the dashboard. Added visible keyboard focus styling and mobile sizing.
- Verification: JavaScript parse passed. CSS brace-balance checks passed for shell, workspace and planning stylesheets. Static HTML duplicate-ID checks passed on the dashboard, toolbox, privacy and contact pages. Actual keyboard and mobile browser interaction remains untested.


### CK-PERF-002 — Late duplicate Google Fonts import was invalid and redundant
- Severity: Medium.
- Status: Fixed in code; network and rendered-font verification pending.
- Location: `assets/creatorkit-shell.css`, previously immediately after the `/* Unified CreatorKit appearance system */` comment.
- Evidence: A second Google Fonts `@import` requesting eleven families appeared after earlier CSS rules. CSS imports are required to precede ordinary style rules, so this late import was invalid and could be ignored by browsers. It also contradicted the intended three-family font request.
- Change: Removed the late eleven-family import. The single remaining top-level import requests only DM Sans, Inter and Manrope.
- Verification: Repository source confirms exactly one `@import url(` remains in the shared stylesheet. Browser rendering and network inspection have not yet been performed.
- Commit: `16adbba823cec3aa992a44121f48a29cef9af891`.


### CK-VIDEO-002 — Manual local editor foundation added; AI editing remains incomplete
- Severity: Medium; planned feature incomplete.
- Status: Manual editing MVP committed; real-browser and codec verification pending.
- Location: `video-editor.html`, `assets/creatorkit-video-editor.js`, and `app.js` tool registry.
- Change: Added user-selected local video import, metadata display, trim-range controls, portrait/square/landscape canvas reframing, optional title overlay, preview selection and browser MediaRecorder WebM export when supported. Added the editor to the Edit Video workflow.
- Privacy boundary: The implementation uses a local object URL and browser media APIs; no CreatorKit upload endpoint is called by this code. This is a source-level observation, not an independently network-tested privacy guarantee.
- Limitations: AI highlight detection, automatic captions, timeline tracks, robust muxing fallback, progress/cancel polish and broad codec compatibility are not implemented. Export may fail on unsupported browsers or source codecs.
- Verification: Source and local references require a fresh automated workflow run. Real file import, audio preservation, trim accuracy, crop quality, export playback, cleanup and network traffic have not yet been tested in browsers.


### CK-UI-001 — Theme tokens and font selections were overridden by later fixed styles
- Severity: High.
- Status: Shared override implemented; visual verification pending.
- Evidence: The shared stylesheet contained repeated legacy rules with hard-coded light and dark colours and explicit font families. Appearance preferences updated body custom properties, but later page and component rules could continue overriding them.
- Change: Added a final shared token layer for all eight themes, broad component surfaces, controls, text and typography. Selected body and heading font variables now cascade through common UI descendants.
- Verification: CSS source checks confirm all theme token blocks and font-variable overrides exist. Browser screenshots across all themes/fonts are still required.

### CK-UI-002 — Dashboard and toolbox icon sizing was inconsistent
- Severity: Medium.
- Status: Partially addressed in code; dashboard glyph replacement remains outstanding.
- Evidence: Dashboard quick actions and pinned tools used Unicode glyphs with differing visual proportions. Toolbox cards also rendered text symbols.
- Change: Toolbox cards, workflow headers and workflow tool rows now render consistent inline SVG icon artwork. Shared icon containers have fixed dimensions and centring. Sidebar navigation controls now use SVG icons.
- Remaining: Dashboard quick-action and metric glyphs still need conversion to the shared SVG icon system.
- Verification: Source compilation passed for toolbox and shell scripts; cross-platform browser visual inspection remains outstanding.

### CK-VIDEO-003 — Video editor only supported a single continuous trim range
- Severity: High.
- Status: Multi-section editing and transcript-based subtitle generation implemented; browser verification pending.
- Change: Added an ordered keep-section list, add/remove section controls, sequential preview and export that skips gaps, transcript-to-subtitle cue generation, SRT download and burned-in subtitles during WebM export.
- Limitation: Subtitle generation formats a user-provided transcript. Automatic speech recognition and word-level AI timing are not included. Generated cue timings are evenly distributed across the selected output duration and may need manual adjustment in a future version.
- Verification: JavaScript source compilation and editor control presence checks passed. Real media export, audio continuity, cut accuracy, subtitle timing and codec compatibility have not yet been browser-tested.


### CK-STUDIO-001 — Video editor lacked an editing timeline and clip operations
- Severity: High.
- Status: First timeline milestone implemented; browser verification pending.
- Change: Added a visual video timeline with a video track, clip selection, split-at-playhead, drag-to-reorder, undo and redo. Existing section-based export and transcript-to-SRT/subtitle overlay workflow remain available.
- Scope boundary: Audio and text lanes are visual placeholders only. There is not yet a functional multi-track audio/text compositor, independent media clips, transitions, effects, frame-accurate trim handles, automatic speech recognition, or a robust muxing pipeline.
- Verification: JavaScript compilation passed in the development environment. HTML style-tag balance and timeline control presence checked. GitHub Actions result and real browser tests still need confirmation.
- Risk: Current MediaRecorder-based export is real-time capture and codec-dependent. It is not equivalent to deterministic offline rendering. Test output audio, cuts, dropped frames, and memory use before promoting the feature.

### CK-STUDIO-002 — Browser media pipeline needs a scalable rendering architecture
- Severity: High.
- Status: Research and architecture direction documented; implementation outstanding.
- Evidence: WebCodecs supports low-level encoding/decoding but is not universally available and does not itself demux or mux media containers. FFmpeg.wasm runs locally but has performance and memory constraints.
- Proposed direction: capability-detect WebCodecs, use a compatible demux/mux layer, run processing in workers, lazy-load any WASM fallback, and provide clear unsupported-browser/large-file fallbacks. Do not load large processing dependencies until users request export.


### CK-STUDIO-003 — First usable audio and clip-inspector controls
- Severity: High.
- Status: Implemented in source; real-browser verification pending.
- Location: `video-editor.html`, `assets/creatorkit-video-editor.js`.
- Change: Added a local audio-file input, track volume, remove-audio control, visible audio and text lanes, selected-clip trim application, selected-clip removal, and timeline clip widths proportional to clip duration. The editor captures the audio element stream into the WebM export when the browser exposes `captureStream()`; the soundtrack is sought to the cumulative edited-sequence offset for each kept video segment.
- Limitations: One soundtrack file is supported, not multiple independently positioned audio clips. Text lane is a visual representation of the title and subtitle overlays; it is not yet a draggable text-layer compositor. Source video is still one file, so separate video assets cannot yet be layered or mixed.
- Verification: JavaScript compilation passed. Static checks confirm the required controls, unique HTML IDs, audio capture hookup, audio seek/play calls, and cleanup path. Real audio sync, browser codec behaviour, trim accuracy and export playback are not yet verified.
- Risk: Browser implementations differ in media element capture and audio codec support. If audio capture is unavailable, the current UI should report a clear limitation rather than imply the soundtrack was included. Add runtime capability messaging and test on Chrome, Edge and Firefox before release.
