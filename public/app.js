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
one('#close-policy').addEventListener('click', () => policy.close());
policy.addEventListener('click', (event) => {
  if (event.target !== policy) return;
  const box = policy.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) policy.close();
});

function updateSticky() {
  const pastHero = one('#top').getBoundingClientRect().bottom < 0;
  const atForm = one('#apply').getBoundingClientRect().top < innerHeight;
  one('.sticky-cta').hidden = !pastHero || atForm;
  one('.totop').hidden = !pastHero;
}
const observer = new IntersectionObserver(updateSticky);
observer.observe(one('#top'));
observer.observe(one('#apply'));
updateSticky();

const form = one('#inquiry');
const receipt = one('#receipt');
const error = one('#form-error');
const submit = form.querySelector('[type="submit"]');
let requestId;
let previousPayload;
function showForm() {
  receipt.hidden = true;
  form.hidden = false;
  error.hidden = true;
}
one('#new-inquiry').addEventListener('click', () => {
  showForm();
  form.elements.name.focus();
});
for (const link of document.querySelectorAll('[data-course]')) {
  link.addEventListener('click', () => {
    if (submit.disabled) return;
    showForm();
    form.elements.course.value = link.dataset.course;
  });
}
for (const field of [form.elements.name, form.elements.phone]) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  const data = Object.fromEntries(new FormData(form));
  data.name = data.name.trim();
  data.phone = data.phone.replace(/[\s()-]/g, '');
  form.elements.name.setCustomValidity(data.name ? '' : 'შეიყვანე სახელი.');
  form.elements.phone.setCustomValidity(/^\+[1-9]\d{6,14}$/.test(data.phone) ? '' : 'შეიყვანე სრული ნომერი ქვეყნის კოდით (+).');
  if (!form.reportValidity()) return;
  const courseLabel = form.querySelector('[name="course"]:checked + span').textContent;
  const payload = JSON.stringify(data);
  if (payload !== previousPayload) requestId = crypto.randomUUID();
  previousPayload = payload;
  error.hidden = true;
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  submit.textContent = 'იგზავნება…';
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, id: requestId }), signal: AbortSignal.timeout(15000)
    });
    if (!response.ok || !(await response.json()).saved) throw new Error('Delivery failed');
    one('#receipt-course').textContent = courseLabel;
    form.reset();
    previousPayload = undefined;
    form.hidden = true;
    receipt.hidden = false;
    receipt.focus();
  } catch {
    error.textContent = 'განაცხადის გაგზავნა ვერ დადასტურდა. გთხოვ, სცადე ხელახლა.';
    error.hidden = false;
  } finally {
    submit.disabled = false;
    form.removeAttribute('aria-busy');
    submit.textContent = 'განაცხადის გაგზავნა';
  }
});
