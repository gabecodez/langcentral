---
name: langcentral-handoff
description: Prepare or resume an agent handoff for LangCentral work that spans sessions, branches, issues, or pull requests. Use when passing unfinished lesson, trainer, website, or deployment work to another agent or maintainer.
---

# LangCentral handoff

## Pass work on

1. Read `AGENTS.md` and [the handoff guide](../../../docs/agent-handoff.md).
2. Record the requested outcome, branch and exact commit, and files or routes changed. Mention any uncommitted files that the next person will need.
3. Record checks you ran and their outcomes. Note which checks were skipped or blocked, and why.
4. Specify the next concrete change or verification, its expected result, and any dependency. Place the handoff in the active issue or PR if authorized. Otherwise give the maintainer the handoff text.
5. Exclude credentials, private course assets, and local machine paths from public issues and PRs.

## Pick work up

1. Open the handoff’s branch and compare its checked-out revision to the recorded commit.
2. Read the relevant paths and inspect working-tree changes before editing. Preserve in-progress edits and note any mismatch from the recorded state.
3. Confirm the smallest relevant check or reproduce the recorded problem, then complete the next task and update the evidence.
