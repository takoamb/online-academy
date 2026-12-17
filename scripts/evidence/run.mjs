// Builds before/after evidence for a merge request.
// Runs the base branch (default origin/main) and the current branch side by side,
// captures the scenarios in scenarios.mjs on both and writes a report to .evidence/<branch>/.
//
//   node scripts/evidence/run.mjs [--base origin/main]
//
// Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
// Set EVIDENCE_BROWSER=chrome (or msedge) to use an installed browser instead of downloading Chromium.
// GIFs also need ffmpeg; without it the run skips them and says so.
import { createRequire } from 'node:module';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { shots, animations, checks, requests, pdfs } from './scenarios.mjs';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('The evidence run needs Playwright: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

const args = process.argv.slice(2);
const baseRef = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'origin/main';
const git = (...parts) => execFileSync('git', parts, { encoding: 'utf8' }).trim();
const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
const slug = branch.replace(/[^\w.-]+/g, '-');
const baseSha = git('rev-parse', '--short', baseRef);
const headSha = git('rev-parse', '--short', 'HEAD');
const repoUrl = git('remote', 'get-url', 'origin').replace(/\/\/[^@/]+@/, '//').replace(/\.git$/, '');
if (git('status', '--porcelain')) console.warn('Warning: uncommitted changes are included in "after".');

const root = resolve('.evidence');
const out = join(root, slug);
const baseTree = join(root, '.base');
rmSync(out, { recursive: true, force: true });
for (const folder of ['before', 'after', 'compare', 'gif', 'frames']) mkdirSync(join(out, folder), { recursive: true });
spawnSync('git', ['worktree', 'remove', '--force', baseTree]);
rmSync(baseTree, { recursive: true, force: true });
git('worktree', 'add', '--detach', baseTree, baseRef);

const viewports = {
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 }
};
// Sticky bars would cover long element screenshots, so they are moved out of the way unless a shot needs them.
const captureCss = 'html{scroll-behavior:auto!important}';
const hideChromeCss = 'header,.syl-header{position:static!important}.sticky-cta,.totop,.toast{display:none!important}';

function startServer(cwd, port) {
  return new Promise((resolveStart, reject) => {
    const server = spawn(process.execPath, ['scripts/dev.js'], { cwd, env: { ...process.env, PORT: String(port), ACADEMY_DB: ':memory:' } });
    const timer = setTimeout(() => reject(new Error('Server in ' + cwd + ' did not start')), 60000);
    server.stdout.on('data', chunk => {
      if (String(chunk).includes('Academy preview at')) { clearTimeout(timer); resolveStart(server); }
    });
    server.on('exit', code => reject(new Error('Server in ' + cwd + ' exited with ' + code)));
  });
}

const sides = [
  { name: 'before', label: `main · ${baseSha}`, cwd: baseTree, port: 4301 },
  { name: 'after', label: `${branch} · ${headSha}`, cwd: process.cwd(), port: 4302 }
];
const servers = [];
for (const side of sides) {
  servers.push(await startServer(side.cwd, side.port));
  side.url = `http://127.0.0.1:${side.port}`;
}
const browser = await chromium.launch({ channel: process.env.EVIDENCE_BROWSER || undefined });
const errors = { before: new Set(), after: new Set() };

async function openPage(side, options, path) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  page.on('pageerror', error => errors[side.name].add(error.message));
  const response = await page.goto(side.url + path);
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: captureCss });
  return { context, page, status: response?.status() };
}

async function settle(page) {
  // Scroll through the page so scroll-triggered effects run, then jump every animation to its end.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise(done => setTimeout(done, 25));
    }
    scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(150);
  await finishAnimations(page);
}
const finishAnimations = page => page.evaluate(() => document.getAnimations().forEach(animation => {
  try { animation.finish(); } catch { /* infinite animations cannot finish */ }
}));

async function capture(side, shot, viewportName) {
  const { context, page, status } = await openPage(side, { ...viewports[viewportName], colorScheme: shot.colorScheme ?? 'light' }, shot.path);
  try {
    if (!shot.keepChrome) await page.addStyleTag({ content: hideChromeCss });
    await settle(page);
    if (shot.action) {
      const ok = await shot.action(page).then(() => true, () => false);
      if (!ok && shot.target !== 'viewport') return { status, missing: true };
      await page.waitForTimeout(150);
      await finishAnimations(page);
    }
    const file = join(out, side.name, `${shot.id}-${viewportName}.png`);
    if (shot.target === 'viewport') {
      await page.screenshot({ path: file, animations: 'disabled' });
    } else {
      const element = page.locator(shot.target).first();
      if (!(await element.count()) || !(await element.isVisible())) return { status, missing: true };
      await element.screenshot({ path: file, animations: 'disabled' });
    }
    return { status, file };
  } finally {
    await context.close();
  }
}

// One reusable page that lays the before and after images side by side with labels.
const composer = await (await browser.newContext({ deviceScaleFactor: 1, viewport: { width: 400, height: 300 } })).newPage();
async function compose(before, after, file, scale) {
  const cell = (side, image) => `<figure><figcaption class="${side.name}">${side.name === 'before' ? 'Before' : 'After'} — ${side.label}</figcaption>${image
    ? `<img src="data:image/png;base64,${readFileSync(image).toString('base64')}">`
    : `<div class="missing">${side.name === 'before' ? 'Not on main' : 'Not on this branch'}</div>`}</figure>`;
  await composer.setContent(`<style>
    body{margin:0;padding:${16 * scale}px;display:inline-flex;gap:${24 * scale}px;align-items:flex-start;background:#FFFFFF;font:600 ${14 * scale}px system-ui,sans-serif}
    figure{margin:0;display:flex;flex-direction:column;gap:${8 * scale}px}
    figcaption{padding:${4 * scale}px ${10 * scale}px;border-radius:${6 * scale}px;align-self:flex-start}
    .before{background:#FEE2E2;color:#991B1B}.after{background:#DCFCE7;color:#166534}
    img{border:${scale}px solid #CBD5E1;display:block}
    .missing{width:${300 * scale}px;height:${160 * scale}px;display:grid;place-items:center;border:${2 * scale}px dashed #CBD5E1;color:#64748B}
  </style>${cell(sides[0], before)}${cell(sides[1], after)}`);
  await composer.evaluate(() => Promise.all([...document.images].map(image => image.decode())));
  await composer.screenshot({ path: file, fullPage: true });
}

const results = { shots: [], animations: [], checks: [], requests: [], pdfs: [], commands: [] };

for (const shot of shots) {
  for (const viewportName of shot.viewports ?? Object.keys(viewports)) {
    const [before, after] = [await capture(sides[0], shot, viewportName), await capture(sides[1], shot, viewportName)];
    const file = `compare/${shot.id}-${viewportName}.png`;
    await compose(before.file, after.file, join(out, file), 2);
    results.shots.push({ shot, viewportName, file, before, after });
    console.log('shot', shot.id, viewportName);
  }
}

const hasFfmpeg = spawnSync('ffmpeg', ['-version']).status === 0;
for (const animation of animations) {
  const recorded = [];
  for (const side of sides) {
    const { context, page } = await openPage(side, { ...viewports.phone, deviceScaleFactor: 1 }, animation.path);
    if (animation.target !== 'viewport') await page.addStyleTag({ content: hideChromeCss });
    await animation.setup?.(page);
    await page.waitForTimeout(300);
    const element = animation.target === 'viewport' ? null : page.locator(animation.target).first();
    const present = !element || (await element.count()) > 0;
    const frames = [];
    if (present) {
      const start = Date.now();
      await animation.trigger(page);
      let clip;
      if (element) {
        const box = await element.boundingBox();
        clip = { x: Math.max(0, box.x - 16), y: Math.max(0, box.y - 16), width: Math.min(390, box.width + 32), height: box.height + 32 };
      }
      while (Date.now() - start < animation.duration) frames.push({ at: Date.now() - start, buffer: await page.screenshot({ clip }) });
      await page.waitForTimeout(300);
      frames.push({ at: animation.duration, buffer: await page.screenshot({ clip }) });
    }
    recorded.push(frames);
    await context.close();
  }
  const folder = join(out, 'frames', animation.id);
  mkdirSync(folder, { recursive: true });
  const pick = (frames, at) => frames.length ? [...frames].reverse().find(frame => frame.at <= at) ?? frames[0] : null;
  const steps = [];
  for (let at = 0; at <= animation.duration; at += 50) steps.push(at);
  for (let hold = 0; hold < 20; hold++) steps.push(animation.duration);
  for (const [index, at] of steps.entries()) {
    const [before, after] = recorded.map((frames, side) => {
      const frame = pick(frames, at);
      if (!frame) return null;
      const file = join(folder, `${sides[side].name}.png`);
      writeFileSync(file, frame.buffer);
      return file;
    });
    await compose(before, after, join(folder, `frame-${String(index).padStart(3, '0')}.png`), 1);
  }
  const file = `gif/${animation.id}.gif`;
  if (hasFfmpeg) {
    spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '20', '-i', join(folder, 'frame-%03d.png'),
      '-vf', 'split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse', '-loop', '0', join(out, file)]);
  }
  results.animations.push({ animation, file: hasFfmpeg ? file : null, present: recorded.map(frames => frames.length > 0) });
  console.log('animation', animation.id);
}
rmSync(join(out, 'frames'), { recursive: true, force: true });

for (const check of checks) {
  const values = [];
  for (const side of sides) {
    const { context, page } = await openPage(side, { ...viewports.desktop, colorScheme: check.colorScheme ?? 'light', reducedMotion: check.reducedMotion ? 'reduce' : 'no-preference' }, check.path);
    await page.waitForTimeout(200);
    values.push(String(await page.evaluate(check.run).catch(error => 'error: ' + error.message)));
    await context.close();
  }
  results.checks.push({ check, values });
}

for (const request of requests) {
  const values = [];
  for (const side of sides) {
    const response = await fetch(side.url + request.path, request.json
      ? { method: request.method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(request.json) }
      : { method: request.method });
    const body = await response.text();
    const type = (response.headers.get('Content-Type') || '').split(';')[0];
    values.push(`${response.status}${type ? ' · ' + type : ''}${type === 'application/json' ? ' · ' + body : ''}`);
  }
  results.requests.push({ request, values });
}

for (const pdf of pdfs) {
  const { context, page, status } = await openPage(sides[1], { ...viewports.desktop, colorScheme: pdf.colorScheme ?? 'light' }, pdf.path);
  const file = `${pdf.id}.pdf`;
  if (status === 200) await page.pdf({ path: join(out, file), format: 'A4', printBackground: true, margin: { top: '15mm', bottom: '15mm', left: '15mm', right: '15mm' } });
  results.pdfs.push({ pdf, file: status === 200 ? file : null });
  await context.close();
}

await browser.close();
for (const server of servers) server.kill();

function run(cwd, script) {
  // npm is a .cmd file on Windows, which only starts through a shell.
  const result = spawnSync('npm run -s ' + script, { cwd, encoding: 'utf8', shell: true });
  return { code: result.status, output: (result.stdout + result.stderr).trim() };
}
for (const side of sides) {
  const scripts = JSON.parse(readFileSync(join(side.cwd, 'package.json'), 'utf8')).scripts;
  const build = run(side.cwd, 'build');
  const test = run(side.cwd, 'test');
  const tests = ['pass', 'fail'].map(kind => `${(test.output.match(new RegExp(`(?:#|ℹ) ${kind} (\\d+)`)) ?? [])[1] ?? '?'} ${kind === 'pass' ? 'passed' : 'failed'}`).join(', ');
  const launch = scripts['check:launch'] ? run(side.cwd, 'check:launch').output.split('\n').at(-1) : 'not available on this version';
  results.commands.push({ side, build: build.code === 0 ? 'passes' : 'fails', tests, launch });
}
git('worktree', 'remove', '--force', baseTree);

// Report: README.md uses links relative to the evidence folder; pr-evidence.md links to the evidence branch on GitHub.
function report(link) {
  const image = (file, alt) => `![${alt}](${link(file)})`;
  const lines = [
    `# Evidence: ${branch}`, '',
    `Before: \`main\` at \`${baseSha}\` · After: \`${branch}\` at \`${headSha}\` · Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`, '',
    'Phone is 390px wide, desktop 1280px. On element screenshots the sticky header and floating buttons are moved out of the way so they do not cover the content.', '',
    '## Commits', '', git('log', '--format=- `%h` %s', `${baseRef}..HEAD`), '',
    '## Screens', ''
  ];
  for (const { shot, viewportName, file, before, after } of results.shots) {
    const notes = [before.missing && 'not on main', before.status && before.status !== 200 && `main returns ${before.status}`, after.missing && 'missing on this branch'].filter(Boolean);
    lines.push(`### ${shot.title} · ${viewportName}${notes.length ? ` (${notes.join(', ')})` : ''}`, '', image(file, `${shot.title}, ${viewportName}`), '');
  }
  lines.push('## Animations', '', 'Recorded on a phone screen in real time, slowed to 20 frames a second, holding the end state for a second.', '');
  for (const { animation, file, present } of results.animations) {
    lines.push(`### ${animation.title}${present[0] ? '' : ' (not on main)'}`, '', file ? image(file, animation.title) : '_GIF skipped: ffmpeg is not installed._', '');
  }
  lines.push('## Behaviour checks', '', '| Check | Before | After |', '|---|---|---|',
    ...results.checks.map(({ check, values }) => `| ${check.title} | ${values[0]} | ${values[1]} |`), '');
  lines.push('## Server responses', '', '| Request | Before | After |', '|---|---|---|',
    ...results.requests.map(({ request, values }) => `| \`${request.method} ${request.path}\` | ${values[0]} | ${values[1]} |`), '');
  if (results.pdfs.length) lines.push('## Printed pages', '', ...results.pdfs.map(({ pdf, file }) => `- ${pdf.title}: ${file ? `[${file}](${link(file)})` : 'not available'}`), '');
  lines.push('## Build, tests and launch check', '', '| | Before | After |', '|---|---|---|',
    `| Build | ${results.commands[0].build} | ${results.commands[1].build} |`,
    `| Tests | ${results.commands[0].tests} | ${results.commands[1].tests} |`,
    `| Launch check | ${results.commands[0].launch} | ${results.commands[1].launch} |`, '');
  const pageErrors = sides.map(side => [side, [...errors[side.name]]]).filter(([, list]) => list.length);
  lines.push('## Browser errors', '', pageErrors.length ? pageErrors.map(([side, list]) => `- ${side.name}: ${list.join('; ')}`).join('\n') : 'None on either version.', '');
  lines.push('## Reproduce', '', '```bash', `node scripts/evidence/run.mjs --base ${baseRef}`, '```', '');
  return lines.join('\n');
}
writeFileSync(join(out, 'README.md'), report(file => file));
writeFileSync(join(out, 'pr-evidence.md'), report(file => `${repoUrl}/blob/evidence/${slug}/${file}?raw=true`));
console.log('\nEvidence written to ' + out);
if (!existsSync(join(out, 'gif')) || !hasFfmpeg) console.log('GIFs skipped: install ffmpeg to record animations.');
