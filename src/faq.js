import { faqs } from './content.js';
import { escapeHtml } from './escape.js';

function renderQuestion({ question, answer }, index) {
  const number = index + 1;
  return `<div class="item">
  <h3 style="font-size:inherit;font-weight:inherit"><button type="button" class="q" id="faq-q${number}" aria-expanded="false" aria-controls="faq-a${number}"><span>${escapeHtml(question)}</span><span class="ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg></span></button></h3>
  <div hidden id="faq-a${number}" role="region" aria-labelledby="faq-q${number}" class="a">${escapeHtml(answer)}</div>
</div>`;
}

export function renderFaq() {
  return `<div id="faq" class="anchor" style="background:var(--surface);border-top:1px solid var(--border);border-bottom:1px solid var(--border)">
  <section class="sec" style="padding-top:96px;padding-bottom:96px;background:var(--surface);color:var(--text);font-family:'Noto Sans Georgian','Noto Sans',system-ui,sans-serif;font-size:17px;line-height:1.7">
    <div class="wrap g12" style="row-gap:32px;align-items:start">
      <div class="s4" style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">
        <p class="eyebrow">კითხვები</p>
        <h2 class="h2">ხშირად დასმული კითხვები</h2>
        <p style="font-size:16px;color:var(--text-muted)">ვერ იპოვე პასუხი? დატოვე განაცხადი და დაგიკავშირდებით.</p>
        <span class="draft">პასუხები დასადასტურებელია</span>
      </div>
      <div class="s8" style="border-top:1px solid var(--border)">
        ${faqs.map(renderQuestion).join('')}
      </div>
    </div>
  </section>
</div>`;
}
