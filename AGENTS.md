# Working rules for AI coding agents

These rules apply to any AI agent that changes this repository (Claude Code, Codex, Cursor, Copilot and others). People follow the same rules in [CONTRIBUTING.md](CONTRIBUTING.md).

## Branches

- Never commit or push to `main`. All changes reach `main` through an approved pull request.
- Start each task on a new branch from the latest `main`: `feature/<short-name>`, `fix/<short-name>`, or `chore/<short-name>`. Agents may use their own prefix, such as `claude/<short-name>`.
- One task per branch. If you find an unrelated problem, note it in the pull request instead of fixing it there.

## Commits

- Commit after each step that builds and passes the tests. Do not commit broken code.
- Keep commits small and focused: one logical change per commit.
- Write the subject line in the imperative, up to about 70 characters, describing the result: "Limit callback requests per phone number", not "Test commit" or "fixes".
- Push the branch after every commit. Agent environments can be reset at any time, so unpushed work can be lost, and each push runs the automated check.

## Before every push

Run both, and push only if they pass:

```bash
npm run build
npm test
```

If you change server code in `server/`, add or update a test in `test/`.

## Pull requests

- Open a pull request into `main` using the template, and fill in every section.
- Never merge your own pull request. The other maintainer reviews and approves it; see [CONTRIBUTING.md](CONTRIBUTING.md#review-and-approval).
- Ask before opening a pull request if the person you are working with has not asked for one.

## Never commit

- Secrets of any kind: API keys, tokens, passwords, `.env` files.
- Personal data, including callback requests or exports of the `inquiries` table.
- The local database (`.local/`), build output (`dist/`), or editor settings (`.idea/`, `.vscode/`).

## Scope and safety

- Do not change the database schema in `drizzle/` without saying so in the pull request; production needs the migration applied separately.
- Do not add third-party scripts, trackers or external fonts to the site without approval.
- Do not rewrite history on shared branches (`git push --force`) unless the reviewer asks.
- If a request is unclear, ask instead of guessing.
