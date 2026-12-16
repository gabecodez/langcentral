# LangCentral

LangCentral is a free, self-hostable language-learning site. It includes 11 beginner German and French lessons, three study guides, and a browser-based German verb trainer with 20 verbs and nine forms. Each lesson has bilingual examples and a short check.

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

For GitHub Pages, set the Pages source to **GitHub Actions**, then run **Test and deploy LangCentral** on `main`. Set the repository variable `PAGES_DEPLOY_ENABLED` to `true` if you want automatic deployments on future pushes. The workflow publishes the static build directory.

## Edit content

- `content/courses.mjs` contains lessons, examples, quizzes, and grammar references.
- `content/guides.mjs` contains the study guides.
- `content/german-verbs.mjs` contains the conjugation data from the original trainer.
- `site/templates.mjs` renders the shared pages and `site/assets/` contains the browser code and styles.

Run `npm test` after making changes. Tests cover the generated link graph, project-subpath hosting, output boundaries, and trainer logic.

The earlier website used PHP, MySQL, and media files stored separately. This edition uses original beginner lessons and guides plus the conjugation data available in source. The old database and media were unavailable for migration. Exercise answers and scores stay in memory in the visitor’s browser.

## Licenses

The source code is available under the [MIT License](LICENSE). The original lessons, guides, and verb data are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), attributed to LangCentral contributors. Linked external references retain their own terms.
