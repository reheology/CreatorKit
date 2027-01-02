import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const ignored = new Set(['.git', 'node_modules', '.wrangler']);
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
}
walk(root);

const jsFiles = files.filter(file => /\.(?:js|mjs|cjs)$/i.test(file));
const htmlFiles = files.filter(file => /\.html?$/i.test(file));
const failures = [];

for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    console.log('PASS JavaScript syntax:', path.relative(root, file));
  } catch (error) {
    failures.push('JavaScript syntax failed: ' + path.relative(root, file) + '\n' + String(error.stderr || error));
  }
}

for (const file of htmlFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const refs = source.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi);
  for (const match of refs) {
    const ref = match[1].trim();
    if (!ref || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\?)/i.test(ref)) continue;
    const pathname = decodeURIComponent(ref.split(/[?#]/, 1)[0]);
    if (!pathname) continue;
    const target = pathname.startsWith('/')
      ? path.join(root, pathname.slice(1))
      : path.resolve(path.dirname(file), pathname);
    if (!fs.existsSync(target)) {
      failures.push('Missing local reference in ' + path.relative(root, file) + ': ' + ref);
    }
  }
}

if (failures.length) {
  console.error('\nQuality checks failed:\n' + failures.map(item => '- ' + item).join('\n'));
  process.exitCode = 1;
} else {
  console.log('PASS local HTML references:', htmlFiles.length, 'HTML files checked');
  console.log('PASS JavaScript syntax:', jsFiles.length, 'JavaScript files checked');
}


// Keep the local video editor wired into the tool directory and validate its required assets.
const videoPagePath = path.join(root, 'video-editor.html');
const videoScriptPath = path.join(root, 'assets', 'creatorkit-video-editor.js');
const appPath = path.join(root, 'app.js');
if (fs.existsSync(videoPagePath)) {
  const videoPage = fs.readFileSync(videoPagePath, 'utf8');
  const appSource = fs.existsSync(appPath) ? fs.readFileSync(appPath, 'utf8') : '';
  if (!fs.existsSync(videoScriptPath)) {
    failures.push('Local video editor page is present but assets/creatorkit-video-editor.js is missing.');
  }
  if (!videoPage.includes('assets/creatorkit-video-editor.js')) {
    failures.push('video-editor.html does not load assets/creatorkit-video-editor.js.');
  }
  if (!appSource.includes("name:'Local Video Editor'") || !appSource.includes("href:'video-editor.html'")) {
    failures.push('Local Video Editor is not registered in the creator toolbox.');
  }
}
