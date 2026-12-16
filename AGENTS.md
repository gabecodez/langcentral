# Working on LangCentral

Use Node.js 22+ with `npm test` and `npm run build`. Preview the generated site with `npm run preview`. The build has no npm dependencies.

- Keep lesson text, examples, answers, and references in `content/courses.mjs` or the language’s module in `content/courses/`. Study guides and verb data have their own content modules.
- Render markup in `site/templates.mjs`. Escape content at the rendering boundary and use relative links for ordinary routes and assets.
- Put browser logic in `site/assets/`. Keep lesson and guide content readable without JavaScript.
- GitHub Pages should publish only the generated `dist/` directory. Verify local links under a project subpath when editing routes.
