# CreatorKit 2.0

A multi-page, browser-based creator workspace built with HTML, CSS and JavaScript. It can be hosted as a static site on Cloudflare Pages.

## Included pages
- `index.html` — dashboard homepage
- `tools.html` — searchable tool directory
- `planner.html` — local content planner
- `analytics.html` — manual performance notes and engagement calculator link
- `workspace.html` — local saved notes
- `settings.html` — colour themes, fonts and text size
- `about.html`, `privacy.html`, `contact.html` — supporting pages
- `tools/` — individual pages for each available tool

## Available tools
1. Video Resizer: calculates dimensions; does not transcode video.
2. Clip Calculator: estimates the number of complete clips from recording duration and usable footage percentage.
3. Thumbnail Checker: reads a local image and shows its dimensions, ratio and size. It does not upload the image.
4. Image Dimensions: reads local image dimensions and file size.
5. Engagement Calculator: calculates interactions divided by views or followers.

## Run locally
Open `index.html` in a modern browser, or use a local static server such as VS Code Live Server. Clipboard access may require HTTPS or localhost.

## Deploy to Cloudflare Pages
Connect the GitHub repository to Cloudflare Pages. For this static site, no build command is required and the output directory is the repository root. Commit changes to the connected branch to trigger deployments.

## Important limitations and launch checklist
- Guest planner, workspace notes, manual analytics records and preferences use browser localStorage. They do not sync across devices. Clearing browser data may remove them.
- Accounts are optional in the product plan but are not implemented in this static version.
- Social platform and Google Calendar integrations are not implemented. Analytics shown here are manual, not live platform data.
- Contact uses a placeholder `hello@yourdomain.com`. Replace it with a monitored address before launch.
- Privacy Policy is a starter policy for the current static version. Review it against actual data practices and applicable requirements before launch, especially before adding advertising, analytics, accounts, forms or integrations.
- No advertising or AI API scripts are included.
- Test in current desktop and mobile browsers before publishing. This build has had source-level checks, not a full cross-browser end-to-end test.
- CreatorKit is independent and is not affiliated with YouTube, TikTok, Instagram or Twitch.
