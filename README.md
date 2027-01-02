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

## Local video AI roadmap

A local-first video editor is documented in `docs/connected-workflows-local-video-ai-plan.md`. This is a plan, not an implemented feature. The first release should be a manual on-device editor, followed by optional AI features only after capability detection, performance testing and network verification.

## Development safeguards

- Work only on `creatorkit-3-block-2`.
- Keep production `main` untouched until the user explicitly approves release.
- Test changes and distinguish syntax checks from real browser tests.
- Do not claim local-only media processing until network inspection proves no media leaves the device.
