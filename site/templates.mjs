import { posix } from 'node:path'
import { dictionaryPath, sensePath } from './dictionary.mjs'
import { cefrReference, levels } from '../content/courses/levels.mjs'

export const coursePath = course => 'courses/' + course.id
export const lessonPath = (course, lesson) => coursePath(course) + '/' + lesson.id
export const guidePath = guide => 'blog/' + guide.id
export const gamePath = course => coursePath(course) + '/verb-game'
export const sourceUrl = 'https://github.com/gabecodez/langcentral'

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
export const escape = value => String(value).replace(/[&<>"']/g, character => entities[character])
const e = escape

const navIcons = {
  courses: '<path d="M12 7v14m0-14a7 7 0 0 0-7-4H3v15h2a7 7 0 0 1 7 3 7 7 0 0 1 7-3h2V3h-2a7 7 0 0 0-7 4Z"/>',
  game: '<path d="M20 7h-9a4 4 0 0 0-4 4v1m10-8 3 3-3 3M4 17h9a4 4 0 0 0 4-4v-1M7 14l-3 3 3 3"/>',
  dictionary: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  blog: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
}

export function linksFrom(route) {
  const from = route || '.'
  return {
    page: path => (posix.relative(from, path || '.') || '.') + '/',
    asset: path => posix.relative(from, 'assets/' + path),
  }
}

export function layout({ title, description, section, links, body, script, canonicalUrl, publisherHash }) {
  const policy = publisherHash
    ? `script-src 'strict-dynamic' 'self' https://static.cloudflareinsights.com https://pagead2.googlesyndication.com '${publisherHash}'; object-src 'none'; base-uri 'none'; form-action 'none'`
    : "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; style-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"
  const nav = (name, url, label) => {
    const classes = name === 'github' ? 'site-nav__link site-nav__link--source' : 'site-nav__link'
    const current = section === name ? ' aria-current="location"' : ''
    const icon = name === 'github'
      ? `<img class="site-nav__icon" src="${links.asset('github-mark.svg')}" width="18" height="18" alt="" aria-hidden="true">`
      : `<svg class="site-nav__icon" viewBox="0 0 24 24" width="18" height="18"
          fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
          stroke-linejoin="round" aria-hidden="true" focusable="false">${navIcons[name]}</svg>`
    return `<a class="${classes}" href="${e(url)}"${current}>
          ${icon}
          <span>${e(label)}</span>
        </a>`
  }
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${e(description)}">
  ${canonicalUrl ? `<link rel="canonical" href="${e(canonicalUrl)}">` : ''}
  <meta http-equiv="Content-Security-Policy" content="${policy}">
  ${publisherHash ? '<meta name="google-adsense-account" content="ca-pub-7669980320440394">' + `<script type="module" src="${links.asset('publisher.js')}" integrity="${publisherHash}"></script>` : ''}
  <title>${e(title)} – LangCentral</title>
  <link rel="icon" type="image/png" href="${links.asset('icon.png')}">
  <link rel="stylesheet" href="${links.asset('styles.css')}">
  ${script && !publisherHash ? `<script type="module" src="${links.asset(script)}"></script>` : ''}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <div class="site-brand">
        <a class="wordmark" href="${links.page('')}" aria-label="LangCentral home"><img src="${links.asset('langcentral-logo.svg')}" width="128" height="52" alt="LangCentral"></a>
        <span class="site-tagline">Your Language Learning Hub</span>
      </div>
      <nav class="site-nav" aria-label="Main navigation">
        ${nav('courses', links.page('courses'), 'Courses')}
        ${nav('dictionary', links.page('dictionary'), 'Dictionary')}
        ${nav('game', links.page('practice'), 'Verb trainer')}
        ${nav('blog', links.page('blog'), 'Blog')}
        ${nav('github', sourceUrl, 'GitHub')}
      </nav>
    </div>
  </header>
  <main id="main" class="wrap">${body}</main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a class="wordmark footer-brand" href="${links.page('')}" aria-label="LangCentral home"><img src="${links.asset('langcentral-logo.svg')}" width="96" height="39" alt="LangCentral"></a>
      <span><a href="${links.page('self-host')}">Self-host</a> <a href="${links.page('privacy')}">Privacy</a> <a href="https://creativecommons.org/licenses/by/4.0/">Content license</a></span>
    </div>
  </footer>
${publisherHash ? '' : `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"36ef973e33aa4863bb3443e5e3e0b329"}'></script>`}
</body>
</html>
`
}

const arrow = '<span aria-hidden="true">↗</span>'
function languageFlag(course, links) {
  if (!course.flag) return ''
  return `<img class="language-flag" src="${e(links.asset('flags/' + course.flag + '.svg'))}" width="24" height="18" alt="">`
}

function courseLabel(course, links) {
  return `<p class="course-native" lang="${e(course.language)}">${languageFlag(course, links)}<span dir="auto">${e(course.native)}</span></p>`
}

export function courseCards(courses, links, heading = 'h3') {
  return `<div class="card-grid">${courses.map(course => `
    <article class="course-card ${course.language}">
      ${courseLabel(course, links)}
      <div>
        <${heading}>${e(course.name)}</${heading}>
        <p class="page-detail">${course.lessons.length} lessons</p>
        <p>${e(course.summary)}</p>
      </div>
      <a class="text-link" href="${links.page(coursePath(course))}">View ${e(course.name)} course ${arrow}</a>
    </article>`).join('')}</div>`
}

const courseGroups = [
  ['germanic', 'Germanic languages', ['german', 'bavarian', 'swabian', 'swiss-german', 'dutch', 'flemish', 'swedish', 'norwegian', 'danish', 'icelandic']],
  ['romance', 'Romance languages and Latin', ['french', 'african-french', 'spanish', 'mexican-spanish', 'spain-spanish',
    'portuguese', 'european-portuguese', 'catalan', 'galician', 'italian', 'romanian', 'romansh', 'latin']],
  ['celtic', 'Celtic languages', ['irish', 'welsh']],
  ['slavic', 'Slavic languages', ['polish', 'russian', 'ukrainian', 'czech', 'bcms']],
  ['central-and-southeastern-europe', 'Other European languages', ['hungarian', 'greek', 'finnish', 'basque']],
  ['west-asia', 'West Asia, the Caucasus, and North Africa', ['arabic', 'persian', 'turkish', 'georgian']],
  ['south-asia', 'South Asia', ['hindi', 'urdu', 'nepali']],
  ['east-and-southeast-asia', 'East and Southeast Asia', ['japanese', 'korean', 'chinese', 'vietnamese', 'indonesian']],
  ['constructed', 'Constructed languages', ['esperanto', 'toki-pona']],
]

export function courseCatalogue(courses, links) {
  const assigned = new Set(courseGroups.flatMap(([, , ids]) => ids))
  const groups = courseGroups.map(([id, title, ids]) => [id, title, courses.filter(course => ids.includes(course.id))])
  groups.push(['other', 'Other courses', courses.filter(course => !assigned.has(course.id))])
  const populated = groups.filter(([, , list]) => list.length)
  return `<nav class="level-links" aria-label="Course groups">
    ${populated.map(([id, title]) => `<a href="#courses-${id}">${e(title)}</a>`).join('')}
  </nav>
  ${populated.map(([id, title, list]) => `<section class="page-section" id="courses-${id}">
    <h2>${e(title)}</h2>
    ${courseCards(list, links)}
  </section>`).join('')}`
}

export function guideCards(guides, links, heading = 'h3') {
  return `<div class="guide-grid">${guides.map(guide => `
    <article class="guide-card">
      <${heading}><a href="${links.page(guidePath(guide))}">${e(guide.title)}</a></${heading}>
      <p class="page-detail">${guide.minutes} min read</p>
      <p>${e(guide.summary)}</p>
    </article>`).join('')}</div>`
}

export function guideCatalogue(courses, guidesByCourse, links) {
  const alphabetized = [...courses].sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return `<details class="guide-course-picker">
    <summary>Jump to a course</summary>
    <nav class="level-links" aria-label="Course guides">
      ${alphabetized.map(course => `<a href="#guides-${e(course.id)}">${e(course.name)}</a>`).join('')}
    </nav>
  </details>
  ${alphabetized.map(course => `<section class="page-section" id="guides-${e(course.id)}">
    <h2>${e(course.name)}</h2>
    ${guideCards(guidesByCourse.get(course.id), links)}
  </section>`).join('')}`
}

export function homePage(courses, guides, links) {
  return `<section class="hero">
    <div>
      <h1>Learn how languages work.</h1>
      <p class="lede">Study ${courses.length} languages with A1–C2 learning paths, bilingual examples, and verb practice.</p>
      <div class="actions">
        <a class="button" href="${links.page('courses')}">Explore courses</a>
        <a class="button secondary" href="${links.page('dictionary')}">Open dictionary</a>
      </div>
    </div>
    <figure class="letter-globe" data-globe>
      <button class="letter-globe__surface" type="button" data-globe-surface aria-label="Scatter the letters" disabled>
        <span class="letter-globe__fallback" aria-hidden="true">Å  あ  ß  Ž<br>ñ  Ω  Æ  字<br>ğ  é  Я  ø</span>
        <canvas aria-hidden="true"></canvas>
      </button>
      <div class="letter-globe__controls" data-globe-controls hidden>
        <button class="letter-globe__toggle" type="button" data-globe-toggle>Pause globe</button>
      </div>
    </figure>
  </section>
  <section class="page-section">
    <h2>Courses</h2>
    ${courseCards(courses, links)}
  </section>
  <section class="page-section">
    <h2>Study guides</h2>
    ${guideCards(guides.slice(0, 3), links)}
    <a class="text-link all-guides" href="${links.page('blog')}">Browse all study guides ${arrow}</a>
  </section>`
}

export function intro(title, text) {
  return `<header class="page-intro"><h1>${e(title)}</h1><p class="lede">${e(text)}</p></header>`
}

export function groupLessons(course) {
  const starts = course.units.map(([, firstLesson]) => course.lessons.findIndex(lesson => lesson.id === firstLesson))
  if (starts[0] !== 0 || starts.some((start, i) => i > 0 && start <= starts[i - 1])) {
    throw new Error('Course units must start at existing lessons in order: ' + course.id)
  }
  return course.units.map(([title, , level = 'A1'], i) => ({
    title, level, start: starts[i] + 1, lessons: course.lessons.slice(starts[i], starts[i + 1]),
  }))
}

export function privacyPage(description) {
  return intro('Privacy', description) + `
    <section class="page-section reading">
      <h2>Progress on this browser</h2>
      <p>A correct quick-check answer completes a lesson. LangCentral saves completed lessons, the last lesson opened in each course, and verb trainer totals and filters in this browser’s site data. Clearing that site data removes the saved progress.</p>
      <div data-progress-settings hidden>
        <button class="button secondary" type="button">Clear saved progress</button>
        <p class="feedback" role="status"></p>
      </div>
    </section>
    <section class="page-section reading" id="advertising">
      <h2>Advertising and analytics</h2>
      <p>LangCentral at langcentral.net and LingoTrail at lingotrail.net use Cloudflare Web Analytics for traffic statistics. Selected pages use Google AdSense. Google and its advertising partners may use cookies, web beacons, IP addresses and device identifiers to deliver and measure ads and, where permitted, personalize them based on visits to this and other websites.</p>
      <p>See <a href="https://policies.google.com/technologies/partner-sites">how Google uses data</a> and <a href="https://www.cloudflare.com/web-analytics/privacy-first/">Cloudflare’s analytics practices</a>. Change personalized advertising in <a href="https://myadcenter.google.com/">My Ad Center</a>, manage cookies in your browser, or revisit your choices through the consent message where available.</p>
    </section>
    <p class="reading">The hosting provider may log requests for security and operations. External reference links are governed by their own sites.</p>`
}

export function selfHostPage() {
  return `<article class="reading self-host">
    ${intro('Self-host LangCentral', 'Run a copy on your computer or publish it with any static website host.')}
    <div class="actions">
      <a class="button" href="${sourceUrl}">View source on GitHub</a>
      <a class="button secondary" href="${sourceUrl}/archive/refs/heads/main.zip">Download source ZIP</a>
    </div>
    <section class="explanation">
      <h2>Run it locally</h2>
      <p>Install Node.js 22 or later. Clone the repository, or unzip the download and open its folder in a terminal.</p>
      <pre><code>git clone ${sourceUrl}.git
cd langcentral
npm run build
npm run preview</code></pre>
      <p>The preview opens at <code>http://127.0.0.1:4173/</code>. If you used the ZIP, start with <code>npm run build</code> in the unzipped folder.</p>
    </section>
    <section class="explanation">
      <h2>Publish your copy</h2>
      <p>Set <code>SITE_URL</code> to the public address, including any subdirectory, before building. Upload the generated <code>dist/</code> folder to a static host. Configure it to use <code>404.html</code> for missing pages.</p>
      <p>The code is MIT-licensed, and the learning content is available under CC BY 4.0. The build runs without a database or npm dependencies.</p>
    </section>
  </article>`
}

function lessonList(course, unit, links) {
  return `<ol class="lesson-list" start="${unit.start}">${unit.lessons.map(lesson => `
    <li data-course-lesson="${e(lesson.id)}"><a class="text-link" href="${links.page(lessonPath(course, lesson))}">${e(lesson.title)}</a>
      <span class="completed-lesson" data-lesson-state hidden>Completed</span>
      <p>${e(lesson.summary)}</p></li>`).join('')}</ol>`
}

export function coursePage(course, guides, links) {
  const units = groupLessons(course)
  return `<header class="page-intro">
    <a class="back-link" href="${links.page('courses')}">← All courses</a>
    <h1 class="course-heading">${languageFlag(course, links)}<span>${e(course.name)}</span></h1>
    <p class="lede">${e(course.summary)}</p>
    <div class="course-progress" data-course-progress="${e(course.id)}">
      <p class="page-detail" data-progress-count role="status">${course.lessons.length} lessons</p>
      <progress value="0" max="${course.lessons.length}" aria-label="Lesson completion" hidden></progress>
      <div class="actions">
        <a class="button" data-resume-course href="${links.page(lessonPath(course, course.lessons[0]))}">Start course</a>
        <a class="button secondary" href="${links.page(gamePath(course))}">Open the verb trainer</a>
        <a class="button secondary" href="${links.page(dictionaryPath(course))}">Browse dictionary</a>
      </div>
      <p class="page-detail" data-progress-unavailable role="status" hidden>This browser isn’t saving progress.</p>
      <a class="text-link all-guides" href="#study-guides">Read the study guides ${arrow}</a>
    </div>
  </header>
  <section class="page-section" aria-labelledby="learning-path">
    <h2 id="learning-path">Learning path</h2>
    <nav class="level-links" aria-label="Course levels">
      ${levels.map(([code, label]) => `<a href="#level-${code.toLowerCase()}"><strong>${e(code)}</strong> ${e(label)}</a>`).join('')}
    </nav>
    ${levels.map(([code, label, description]) => {
      const stage = units.filter(unit => unit.level === code)
      return `<section class="course-level" id="level-${code.toLowerCase()}">
        <h3>${e(code)} ${e(label)}</h3>
        <p>${e(description)}</p>
        ${stage.length === 1 ? lessonList(course, stage[0], links) : stage.map(unit => `
          <section class="course-unit">
            <h4>${e(unit.title)}</h4>
            ${lessonList(course, unit, links)}
          </section>`).join('')}
      </section>`
    }).join('')}
    <p class="page-detail">See the <a href="${cefrReference}">Council of Europe CEFR scale</a> for the broader skills associated with each level.</p>
  </section>
  <section class="page-section" id="study-guides">
    <h2>Study guides</h2>
    ${guideCards(guides, links)}
  </section>
  <section class="page-section references">
    <h2>Further reading</h2>
    <ul>${course.references.map(([name, url]) => `<li><a href="${e(url)}">${e(name)}</a></li>`).join('')}</ul>
  </section>`
}

function lessonExamples(part, language) {
  if (part.passage) {
    return part.examples.map(([passage, meaning, reading]) => `
      <div class="lesson-passage">
        <p lang="${e(language)}" dir="auto">${e(passage)}</p>
        <details>
          <summary>Show ${reading ? 'reading and translation' : 'translation'}</summary>
          ${reading ? `<p lang="${e(language)}">${e(reading)}</p>` : ''}
          <p>${e(meaning)}</p>
        </details>
      </div>`).join('')
  }
  if (!part.examples.length) return ''
  return `<dl class="examples">${part.examples.map(([phrase, meaning, reading]) => `<div>
    <dt lang="${e(language)}" dir="auto">${e(phrase)}</dt>
    ${reading ? `<dd class="example-reading" lang="${e(language)}">${e(reading)}</dd>` : ''}
    <dd>${e(meaning)}</dd>
  </div>`).join('')}</dl>`
}

export function lessonPage(course, lesson, index, links) {
  const previous = course.lessons[index - 1]
  const next = course.lessons[index + 1]
  const check = lesson.check
  const hasCorpusExamples = lesson.sections.some(part => part.examples.length && (!lesson.workbook || part.passage))
  const { level } = groupLessons(course).findLast(unit => unit.start <= index + 1)
  return `<article class="reading">
    <header class="page-intro">
      <a class="back-link" href="${links.page(coursePath(course))}#level-${level.toLowerCase()}">← ${e(course.name)} course</a>
      <h1>${e(lesson.title)}</h1>
      <p class="page-detail">${e(level)} level, lesson ${index + 1} of ${course.lessons.length}</p>
      <p class="completed-lesson" data-lesson-completed role="status" hidden>Lesson completed</p>
      <p class="lede">${e(lesson.summary)}</p>
      ${hasCorpusExamples
        ? `<a class="text-link" href="${links.page('dictionary')}?from=${e(course.id)}&amp;lesson=${e(lesson.id)}">Find this lesson’s examples in the dictionary ${arrow}</a>`
        : lesson.workbook ? `<a class="text-link" href="${links.page(dictionaryPath(course))}">Browse course vocabulary ${arrow}</a>` : ''}
    </header>
    ${lesson.sections.map(part => `<section class="explanation">
      <h2>${e(part.title)}</h2>
      ${part.text ? `<p>${e(part.text)}</p>` : ''}
      ${lessonExamples(part, course.language)}
    </section>`).join('')}
    ${lesson.practice ? `<section class="lesson-practice"><h2>Try it</h2><p>${e(lesson.practice)}</p></section>` : ''}
    ${lesson.resources?.length ? `<section class="explanation references">
      <h2>Further practice</h2>
      <ul>${lesson.resources.map(([label, url]) => `<li><a href="${e(url)}">${e(label)}</a></li>`).join('')}</ul>
    </section>` : ''}
    <section class="exercise">
      <h2>Quick check</h2>
      <form data-lesson-check data-course="${e(course.id)}" data-lesson="${e(lesson.id)}" data-answer="${check.answer}" hidden>
        <fieldset>
          <legend>${e(check.prompt)}</legend>
          ${check.choices.map((choice, i) => `<label class="choice"><input type="radio" name="answer" value="${i}" required> ${e(choice)}</label>`).join('')}
        </fieldset>
        <button class="button" type="submit">Check answer</button>
        <p class="feedback" data-result role="status"></p>
        <p class="page-detail" data-progress-unavailable role="status" hidden>This browser isn’t saving progress.</p>
      </form>
      <noscript><p>${e(check.prompt)}</p></noscript>
      <details data-explanation>
        <summary>Show answer and explanation</summary>
        <p><strong>${e(check.choices[check.answer])}</strong></p>
        <p>${e(check.explanation)}</p>
      </details>
    </section>
    <nav class="lesson-nav" aria-label="Lesson navigation">
      ${previous ? `<a href="${links.page(lessonPath(course, previous))}">← ${e(previous.title)}</a>` : '<span></span>'}
      ${next ? `<a href="${links.page(lessonPath(course, next))}">${e(next.title)} →</a>`
        : `<a href="${links.page(coursePath(course))}">Return to course →</a>`}
    </nav>
  </article>`
}

export function guidePage(guide, course, links) {
  return `<article class="reading">
    <header class="page-intro">
      <a class="back-link" href="${links.page('blog')}">← All guides</a>
      <h1>${e(guide.title)}</h1>
      <p class="page-detail">${guide.minutes} min read</p>
      <p class="lede">${e(guide.summary)}</p>
    </header>
    ${guide.sections.map(([title, text, example]) => `<section class="explanation">
      <h2>${e(title)}</h2>
      ${example ? lessonExamples({ passage: true, examples: [[example, text]] }, course.language) : `<p>${e(text)}</p>`}
    </section>`).join('')}
    <div class="actions">
      <a class="button" href="${links.page(coursePath(course) + '/' + guide.lesson)}">Practice with a lesson</a>
      <a class="button secondary" href="${links.page(dictionaryPath(course))}">Browse ${e(course.name)} vocabulary</a>
      ${guide.trainer ? `<a class="button secondary" href="${links.page(gamePath(course))}">Open the verb trainer</a>` : ''}
      ${guide.meaning ? `<a class="button secondary" href="${links.page(sensePath({ id: guide.meaning }))}">Compare this meaning</a>` : ''}
    </div>
  </article>`
}

export function practicePage(courses, verbCourses, links) {
  return intro('Verb trainer', 'Pick a language and practice its most common verb forms.') +
    '<div class="card-grid">' + courses.map(course => `
      <article class="course-card ${e(course.language)}">
        ${courseLabel(course, links)}
        <div><h2>${e(course.name)}</h2><p>${verbCourses[course.id].verbs.length} verbs across ${Object.keys(verbCourses[course.id].formLabels).length} practice modes</p></div>
        <a class="text-link" href="${links.page(gamePath(course))}">Practice ${e(course.name)} verbs ${arrow}</a>
      </article>`).join('') + '</div>'
}

export function trainerPage(course, { formLabels, verbs, language, characters, onScreenKeyboard, description }, links) {
  const keyButtons = characters.map(char => {
    if (char === ' ') return '<button type="button" data-char=" ">Space</button>'
    if (char === '\u200c') return '<button type="button" data-char="&#8204;">Half-space</button>'
    const label = /\p{Mark}/u.test(char) ? '◌' + char : char
    return `<button type="button" data-char="${e(char)}" lang="${e(language)}">${e(label)}</button>`
  }).join('')
  const keys = `<div class="characters" role="group" aria-label="Character keys">${keyButtons}</div>`
  return `<header class="page-intro">
    <a class="back-link" href="${links.page('practice')}">← All verb trainers</a>
    <h1 class="course-heading">${languageFlag(course, links)}<span>${e(course.name)} verb trainer</span></h1>
    <p class="lede">${e(description ?? 'Type the requested verb form. Include all parts of a compound form.')}</p>
    <a class="text-link" href="${links.page(coursePath(course))}">View the ${e(course.name)} course ${arrow}</a>
  </header>
  <noscript><p>Enable JavaScript to use the verb trainer.</p></noscript>
  <section class="trainer" data-trainer data-course="${e(course.id)}" hidden>
    <form class="exercise" data-trainer-form>
      <p class="page-detail" data-tense></p>
      <h2><label for="verb-answer" lang="${e(language)}" dir="auto" data-prompt>Verb prompt</label></h2>
      <p class="visually-hidden" role="status" data-announcement></p>
      <input id="verb-answer" class="answer" name="answer" lang="${e(language)}" dir="auto" required autocomplete="off" spellcheck="false" placeholder="Type the verb form">
      ${onScreenKeyboard ? `<details class="script-keyboard">
        <summary>On-screen keyboard</summary>
        ${language === 'ja' ? '<p>Answers can use kana or the matching kanji spelling.</p>' : ''}
        ${keys}
      </details>` : characters.length ? keys : ''}
      <div class="actions">
        <button class="button" type="submit">Check answer</button>
        <button type="button" class="button secondary" data-next>Next question</button>
      </div>
      <p class="feedback" role="status" data-result></p>
    </form>
    <aside class="trainer-settings">
      <h2>Practice settings</h2>
      <label for="verb-filter">Verb</label>
      <select id="verb-filter" data-verb>
        <option value="">All verbs</option>
        ${verbs.map(verb => `<option value="${e(verb.infinitive)}" lang="${e(language)}" dir="auto">${e(verb.infinitive)}</option>`).join('')}
      </select>
      <label for="tense-filter">Verb form</label>
      <select id="tense-filter" data-form>
        <option value="">All forms</option>
        ${Object.entries(formLabels).map(([id, label], index) => `<option value="${e(id)}"${index === 0 ? ' selected' : ''} lang="${e(language)}">${e(label)}</option>`).join('')}
      </select>
      <p data-score role="status">0 correct out of 0 answered</p>
      <p class="page-detail" data-progress-unavailable role="status" hidden>This browser isn’t saving progress.</p>
    </aside>
  </section>`
}
