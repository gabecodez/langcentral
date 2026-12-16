import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { build } from '../site/build.mjs'
import { verbs } from '../content/german-verbs.mjs'
import { isAnswer, makeQuestions, nextQuestion } from '../site/assets/verb-logic.js'
import { escape, groupLessons } from '../site/templates.mjs'
import { courses } from '../content/courses.mjs'

test('publishes only linked static assets, including under a project subpath', () => {
  const output = mkdtempSync(join(tmpdir(), 'langcentral-site-test-'))
  try {
    const origin = 'https://example.test'
    const base = '/langcentral-web/'
    const routes = build({ output, siteUrl: origin + base })
    const files = readdirSync(output, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile()).map(entry => join(entry.parentPath, entry.name))
    const lessonCount = courses.reduce((count, course) => count + course.lessons.length, 0)
    assert.ok(lessonCount >= 40)
    assert.equal(routes.length, 9 + courses.length + lessonCount)
    for (const id of ['german', 'french', 'spanish', 'italian']) {
      assert.ok(routes.includes('courses/' + id + '/introductions'))
    }
    assert.equal(files.filter(file => file.endsWith('.html')).length, routes.length + 1)
    assert.equal(files.length, routes.length + 15)
    for (const asset of ['icon.png', 'langcentral-logo.svg', 'github-mark.svg', 'github-mark-LICENSE.txt', 'dm-sans.woff2',
      'dm-sans-OFL.txt', 'styles.css', 'trainer.js', 'verb-logic.js', 'lesson.js', 'verbs.js']) {
      assert.ok(existsSync(join(output, 'assets', asset)), asset)
    }
    for (const route of [...routes, 'invalid/deep']) {
      const is404 = route === 'invalid/deep'
      const file = is404 ? join(output, '404.html') : join(output, route, 'index.html')
      const page = readFileSync(file, 'utf8')
      assert.ok(page.includes('<meta http-equiv="Content-Security-Policy"'))
      assert.equal((page.match(/<img[^>]+langcentral-logo\.svg/g) ?? []).length, 2)
      const nav = page.match(/<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
      assert.ok(nav, 'Missing main navigation: ' + file)
      assert.equal((nav.match(/<svg[^>]+aria-hidden="true"[^>]*>/g) ?? []).length, 3)
      assert.match(nav, /<img[^>]+github-mark\.svg[^>]+alt=""[^>]+aria-hidden="true"/)
      assert.equal((nav.match(/<a\s/g) ?? []).length, 4)
      assert.doesNotMatch(page, /\son[a-z]+=|<script(?![^>]*\ssrc=)|googletagmanager|<\?php/i)
      for (const [, link] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (link.startsWith('#') || link.startsWith('https://')) continue
        const url = new URL(link, origin + base + (route ? route + '/' : ''))
        assert.equal(url.origin, origin)
        assert.ok(url.pathname.startsWith(base), page + '\n' + link)
        const target = join(output, url.pathname.slice(base.length),
          url.pathname.endsWith('/') ? 'index.html' : '')
        assert.ok(existsSync(target), file + ' → ' + link)
      }
    }
    const selfHost = readFileSync(join(output, 'self-host/index.html'), 'utf8')
    assert.ok(selfHost.includes('https://github.com/gabecodez/langcentral-web/archive/refs/heads/main.zip'))
    assert.ok(selfHost.includes('npm run build'))
    const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8')
    assert.equal((sitemap.match(/<loc>/g) ?? []).length, routes.length)
    assert.ok(sitemap.includes(origin + base + 'courses/german/verb-game/'))
  } finally {
    rmSync(output, { recursive: true, force: true })
  }
})

test('redirect builds preserve known course and lesson paths', () => {
  const output = mkdtempSync(join(tmpdir(), 'langcentral-redirect-test-'))
  try {
    const siteUrl = 'https://example.test/old/'
    const redirectSiteUrl = 'https://example.test/langcentral/'
    build({ output, siteUrl, redirectSiteUrl })
    const lesson = readFileSync(join(output, 'courses/french/introductions/index.html'), 'utf8')
    assert.ok(lesson.includes('content="0; url=' + redirectSiteUrl + 'courses/french/introductions/"'))
    assert.ok(readFileSync(join(output, '404.html'), 'utf8').includes('href="' + redirectSiteUrl + '"'))
    assert.ok(!existsSync(join(output, 'assets')))
    assert.throws(() => build({ output, siteUrl, redirectSiteUrl: siteUrl }), /distinct/)
  } finally {
    rmSync(output, { recursive: true, force: true })
  }
})

test('lesson check indexes and escaping stay valid', () => {
  assert.equal(escape('<tag attr="x"> &'), '&lt;tag attr=&quot;x&quot;&gt; &amp;')
  for (const course of courses) {
    assert.ok(course.lessons.length >= 10)
    assert.deepEqual(groupLessons(course).flatMap(unit => unit.lessons), course.lessons)
    assert.equal(new Set(course.lessons.map(lesson => lesson.id)).size, course.lessons.length)
    for (const { check } of course.lessons) {
      assert.equal(new Set(check.choices).size, check.choices.length)
      assert.ok(check.choices[check.answer])
      assert.ok(check.explanation)
    }
  }
})

test('verb trainer preserves the source forms and avoids an immediate repeat', () => {
  const all = makeQuestions(verbs)
  assert.equal(verbs.length, 20)
  assert.equal(new Set(all.map(question => question.id)).size, all.length)
  assert.ok(all.every(question => question.tense && question.answer && !question.prompt.startsWith('undefined')))
  const pool = makeQuestions(verbs, { infinitive: 'sein', form: 'präsens' })
  assert.equal(pool.length, 7)
  assert.equal(pool.find(question => question.id.endsWith('|ich')).answer, 'bin')
  assert.notEqual(nextQuestion(pool, pool[0].id, () => 0).id, pool[0].id)
  assert.equal(nextQuestion([], null), null)
  assert.ok(isAnswer('  BIST   GEWESEN ', 'bist gewesen'))
  assert.ok(isAnswer('ha\u0308tte', 'hätte'))
  assert.ok(!isAnswer('hatte', 'hätte'))
})
