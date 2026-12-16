# Agent handoff

Use the **Agent handoff** issue form for a new thread or the handoff section of an existing PR. Keep the issue or PR as the source of truth.

## Record the current state

- Link the original request and state what remains to be done in a sentence.
- Record the branch, full commit SHA, and any uncommitted work. Use `git status --short` and `git rev-parse HEAD` to confirm.
- List the files and affected routes, plus any decisions the next person needs to preserve.
- Record tests as passed, failed, blocked, or skipped. Give the exact command, and include a short error or link to CI for failures.
- Give the next person one concrete step and its acceptance condition. Name any blocked dependency.

## Resume the task

Read [AGENTS.md](../AGENTS.md), then inspect the branch and paths from the handoff. Compare the checked-out commit with the recorded one. If the tree has changed, identify relevant edits before continuing. Start with the smallest check that establishes the current state. Update the issue or PR with the new SHA and results when handing work back.

## Verify the relevant routes

Run `npm test`, `npm run build`, and `npm run preview`. For a project-subpath change, set `SITE_URL` to `https://example.test/langcentral/` for both the build and preview, then visit `http://127.0.0.1:4173/langcentral/`. Test keyboard access and narrow screens for UI changes. For trainers, exercise an accented answer, any configured accepted variants, and the filters. For the globe, verify self-rotation, pointer repulsion, the click burst, and reduced motion.

Keep deployment settings and releases tied to the user’s authorization. Link public CI runs when reporting deployment evidence.
