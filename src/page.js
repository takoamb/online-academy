import { renderHeader, renderFooter, renderPolicyDialog } from './layout.js';
import { renderHero, renderLecturers, renderLearningFormat } from './school.js';
import { renderCourses } from './courses.js';
import { renderFaq } from './faq.js';
import { renderApplication } from './application.js';

export function renderPage() {
  return `<!doctype html>
<html lang="ka">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Online Academy — IT ბიზნეს ანალიზი და Manual QA</title>
    <meta name="description" content="შეადარე IT ბიზნეს ანალიზისა და Manual QA-ის ონლაინ კურსები, გაეცანი პროგრამებს და დატოვე განაცხადი.">
    <meta name="theme-color" content="#F8FAFC">
    <script>
      try {
        const saved = localStorage.getItem('theme');
        const theme = saved === 'dark' || saved === 'light' ? saved : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.dataset.theme = theme;
      } catch {}
    </script>
    <link rel="stylesheet" href="/styles.css">
    <script type="module" src="/app.js"></script>
  </head>
  <body>
    <div style="width:100%">
      <div class="page" style="width:100%;min-height:100%;background:var(--bg);color:var(--text);font-family:'Noto Sans Georgian','Noto Sans',system-ui,sans-serif;font-size:17px;line-height:1.7">
        <a class="skip" href="#main">გადადი მთავარ შინაარსზე</a>
        ${renderHeader()}
        <main id="main">
          ${renderHero()}
          ${renderCourses()}
          ${renderLecturers()}
          ${renderLearningFormat()}
          ${renderFaq()}
          ${renderApplication()}
        </main>
        ${renderFooter()}
      </div>
    </div>
    ${renderPolicyDialog()}
  </body>
</html>`;
}
