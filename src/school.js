import { lecturers } from './content.js';
import { escapeHtml } from './escape.js';

export function renderHero() {
  return `<section id="top" class="anchor hero" style="position:relative;overflow:hidden;min-height:600px;display:flex;align-items:center;padding-top:96px;padding-bottom:96px;background:var(--border)">
  <div aria-hidden="true" class="hero-ph" style="position:absolute;top:0;left:0;width:100%;height:100%;background-color:var(--hero-ph)">
    <div class="hero-ph-label" style="position:absolute;right:40px;bottom:32px;display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:10px;background:var(--surface);border:1px dashed var(--border-input);color:var(--text-muted);font-size:14px;font-weight:600;line-height:1.4">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5-5-8 8"></path></svg>
      [ფონის ფოტო — ჩასვი სურათი]
    </div>
  </div>
  <div aria-hidden="true" class="hero-scrim" style="position:absolute;top:0;left:0;width:100%;height:100%"></div>
  <div class="wrap g12" style="position:relative;align-items:center;row-gap:40px">
    <div class="s7 hero-text" style="display:flex;flex-direction:column;gap:20px;align-items:flex-start">
      <p class="eyebrow" style="display:inline-flex;align-items:center;gap:8px;padding:4px 12px;border-radius:999px;background:var(--tint-indigo);border:1px solid var(--border-indigo)">ონლაინ IT აკადემია</p>
      <h1 class="h1" style="max-width:640px">შეიძინე პრაქტიკული უნარები IT-ში</h1>
      <p style="font-size:19px;line-height:1.7;color:var(--text-muted);max-width:580px">IT ბიზნეს ანალიზისა და პროგრამული უზრუნველყოფის ტესტირების კურსები პრაქტიკოს ლექტორებთან.</p>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;margin-top:8px;width:100%">
        <a class="btn btn-primary btn-lg" href="#courses">აირჩიე კურსი
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"></path></svg>
        </a>
        <a class="textlink" href="#lecturers">გაიცანი ლექტორები</a>
      </div>
    </div>
  </div>
</section>`;
}

const lecturerThemes = { ba: ['var(--tint-blue)', 'var(--accent)'], qa: ['var(--tint-teal)', 'var(--teal)'] };

function renderPhoto(lecturer) {
  if (lecturer.photo) return `<img class="lecturer-photo" src="${escapeHtml(lecturer.photo)}" alt="${escapeHtml(lecturer.name)}" width="112" height="112" loading="lazy">`;
  return `<div class="lecturer-photo lecturer-photo-empty" role="img" aria-label="ლექტორის ფოტოს ადგილი">
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"></path></svg>
    <span>ფოტო</span>
  </div>`;
}

function renderLecturer(lecturer) {
  const [tint, color] = lecturerThemes[lecturer.course];
  return `<article class="s6 lecturer">
    ${renderPhoto(lecturer)}
    <div class="lecturer-text">
      <span class="lecturer-role" style="background:${tint};color:${color}">${escapeHtml(lecturer.role)}</span>
      <h3>${escapeHtml(lecturer.name)}</h3>
      <p class="lecturer-company">${escapeHtml(lecturer.company)}</p>
      <p class="lecturer-experience">${escapeHtml(lecturer.experience)}</p>
      <p class="lecturer-bio">${escapeHtml(lecturer.bio)}</p>
      <p class="lecturer-course">კურსი: <strong>${escapeHtml(lecturer.courseTitle)}</strong></p>
    </div>
  </article>`;
}

export function renderLecturers() {
  return `<section id="lecturers" class="sec anchor" style="background:var(--surface);border-top:1px solid var(--border);border-bottom:1px solid var(--border)">
  <div class="wrap" style="display:flex;flex-direction:column;gap:48px">
    <div style="display:flex;flex-direction:column;gap:12px;max-width:720px">
      <p class="eyebrow">ლექტორები</p>
      <h2 class="h2">გაიცანი ლექტორები</h2>
    </div>
    <div class="g12" style="row-gap:24px">
      ${lecturers.map(renderLecturer).join('')}
    </div>
  </div>
</section>`;
}

export function renderLearningFormat() {
  return `<section id="process" class="sec anchor">
  <div class="wrap" style="display:flex;flex-direction:column;gap:48px">
    <div style="display:flex;flex-direction:column;gap:12px;max-width:720px;align-items:flex-start">
      <p class="eyebrow">სწავლის პროცესი</p>
      <h2 class="h2">როგორ ვსწავლობთ</h2>
    </div>
    <ol class="steps" style="list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px">
      <li style="display:flex;flex-direction:column;gap:12px;padding:28px;background:var(--surface);border:1px solid var(--border);border-radius:16px">
        <span aria-hidden="true" style="width:44px;height:44px;border-radius:12px;background:var(--tint-blue);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px">01</span>
        <h3 style="font-size:20px;line-height:1.4;font-weight:700">გაეცანი თემას</h3>
        <p style="font-size:16px;color:var(--text-muted)">ლექციაზე თემას რეალურ სამუშაო მაგალითებზე დაყრდნობით განვიხილავთ.</p>
      </li>
      <li style="display:flex;flex-direction:column;gap:12px;padding:28px;background:var(--surface);border:1px solid var(--border);border-radius:16px">
        <span aria-hidden="true" style="width:44px;height:44px;border-radius:12px;background:var(--tint-blue);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px">02</span>
        <h3 style="font-size:20px;line-height:1.4;font-weight:700">იმუშავე პრაქტიკულ დავალებაზე</h3>
        <p style="font-size:16px;color:var(--text-muted)">ნასწავლს მაშინვე იყენებ სასწავლო დავალებაში.</p>
      </li>
      <li style="display:flex;flex-direction:column;gap:12px;padding:28px;background:var(--surface);border:1px solid var(--border);border-radius:16px">
        <span aria-hidden="true" style="width:44px;height:44px;border-radius:12px;background:var(--tint-teal);color:var(--teal);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px">03</span>
        <h3 style="font-size:20px;line-height:1.4;font-weight:700">მიიღე უკუკავშირი</h3>
        <p style="font-size:16px;color:var(--text-muted)">ლექტორი განიხილავს შენს ნამუშევარს და გეხმარება მის გაუმჯობესებაში.</p>
      </li>
    </ol>
    <div class="g12" style="row-gap:16px;padding-top:40px;border-top:1px solid var(--border)">
      <h3 class="s4" style="font-size:24px;line-height:1.4;font-weight:700">ჩვენ შესახებ</h3>
      <p class="s8" style="font-size:17px;color:var(--text-muted);max-width:720px">ონლაინ IT აკადემია IT სფეროში მომუშავე პრაქტიკოსებმა — ბიზნეს ანალიტიკოსმა და QA ლექტორმა დააფუძნეს. თავდაპირველად ორ მიმართულებაზე ვფოკუსირდებით: IT ბიზნეს ანალიზსა და პროგრამული უზრუნველყოფის ტესტირებაზე.</p>
    </div>
  </div>
</section>`;
}
