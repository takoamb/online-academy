# ონლაინ IT აკადემია

A Georgian-language course and callback website for IT Business Analysis and Manual QA.

## Open locally

Install Node.js 22.13 or newer. From this folder run:

    npm run dev

Open http://127.0.0.1:4173. Stop the server with Ctrl+C and restart it after edits. The project has no npm dependencies. Local submissions go to the ignored file `.local/inquiries.sqlite`. For a disposable preview, start with `ACADEMY_DB=:memory: npm run dev`.

## Edit the site

- Change course information, lecturers, FAQ answers, and policy copy in `public/index.html`.
- Change typography, colors, and mobile rules in `public/styles.css`. Interactive behavior is in `public/app.js`.
- The original nine-view prototype is in `design/academy-reference.html`. That reference is excluded from the deployed website.

## Submissions and release

The form posts to `/api/inquiries`. Confirmation appears after the server saves the name, international phone number, course, and timestamp. Repeat delivery of the same request is safe. The hosted database is attached as `DB`. The site owner can inspect the `inquiries` table through the Sites database tools. There is no public read route. In local development, inspect records with `sqlite3 -header -column .local/inquiries.sqlite 'SELECT * FROM inquiries;'`.

Run `npm test` and `npm run build`. The build produces the Sites Worker at `dist/server/index.js`. Commit source changes to GitHub, then publish the same commit through Sites with the schema migration in `drizzle/`. A GitHub push alone does not publish the site.

Before public launch, confirm the academy name, instructors, photography, course fees and duration, FAQ answers and final policy text. Use the private preview for review.
