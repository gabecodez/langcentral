# LangCentral

[Study on LangCentral](https://gabecodez.github.io/langcentral/).

LangCentral is a free, self-hostable language-learning site. It includes 1,440 lessons across 48 courses, with regional varieties, Classical and Ecclesiastical Latin, and constructed languages. Each course has at least 30 lessons and four study guides, plus an A1–C2 learning path, [a dictionary](https://gabecodez.github.io/langcentral/dictionary/), and [a browser-based verb trainer](https://gabecodez.github.io/langcentral/practice/). Applied practice includes short readings, quick checks, and writing tasks.

The [dictionary](https://gabecodez.github.io/langcentral/dictionary/) links shared meanings and more than 1,000 bilingual examples to the courses that teach them. Search from English or another course language, compare translations, or browse vocabulary without JavaScript. The vocabulary and examples are part of the source distribution, and lookup runs locally in the browser.

## Run locally

With Node.js 22 or newer, run these commands from a checkout. There is no package installation step.

~~~sh
npm test
npm run build
npm run preview
~~~

Open http://127.0.0.1:4173. The preview server listens on loopback. Use `PORT` to select a different port.

## Self-host

Build the site and serve only `dist/` with your static host. Set `SITE_URL` at build time to your full public URL, including any project path. This sets links on the custom 404 page and generates the sitemap and robots file. Normal pages and assets use relative links. Set the same `SITE_URL` when previewing a subdirectory deployment locally.

For GitHub Pages, set the Pages source to **GitHub Actions**, then run **Test and deploy LangCentral** on `main`. Set the repository variable `PAGES_DEPLOY_ENABLED` to `true` if you want automatic deployments on future pushes. The workflow publishes the static build directory. To move an existing Pages deployment, set `PAGES_REDIRECT_URL` to the new site URL in the old repository to generate forwarding pages for existing routes.

## Edit content

- `content/courses.mjs` lists the courses and keeps the original German and French foundations. Further lessons and the other courses live in `content/courses/`.
- `content/guides.mjs` contains the study guides.
- `content/verb-courses.mjs` defines the trainers and loads the original German data from `content/german-verbs.mjs`.
- `site/templates.mjs` renders the shared pages and `site/assets/` contains the browser code and styles.

CEFR level definitions and graded readings live in the course modules. Japanese and Korean trainers include an on-screen keyboard. The Japanese trainer accepts the listed kana readings as answers.

Run `npm test` after making changes. Tests cover the generated link graph, project-subpath hosting, output boundaries, trainer logic, and globe motion.

Start with [AGENTS.md](AGENTS.md) for repository conventions and the [agent handoff guide](docs/agent-handoff.md) for work that spans sessions.

The earlier website used PHP, MySQL, and media files stored separately. This edition uses original graded lessons and guides plus the conjugation data available in source. The old database and media were unavailable for migration. Lesson completion, the last opened lesson, and verb practice totals and filters are saved in the current browser’s site data. Practice answers are checked in the browser. No account is required, and progress can be cleared from the Privacy page.

The [original wordmark artwork](https://web.archive.org/web/20250124090039id_/https://www.langcentral.net/images/logos/langcentrallogoweb.svg) and [favicon](https://web.archive.org/web/20250124090039id_/https://www.langcentral.net/images/favicon/langcentralfavicon.png) were recovered from the January 2025 LangCentral archive. The current wordmark retains the original outlines with aligned rows, consistent spacing, and simplified SVG markup. Both assets are served locally.

## Licenses

The source code is available under the [MIT License](LICENSE). The original lessons, guides, and verb data are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), attributed to LangCentral contributors. DM Sans is distributed under the [SIL Open Font License](site/assets/dm-sans-OFL.txt), and the GitHub mark comes from [Primer Octicons](site/assets/github-mark-LICENSE.txt). Most country flags come from [flag-icons v7.3.2](https://github.com/lipis/flag-icons/tree/v7.3.2) under its [MIT license](site/assets/flags/LICENSE.txt). The [Bavarian flag artwork](https://commons.wikimedia.org/wiki/File:Flag_of_Bavaria_(lozengy).svg) by Jwnabd is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) and uses a simplified SVG header. The [Esperanto flag](https://commons.wikimedia.org/wiki/File:Flag_of_Esperanto.svg) is in the public domain. Linked external references retain their own terms.
