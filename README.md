# Online Academy

Online Academy is a Georgian-language website for IT Business Analysis and Manual QA courses. Students can compare the programs and request a callback. JavaScript components generate the homepage during the build. Local inquiries use SQLite, and hosted inquiries use Cloudflare D1.

## Run locally

### First-time setup

Open Terminal on your Mac. You’ll need Git and Node.js 22.13 or newer with npm. Check the installed versions:

```bash
git --version
node --version
npm --version
```

If Node.js is missing or too old, install the current LTS release from the [Node.js download page](https://nodejs.org/en/download), reopen Terminal, and check the version again.

If you already have `~/Projects/online-academy`, skip to **Start the application**. On a new Mac, use a GitHub account with access to the private repository and clone it once:

```bash
mkdir -p ~/Projects
git clone https://github.com/takoamb/online-academy.git ~/Projects/online-academy
```

### Start the application

Run these commands in Terminal each time you want to start the site:

```bash
cd ~/Projects/online-academy
npm run dev
```

Wait for this line:

```text
Academy preview at http://127.0.0.1:4173
```

Open [the local homepage](http://127.0.0.1:4173/) in your browser. Leave Terminal running while you work. To stop the server, press **Ctrl+C**. After editing the site, restart it and refresh the browser.

The project uses Node.js built-in modules. The start command builds the homepage and creates the local SQLite database on its first run.

The homepage includes:

- [Courses](http://127.0.0.1:4173/#courses) — compare IT Business Analysis and Manual QA and expand each syllabus.
- [Lecturers](http://127.0.0.1:4173/#lecturers) and [learning format](http://127.0.0.1:4173/#process) — see who teaches and how the courses work.
- [Frequently asked questions](http://127.0.0.1:4173/#faq) — read answers about studying and enrollment.
- [Callback form](http://127.0.0.1:4173/#apply) — leave a name, international phone number, and course preference. Choosing a course above the form selects it here.

## Callback requests

The form sends a request to `POST /api/inquiries` and displays confirmation after the database saves it. Retrying the same submission creates a single record.

The local server stores inquiries in `.local/inquiries.sqlite`, which Git ignores. To inspect local submissions with the SQLite command-line tool, run:

```bash
sqlite3 -header -column .local/inquiries.sqlite 'SELECT created_at, course, name, phone FROM inquiries ORDER BY created_at DESC;'
```

For a test session that discards submissions when the server stops, start it with:

```bash
ACADEMY_DB=:memory: npm run dev
```

## Verify

```bash
npm run build
npm test
```

The build produces the deployable Worker at `dist/server/index.js`. The tests use an in-memory database to check valid submissions, invalid inputs, retries, and storage failures.

## Edit the site

- [Course and FAQ content](src/content.js) contains the titles, learning outcomes, syllabi, questions, and answers. Course cards and form choices share the same course list.
- [The homepage](src/page.js) assembles the sections. Edit introductions and lecturer profiles in [school.js](src/school.js), the form in [application.js](src/application.js), and navigation and policy copy in [layout.js](src/layout.js).
- [Styles](public/styles.css) define typography, colors, and mobile layouts. [Browser interactions](public/app.js) handle navigation, course selection, and form submission.
- [Design reference](design/academy-reference.html) is the original nine-view prototype. Open it locally to compare an edit with the design.

## Deploy to Sites

Push the verified commit to the [private GitHub repository](https://github.com/takoamb/online-academy) on `main`. To release it, publish that same commit through Sites with the built Worker and the [database migration](drizzle/0000_inquiries.sql). Sites connects the Worker to its D1 database through the `DB` binding in the [hosting configuration](.openai/hosting.json). The site owner can review hosted callbacks in the `inquiries` table using the Sites database tools.

Use the private preview to review changes. Before public launch, confirm the school branding, lecturer details and photos, course fees and durations, FAQ answers, and final policy text.
