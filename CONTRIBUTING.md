# Contributing to Online Academy

This page explains how changes get from a branch to the live site. AI agents follow the same rules, written for them in [AGENTS.md](AGENTS.md).

## Workflow

1. Update `main` and create a branch for one task:
   ```bash
   git checkout main && git pull
   git checkout -b feature/short-name   # or fix/…, chore/…
   ```
2. Make the change in small commits. Each commit should build and pass the tests.
3. Before pushing, run:
   ```bash
   npm run build
   npm test
   ```
4. Push the branch and open a pull request into `main`. Fill in the template.
5. GitHub runs the build and tests automatically. A pull request with a failing check is not reviewed.
6. A reviewer approves the pull request. The author or the reviewer merges it; nobody merges a pull request without an approval.
7. Delete the branch after merging.

## Commit messages

- Imperative, specific, up to about 70 characters: "Add rate limit to callback form".
- Avoid messages such as "Test commit", "fix" or "wip" on branches that will be merged.
- Commit whenever a step works; push at least once a day.

## Review and approval

- Reviewer: Tako Ambokadze.
- At least one approval is required before merging into `main`.
- The reviewer checks that the change does what the pull request says, that tests cover new server behaviour, and that nothing from the "Never commit" list is included.

## Releasing

Only `main` is released. After merging, publish the merged commit through Sites as described in the [README](README.md#deploy-to-sites). If the pull request changes `drizzle/`, apply the migration to the production database first.

## Never commit

- Secrets: API keys, tokens, passwords, `.env` files.
- Personal data, including callback requests or exports of them.
- `.local/`, `dist/`, `node_modules/`, and editor settings such as `.idea/` and `.vscode/`.
