# Working on LangCentral

Use Node.js 22 or newer. Run `npm test` and `npm run build`. Run `npm run preview` to inspect the generated site. There is no package installation step.

- Use `content/courses.mjs` to register a course, and `content/courses/` to edit lessons. Keep bilingual examples, quick checks, and course unit starts consistent. Use the path modules and levels.mjs to maintain A2–C2 coverage.
- Every course needs at least 30 lessons, four study guides, a dictionary, and a verb trainer. `content/courses/workbook.mjs` fills lesson gaps from shared exercise designs and course-specific readings and notes. Add localized original readings and notes via `workbook-readings.mjs` and `workbook-notes.mjs` when introducing a language. `content/guides-workbook.mjs` fills guide gaps. Preserve existing lesson and guide IDs.
- Maintain the shared dictionary meanings and equivalent terms in `content/dictionary-senses.mjs` and `content/dictionary-everyday.mjs`, and `content/dictionary-conversation.mjs`. Keep equivalent terms specific to the definition, especially when adding dialects. `site/dictionary.mjs` indexes original bilingual lesson examples automatically. Keep browse pages available without JavaScript and dictionary search local to the site.
- Use `content/verb-courses.mjs` to edit trainer profiles. `content/german-verbs.mjs` holds the original German verb data. Keep each trainer in sync with the course language and encode valid answer variants explicitly.
- Use `site/templates.mjs` for markup, `site/build.mjs` for routes and static output, and `site/assets/` for browser logic and CSS. Escape authored content at the rendering boundary and keep ordinary links relative. Lessons and guides should remain readable with JavaScript disabled.
- Check `test/site.test.mjs` when changing routes, content or interactivity. Verify under a project subpath. Review narrow viewports and keyboard use for UI changes. Test pause and reduced motion for globe changes.
- Publish only `dist/` from GitHub Pages. Keep the public source tree free of private files, legacy data, credentials, and generated output.

For unfinished work, use the [handoff skill](.agents/skills/langcentral-handoff/SKILL.md) and [handoff guide](docs/agent-handoff.md). Record the branch and commit, relevant paths, each check’s outcome, and the next concrete task.
