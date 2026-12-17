// Lists content that must be filled in before public launch.
// Exits with code 1 while any placeholder or draft label remains on the page.
import { renderPage } from '../src/page.js';
import { syllabusPages } from '../src/syllabus.js';

const html = renderPage() + syllabusPages.map(([, page]) => page).join('');
const placeholders = new Map();
for (const [text] of html.matchAll(/\[[^\]<>"=]{2,}\]/g)) {
  placeholders.set(text, (placeholders.get(text) ?? 0) + 1);
}
const drafts = (html.match(/class="draft"/g) ?? []).length;
const homepage = renderPage();
const head = homepage.slice(0, homepage.indexOf('</head>'));
const missingHead = [
  ['favicon', /rel="icon"/],
  ['Open Graph tags', /property="og:/]
].filter(([, pattern]) => !pattern.test(head)).map(([name]) => name);

for (const [text, count] of placeholders) console.log(`placeholder ${count}× ${text}`);
if (drafts) console.log(`draft label ${drafts}× "სამუშაო ვერსია"`);
for (const name of missingHead) console.log(`missing ${name}`);

const open = placeholders.size + (drafts ? 1 : 0) + missingHead.length;
console.log(open ? `\n${open} launch item(s) open.` : 'No open launch items on the page.');
process.exitCode = open ? 1 : 0;
