import { courses } from './content.js';
import { escapeHtml, withNumbers } from './escape.js';
import { renderSplit, byMonth, monthLabel, themeScript } from './parts.js';

const check = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>`;
const logo = `<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" style="fill:var(--logo-bg)"></rect><rect x="7" y="9" width="8" height="8" rx="2" fill="#60A5FA"></rect><rect x="17" y="15" width="8" height="8" rx="2" fill="#5EEAD4"></rect><path d="M15 13h4v2" stroke="#FFFFFF" stroke-width="1.5" fill="none"></path></svg>`;

const list = (items) => items.map(item => `<li>${check}<span>${escapeHtml(item)}</span></li>`).join('');

function renderModule({ module, index }) {
  return `<li><details class="syl-module">
  <summary>
    <span class="syl-n" aria-hidden="true">${index + 1}</span>
    <span class="syl-head"><span class="syl-title">${escapeHtml(module.title)}</span><span class="syl-when">${escapeHtml(module.when)}</span></span>
    <svg class="syl-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
  </summary>
  <div class="syl-body">
    <ul class="syl-topics">${module.topics.map(topic => `<li>${escapeHtml(topic)}</li>`).join('')}</ul>
    <p class="syl-practice"><strong>პრაქტიკა:</strong> ${escapeHtml(module.practice)}</p>
  </div>
</details></li>`;
}

function renderPreview(preview) {
  return `<div class="syl-preview">
  <article class="syl-doc">
    <p class="syl-doc-type">BRD · ბიზნეს მოთხოვნების დოკუმენტი</p>
    <h4>სარჩევი</h4>
    <ol>${preview.brd.map(section => `<li>${escapeHtml(section)}</li>`).join('')}</ol>
  </article>
  <article class="syl-doc">
    <p class="syl-doc-type">User Story · Jira</p>
    <p class="syl-story">${escapeHtml(preview.story)}</p>
    <h4>Acceptance Criteria</h4>
    <ul class="syl-gwt">${preview.criteria.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul>
  </article>
  <article class="syl-doc syl-doc-empty"><p>${escapeHtml(preview.sample)}</p></article>
</div>`;
}

export function renderSyllabusPage(course) {
  const { syllabus } = course;
  const apply = `/?course=${course.id}#apply`;
  const facts = [...syllabus.summary, ['კურსის ღირებულება', course.price], ['ლექტორი', course.lecturer]];
  return `<!doctype html>
<html lang="ka">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(course.title)} — სილაბუსი · Online Academy</title>
    <meta name="description" content="${escapeHtml(course.title)}: ${course.modules.length} მოდული, პრაქტიკული დავალებები, ფინალური პროექტი და შეფასების სისტემა.">
    ${themeScript}
    <link rel="stylesheet" href="/styles.css">
    <script type="module" src="/motion.js"></script>
    <script type="module" src="/syllabus.js"></script>
  </head>
  <body class="syl">
    <a class="skip" href="#main">გადადი მთავარ შინაარსზე</a>
    <header class="syl-header">
      <div class="wrap">
        <a href="/" class="syl-brand" aria-label="Online Academy — მთავარი">${logo}<span>Online Academy</span></a>
        <a class="btn btn-primary" href="${apply}">დატოვე განაცხადი</a>
      </div>
    </header>
    <main id="main" class="wrap syl-main">
      <a class="textlink syl-back" href="/#courses">← ყველა კურსი</a>
      <section class="syl-intro" aria-labelledby="syl-title">
        <p class="eyebrow">სილაბუსი · ${escapeHtml(course.badge)}</p>
        <h1 id="syl-title" class="h1">${escapeHtml(course.title)}</h1>
        <p class="syl-subtitle">${escapeHtml(course.subtitle)}</p>
        <p class="syl-lead">${escapeHtml(syllabus.intro)}</p>
        <dl class="syl-facts">
          ${facts.map(([term, value]) => `<div><dt>${escapeHtml(term)}</dt><dd>${withNumbers(value)}</dd></div>`).join('')}
        </dl>
        ${syllabus.split ? renderSplit(syllabus.split) : ''}
        <div class="syl-actions">
          <a class="btn btn-primary" href="${apply}">მაინტერესებს კურსი</a>
          <button type="button" class="btn btn-secondary" onclick="print()">ამობეჭდვა / PDF</button>
        </div>
      </section>

      <section aria-labelledby="syl-outcomes">
        <h2 id="syl-outcomes" class="h2">რას შეძლებ კურსის შემდეგ</h2>
        <ul class="syl-checks">${list(syllabus.outcomes)}</ul>
      </section>

      <section aria-labelledby="syl-program">
        <h2 id="syl-program" class="h2">პროგრამა</h2>
        <div class="syl-toolbar"><p>${course.modules.length} მოდული · დააჭირე მოდულს თემების სანახავად</p><button type="button" class="linkbtn" id="toggle-modules" hidden>ყველას გახსნა</button></div>
        ${byMonth(course.modules).map(group => `<h3 class="syl-month">${escapeHtml(monthLabel(group))}</h3>
        <ol class="syl-modules">${group.items.map(renderModule).join('')}</ol>`).join('')}
      </section>

      <section aria-labelledby="syl-project">
        <h2 id="syl-project" class="h2">ფინალური პროექტი</h2>
        <p>${escapeHtml(syllabus.project.description)}</p>
        <p>${escapeHtml(syllabus.project.themes)}</p>
        <h3 class="syl-h3">რას მოამზადებ პროექტში</h3>
        <ul class="syl-checks syl-cols">${list(syllabus.project.deliverables)}</ul>
        ${syllabus.project.preview ? `<h3 class="syl-h3">როგორ გამოიყურება ნამუშევარი</h3>${renderPreview(syllabus.project.preview)}` : ''}
      </section>

      <section aria-labelledby="syl-tools">
        <h2 id="syl-tools" class="h2">ინსტრუმენტები</h2>
        <ul class="syl-tools">${syllabus.tools.map(([name, use]) => `<li><strong>${escapeHtml(name)}</strong><span>${escapeHtml(use)}</span></li>`).join('')}</ul>
      </section>

      <section aria-labelledby="syl-grading">
        <h2 id="syl-grading" class="h2">შეფასება</h2>
        <table class="syl-table">
          <thead><tr><th scope="col">კომპონენტი</th><th scope="col">წილი</th></tr></thead>
          <tbody>${syllabus.assessment.map(([part, weight]) => `<tr><td>${escapeHtml(part)}</td><td>${escapeHtml(weight)}</td></tr>`).join('')}</tbody>
        </table>
        <p class="syl-pass">${escapeHtml(syllabus.passScore)}</p>
      </section>

      <section class="syl-cta" aria-labelledby="syl-cta">
        <h2 id="syl-cta" class="h2">გაინტერესებს კურსი?</h2>
        <p>დატოვე საკონტაქტო ინფორმაცია და დაგიკავშირდებით დეტალების გასაცნობად.</p>
        <a class="btn btn-primary btn-lg" href="${apply}">დატოვე განაცხადი</a>
      </section>
    </main>
    <footer class="syl-footer"><div class="wrap">© ${new Date().getFullYear()} Online Academy · <a href="/">მთავარი გვერდი</a></div></footer>
  </body>
</html>`;
}

export const syllabusPages = courses.filter(course => course.syllabus)
  .map(course => [`/syllabus/${course.id}`, renderSyllabusPage(course)]);
