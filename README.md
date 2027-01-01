# CreatorKit 3.0 development build

CreatorKit is a browser-based workspace for content creators. This branch contains the Block 2 and Block 3 development work. It is a static HTML, CSS and JavaScript project intended for Cloudflare Pages.

## Workspace pages

- `index.html`: customizable dashboard with workspace overview, quick actions, pinned tools, projects, upcoming content and recent notes.
- `projects.html`: create, edit, track and delete creator projects.
- `workspace.html`: searchable notes with autosave, favourites and project assignment.
- `planner.html`: content planning list.
- `tools.html`: searchable directory of available tools.
- `analytics.html`: manually entered performance records.
- `settings.html`: appearance preferences.
- `assets/`: CreatorKit navigation shell, brand mark and workspace styles and scripts.
- `tools/`: individual browser-based creator utilities.

## Local data

Project, note, dashboard and planner information is stored in the browser's localStorage on the current device. It does not sync between browsers or devices. Clearing browser data can remove locally stored information. Export and backup functionality is planned for a later block. Do not store sensitive information in this workspace.

## Run locally

Open `index.html` in a modern browser or run the folder through a local static server such as VS Code Live Server.

## Cloudflare Pages

This is a static site. The expected build command is empty and the output directory is the repository root. This development branch is separate from `main`; do not change the production branch until the new version has been reviewed and tested.

## Current limitations

- No user accounts, cloud database, social platform API or calendar integration.
- Dashboard pinned tools are currently a starter set, not yet a fully editable favourites manager.
- Notes support plain text editing and autosave. Rich text formatting is not included yet.
- Project tasks and project-specific task boards are planned for the Planning block.
- Test in current desktop and mobile browsers before release.
- CreatorKit is independent and is not affiliated with YouTube, TikTok, Instagram or Twitch.
