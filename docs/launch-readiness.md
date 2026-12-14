# Launch readiness

Status on 14 December 2026, checked against `main` at `4b3017f`. Nothing has been merged since that commit. The only newer work is the unmerged branch `claude/contribution-rules` (contribution rules, PR template and a CI workflow).

Run `npm run check:launch` to see which placeholders are still on the page. It exits with an error until all of them are filled in.

## Blockers

| # | Item | Where | Owner | Status |
|---|------|-------|-------|--------|
| 1 | Course price, duration and schedule for BA and QA | `src/courses.js` (hard-coded in the card; move to `src/content.js`) | Business | BA: duration, weekly schedule, prerequisite and 12-module syllabus filled in. Open: price for both, QA duration/schedule/prerequisite, start dates. |
| 2 | Lecturer names, experience, bios and photos | `src/school.js`, `src/courses.js` (lecturer row in each card) | Business | Open: 4 name placeholders, 2 experience, 2 bios, 2 photo placeholders |
| 3 | Footer contact email and phone | `src/layout.js` footer **and** privacy policy contact line | Business | Open: 2 places each |
| 4 | Privacy policy and terms text | `src/layout.js` `renderPolicyDialog` | Business / legal | Open: 9 placeholders, including two "last updated" dates |
| 5 | Consent checkbox decision | Form, API, schema | Business / legal → Dev | Decision pending. If yes, it needs a new migration (`0001`), so it must be decided **before** item 7. |
| 6 | Notify an owner on each new callback request | `server/inquiries.js` | Business picks channel → Dev | Not started. Needs a channel (email API, Telegram bot, or Cloudflare Email Routing) and a secret stored in hosting, not in Git. |
| 7 | Apply `drizzle/0000_inquiries.sql` to production D1 | Sites database tools | Ops | Not verifiable from the repo. Confirm in Sites. |
| 8 | Custom domain and HTTPS | Sites / DNS | Ops | Not verifiable from the repo. |
| 9 | **New:** remove the "სამუშაო ვერსია" draft labels | `src/courses.js`, `src/school.js`, `src/faq.js`, `src/layout.js` | Dev | Done: all draft labels removed. Placeholders in square brackets are still visible until content arrives. |
| 10 | **New:** hero background photo | `src/school.js` `renderHero` | Business supplies image | Placeholder box is visible to visitors. |
| 11 | **New:** confirm the "how we learn" section | `src/school.js` `renderLearningFormat` | Business | Marked "to be confirmed". |

## Added on this branch

- BA syllabus page at `/syllabus/ba`, built from `src/content.js`. The course card shows module titles and links to it. It prints to PDF. Its apply buttons open the homepage form with BA preselected (`/?course=ba#apply`). QA gets a page once `syllabus` is added to its entry.
- Syllabus modules grouped by month and opening on tap; theory/practice bar (30/70); final project preview (BRD contents, user story template, empty slot for a real student sample).
- Lecturer cards built from `lecturers` in `src/content.js`: photo, role, company, experience, bio. All empty until details arrive; set `photo` to an image path under `public/`.

## Should have

| Item | Notes |
|------|-------|
| Spam protection | Nothing limits submissions today. Turnstile adds a third-party script, which needs approval under the contribution rules. A per-phone or per-IP limit in D1 needs no third party. |
| Alerts on failed submissions | The API returns 503 on a database error and the visitor sees "try again", but nobody is told. Can share the channel chosen for item 6. |
| FAQ answers | `src/content.js`: 5 answers, 4 are pure placeholders, the payment answer has `[გადახდის პირობები]`. |
| Social links | `src/layout.js`: Facebook, LinkedIn, Instagram placeholders. If the accounts don't exist yet, remove the column. |
| Favicon and Open Graph tags | Neither exists. Links shared in Facebook and Messenger will have no preview image. |
| Tests for server routes | **Done on this branch:** `test/worker.test.js` covers homepage, static files, HEAD, 404, 405, foreign origin and content type. |

## Found during the review (not on the list)

- **Launch date has passed.** The checklist targeted 4 December. Agree a new date once owners commit to items 1–4.
- **CI is not on `main`.** The workflow and contribution rules sit on the unmerged `claude/contribution-rules` branch, so pull requests are not checked automatically yet.
- **No security headers.** Pages have only `X-Content-Type-Options`. Add `Content-Security-Policy`, `Referrer-Policy`, `Strict-Transport-Security` (after HTTPS) and `frame-ancestors`.
- **No way to track follow-up.** `inquiries` has no status column (new, called, enrolled), so the owner can't see which requests were handled. This is a schema change; decide together with item 5.
- **Data retention.** The privacy text will promise a retention period, but nothing deletes old inquiries. Needs a scheduled cleanup once the period is set.
- **No analytics.** Conversion (visits → callback requests) can't be measured. Any tracker is a third-party script and needs approval.
- **Test commits on `main`.** "First test commit" and "Test commit 2" are in history. Harmless, but don't repeat.

## Suggested order

1. Business: decide items 5 and 6, deliver content for 1–4, 10, 11 and FAQ answers.
2. Dev: consent checkbox and status column in one migration, owner notification and failure alerts, rate limit, security headers, favicon and OG tags.
3. Dev: fill in content, remove draft labels, `npm run check:launch` passes.
4. Ops: apply migrations to production D1, connect domain and HTTPS, publish.
