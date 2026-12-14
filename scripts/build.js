import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { renderPage } from '../src/page.js';
import { syllabusPages } from '../src/syllabus.js';

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const assets = {
  '/index.html': [types['.html'], Buffer.from(renderPage()).toString('base64')]
};
for (const [route, html] of syllabusPages) assets[route] = [types['.html'], Buffer.from(html).toString('base64')];
for (const file of await readdir('public', { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const name = path.join(file.parentPath, file.name);
  const route = '/' + path.relative('public', name).split(path.sep).join('/');
  assets[route] = [types[path.extname(name)], (await readFile(name)).toString('base64')];
}
const inquiries = await readFile('server/inquiries.js', 'utf8');
const worker = await readFile('server/worker.js', 'utf8');
await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/index.js', 'const assets = ' + JSON.stringify(assets) + ';\n' + inquiries + '\n' + worker.replace("import { saveInquiry } from './inquiries.js';", ''));
