# Merge request evidence

Every merge request into `main` shows what each change looked like or did **before** (on `main`) and **after** (on the branch). This applies to both maintainers and to every AI agent, and to every kind of change: visual, content, browser behaviour and server.

## What counts as evidence

| Change | Evidence |
|---|---|
| Visual | Screenshots of the same screen on `main` and the branch, side by side, on a phone (390px) and desktop (1280px). Include states you only see after an action: opened accordions, hover, form errors, success, dialogs. |
| Animation or motion | A GIF of before and after recorded in real time. Also confirm it is switched off when the visitor's device asks for reduced motion. |
| Content | Screenshots of the changed sections, and the launch check result (`npm run check:launch`) on both versions. |
| Browser behaviour | A before/after table of values read from the page, such as "course preselected: none → ba". |
| Server | The same request sent to both versions, with status and response, plus test results. |
| Every merge request | Build and test results on both versions, and any browser errors. |

If something cannot be shown before and after (for example a new page that returns 404 on `main`), the evidence says so instead of leaving it out.

## How to produce it

1. Describe what to capture in [`scripts/evidence/scenarios.mjs`](../scripts/evidence/scenarios.mjs): screens, animations, checks, requests and pages to print. Update it for each merge request so it covers that request's changes.
2. Run the evidence tool. It starts `main` and your branch side by side, captures everything on both and writes a report to `.evidence/<branch>/` (ignored by Git):
   ```bash
   node scripts/evidence/run.mjs
   ```
   It needs Playwright with Chromium (`npm i -D playwright && npx playwright install chromium`), or set `EVIDENCE_BROWSER=chrome` to use the Chrome you already have. GIFs also need `ffmpeg` (`brew install ffmpeg`).
3. Read `.evidence/<branch>/README.md` and check that every change in the merge request appears in it.
4. Publish it to the `evidence` branch, which holds evidence only and is never merged:
   ```bash
   bash scripts/evidence/publish.sh
   git push origin evidence
   ```
5. Paste `.evidence/<branch>/pr-evidence.md` into the merge request's **Evidence** section. Its images link to the `evidence` branch, so they show inline in the merge request.

## Reviewing

The reviewer checks that every change listed in the merge request has a before/after pair, and that the "after" matches what the merge request says. A merge request without evidence is not reviewed.
