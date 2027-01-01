# CreatorKit 3.0 development build

CreatorKit is a browser-based workspace for content creators. This branch contains the Block 2, Block 3 and in-progress Block 4 development work. It is a static HTML, CSS and JavaScript project intended for Cloudflare Pages.

## Workspace pages

- `index.html`: customizable dashboard with workspace overview, quick actions, pinned tools, projects, upcoming content and recent notes.
- `projects.html`: create, edit, track and delete creator projects.
- `workspace.html`: searchable notes with autosave, favourites and project assignment.
- `planner.html`: monthly and weekly content calendar, scheduled content and upcoming task deadlines.
- `tasks.html`: task manager with Kanban and list views, priorities, due dates and project progress.
- `tools.html`: searchable directory of available tools.
- `analytics.html`: manually entered performance records.
- `settings.html`: appearance preferences.
- `assets/`: CreatorKit navigation shell, workspace and planning styles and scripts.
- `tools/`: individual browser-based creator utilities.

## Planning features

Content calendar entries use the existing `ck-posts-v2` browser storage key, so existing planner entries remain available. Tasks are stored separately under `ck-tasks-v1`. Tasks can be assigned to existing projects, given a due date and priority, and moved through To do, In progress, Review and Done. Drag and drop is supported on the Kanban board; a list view is also available.

## Local data

Project, note, dashboard, content planner and task information is stored in the browser's localStorage on the current device. It does not sync between browsers or devices. Clearing browser data can remove locally stored information. Export and backup functionality is planned for a later block. Do not store sensitive information in this workspace.

## Run locally

Open `index.html` in a modern browser or run the folder through a local static server such as VS Code Live Server.

## Cloudflare Pages

This is a static site. The expected build command is empty and the output directory is the repository root. This development branch is separate from `main`; do not change the production branch until the new version has been reviewed and tested.

## Current limitations

- No user accounts, cloud database, social platform API or external calendar integration.
- Task reminders are represented by due dates in the app; browser notifications are not implemented.
- Dashboard pinned tools are currently a starter set, not yet a fully editable favourites manager.
- Notes support plain text editing and autosave. Rich text formatting is not included yet.
- Test in current desktop and mobile browsers before release.
- CreatorKit is independent and is not affiliated with YouTube, TikTok, Instagram or Twitch.
