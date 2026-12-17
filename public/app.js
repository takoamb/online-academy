const one = (selector) => document.querySelector(selector);
const menu = one('#mobile-menu');
const burger = one('.burger');
function setMenu(open) {
  menu.hidden = !open;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'მენიუს დახურვა' : 'მენიუს გახსნა');
}
burger.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    burger.focus();
  }
});
matchMedia('(max-width:900px)').addEventListener('change', () => setMenu(false));
one('#year').textContent = new Date().getFullYear();

const themeToggle = one('.theme-toggle');
const themeColor = one('meta[name="theme-color"]');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  const label = dark ? 'ღია რეჟიმი' : 'მუქი რეჟიმი';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.title = label;
  themeColor.content = dark ? '#0B1120' : '#F8FAFC';
}
applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('theme', theme); } catch {}
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  try { if (localStorage.getItem('theme')) return; } catch {}
  applyTheme(event.matches ? 'dark' : 'light');
});

for (const button of document.querySelectorAll('.acc, .q')) {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const open = panel.hidden;
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (button.matches('.acc')) button.querySelector('span').textContent = open ? 'დამალე პროგრამა' : 'ნახე პროგრამა';
  });
}

const policy = one('#policy');
for (const button of document.querySelectorAll('[data-policy]')) {
  button.addEventListener('click', () => {
    const privacy = button.dataset.policy === 'privacy';
    one('#policy-title').textContent = privacy ? 'კონფიდენციალურობის პოლიტიკა' : 'სწავლისა და გადახდის პირობები';
    one('#privacy-text').hidden = !privacy;
    one('#terms-text').hidden = privacy;
    policy.showModal();
  });
}
for (const selector of ['#close-policy', '#dismiss-policy']) {
  one(selector).addEventListener('click', () => policy.close());
}
policy.addEventListener('click', (event) => {
  if (event.target !== policy) return;
  const box = policy.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) policy.close();
});

function updateSticky() {
  const pastHero = one('#top').getBoundingClientRect().bottom < 0;
  const formBounds = one('#apply').getBoundingClientRect();
  const atForm = formBounds.top < innerHeight && formBounds.bottom > 0;
  const showApply = pastHero && !atForm;
  one('.sticky-cta').hidden = !showApply;
  one('.totop').hidden = !pastHero;
  one('.totop').classList.toggle('lifted', showApply);
}
const observer = new IntersectionObserver(updateSticky);
observer.observe(one('#top'));
observer.observe(one('#apply'));
updateSticky();

const form = one('#inquiry');
const receipt = one('#receipt');
const error = one('#form-error');
const summary = one('#validation-summary');
const submit = one('#submit-inquiry');
const retry = one('#retry-inquiry');
const nameField = form.elements.name;
const phoneField = form.elements.phone;
const courseOptions = one('#course-options');
const radios = [...form.elements.course];
let submitted = false;
let requestId;
let previousPayload;

function showForm() {
  receipt.hidden = true;
  form.hidden = false;
  error.hidden = true;
}

function showFieldError(id, controls, message) {
  const hint = one('#' + id);
  hint.hidden = !message;
  hint.lastElementChild.textContent = message;
  for (const control of controls) {
    control.setAttribute('aria-invalid', String(Boolean(message)));
    const descriptions = new Set((control.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
    if (message) descriptions.add(id);
    else descriptions.delete(id);
    if (descriptions.size) control.setAttribute('aria-describedby', [...descriptions].join(' '));
    else control.removeAttribute('aria-describedby');
  }
}

function validate(data) {
  const name = data.name.length < 2 ? 'შეიყვანე სახელი.' : '';
  let phone = '';
  if (!data.phone) phone = 'შეიყვანე ტელეფონის ნომერი.';
  else if (!/^\+[1-9]\d{6,14}$/.test(data.phone)) phone = 'ნომერი არასწორი ფორმატისაა. მაგ.: +995 5XX XX XX XX';
  const course = data.course ? '' : 'აირჩიე სასურველი კურსი.';
  showFieldError('name-error', [nameField], name);
  showFieldError('phone-error', [phoneField], phone);
  showFieldError('course-error', radios, course);
  courseOptions.classList.toggle('invalid', Boolean(course));
  const count = [name, phone, course].filter(Boolean).length;
  summary.hidden = count === 0;
  summary.lastElementChild.textContent = count ? 'გთხოვ, შეასწორე მონიშნული ველები (' + count + ').' : '';
  return (name && nameField) || (phone && phoneField) || (course && radios[0]);
}

function shakeInvalid() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const groups = [[nameField, nameField.closest('.formfield')], [phoneField, phoneField.closest('.formfield')], [radios[0], courseOptions]];
  for (const [control, group] of groups) {
    if (control.getAttribute('aria-invalid') !== 'true') continue;
    group.classList.remove('shake');
    void group.offsetWidth;
    group.classList.add('shake');
  }
}

// The toast repeats feedback that the form already announces to screen readers, so it has no live region.
const toast = one('#toast');
const toastIcons = {
  success: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg>',
  error: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 7v6M12 17v.5"></path></svg>'
};
let toastTimer;
function closeToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('open');
  toastTimer = setTimeout(() => { toast.hidden = true; }, 250);
}
function showToast(message, kind) {
  clearTimeout(toastTimer);
  toast.querySelector('.toast-text').textContent = message;
  toast.querySelector('.toast-icon').innerHTML = toastIcons[kind];
  toast.classList.toggle('error', kind === 'error');
  toast.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('open')));
  toastTimer = setTimeout(closeToast, 4000);
}
toast.querySelector('.toast-close').addEventListener('click', closeToast);

function formData() {
  return {
    name: nameField.value.trim(),
    phone: phoneField.value.replace(/[\s().-]/g, ''),
    course: form.elements.course.value
  };
}

function updateValidation() {
  if (submitted) validate(formData());
}

function setBusy(busy) {
  for (const control of [nameField, phoneField, courseOptions, submit, retry]) control.disabled = busy;
  form.setAttribute('aria-busy', String(busy));
  submit.querySelector('.spin').hidden = !busy;
  one('#submit-label').textContent = busy ? 'იგზავნება…' : 'გაგზავნე განაცხადი';
}

one('#new-inquiry').addEventListener('click', () => {
  showForm();
  nameField.focus();
});
for (const link of document.querySelectorAll('[data-course]')) {
  link.addEventListener('click', () => {
    if (submit.disabled) return;
    showForm();
    form.elements.course.value = link.dataset.course;
    updateValidation();
  });
}
form.addEventListener('input', updateValidation);
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  const data = formData();
  submitted = true;
  const firstInvalid = validate(data);
  if (firstInvalid) {
    error.hidden = true;
    shakeInvalid();
    firstInvalid.focus();
    return;
  }
  const courseLabel = form.querySelector('[name="course"]:checked + span').textContent;
  const payload = JSON.stringify(data);
  if (payload !== previousPayload) requestId = crypto.randomUUID();
  previousPayload = payload;
  error.hidden = true;
  setBusy(true);
  try {
    const response = await fetch(form.action, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, id: requestId }), signal: AbortSignal.timeout(15000)
    });
    if (!response.ok || !(await response.json()).saved) throw new Error('Delivery failed');
    one('#receipt-course').textContent = courseLabel;
    form.reset();
    submitted = false;
    previousPayload = undefined;
    form.hidden = true;
    receipt.hidden = false;
    receipt.focus();
    showToast('განაცხადი გაიგზავნა', 'success');
  } catch {
    error.hidden = false;
    showToast('განაცხადი ვერ გაიგზავნა', 'error');
  } finally {
    setBusy(false);
  }
});

const requestedCourse = new URLSearchParams(location.search).get('course');
if (form.querySelector(`[name="course"][value="${CSS.escape(requestedCourse ?? '')}"]`)) {
  form.elements.course.value = requestedCourse;
  history.replaceState(null, '', location.pathname + location.hash);
}
