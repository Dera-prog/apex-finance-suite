import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'dist-pages');
const SITE = process.env.PAGES_BASE_PATH || '/thrift-savings-suite';
const API = process.env.PAGES_API_BASE || 'https://apex-finance-api-ruddy.vercel.app';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const run = (args, env = {}) =>
  execFileSync(npm, args, {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, ...env },
  });

const APPS = [
  { name: 'case-study', workspace: '@apex/case-study', base: `${SITE}/case-study/` },
  { name: 'website', workspace: '@apex/website', base: `${SITE}/website/` },
  { name: 'desktop', workspace: '@apex/desktop' },
  { name: 'mobile', workspace: '@apex/mobile' },
];

fs.rmSync(OUT, { recursive: true, force: true });

for (const app of APPS) {
  const args = ['run', 'build', '-w', app.workspace];
  if (app.base) args.push('--', `--base=${app.base}`);
  run(args, { VITE_API_BASE: API });

  const dist = path.join(ROOT, 'apps', app.name, 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error(`${app.name}: no dist/index.html`);
  fs.cpSync(dist, path.join(OUT, app.name), { recursive: true });
  console.log('pages:', app.name, '->', path.relative(ROOT, path.join(OUT, app.name)));
}

for (const file of ['index.html', '404.html']) {
  fs.copyFileSync(path.join(ROOT, 'pages', file), path.join(OUT, file));
}
fs.copyFileSync(path.join(ROOT, 'apps/case-study/public/favicon.svg'), path.join(OUT, 'favicon.svg'));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

const caseIndex = fs.readFileSync(path.join(OUT, 'case-study/index.html'), 'utf8');
if (!caseIndex.includes(`${SITE}/case-study/assets/`)) {
  throw new Error('case study index.html was not built with the Pages base path');
}

for (const app of ['case-study', 'website']) {
  const cssDir = path.join(OUT, app, 'assets');
  for (const file of fs.readdirSync(cssDir).filter((f) => f.endsWith('.css'))) {
    const css = fs.readFileSync(path.join(cssDir, file), 'utf8');
    if (/url\((['"]?)\/assets\//.test(css)) {
      throw new Error(`${app}/${file} still points at /assets/ instead of the Pages base`);
    }
  }
}

console.log('pages build ready:', path.relative(ROOT, OUT));
