---
name: create-pr
description: Prepare, validate, and create a GitHub Pull Request with a compliant description. Trigger with "/create-pr".
argument-hint: "[optional base branch, defaults to main]"
---

# Purpose

The `/create-pr` skill prepares and creates a GitHub pull request. It validates git working tree state, reviews diffs against the base branch, verifies pre-PR hygiene and tests, and generates a structured PR description using the project PR template.

---

## Step 1 — Inspect Git State & Diff

1. **Verify Branch:**
   - Confirm current working branch is not the base branch (`main` or specified argument).
   - Check `git status` for uncommitted changes. If unstaged changes exist, advise the user or run `/commit-cleanup` before proceeding.
2. **Inspect Commit History & Diff:**
   - Identify base branch (defaults to `main` or `origin/main`).
   - Run `git log <base>..HEAD --oneline` to review all branch commits.
   - Run `git diff --stat <base>..HEAD` to review modified files and impact scope.

---

## Step 2 — Pre-PR Quality Gates

Check compliance with `.agents/standards/git-and-pr-standards.md`:
- **Tests & Linter:** Verify tests pass and code lints with zero errors.
- **Hygiene:** Confirm temporary debug code and commented-out code were removed.
- **Memory & Docs:** Ensure `.agents/memory/AI_HANDOFF.md` is updated and documentation reflects code changes.
- **Branch Up to Date:** Check if branch is rebased on latest base branch.

---

## Step 3 — Draft Pull Request Content

Using `.agents/templates/pull-request-template.md`:
- **PR Title:** Formulate a Conventional Commit title matching the primary change (e.g., `feat: add new feature`).
- **Summary:** Write 1-3 direct sentences summarizing what this PR changes and why.
- **Related Issues:** Note issue numbers if applicable.
- **Changes Made:** List concise bullet points of primary changes.
- **Verification & Testing:** Include test commands executed and verification results.
- **Checklist:** Check off completed items.

---

## Step 4 — Create or Present PR

1. **Check GitHub CLI (`gh`):**
   - Check if `gh` is installed and authenticated via `gh auth status`.
2. **If `gh` is available and branch is pushed:**
   - Prompt the user to confirm, then run:
     ```bash
     gh pr create --base <base-branch> --title "<title>" --body "<drafted-body>"
     ```
3. **If `gh` is unavailable or branch is not yet pushed:**
   - Present the PR Title and formatted Markdown description in the chat for the user to copy into GitHub when opening the PR.
