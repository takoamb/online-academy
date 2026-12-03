export function renderHeader() {
  return `<header style="position:sticky;top:0;z-index:20;background:#F8FAFC;border-bottom:1px solid #E2E8F0">
  <div class="wrap" style="display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:76px">
    <a href="#top" aria-label="Online Academy — მთავარი" style="display:inline-flex;align-items:center;gap:10px;min-height:44px;color:#0F172A;text-decoration:none">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#0F172A"></rect><rect x="7" y="9" width="8" height="8" rx="2" fill="#60A5FA"></rect><rect x="17" y="15" width="8" height="8" rx="2" fill="#5EEAD4"></rect><path d="M15 13h4v2" stroke="#FFFFFF" stroke-width="1.5" fill="none"></path></svg>
      <span style="font-size:18px;font-weight:700;line-height:1.3">Online Academy</span>
    </a>
    <nav class="nav-desktop" aria-label="მთავარი ნავიგაცია" style="display:flex;align-items:center;gap:4px">
      <a class="navlink" href="#courses">კურსები</a>
      <a class="navlink" href="#lecturers">ლექტორები</a>
      <a class="navlink" href="#process">როგორ ვსწავლობთ</a>
      <a class="navlink" href="#faq">კითხვები</a>
    </nav>
    <div style="display:flex;align-items:center;gap:8px">
      <a class="btn btn-primary hdr-cta" href="#apply">დატოვე განაცხადი</a>
      <button class="burger" type="button" aria-controls="mobile-menu" aria-expanded="false" aria-label="მენიუს გახსნა" style="width:48px;height:48px;align-items:center;justify-content:center;border:1px solid #CBD5E1;border-radius:10px;background:#FFFFFF;color:#0F172A;cursor:pointer">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>
      </button>
    </div>
  </div>
  <nav id="mobile-menu" hidden class="mobile-menu" aria-label="მობილური ნავიგაცია" style="border-top:1px solid #E2E8F0;background:#FFFFFF;box-shadow:0 12px 24px rgba(15,23,42,0.08)">
    <div class="wrap" style="display:flex;flex-direction:column;gap:4px;padding-top:12px;padding-bottom:20px">
      <a class="navlink" href="#courses" style="min-height:52px;font-size:18px;padding:0 8px;border-bottom:1px solid #F1F5F9;border-radius:0">კურსები</a>
      <a class="navlink" href="#lecturers" style="min-height:52px;font-size:18px;padding:0 8px;border-bottom:1px solid #F1F5F9;border-radius:0">ლექტორები</a>
      <a class="navlink" href="#process" style="min-height:52px;font-size:18px;padding:0 8px;border-bottom:1px solid #F1F5F9;border-radius:0">როგორ ვსწავლობთ</a>
      <a class="navlink" href="#faq" style="min-height:52px;font-size:18px;padding:0 8px;border-radius:0">კითხვები</a>
      <a class="btn btn-primary" href="#apply" style="margin-top:12px;width:100%">დატოვე განაცხადი</a>
    </div>
  </nav>
</header>`;
}

export function renderFooter() {
  return `<footer class="footer-pad" style="background:#0F172A;color:#E2E8F0;padding-top:64px;padding-bottom:40px">
  <div class="wrap" style="display:flex;flex-direction:column;gap:40px">
    <div class="g12" style="row-gap:32px">
      <div class="s5" style="display:flex;flex-direction:column;gap:12px">
        <span style="display:inline-flex;align-items:center;gap:10px">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1E293B"></rect><rect x="7" y="9" width="8" height="8" rx="2" fill="#60A5FA"></rect><rect x="17" y="15" width="8" height="8" rx="2" fill="#5EEAD4"></rect><path d="M15 13h4v2" stroke="#FFFFFF" stroke-width="1.5" fill="none"></path></svg>
          <span style="font-size:18px;font-weight:700;color:#FFFFFF">Online Academy</span>
        </span>
        <p style="font-size:15px;color:#CBD5E1;max-width:360px">ონლაინ IT აკადემია — IT ბიზნეს ანალიზი და Manual QA.</p>
      </div>
      <div class="s4" style="display:flex;flex-direction:column;gap:4px">
        <p style="font-size:14px;font-weight:600;color:#94A3B8;margin-bottom:4px">კონტაქტი</p>
        <a href="#apply" style="color:white">დატოვე განაცხადი</a>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 24px;padding-top:24px;border-top:1px solid #1E293B;font-size:14px">
      <span style="color:#94A3B8">© <span id="year"></span> Online Academy</span>
      <div style="display:flex;flex-wrap:wrap;gap:0 24px">
        <button type="button" class="linkbtn" data-policy="privacy" style="color:#E2E8F0;font-size:14px">კონფიდენციალურობა</button>
        <button type="button" class="linkbtn" data-policy="terms" style="color:#E2E8F0;font-size:14px">სწავლისა და გადახდის პირობები</button>
      </div>
    </div>
  </div>
</footer>
<div class="dock" style="position:sticky;bottom:0;z-index:16;height:0">
  <a href="#top" class="totop" hidden aria-label="მაღლა დაბრუნება" title="მაღლა დაბრუნება">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>
  </a>
</div>
<div class="sticky-cta" hidden style="position:sticky;bottom:0;z-index:15;padding:12px 20px 16px;background:#FFFFFF;border-top:1px solid #E2E8F0;box-shadow:0 -8px 20px rgba(15,23,42,0.06)">
  <a class="btn btn-primary" href="#apply" style="width:100%">დატოვე განაცხადი</a>
</div>`;
}

export function renderPolicyDialog() {
  return `<dialog id="policy" aria-labelledby="policy-title">
  <h2 id="policy-title"></h2>
  <div class="policy-body" id="privacy-text"><p>განაცხადის ფორმა ინახავს შენს სახელს, ტელეფონის ნომერსა და სასურველ კურსს, რათა აკადემიამ კურსის შესახებ დაგიკავშირდეს.</p><p>ეს პოლიტიკის სამუშაო ვერსიაა. შენახვის ვადა და საკონტაქტო ინფორმაცია გამოქვეყნებამდე დაზუსტდება.</p></div>
  <div class="policy-body" id="terms-text"><p>განაცხადის მიღების შემდეგ აკადემია დაგიკავშირდება ჩარიცხვისა და გადახდის დეტალების შესათანხმებლად.</p><p>სწავლის, გადახდისა და გაუქმების საბოლოო პირობები გამოქვეყნებამდე დაზუსტდება.</p></div>
  <button class="btn btn-secondary" type="button" id="close-policy">დახურვა</button>
</dialog>`;
}
