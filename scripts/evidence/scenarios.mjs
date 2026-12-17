// What the evidence run captures on both `main` (before) and the branch (after).
// Update this file in every merge request so it covers what that request changes.
//
// shots:      screenshots, on every viewport unless `viewports` limits them.
//             target: a CSS selector, or 'viewport' for the visible screen.
//             colorScheme: 'dark' opens the page as a visitor whose device is set to dark.
// animations: short GIFs recorded in real time after `trigger` runs.
// checks:     values read from the page, shown in a before/after table.
// requests:   HTTP requests sent to both servers.
// pdfs:       pages printed to PDF on the branch only.

const fillForm = async (page) => {
  await page.locator('#apply').scrollIntoViewIfNeeded();
  await page.fill('#student-name', 'ტესტი');
  await page.fill('#student-phone', '+995555123456');
  await page.check('input[name="course"][value="ba"]');
};

// Versions without the button stay as they are.
const clickThemeToggle = async (page) => {
  const toggle = page.locator('.theme-toggle');
  if (await toggle.count()) await toggle.click();
};

export const shots = [
  { id: 'home-light', title: 'Homepage, light', path: '/', target: 'viewport', keepChrome: true },
  { id: 'home-dark', title: 'Homepage after clicking the dark mode button', path: '/', target: 'viewport', keepChrome: true, action: clickThemeToggle },
  { id: 'course-cards-dark', title: 'Course cards, device set to dark', path: '/', target: '#courses', colorScheme: 'dark' },
  { id: 'lecturers-dark', title: 'Lecturer cards, device set to dark', path: '/', target: '#lecturers', colorScheme: 'dark' },
  { id: 'form-dark', title: 'Form submitted empty, device set to dark', path: '/', target: '.formcard', colorScheme: 'dark',
    action: async page => { await page.locator('#apply').scrollIntoViewIfNeeded(); await page.click('#submit-inquiry'); } },
  { id: 'syllabus-dark', title: 'Syllabus page, device set to dark', path: '/syllabus/ba', target: '.syl-main', colorScheme: 'dark',
    action: page => page.locator('.syl-module summary').first().click({ timeout: 3000 }) },
  { id: 'course-cards', title: 'Course cards', path: '/', target: '#courses' },
  { id: 'ba-card-syllabus', title: 'BA card: syllabus opened', path: '/', target: '#ba-syllabus',
    action: page => page.click('[aria-controls="ba-syllabus"]') },
  { id: 'syllabus-page', title: 'Syllabus page /syllabus/ba: top of page', path: '/syllabus/ba', target: 'viewport' },
  { id: 'syllabus-program', title: 'Syllabus page: modules by month, module 2 opened', path: '/syllabus/ba',
    target: 'section:has(#syl-program)', action: page => page.locator('.syl-module summary').nth(1).click() },
  { id: 'syllabus-project', title: 'Syllabus page: final project and preview', path: '/syllabus/ba', target: 'section:has(#syl-project)' },
  { id: 'lecturers', title: 'Lecturer cards', path: '/', target: '#lecturers' },
  { id: 'faq', title: 'FAQ with answers 1, 2 and 5 opened', path: '/', target: '#faq',
    action: async page => { for (const n of [1, 2, 5]) await page.click('#faq-q' + n); } },
  { id: 'policy', title: 'Privacy policy dialog', path: '/', target: '#policy',
    action: page => page.locator('.footer-policies [data-policy="privacy"]').click() },
  { id: 'form-invalid', title: 'Form submitted empty', path: '/', target: '.formcard',
    action: async page => { await page.locator('#apply').scrollIntoViewIfNeeded(); await page.click('#submit-inquiry'); } },
  { id: 'form-success', title: 'Form sent successfully (with toast)', path: '/', target: 'viewport', keepChrome: true,
    action: async page => { await fillForm(page); await page.click('#submit-inquiry'); await page.locator('#receipt').waitFor(); await page.waitForTimeout(400); } },
  { id: 'form-failure', title: 'Form failed to send (server error)', path: '/', target: 'viewport', keepChrome: true,
    action: async page => {
      await page.route('**/api/inquiries', route => route.fulfill({ status: 503, contentType: 'application/json', body: '{"saved":false}' }));
      await fillForm(page); await page.click('#submit-inquiry'); await page.locator('#form-error').waitFor(); await page.waitForTimeout(400);
    } },
  { id: 'card-hover', title: 'BA card with the mouse over its button (tilt and arrow)', path: '/', target: '#courses .g12', viewports: ['desktop'],
    action: async page => { await page.locator('a[data-course="ba"]').scrollIntoViewIfNeeded(); await page.locator('a[data-course="ba"]').hover(); await page.waitForTimeout(400); } },
  { id: 'mobile-sticky', title: 'Floating apply button on a phone', path: '/', target: 'viewport', keepChrome: true, viewports: ['phone'],
    action: async page => { await page.locator('#process').scrollIntoViewIfNeeded(); await page.waitForTimeout(300); } }
];

export const animations = [
  { id: 'shake', title: 'Invalid fields shake on submit', path: '/', target: '.formcard', duration: 600,
    setup: page => page.locator('#apply').scrollIntoViewIfNeeded(), trigger: page => page.click('#submit-inquiry') },
  { id: 'success', title: 'Success check draws itself and the toast slides in', path: '/', target: 'viewport', duration: 900,
    setup: fillForm, trigger: page => page.click('#submit-inquiry') },
  { id: 'number-pop', title: 'Course facts: numbers pop in on scroll', path: '/', target: 'article[aria-labelledby="c-ba-title"] dl', duration: 1100,
    setup: page => page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })),
    trigger: page => page.locator('article[aria-labelledby="c-ba-title"] dl').evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' })) }
];

export const checks = [
  { title: 'Theme after clicking the dark mode button (page / remembered)', path: '/', run: () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return 'no button';
    toggle.click();
    return document.documentElement.dataset.theme + ' / ' + localStorage.getItem('theme');
  } },
  { title: 'Homepage theme on a device set to dark', path: '/', colorScheme: 'dark', run: () => document.documentElement.dataset.theme ?? 'light only' },
  { title: 'Syllabus page theme on a device set to dark', path: '/syllabus/ba', colorScheme: 'dark', run: () => document.querySelector('.syl') ? document.documentElement.dataset.theme ?? 'light only' : 'no page' },
  { title: '"სამუშაო ვერსია" draft labels on the homepage', path: '/', run: () => document.querySelectorAll('.draft').length },
  { title: 'Lecturer cards', path: '/', run: () => document.querySelectorAll('#lecturers article').length },
  { title: 'Modules listed on the BA card', path: '/', run: () => document.querySelectorAll('#ba-syllabus li').length },
  { title: 'Link from the BA card to the full syllabus', path: '/', run: () => document.querySelector('#ba-syllabus a[href="/syllabus/ba"]') ? 'yes' : 'no' },
  { title: 'Theory/practice bar on the BA card', path: '/', run: () => document.querySelector('article[aria-labelledby="c-ba-title"] .split')?.getAttribute('aria-label') ?? 'none' },
  { title: 'Course preselected when opening /?course=ba#apply', path: '/?course=ba#apply', run: () => document.querySelector('[name="course"]:checked')?.value ?? 'none' },
  { title: 'Toast element for form feedback', path: '/', run: () => document.querySelector('#toast') ? 'yes' : 'no' },
  { title: 'Motion enabled (normal settings)', path: '/', run: () => document.documentElement.classList.contains('motion') ? 'yes' : 'no' },
  { title: 'Motion enabled with reduced motion on', path: '/', reducedMotion: true, run: () => document.documentElement.classList.contains('motion') ? 'yes' : 'no' },
  { title: 'Headings visible with reduced motion on (opacity)', path: '/', reducedMotion: true, run: () => getComputedStyle(document.querySelector('.h2')).opacity }
];

export const requests = [
  { method: 'GET', path: '/' },
  { method: 'GET', path: '/syllabus/ba' },
  { method: 'GET', path: '/syllabus/qa' },
  { method: 'GET', path: '/motion.js' },
  { method: 'GET', path: '/syllabus.js' },
  { method: 'GET', path: '/missing' },
  { method: 'POST', path: '/api/inquiries', json: { id: '00000000-0000-4000-8000-000000000001', name: 'ტესტი', phone: '+995555123456', course: 'ba' } }
];

export const pdfs = [
  { id: 'syllabus-ba', title: 'BA syllabus printed to PDF', path: '/syllabus/ba' },
  { id: 'syllabus-ba-dark', title: 'BA syllabus printed from dark mode (prints in light colours)', path: '/syllabus/ba', colorScheme: 'dark' }
];
