# Workflow Standards — RWD.Poker.Clock

This document defines the core software development lifecycle (SDLC) and workflow standards for developers and AI agents working on **RWD.Poker.Clock**.

---

## 1. Five-Phase Development Lifecycle

Every AI session and task execution on this repository MUST follow this 5-step lifecycle:

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  1. Orient  │ ──> │  2. Plan    │ ──> │ 3. Execute  │ ──> │ 4. Verify   │ ──> │ 5. Hand Off │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
```

### Step 1: Orient

- Read root [`AGENTS.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/AGENTS.md).
- Read [`.agents/memory/PROJECT_CONTEXT.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/memory/PROJECT_CONTEXT.md) for long-term project architecture and design decisions.
- Read [`.agents/memory/AI_HANDOFF.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/memory/AI_HANDOFF.md) to understand recent work and active tasks.
- Review applicable project standards in `.agents/standards/`.

### Step 2: Plan

- For non-trivial structural changes, outline the proposed files, schema, or workflow before writing code.
- Use [`.agents/templates/plan-template.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/templates/plan-template.md) when presenting multi-step proposals to the user.
- If requirements are underspecified, clarify intent before making broad edits.
- **Questions vs. Directives:** Answer questions directly and propose action plans. Do not execute file edits on questions alone.

### Step 3: Execute

- Make direct, token-efficient, atomic edits.
- Follow existing code style, architecture, and design patterns.
- Maintain agent-agnostic formatting (standard GitHub Flavored Markdown, valid YAML frontmatter for skills).
- **Strict Scope Control:** Do not refactor code outside the defined scope of the instruction without explicit permission.

### Step 4: Verify

- **Never declare success without empirical evidence** when implementing functional changes.
- Run automated test suites, build checks, and linters (`make test`, `make lint`, `make build`).
- Verify that zero regressions were introduced.
- **Comment-Only Verification Exemption:** Running builds and unit tests is unnecessary if changes are strictly limited to writing code comments or documentation.

### Step 5: Hand Off

- Execute the `/handoff` skill to update [`.agents/memory/AI_HANDOFF.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/memory/AI_HANDOFF.md).
- Record key architectural decisions or milestones in [`.agents/memory/PROJECT_CONTEXT.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/memory/PROJECT_CONTEXT.md).

---

## 2. Git & Pull Request Lifecycle

Before committing work or opening a PR:

- **Git & PR Standards:** Follow [`.agents/standards/git-and-pr-standards.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/standards/git-and-pr-standards.md) for branch naming, commit format, and quality gates.
- **Pre-Commit Sweep:** Run `/commit-cleanup` to inspect git hygiene, verify tests, and generate conventional commit messages matching [`.agents/templates/commit-template.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/templates/commit-template.md).
- **Create Pull Requests:** Run `/create-pr` to review branch diffs, validate quality gates, and draft or submit structured PRs using [`.agents/templates/pull-request-template.md`](file:///Users/ka8kgj/Documents/Source/RWD.Poker.Clock/.agents/templates/pull-request-template.md).

---

## 3. Workspace & File Hygiene

- **No Stray Files:** Place scratch scripts or temporary files in the designated scratch directory.
- **Clean Workspace:** Keep root directory clutter-free. Only canonical top-level files (`AGENTS.md`, `README.md`, `Makefile`, etc.) belong in the root.
- **No Leftover Debug Artifacts:** Remove debug logging and temporary code before completing work.
