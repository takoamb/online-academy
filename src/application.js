import { courses } from './content.js';
import { escapeHtml } from './escape.js';

export function renderApplication() {
  return `<section id="apply" class="sec anchor">
  <div class="wrap g12" style="row-gap:40px;align-items:start">
    <div class="s5" style="display:flex;flex-direction:column;gap:16px">
      <p class="eyebrow">განაცხადი</p>
      <h2 class="h2">გაინტერესებს კურსი?</h2>
      <p style="font-size:18px;color:#475569">დატოვე საკონტაქტო ინფორმაცია და დაგიკავშირდებით დეტალების გასაცნობად.</p>
      <ol style="list-style:none;padding:0;margin-top:16px;display:flex;flex-direction:column;gap:16px">
        <li style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:32px;height:32px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">1</span><span style="font-size:16px;color:#334155;padding-top:3px">შეავსე ფორმა — 1 წუთზე ნაკლები</span></li>
        <li style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:32px;height:32px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">2</span><span style="font-size:16px;color:#334155;padding-top:3px">დაგიკავშირდებით და გიპასუხებთ კითხვებზე</span></li>
        <li style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:32px;height:32px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">3</span><span style="font-size:16px;color:#334155;padding-top:3px">ერთად შევათანხმებთ ჩარიცხვისა და გადახდის დეტალებს</span></li>
      </ol>
    </div>
    <div class="s7">
      <div class="formcard">
        <form id="inquiry">
          <h3>განაცხადის ფორმა</h3>
          <p class="hint">* სავალდებულო ველები</p>
          <div class="formfield">
            <label class="lbl" for="student-name">სახელი *</label>
            <input class="inp" id="student-name" name="name" autocomplete="name" maxlength="100" required>
          </div>
          <div class="formfield">
            <label class="lbl" for="student-phone">ტელეფონი *</label>
            <input class="inp" id="student-phone" name="phone" type="tel" autocomplete="tel" maxlength="32" required aria-describedby="phone-hint">
            <p id="phone-hint" class="hint">შეიყვანე ნომერი ქვეყნის კოდით, მაგ.: +995 5XX XX XX XX.</p>
          </div>
          <fieldset><legend class="lbl">სასურველი კურსი *</legend>
            <div class="choices">
              ${courses.map(course => `<label class="opt"><input type="radio" name="course" value="${course.id}" required><span>${escapeHtml(course.title)}</span> <span class="tag tag-${course.id}">${course.id.toUpperCase()}</span></label>`).join('')}
              <label class="opt"><input type="radio" name="course" value="help" required><span>არჩევაში დახმარება მჭირდება</span></label>
            </div>
          </fieldset>
          <p id="form-error" class="errtxt" role="alert" hidden></p>
          <button type="submit" class="btn btn-primary">განაცხადის გაგზავნა</button>
          <p class="hint">გაეცანი <button type="button" class="linkbtn" data-policy="privacy">კონფიდენციალურობის პოლიტიკას</button>.</p>
        </form>
        <div id="receipt" hidden tabindex="-1" role="status">
          <h3>განაცხადი მიღებულია!</h3>
          <p>არჩეული მიმართულება: <strong id="receipt-course"></strong></p>
          <p>აკადემია მითითებულ ნომერზე დაგიკავშირდება.</p>
          <button type="button" class="linkbtn" id="new-inquiry">ახალი განაცხადის გაგზავნა</button>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
