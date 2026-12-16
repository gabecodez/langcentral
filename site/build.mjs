import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { courses } from '../content/courses.mjs'
import { guides } from '../content/guides.mjs'
import { verbCourses } from '../content/verb-courses.mjs'
import {
  courseCatalogue, coursePage, coursePath, escape, gamePath, guideCards, guidePage, guidePath,
  homePage, intro, layout, lessonPage, lessonPath, linksFrom, practicePage, selfHostPage, trainerPage,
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
      : layout({ title, description, body: body(links), section, links, script }))
  }

  page('', 'Learn how languages work', 'Free A1–C2 language courses, verb practice, and study guides.',
    links => homePage(courses, guides, links), undefined, 'globe.js')
  const coursesDescription = 'Explore ' + courses.length + ' language courses with a learning path from A1 to C2.'
  page('courses', 'Courses', coursesDescription,
    links => intro('Courses', coursesDescription) + courseCatalogue(courses, links), 'courses')
  const practiceDescription = 'Practice common verb forms and sentence patterns in every LangCentral course.'
  page('practice', 'Verb trainer', practiceDescription, links => practicePage(courses, verbCourses, links), 'game')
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
    page(coursePath(course), course.name, course.summary, links => coursePage(course, links), 'courses')
    for (const [index, lesson] of course.lessons.entries()) {
      page(lessonPath(course, lesson), lesson.title, lesson.summary,
        links => lessonPage(course, lesson, index, links), 'courses', 'lesson.js')
    }
  }
  const guideDescription = 'Small ways to practice vocabulary, grammar, and recall between lessons.'
  page('blog', 'Study guides', guideDescription,
    links => intro('Study guides', guideDescription) + guideCards(guides, links, 'h2'), 'blog')
  for (const guide of guides) {
    const course = courses.find(item => item.id === guide.course)
    if (!course?.lessons.some(lesson => lesson.id === guide.lesson)) {
      throw new Error('Unknown guide lesson: ' + guide.id)
    }
    page(guidePath(guide), guide.title, guide.summary, links => guidePage(guide, course, links), 'blog')
  }
  page('self-host', 'Self-host LangCentral', 'Download the source and host your own copy of LangCentral.', selfHostPage)
  const privacy = 'LangCentral’s exercises run in your browser. The site code sets no cookies and sends no answers or scores to a server. Your trainer score resets when you reload the page.'
  page('privacy', 'Privacy', privacy, () => intro('Privacy', privacy) +
    '<p class="reading">The hosting provider may log requests for security and operations. External reference links are governed by their own sites.</p>')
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
    'dm-sans-OFL.txt', 'styles.css', 'lesson.js', 'trainer.js', 'verb-logic.js', 'globe.js', 'globe-motion.js', 'flags/LICENSE.txt', ...flags]) {
    const target = join(output, 'assets', asset)
    mkdirSync(dirname(target), { recursive: true })
    copyFileSync(new URL('./assets/' + asset, import.meta.url), target)
  }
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
