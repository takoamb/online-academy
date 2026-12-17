# Evidence: claude/wonderful-johnson-g0c59u

Before: `main` at `4b3017f` · After: `claude/wonderful-johnson-g0c59u` at `1dff592` · Generated 2026-12-17 17:07 UTC

Phone is 390px wide, desktop 1280px. On element screenshots the sticky header and floating buttons are moved out of the way so they do not cover the content.

## Commits

- `1dff592` Fit the policy dialogs on phones
- `75cd629` Show all syllabus content when printing
- `8f95c07` Cover dark mode in the evidence run and support Windows
- `513555d` Merge branch 'claude/modest-cray-gvsmd7' into claude/wonderful-johnson-g0c59u
- `f14765b` Add dark mode with a theme toggle in the header
- `fc0e8d1` Add before/after evidence tool and rule for merge requests
- `5a8ee79` Keep the form toast on one line and clear of the scroll-to-top button on phones
- `ead2f97` Group syllabus by month, add theory/practice bar, project preview and lecturer data; remove draft labels
- `2c1e146` Add subtle micro-interactions to the form, course cards and facts
- `00cd92f` Add a printable BA syllabus page and shorten the module list on the card
- `d2054c9` Show prerequisite and lecturer on full-width rows in course facts
- `ceeff7c` Fill in the IT Business Analysis syllabus, schedule and assessment
- `6d03991` Add launch readiness review, launch check script and worker route tests

## Screens

### Homepage, light · phone

![Homepage, light, phone](compare/home-light-phone.png)

### Homepage, light · desktop

![Homepage, light, desktop](compare/home-light-desktop.png)

### Homepage after clicking the dark mode button · phone

![Homepage after clicking the dark mode button, phone](compare/home-dark-phone.png)

### Homepage after clicking the dark mode button · desktop

![Homepage after clicking the dark mode button, desktop](compare/home-dark-desktop.png)

### Course cards, device set to dark · phone

![Course cards, device set to dark, phone](compare/course-cards-dark-phone.png)

### Course cards, device set to dark · desktop

![Course cards, device set to dark, desktop](compare/course-cards-dark-desktop.png)

### Lecturer cards, device set to dark · phone

![Lecturer cards, device set to dark, phone](compare/lecturers-dark-phone.png)

### Lecturer cards, device set to dark · desktop

![Lecturer cards, device set to dark, desktop](compare/lecturers-dark-desktop.png)

### Form submitted empty, device set to dark · phone

![Form submitted empty, device set to dark, phone](compare/form-dark-phone.png)

### Form submitted empty, device set to dark · desktop

![Form submitted empty, device set to dark, desktop](compare/form-dark-desktop.png)

### Syllabus page, device set to dark · phone (not on main, main returns 404)

![Syllabus page, device set to dark, phone](compare/syllabus-dark-phone.png)

### Syllabus page, device set to dark · desktop (not on main, main returns 404)

![Syllabus page, device set to dark, desktop](compare/syllabus-dark-desktop.png)

### Course cards · phone

![Course cards, phone](compare/course-cards-phone.png)

### Course cards · desktop

![Course cards, desktop](compare/course-cards-desktop.png)

### BA card: syllabus opened · phone

![BA card: syllabus opened, phone](compare/ba-card-syllabus-phone.png)

### BA card: syllabus opened · desktop

![BA card: syllabus opened, desktop](compare/ba-card-syllabus-desktop.png)

### Syllabus page /syllabus/ba: top of page · phone (main returns 404)

![Syllabus page /syllabus/ba: top of page, phone](compare/syllabus-page-phone.png)

### Syllabus page /syllabus/ba: top of page · desktop (main returns 404)

![Syllabus page /syllabus/ba: top of page, desktop](compare/syllabus-page-desktop.png)

### Syllabus page: modules by month, module 2 opened · phone (not on main, main returns 404)

![Syllabus page: modules by month, module 2 opened, phone](compare/syllabus-program-phone.png)

### Syllabus page: modules by month, module 2 opened · desktop (not on main, main returns 404)

![Syllabus page: modules by month, module 2 opened, desktop](compare/syllabus-program-desktop.png)

### Syllabus page: final project and preview · phone (not on main, main returns 404)

![Syllabus page: final project and preview, phone](compare/syllabus-project-phone.png)

### Syllabus page: final project and preview · desktop (not on main, main returns 404)

![Syllabus page: final project and preview, desktop](compare/syllabus-project-desktop.png)

### Lecturer cards · phone

![Lecturer cards, phone](compare/lecturers-phone.png)

### Lecturer cards · desktop

![Lecturer cards, desktop](compare/lecturers-desktop.png)

### FAQ with answers 1, 2 and 5 opened · phone

![FAQ with answers 1, 2 and 5 opened, phone](compare/faq-phone.png)

### FAQ with answers 1, 2 and 5 opened · desktop

![FAQ with answers 1, 2 and 5 opened, desktop](compare/faq-desktop.png)

### Privacy policy dialog · phone

![Privacy policy dialog, phone](compare/policy-phone.png)

### Privacy policy dialog · desktop

![Privacy policy dialog, desktop](compare/policy-desktop.png)

### Form submitted empty · phone

![Form submitted empty, phone](compare/form-invalid-phone.png)

### Form submitted empty · desktop

![Form submitted empty, desktop](compare/form-invalid-desktop.png)

### Form sent successfully (with toast) · phone

![Form sent successfully (with toast), phone](compare/form-success-phone.png)

### Form sent successfully (with toast) · desktop

![Form sent successfully (with toast), desktop](compare/form-success-desktop.png)

### Form failed to send (server error) · phone

![Form failed to send (server error), phone](compare/form-failure-phone.png)

### Form failed to send (server error) · desktop

![Form failed to send (server error), desktop](compare/form-failure-desktop.png)

### BA card with the mouse over its button (tilt and arrow) · desktop

![BA card with the mouse over its button (tilt and arrow), desktop](compare/card-hover-desktop.png)

### Floating apply button on a phone · phone

![Floating apply button on a phone, phone](compare/mobile-sticky-phone.png)

## Animations

Recorded on a phone screen in real time, slowed to 20 frames a second, holding the end state for a second.

### Invalid fields shake on submit

![Invalid fields shake on submit](gif/shake.gif)

### Success check draws itself and the toast slides in

![Success check draws itself and the toast slides in](gif/success.gif)

### Course facts: numbers pop in on scroll

![Course facts: numbers pop in on scroll](gif/number-pop.gif)

## Behaviour checks

| Check | Before | After |
|---|---|---|
| Theme after clicking the dark mode button (page / remembered) | no button | dark / dark |
| Homepage theme on a device set to dark | light only | dark |
| Syllabus page theme on a device set to dark | no page | dark |
| "სამუშაო ვერსია" draft labels on the homepage | 7 | 0 |
| Lecturer cards | 2 | 2 |
| Modules listed on the BA card | 6 | 12 |
| Link from the BA card to the full syllabus | no | yes |
| Theory/practice bar on the BA card | none | 30% თეორია, 70% პრაქტიკა |
| Course preselected when opening /?course=ba#apply | none | ba |
| Toast element for form feedback | no | yes |
| Motion enabled (normal settings) | no | yes |
| Motion enabled with reduced motion on | no | no |
| Headings visible with reduced motion on (opacity) | 1 | 1 |

## Server responses

| Request | Before | After |
|---|---|---|
| `GET /` | 200 · text/html | 200 · text/html |
| `GET /syllabus/ba` | 404 · text/plain | 200 · text/html |
| `GET /syllabus/qa` | 404 · text/plain | 404 · text/plain |
| `GET /motion.js` | 404 · text/plain | 200 · text/javascript |
| `GET /syllabus.js` | 404 · text/plain | 200 · text/javascript |
| `GET /missing` | 404 · text/plain | 404 · text/plain |
| `POST /api/inquiries` | 200 · application/json · {"saved":true} | 200 · application/json · {"saved":true} |

## Printed pages

- BA syllabus printed to PDF: [syllabus-ba.pdf](syllabus-ba.pdf)
- BA syllabus printed from dark mode (prints in light colours): [syllabus-ba-dark.pdf](syllabus-ba-dark.pdf)

## Build, tests and launch check

| | Before | After |
|---|---|---|
| Build | passes | passes |
| Tests | 1 passed, 0 failed | 7 passed, 0 failed |
| Launch check | not available on this version | 29 launch item(s) open. |

## Browser errors

None on either version.

## Reproduce

```bash
node scripts/evidence/run.mjs --base origin/main
```
