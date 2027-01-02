# CreatorKit Product Overhaul: Research and Implementation Record

Date: 2027-01-02
Branch: creatorkit-3-block-2

## Executive direction

CreatorKit is moving from a set of separately presented utilities toward a connected creator workspace. The interface should expose a small number of outcome-based destinations, preserve direct access to every utility through search, and pass user-created content between planning, writing, projects and notes.

The visual direction is an original, calm workspace aesthetic: warm off-white surfaces, deep green interaction colour, restrained blue focus states, quiet borders, subtle shadows, readable typography and consistent spacing. This takes inspiration from the clarity and information architecture of modern workspaces without copying Notion's brand or interface.

## Research synthesis

### Workspace and navigation
Notion's official help material describes its sidebar as a navigation hub, with grouped sections, expandable organisation, favourites and search. Its March 2026 release notes also describe simplifying an overcrowded sidebar into a smaller set of tabs and configurable sections.
- https://www.notion.com/help/guides/navigating-with-the-sidebar
- https://www.notion.com/help/intro-to-workspaces
- https://www.notion.com/en-gb/releases/2026-03-26

Nielsen Norman Group describes progressive disclosure as a way to defer secondary and rarely used options so users can focus on primary actions.
- https://www.nngroup.com/videos/progressive-disclosure/

Decision: keep top-level navigation small, group tools by outcomes, and preserve universal search for direct access. Avoid showing 37 equally prominent cards at once.

### Accessibility
WCAG 2.2 AA requires at least 4.5:1 contrast for normal text, with defined exceptions. Keyboard focus must remain visible; stronger focus appearance guidance provides a useful design target.
- https://w3c.github.io/wcag/guidelines/22/
- https://w3c.github.io/wcag/understanding/focus-appearance.html

Decision: keep clear focus rings, semantic tab controls, skip navigation, readable labels, responsive controls and reduced-motion support. A full contrast audit and assistive-technology review are still required.

### Local AI and video editing
WebCodecs supports low-level browser video/audio encode/decode and is available in dedicated workers, but does not itself mux or demux MP4/WebM containers. Browser/device codec support varies.
- https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API

WebGPU offers accelerated compute but is not available consistently across all widely used browsers/devices.
- https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API

Transformers.js supports running compatible pretrained models in the browser using ONNX Runtime.
- https://huggingface.co/docs/transformers.js/main/en/index

Decision: do not claim universal local AI support. Build a manual local editor foundation first, then optional on-device model inference with capability checks, model download disclosure, worker isolation, user-reviewed suggestions and a fallback path. Video and derived media must not be sent to CreatorKit servers. No AI editor is implemented in this overhaul.

### Privacy and consent
The Office of the Privacy Commissioner of Canada explains that meaningful consent requires understandable information about what is collected, why, with whom it is shared and the consequences. It also recommends specific, business-relevant privacy policies and clear user choices.
- https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_consent/
- https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/02_05_d_56_tips2/
- https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/

Decision: do not update the privacy policy to promise local AI behaviour until implementation and network testing prove the claims. Use just-in-time notices for model downloads and local processing. Legal review is still required before public commercial launch.

### Hosting and performance
Cloudflare Pages serves static assets through its network and provides built-in caching defaults. Its docs generally recommend avoiding unnecessary custom caching rules.
- https://developers.cloudflare.com/pages/configuration/serving-pages/

Decision: keep media processing on-device, avoid uploading large video assets to hosting, reduce external font requests and lazy-load future model assets. No hosting migration is justified yet.

## Implemented in this pass

1. Replaced the eight-item primary navigation with five destinations: Home, Create, Plan, Library and Insights. Settings is available in the sidebar footer.
2. Rebuilt global search to use the shared tool registry rather than a separately maintained list. Search can reach all registered tools and core pages.
3. Added a Library landing page grouping Projects and Notes.
4. Combined Calendar and Tasks into one Plan workspace with accessible Calendar and Tasks tabs. The legacy tasks URL redirects to the Tasks view, preserving old bookmarks and links.
5. Added project assignment to planned content so content, tasks and projects share context.
6. Added Save to Notes to writing and calculator studio outputs. Data stays in browser localStorage.
7. Refined the shared visual system around a light, calm, original workspace design, with a matching dark mode.
8. Reduced the global Google Fonts request from eleven font families to three supported families and reduced the settings choices accordingly.
9. Added a keyboard skip link and retained visible focus styling.
10. Normalized output line breaks in the writing and calculator studios to prevent literal escaped newline sequences from appearing in results.
11. Expanded hashtag parsing to Unicode letters and digits.

## Data compatibility

Existing localStorage keys are preserved:
- `ck-projects-v1`
- `ck-notes-v2` (with migration from `ck-workspace-v1`)
- `ck-posts-v2`
- `ck-tasks-v1`
- `ck-preferences`
- `ck-dashboard-v1`

New planned content records include an optional `projectId`. Existing content records without it remain valid. No data deletion or automated backup changes were made.

## QA performed

- JavaScript syntax checks passed for all 11 JavaScript files in the repository at the time of the check.
- Explicit tool hrefs in the tool registry resolved to tracked repository files.
- Tool registry contains 37 unique tools across six categories: 6, 6, 7, 6, 6 and 6.
- Simulated execution of Script Outline Builder verified generated content, real newline characters and Save to Notes.
- Simulated execution of Revenue and Expense Calculator with $1,000 revenue, $250 expenses and $50 other costs verified a $700.00 net-before-tax result, line breaks and Save to Notes.
- No full browser, mobile-device, screen-reader, network-inspection or real video-processing test has been performed yet.

## Known remaining work

1. Browser-test the full navigation and responsive sidebar.
2. Verify Plan tabs, calendar creation, task board/list, drag-and-drop and project assignment with existing data.
3. Test every tool's inputs, outputs, reset and copy behaviour. Tool registry and href validation are not substitutes for tool-by-tool browser testing.
4. Review generated writing outputs for clarity and useful editing controls.
5. Audit all page themes, font scaling, contrast and mobile layouts.
6. Add user-controlled export/import before any data migration or retention changes.
7. Build the local manual video editor only after a device/browser capability matrix and export strategy are agreed.
8. Add AI models only after the manual editor works, then verify network traffic to prove that user media never leaves the device.
9. Complete privacy, terms, cookie/tracking and accessibility review before launch.

## Release safeguards

All work remains on `creatorkit-3-block-2`. No merge, production deployment, or changes to the live website have been made.
