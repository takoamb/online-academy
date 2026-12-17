#!/usr/bin/env bash
# Commits the evidence for the current branch to the local `evidence` branch,
# in a folder named after the branch. It does not push; it prints the push command.
#
#   bash scripts/evidence/publish.sh
set -euo pipefail

branch=$(git rev-parse --abbrev-ref HEAD)
slug=$(printf '%s' "$branch" | sed -E 's/[^A-Za-z0-9_.-]+/-/g')
source_dir=".evidence/$slug"
work=".evidence/.publish"

if [[ ! -f "$source_dir/README.md" ]]; then
  echo "No evidence for $branch. Run: node scripts/evidence/run.mjs" >&2
  exit 1
fi

git worktree remove --force "$work" 2>/dev/null || rm -rf "$work"
if git show-ref --verify --quiet refs/heads/evidence; then
  git worktree add --quiet "$work" evidence
elif git ls-remote --exit-code --heads origin evidence >/dev/null 2>&1; then
  git fetch --quiet origin evidence:evidence
  git worktree add --quiet "$work" evidence
else
  git worktree add --quiet --orphan -b evidence "$work"
  cat > "$work/README.md" <<'EOF'
# Merge request evidence

Screenshots, GIFs and reports that show each merge request's changes before (`main`) and after (the branch).
Each folder is named after a branch. Nothing here is part of the site; this branch is never merged.
EOF
fi

rm -rf "${work:?}/$slug"
mkdir -p "$work/$slug"
cp -R "$source_dir/README.md" "$source_dir/compare" "$work/$slug/"
[[ -d "$source_dir/gif" ]] && cp -R "$source_dir/gif" "$work/$slug/"
find "$source_dir" -maxdepth 1 -name '*.pdf' -exec cp {} "$work/$slug/" \;

git -C "$work" add -A
if git -C "$work" diff --cached --quiet; then
  echo "Evidence for $branch is already up to date on the evidence branch."
else
  git -C "$work" commit --quiet -m "Evidence for $branch at $(git rev-parse --short HEAD)"
  echo "Committed evidence for $branch to the local evidence branch."
fi
git worktree remove --force "$work"
echo "To share it: git push origin evidence"
echo "Then paste .evidence/$slug/pr-evidence.md into the merge request's Evidence section."
