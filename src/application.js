import { courses } from './content.js';
import { escapeHtml } from './escape.js';

function alertIcon(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5M12 16.5v.5"></path></svg>`;
}

function fieldError(id) {
  return `<p id="${id}" class="errtxt" hidden>${alertIcon(16)}<span></span></p>`;
}

export function renderApplication() {
  return `<section id="apply" class="sec anchor">
  <div class="wrap g12" style="row-gap:40px;align-items:start">
    <div class="s5" style="display:flex;flex-direction:column;gap:16px">
      <p class="eyebrow">განაცხადი</p>
      <h2 class="h2">გაინტერესებს კურსი?</h2>
      <p style="font-size:18px;color:var(--text-muted)">დატოვე საკონტაქტო ინფორმაცია და დაგიკავშირდებით დეტალების გასაცნობად.</p>
      <ol style="list-style:none;padding:0;margin-top:16px;display:flex;flex-direction:column;gap:16px">
        <li style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:32px;height:32px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">1</span><span style="font-size:16px;color:var(--text-2);padding-top:3px">შეავსე ფორმა — 1 წუთზე ნაკლები</span></li>
        <li style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:32px;height:32px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">2</span><span style="font-size:16px;color:var(--text-2);padding-top:3px">დაგიკავშირდებით და გიპასუხებთ კითხვებზე</span></li>
        <li style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:32px;height:32px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">3</span><span style="font-size:16px;color:var(--text-2);padding-top:3px">ერთად შევათანხმებთ ჩარიცხვისა და გადახდის დეტალებს</span></li>
      </ol>
    </div>
    <div class="s7">
      <div class="formcard">
        <form id="inquiry" method="post" action="/api/inquiries" novalidate aria-busy="false">
          <div class="form-heading">
            <h3>განაცხადის ფორმა</h3>
            <p class="hint"><span class="req" aria-hidden="true">*</span> სავალდებულო ველები</p>
          </div>
          <div id="validation-summary" class="form-alert" role="alert" hidden>
            ${alertIcon(20)}<span></span>
          </div>
          <div id="form-error" class="form-alert form-failure" role="alert" hidden>
            <span>${alertIcon(20)}განაცხადი ვერ გაიგზავნა. სცადე ხელახლა.</span>
            <button type="submit" class="btn btn-secondary" id="retry-inquiry">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4"></path></svg>
              სცადე ხელახლა
            </button>
          </div>
          <div class="formfield">
            <label class="lbl" for="student-name">სახელი<span class="req" aria-hidden="true">*</span></label>
            <input class="inp" id="student-name" name="name" autocomplete="name" maxlength="100" required>
            ${fieldError('name-error')}
          </div>
          <div class="formfield">
            <label class="lbl" for="student-phone">ტელეფონი<span class="req" aria-hidden="true">*</span></label>
            <p id="phone-hint" class="hint">შეიყვანე ნომერი ქვეყნის კოდით, მაგ.: +995 5XX XX XX XX. მიიღება საერთაშორისო ნომრებიც.</p>
            <input class="inp" id="student-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="32" required aria-describedby="phone-hint">
            ${fieldError('phone-error')}
          </div>
          <fieldset id="course-options">
            <legend class="lbl">სასურველი კურსი<span class="req" aria-hidden="true">*</span></legend>
            <div class="choices">
              ${courses.map(course => `<label class="opt">
                <input type="radio" name="course" value="${course.id}" required>
                <span>${escapeHtml(course.title)}</span>
                <span class="tag tag-${course.id}">${course.id.toUpperCase()}</span>
              </label>`).join('')}
              <label class="opt">
                <input type="radio" name="course" value="help" required>
                <span>არჩევაში დახმარება მჭირდება</span>
              </label>
              ${fieldError('course-error')}
            </div>
          </fieldset>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary" id="submit-inquiry">
              <span class="spin" hidden aria-hidden="true"></span><span id="submit-label">გაგზავნე განაცხადი</span>
            </button>
            <p class="hint">გაეცანი <button type="button" class="linkbtn" data-policy="privacy">კონფიდენციალურობის პოლიტიკას</button>.</p>
          </div>
        </form>
        <div id="receipt" hidden tabindex="-1" role="status">
          <span class="receipt-icon" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg></span>
          <h3>განაცხადი მიღებულია!</h3>
          <p>მალე დაგიკავშირდებით კურსის დეტალების გასაცნობად.</p>
          <p class="receipt-course">არჩეული მიმართულება: <strong id="receipt-course"></strong></p>
          <button type="button" class="linkbtn" id="new-inquiry">ახალი განაცხადის გაგზავნა</button>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
