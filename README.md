# CreatorKit development build

CreatorKit is a browser-based creator workspace built with static HTML, CSS and JavaScript for Cloudflare Pages. This development branch is evolving toward a connected workspace where creators can plan, create, organize and understand their content in one place.

## Main destinations

- `index.html`: workspace dashboard
- `tools.html`: outcome-based tool workflows and searchable directory
- `planner.html`: integrated Calendar and Tasks views
- `library.html`: projects and notes hub
- `projects.html`: project management
- `workspace.html`: notes workspace
- `analytics.html`: manually entered performance records
- `settings.html`: appearance preferences

## Tool workflows

The directory contains 37 tools grouped into Create Content, Edit Video, Plan and Publish, Understand and Grow, and Brand and Business. Global search uses the shared tool registry in `app.js`, so new tools need only be added once to the registry.

Writing and calculator studio outputs can be saved to Notes locally. Planned content can be assigned to a project. Tasks can also be assigned to projects and appear alongside content deadlines in the calendar.

## Local data

Project, note, dashboard, content planner, task and appearance data are stored in browser localStorage on the current device. They do not sync between browsers or devices. Clearing browser data may remove them. There is no cloud backup or automatic sync. Settings now includes a user-initiated JSON export and restore for CreatorKit localStorage keys. Backup files may contain private notes and plans, so users should store them securely. Preserve current keys and migration paths when changing data structures.

## CreatorKit Studio

`video-editor.html` is the first CreatorKit Studio editing workspace. It currently supports local video selection, a video preview, multiple kept sections, a visual video-track timeline, clip selection, splitting at the playhead, drag reordering, undo/redo, transcript-based subtitle cues, SRT download and browser-based WebM export. Audio and text track lanes are currently interface placeholders, not functional multi-track editors. Automatic speech recognition, advanced effects, transitions, frame-accurate trimming and a production-grade rendering pipeline are not yet implemented.

The current export is based on browser media capture and depends on browser codec support. It should be treated as an early editing prototype until tested with representative files and browsers. The roadmap remains in `docs/connected-workflows-local-video-ai-plan.md`. Media remains in the page's local object URL during editing; the editor must be network-inspected before making a stronger local-only privacy claim.

### CreatorKit Studio technical direction

Prefer WebCodecs for efficient frame-level processing when available, but capability-detect it and provide a fallback because browser support is not universal. WebCodecs does not provide file demuxing or container muxing by itself, so a compatible demux/mux layer is also required. Consider FFmpeg.wasm for fallback conversions, but load it only on demand and run expensive work away from the main thread. Preserve the no-paid-API and no-server-upload design.

## Development safeguards

- Work only on `creatorkit-3-block-2`.
- Keep production `main` untouched until the user explicitly approves release.
- Test changes and distinguish syntax checks from real browser tests.
- Do not claim local-only media processing until network inspection proves no media leaves the device.
