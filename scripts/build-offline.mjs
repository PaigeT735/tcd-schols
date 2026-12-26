// Builds offline.html: a single file that opens straight from disk (file://),
// with no server and no internet. Run from the project root:
//   node scripts/build-offline.mjs
// Needs Node.js; esbuild is fetched by npx the first time (one-off download).
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = resolve(dirname(new URL(import.meta.url).pathname), '..');
const read = (p, enc = 'utf8') => readFileSync(join(root, p), enc);
const dataUri = (absPath, type) => `data:${type};base64,${readFileSync(absPath).toString('base64')}`;

// 1. Bundle the app (ES modules) into one classic script.
const esbuild = process.env.ESBUILD || 'npx --yes esbuild@0.24.2';
const js = execSync(`${esbuild} src/main.js --bundle --format=iife --minify --log-level=warning`, {
  cwd: root, maxBuffer: 1 << 28,
}).toString();

// 2. Inline CSS, turning font files into data URIs so nothing is fetched.
function inlineCss(cssPath) {
  const dir = dirname(join(root, cssPath));
  return read(cssPath).replace(/url\((['"]?)([^'")]+\.woff2)\1\)/g, (_, q, url) =>
    `url(${dataUri(resolve(dir, url), 'font/woff2')})`);
}
const css = ['assets/css/tokens.css', 'assets/css/app.css', 'assets/vendor/katex/katex.min.css']
  .map(inlineCss).join('\n');

// 3. Inline the figures used by !fig blocks (a name -> data URI map).
const figs = Object.fromEntries(readdirSync(join(root, 'assets/fig')).filter((f) => f.endsWith('.svg'))
  .map((f) => [f.slice(0, -4), dataUri(join(root, 'assets/fig', f), 'image/svg+xml')]));
const figJs = `window.__FIGS=${JSON.stringify(figs)};\n` + js.replace(/assets\/fig\/\$\{([^}]+)\}\.svg/g,
  (_, expr) => `\${(window.__FIGS[${expr}])||"assets/fig/"+${expr}+".svg"}`);
if (figJs === `window.__FIGS=${JSON.stringify(figs)};\n` + js) throw new Error('figure path pattern not found in bundle');

// 4. Assemble from index.html.
const safe = (s) => s.replace(/<\/script/gi, '<\\/script');
let html = read('index.html')
  .replace(/\s*<link rel="preload"[^>]*>/, '')
  .replace(/\s*<link rel="stylesheet"[^>]*>/g, '')
  .replace('</head>', `<style>\n${css}\n</style>\n</head>`)
  .replace(/<link rel="icon"[^>]*>/, `<link rel="icon" href="${dataUri(join(root, 'assets/favicon.svg'), 'image/svg+xml')}">`)
  .replace(/\s*<script defer src="assets\/vendor\/katex\/katex.min.js"><\/script>/, '')
  .replace(/<script type="module" src="src\/main.js"><\/script>/, () =>
    `<script>${safe(read('assets/vendor/katex/katex.min.js'))}</script>\n  <script>${safe(figJs)}</script>`);

writeFileSync(join(root, 'offline.html'), html);
console.log(`offline.html written (${(html.length / 1e6).toFixed(1)} MB)`);
