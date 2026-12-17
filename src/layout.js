export function renderHeader() {
  return `<header style="position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--border)">
  <div class="wrap" style="display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:76px">
    <a href="#top" aria-label="Online Academy — მთავარი" style="display:inline-flex;align-items:center;gap:10px;min-height:44px;color:var(--text);text-decoration:none">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" style="fill:var(--logo-bg)"></rect><rect x="7" y="9" width="8" height="8" rx="2" fill="#60A5FA"></rect><rect x="17" y="15" width="8" height="8" rx="2" fill="#5EEAD4"></rect><path d="M15 13h4v2" stroke="#FFFFFF" stroke-width="1.5" fill="none"></path></svg>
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
      <button class="theme-toggle" type="button" aria-pressed="false" aria-label="მუქი რეჟიმი" title="მუქი რეჟიმი">
        <svg class="icon-moon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"></path></svg>
        <svg class="icon-sun" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>
      </button>
      <button class="burger" type="button" aria-controls="mobile-menu" aria-expanded="false" aria-label="მენიუს გახსნა" style="width:48px;height:48px;align-items:center;justify-content:center;border:1px solid var(--border-strong);border-radius:10px;background:var(--surface);color:var(--text);cursor:pointer">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="menu-open-icon" d="M4 7h16M4 12h16M4 17h16"></path><path class="menu-close-icon" d="M6 6l12 12M18 6L6 18"></path></svg>
      </button>
    </div>
  </div>
  <nav id="mobile-menu" hidden class="mobile-menu" aria-label="მობილური ნავიგაცია" style="border-top:1px solid var(--border);background:var(--surface);box-shadow:0 12px 24px rgba(15,23,42,0.08)">
    <div class="wrap" style="display:flex;flex-direction:column;gap:4px;padding-top:12px;padding-bottom:20px">
      <a class="navlink" href="#courses" style="min-height:52px;font-size:18px;padding:0 8px;border-bottom:1px solid var(--surface-muted);border-radius:0">კურსები</a>
      <a class="navlink" href="#lecturers" style="min-height:52px;font-size:18px;padding:0 8px;border-bottom:1px solid var(--surface-muted);border-radius:0">ლექტორები</a>
      <a class="navlink" href="#process" style="min-height:52px;font-size:18px;padding:0 8px;border-bottom:1px solid var(--surface-muted);border-radius:0">როგორ ვსწავლობთ</a>
      <a class="navlink" href="#faq" style="min-height:52px;font-size:18px;padding:0 8px;border-radius:0">კითხვები</a>
      <a class="btn btn-primary" href="#apply" style="margin-top:12px;width:100%">დატოვე განაცხადი</a>
    </div>
  </nav>
</header>`;
}

export function renderFooter() {
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="g12 footer-columns">
      <div class="s5 footer-brand">
        <span class="footer-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1E293B"></rect><rect x="7" y="9" width="8" height="8" rx="2" fill="#60A5FA"></rect><rect x="17" y="15" width="8" height="8" rx="2" fill="#5EEAD4"></rect><path d="M15 13h4v2" stroke="#FFFFFF" stroke-width="1.5" fill="none"></path></svg>
          <span>Online Academy</span>
        </span>
        <p>ონლაინ IT აკადემია — IT ბიზნეს ანალიზი და Manual QA.</p>
      </div>
      <div class="s3">
        <p class="footer-heading">კონტაქტი</p>
        <ul class="footer-list">
          <li>[ელფოსტა]</li>
          <li>[ტელეფონი]</li>
        </ul>
      </div>
      <div class="s4">
        <p class="footer-heading">სოციალური ქსელები</p>
        <ul class="footer-list">
          <li>[Facebook ბმული]</li>
          <li>[LinkedIn ბმული]</li>
          <li>[Instagram ბმული]</li>
        </ul>
      </div>
    </div>
    <div class="g12 footer-bottom">
      <span class="s5 footer-copyright">© <span id="year"></span> Online Academy</span>
      <div class="s7 footer-policies">
        <button type="button" class="linkbtn" data-policy="privacy">კონფიდენციალურობა</button>
        <button type="button" class="linkbtn" data-policy="terms">სწავლისა და გადახდის პირობები</button>
      </div>
    </div>
  </div>
</footer>
<a href="#top" class="totop" hidden aria-label="მაღლა დაბრუნება" title="მაღლა დაბრუნება">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>
</a>
<div class="toast" id="toast" hidden>
  <span class="toast-icon" aria-hidden="true"></span>
  <span class="toast-text"></span>
  <button type="button" class="toast-close" aria-label="შეტყობინების დახურვა"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
</div>
<div class="sticky-cta" hidden style="z-index:15;padding:12px 20px 16px;background:var(--surface);border-top:1px solid var(--border);box-shadow:0 -8px 20px rgba(15,23,42,0.06)">
  <a class="btn btn-primary" href="#apply" style="width:100%">დატოვე განაცხადი</a>
</div>`;
}

export function renderPolicyDialog() {
  return `<dialog id="policy" aria-labelledby="policy-title">
  <header class="policy-header">
    <div>
      <h2 id="policy-title"></h2>
    </div>
    <button id="dismiss-policy" type="button" aria-label="დახურვა" autofocus>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>
  </header>
  <div class="policy-body" id="privacy-text">
    <p>ბოლო განახლება: <span class="ph">[თარიღი]</span></p>
    <h3>რა მონაცემებს ვაგროვებთ</h3>
    <p>განაცხადის ფორმით ვიღებთ შენს სახელს, ტელეფონის ნომერს და სასურველ კურსს. <span class="ph">[დასადასტურებელია]</span></p>
    <h3>რისთვის ვიყენებთ მონაცემებს</h3>
    <p><span class="ph">[ტექსტი: მონაცემების გამოყენების მიზანი]</span></p>
    <h3>შენახვის ვადა</h3>
    <p><span class="ph">[ვადა და შენახვის წესი]</span></p>
    <h3>შენი უფლებები</h3>
    <p><span class="ph">[ტექსტი: მონაცემების ნახვა, შესწორება, წაშლა]</span></p>
    <h3>კონტაქტი</h3>
    <p><span class="ph">[ელფოსტა]</span> · <span class="ph">[ტელეფონი]</span></p>
  </div>
  <div class="policy-body" id="terms-text">
    <p>ბოლო განახლება: <span class="ph">[თარიღი]</span></p>
    <h3>ჩარიცხვა</h3>
    <p>განაცხადის მიღების შემდეგ დაგიკავშირდებით ჩარიცხვის დეტალების შესათანხმებლად. <span class="ph">[დასადასტურებელია]</span></p>
    <h3>გადახდა</h3>
    <p><span class="ph">[გადახდის პირობები]</span></p>
    <h3>გაუქმება და თანხის დაბრუნება</h3>
    <p><span class="ph">[პირობები]</span></p>
    <h3>სწავლის პირობები</h3>
    <p><span class="ph">[დასწრება, დავალებები, სერტიფიკატის პირობები]</span></p>
  </div>
  <div class="policy-actions">
    <button class="btn btn-secondary" type="button" id="close-policy">დახურვა</button>
  </div>
</dialog>`;
}
