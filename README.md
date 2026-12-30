# CreatorKit

A responsive, static website containing five browser-based creator tools. Built with plain HTML, CSS and JavaScript. No build step, database, API key or paid service is required.

## Included tools
1. Video dimension calculator (calculates matching dimensions; it does not transcode video files).
2. Clip calculator (estimates the number of clips from recording duration and usable footage percentage).
3. Content planner (stores entries in the visitor's local browser storage).
4. Thumbnail checker (reads an image locally in the browser; it does not upload it).
5. Engagement calculator (calculates interactions divided by views or followers).

## Run locally
Open `index.html` in a modern browser. For best results, run a local static server, such as the Live Server extension in Visual Studio Code.

## Publish free with Cloudflare Pages
1. Create a GitHub repository and upload `index.html`, `styles.css`, and `script.js`.
2. Sign in to Cloudflare and open Workers & Pages.
3. Choose **Create application** → **Pages** → **Connect to Git**.
4. Select your repository.
5. For a plain static site, leave the build command blank and set the build output directory to `/` (or the repository root, depending on the dashboard's current wording).
6. Deploy. Cloudflare provides a `*.pages.dev` address at no cost on its free plan, subject to its current terms and limits.
7. Future commits to the connected branch can trigger automatic deployments.

You can also use Cloudflare Pages direct upload by uploading the site files through the dashboard. Git integration is more convenient for future updates.

## Important before launch
- Replace the sample brand name if needed and add a contact/privacy page if you later collect personal data or use advertising.
- The content planner stores data only on the visitor's device. It does not sync between devices.
- The video resizer is a dimension calculator, not a video conversion/export tool.
- The thumbnail checker uses a local object URL and does not send the selected image to a server.
- Verify all platform dimensions and policies against current official platform guidance.
- Advertising is not enabled by default. Apply to an advertising provider only after reviewing its current eligibility, age, privacy, consent and content requirements. Do not add ad scripts until approved.
- Use original content and avoid misleading claims. Traffic and advertising revenue are not guaranteed.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive visual design
- `script.js` — tool calculations and interactions
