import { courses } from './content.js';
import { escapeHtml, withNumbers } from './escape.js';
import { renderSplit, byMonth, monthLabel } from './parts.js';

const themes = {
  ba: { color: "var(--accent)", tint: "var(--tint-blue)", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="13" width="7" height="7" rx="1.5"></rect><path d="M10 7.5h4.5v5.5"></path></svg>` },
  qa: { color: "var(--teal)", tint: "var(--tint-teal)", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 12l3 3 5-6"></path></svg>` }
};

function renderModule(module) {
  if (typeof module === 'string') return `<span>${escapeHtml(module)}</span>`;
  return `<span class="mod"><span class="mod-title">${escapeHtml(module.title)}</span><span class="mod-when">${escapeHtml(module.when)}</span></span>`;
}

function renderModuleList(course, theme) {
  const item = ({ module, index }) => `<li><span class="n" style="background:${theme.tint};color:${theme.color}">${index + 1}</span>${renderModule(module)}</li>`;
  const list = (items) => `<ol class="mods" start="${items[0].index + 1}" style="list-style:none;padding:0;font-size:16px;line-height:1.5">${items.map(item).join('')}</ol>`;
  if (typeof course.modules[0] === 'string') return list(course.modules.map((module, index) => ({ module, index })));
  return byMonth(course.modules).map(group => `<p class="mods-month">${escapeHtml(monthLabel(group))}</p>${list(group.items)}`).join('');
}

function renderCourseCard(course) {
  const theme = themes[course.id];
  return `<article class="s6 card" aria-labelledby="c-${course.id}-title" style="display:flex;flex-direction:column;gap:18px;padding:28px;background:var(--surface);border:1px solid var(--border);border-radius:16px;border-top:4px solid ${theme.color}">
  <div style="display:flex;flex-direction:column;gap:4px">
    <span style="align-self:flex-start;display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;padding:3px 10px;border-radius:999px;background:${theme.tint};color:${theme.color}">
      ${theme.icon}
      ${escapeHtml(course.badge)}</span>
    <h3 id="c-${course.id}-title" style="font-size:24px;line-height:1.3;font-weight:700">${escapeHtml(course.title)}</h3>
    <p style="font-size:15px;color:var(--text-muted);min-height:26px">${escapeHtml(course.subtitle)}</p>
  </div>
  <p style="font-size:16px;color:var(--text-2);min-height:54px">${escapeHtml(course.description)}</p>
  <div style="display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px">
      <h4 style="font-size:16px;font-weight:700">რას ისწავლი</h4>
    </div>
    <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:8px">
      ${course.outcomes.map(outcome => `<li style="display:flex;gap:10px;align-items:flex-start;font-size:16px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:3px;color:${theme.color}"><path d="M5 12l5 5 9-10"></path></svg>${escapeHtml(outcome)}</li>`).join('')}
    </ul>
  </div>
  <dl class="facts">
    <div><dt>ფორმატი</dt><dd>ონლაინ</dd></div>
    <div><dt>ხანგრძლივობა</dt><dd>${withNumbers(course.duration)}</dd></div>
    <div><dt>განრიგი</dt><dd>${withNumbers(course.schedule)}</dd></div>
    <div><dt>კურსის ღირებულება</dt><dd>${escapeHtml(course.price)}</dd></div>
    <div class="fact-wide"><dt>წინაპირობა</dt><dd>${escapeHtml(course.prerequisite)}</dd></div>
    <div class="fact-wide"><dt>ლექტორი</dt><dd>${escapeHtml(course.lecturer)}</dd></div>
  </dl>
  ${course.syllabus?.split ? renderSplit(course.syllabus.split) : ''}
  <div style="display:flex;flex-direction:column;gap:12px">
    <button type="button" class="acc" aria-expanded="false" aria-controls="${course.id}-syllabus">
      <span>ნახე პროგრამა</span>
      <svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>
    </button>
    <div hidden id="${course.id}-syllabus" role="region" aria-label="${escapeHtml(course.syllabusLabel)}" style="display:flex;flex-direction:column;gap:8px;padding:16px 20px;border:1px solid var(--border);border-radius:12px;background:var(--bg)">
      ${renderModuleList(course, theme)}
      ${course.syllabus ? `<a class="mod-extra textlink" href="/syllabus/${course.id}">სრული სილაბუსი: თემები, პრაქტიკა, ფინალური პროექტი და შეფასება →</a>` : ''}
    </div>
    <a class="btn btn-primary" href="#apply" data-course="${course.id}" style="width:100%">მაინტერესებს კურსი<span class="btn-arrow" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span></a>
  </div>
</article>`;
}

export function renderCourses() {
  return `<div id="courses" class="anchor">
  <section class="sec" style="padding-top:96px;padding-bottom:96px;background:var(--bg);color:var(--text);font-family:'Noto Sans Georgian','Noto Sans',system-ui,sans-serif;font-size:17px;line-height:1.7">
    <div class="wrap" style="display:flex;flex-direction:column;gap:48px">
      <div style="display:flex;flex-direction:column;gap:12px;max-width:720px">
        <p class="eyebrow">კურსები</p>
        <h2 class="h2">აირჩიე შენი მიმართულება</h2>
        <p style="font-size:18px;color:var(--text-muted)">ორივე კურსის ინფორმაცია ერთნაირი თანმიმდევრობითაა — მარტივად შეადარე და აირჩიე.</p>
      </div>
      <div class="g12" style="row-gap:24px;align-items:start">
        ${courses.map(renderCourseCard).join('')}
      </div>
    </div>
  </section>
</div>`;
}
