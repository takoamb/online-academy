import test from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

await import('../scripts/build.js');
const { default: worker } = await import(pathToFileURL(resolve('dist/server/index.js')));
const get = (path, init) => worker.fetch(new Request('https://academy.example' + path, init), { DB: null });

test('the homepage and static files are served with their content types', async () => {
  const home = await get('/');
  assert.equal(home.status, 200);
  assert.match(home.headers.get('Content-Type'), /^text\/html/);
  assert.equal(home.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.match(await home.text(), /<html lang="ka">/);
  assert.equal((await get('/index.html')).status, 200);
  assert.equal((await get('/styles.css')).headers.get('Content-Type'), 'text/css');
  assert.equal((await get('/app.js')).headers.get('Content-Type'), 'text/javascript');
});

test('each detailed course has a syllabus page linked from its card', async () => {
  const page = await get('/syllabus/ba');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('Content-Type'), /^text\/html/);
  const html = await page.text();
  assert.equal(html.match(/class="syl-module"/g).length, 12);
  assert.match(html, /href="\/\?course=ba#apply"/);
  assert.match(await (await get('/')).text(), /href="\/syllabus\/ba"/);
  assert.equal((await get('/syllabus/qa')).status, 404);
});

test('HEAD returns headers without a body', async () => {
  const response = await get('/', { method: 'HEAD' });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), '');
});

test('unknown paths return 404 and other methods return 405', async () => {
  assert.equal((await get('/missing')).status, 404);
  assert.equal((await get('/../server/inquiries.js')).status, 404);
  const post = await get('/', { method: 'POST' });
  assert.equal(post.status, 405);
  assert.equal(post.headers.get('Allow'), 'GET, HEAD');
});

test('the inquiry route accepts only POST and rejects other origins', async () => {
  const read = await get('/api/inquiries');
  assert.equal(read.status, 405);
  assert.equal(read.headers.get('Allow'), 'POST');
  const foreign = await get('/api/inquiries', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://attacker.example' }, body: '{}'
  });
  assert.equal(foreign.status, 403);
  const form = await get('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: '{}' });
  assert.equal(form.status, 415);
});

test('numbers in course facts are wrapped for animation without breaking escaped text', async () => {
  const { withNumbers } = await import('../src/escape.js');
  assert.equal(withNumbers("it's 24 & 48"), 'it&#39;s <span class="num">24</span> &amp; <span class="num">48</span>');
});
