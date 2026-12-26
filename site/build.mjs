import { createHash } from 'node:crypto'
import { readFileSync, copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { courses } from '../content/courses.mjs'
import { guides } from '../content/guides.mjs'
import { buildDictionary, dictionaryPath, examplesBySense, sensePath } from './dictionary.mjs'
import { dictionaryHome, languageDictionary, meaningDictionary } from './dictionary-pages.mjs'
import { verbCourses } from '../content/verb-courses.mjs'
import {
  courseCatalogue, coursePage, coursePath, escape, gamePath, groupLessons, guideCatalogue, guidePage, guidePath,
  homePage, intro, layout, lessonPage, lessonPath, linksFrom, practicePage, privacyPage, selfHostPage, trainerPage,
} from './templates.mjs'

export const dist = fileURLToPath(new URL('../dist', import.meta.url))

function canonical(siteUrl) {
  if (!siteUrl) return null
  const url = new URL(siteUrl)
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search ||
      url.hash || !/^\/(?:[a-z0-9._~-]+\/?)*$/i.test(url.pathname) || url.pathname.startsWith('//')) {
    throw new Error('SITE_URL must be an HTTP(S) site URL with a simple path and no credentials, query, or fragment.')
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

function movedPage(destination) {
  const url = escape(destination)
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
<title>LangCentral has moved</title>
<p>LangCentral has moved. <a href="${url}">Continue to LangCentral</a>.</p>
</html>
`
}

export function build({ output = dist, siteUrl = process.env.SITE_URL, redirectSiteUrl = process.env.REDIRECT_SITE_URL } = {}) {
  const site = canonical(siteUrl)
  const redirect = canonical(redirectSiteUrl)
  if (redirect && (!site || site.href === redirect.href)) {
    throw new Error('Redirect builds require distinct SITE_URL and REDIRECT_SITE_URL values.')
  }
  const published = site?.href === 'https://langcentral.net/' && !redirect
  // Trust specific local modules by content hash on static Pages, where per-request nonces are unavailable.
  const publisherHash = published && 'sha384-' + createHash('sha384')
    .update(readFileSync(new URL('./assets/publisher.js', import.meta.url))).digest('base64')
  const paths = new Set()
  function write(path, content) {
    if (paths.has(path)) throw new Error('Duplicate output path: ' + path)
    paths.add(path)
    const file = join(output, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content)
  }
  const pages = []
  function page(route, title, description, body, section, script) {
    if (route && !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(route)) throw new Error('Invalid page route: ' + route)
    const links = linksFrom(route)
    pages.push(route)
    write(join(route, 'index.html'), redirect ? movedPage(new URL(route ? route + '/' : '', redirect))
      : layout({ title, description, body: body(links), section, links, script,
        canonicalUrl: site && new URL(route ? route + '/' : '', site).href,
        publisherHash: (route === '' || section === 'blog' || (section === 'courses' && script === 'lesson.js')) ? publisherHash : null }))
  }

  page('', 'Free language courses and practice',
    `Explore ${courses.length} free language courses from A1 to C2. Read lessons, practice verb forms, compare translations and find study guides for your level.`,
    links => homePage(courses, guides, links), undefined, 'globe.js')
  const coursesDescription = 'Explore ' + courses.length + ' language courses with a learning path from A1 to C2.'
  page('courses', 'Courses', coursesDescription,
    links => intro('Courses', coursesDescription) + courseCatalogue(courses, links), 'courses')
  const practiceDescription = 'Practice common verb forms and sentence patterns in every LangCentral course.'
  page('practice', 'Verb trainer', practiceDescription, links => practicePage(courses, verbCourses, links), 'game')
  const dictionary = buildDictionary(courses)
  const samples = redirect ? null : examplesBySense(dictionary)
  page('dictionary', 'Dictionary', 'Multilingual definitions and examples from LangCentral courses.',
    links => dictionaryHome(dictionary, links), 'dictionary', 'dictionary.js')
  for (const language of dictionary.languages) {
    page(dictionaryPath(language), language.name + ' dictionary', 'Look up terms in ' + language.name + '.',
      links => languageDictionary(language, dictionary, samples, links), 'dictionary')
  }
  for (const sense of dictionary.senses) {
    page(sensePath(sense), sense.gloss + ' in other languages', sense.definition,
      links => meaningDictionary(sense, dictionary, samples, links), 'dictionary')
  }
  const guidesByCourse = Map.groupBy(guides, guide => guide.course)
  const flags = new Set()
  for (const course of courses) {
    if (course.flag) {
      if (!/^[a-z]{2}(?:-[a-z0-9]+)?$/.test(course.flag)) throw new Error('Invalid flag code for ' + course.id)
      flags.add('flags/' + course.flag + '.svg')
    }
    const trainer = verbCourses[course.id]
    if (trainer?.language !== course.language) throw new Error('Missing verb trainer for ' + course.id)
    page(gamePath(course), course.name + ' verb trainer', trainer.description ?? 'Practice common ' + course.name + ' verb forms.',
      links => trainerPage(course, trainer, links), 'game', 'trainer.js')
    const courseGuides = guidesByCourse.get(course.id)
    page(coursePath(course), course.name, course.summary,
      links => coursePage(course, courseGuides, links), 'courses', 'course-progress.js')
    const units = groupLessons(course)
    for (const [index, lesson] of course.lessons.entries()) {
      const { level } = units.findLast(unit => unit.start <= index + 1)
      page(lessonPath(course, lesson), `${course.name} ${level} | ${lesson.title}`,
        `${course.name} ${level}, lesson ${index + 1}. ${lesson.summary}`,
        links => lessonPage(course, lesson, index, links), 'courses', 'lesson.js')
    }
  }
  const guideDescription = 'Small ways to practice vocabulary, grammar, and recall between lessons.'
  page('blog', 'Study guides', guideDescription,
    links => intro('Study guides', guideDescription) + guideCatalogue(courses, guidesByCourse, links), 'blog')
  for (const guide of guides) {
    const course = courses.find(item => item.id === guide.course)
    if (guide.meaning && !dictionary.senses.some(sense => sense.id === guide.meaning)) {
      throw new Error('Unknown guide dictionary meaning: ' + guide.id)
    }
    if (!course?.lessons.some(lesson => lesson.id === guide.lesson)) {
      throw new Error('Unknown guide lesson: ' + guide.id)
    }
    page(guidePath(guide), guide.title, `${course.name} study guide. ${guide.summary}`,
      links => guidePage(guide, course, links), 'blog')
  }
  page('self-host', 'Self-host LangCentral', 'Download the source and host your own copy of LangCentral.', selfHostPage)
  const privacy = 'Lessons and practice run in your browser. LangCentral stores progress here and sends no answers or scores to a server. No sign-in is required.'
  page('privacy', 'Privacy', privacy, () => privacyPage(privacy), undefined, 'progress-settings.js')
  if (redirect) {
    write('404.html', movedPage(redirect))
    write('.nojekyll', '')
    return pages
  }
  const base = site?.pathname ?? '/'
  const errorLinks = { page: path => base + (path ? path + '/' : ''), asset: path => base + 'assets/' + path }
  const title = 'Page not found'
  const description = 'This page is unavailable. Try the current courses or return to the homepage.'
  write('404.html', layout({ title, description, links: errorLinks, body: intro(title, description) +
    '<a class="button" href="' + errorLinks.page('courses') + '">Browse courses</a>' }))

  for (const asset of ['icon.png', 'langcentral-logo.svg', 'github-mark.svg', 'github-mark-LICENSE.txt', 'dm-sans.woff2',
    'dm-sans-OFL.txt', 'styles.css', 'dictionary.js', 'dictionary-lookup.js', 'lesson.js', 'trainer.js', 'verb-logic.js', 'globe.js', 'globe-motion.js', 'progress-store.js', 'course-progress.js', 'progress-settings.js', 'flags/LICENSE.txt', ...(published ? ['publisher.js'] : []), ...flags]) {
    const target = join(output, 'assets', asset)
    mkdirSync(dirname(target), { recursive: true })
    copyFileSync(new URL('./assets/' + asset, import.meta.url), target)
  }
  if (published) {
    for (const file of ['ads.txt', 'google6c3f11482b48e1b0.html']) {
      copyFileSync(new URL(file, import.meta.url), join(output, file))
    }
  }
  write('assets/dictionary-data.js', 'export const dictionary = ' + JSON.stringify(dictionary) + '\n')
  write('assets/verbs.js', 'export const verbCourses = ' + JSON.stringify(verbCourses) + '\n')
  write('.nojekyll', '')
  if (site) {
    const urls = pages.map(route => '<url><loc>' + escape(new URL(route ? route + '/' : '', site)) + '</loc></url>')
    write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n')
    write('robots.txt', 'User-agent: *\nSitemap: ' + new URL('sitemap.xml', site) + '\n')
  }
  return pages
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  canonical(process.env.SITE_URL)
  canonical(process.env.REDIRECT_SITE_URL)
  rmSync(dist, { recursive: true, force: true })
  const pages = build()
  console.log('Built ' + pages.length + ' routes into dist/.')
}
