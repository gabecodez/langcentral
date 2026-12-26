import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { build } from '../site/build.mjs'
import { verbCourses } from '../content/verb-courses.mjs'
import { makeGlobe, scatterGlobe, stepGlobe } from '../site/assets/globe-motion.js'
import { isAnswer, makeQuestions, nextQuestion } from '../site/assets/verb-logic.js'
import { resumeLesson } from '../site/assets/progress-store.js'
import { escape, groupLessons } from '../site/templates.mjs'
import { courses } from '../content/courses.mjs'
import { levels } from '../content/courses/levels.mjs'
import { guides } from '../content/guides.mjs'
import { minimumGuides } from '../content/guides-workbook.mjs'
import { minimumLessons } from '../content/courses/workbook.mjs'
import { buildDictionary } from '../site/dictionary.mjs'
import { createDictionaryLookup } from '../site/assets/dictionary-lookup.js'

test('publishes only linked static assets, including under a project subpath', () => {
  const output = mkdtempSync(join(tmpdir(), 'langcentral-site-test-'))
  try {
    const origin = 'https://example.test'
    const base = '/langcentral/'
    const routes = build({ output, siteUrl: origin + base })
    const files = readdirSync(output, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile()).map(entry => join(entry.parentPath, entry.name))
    const lessonCount = courses.reduce((count, course) => count + course.lessons.length, 0)
    assert.ok(lessonCount >= courses.length * minimumLessons)
    assert.ok(guides.length >= courses.length * minimumGuides)
    const dictionary = buildDictionary(courses)
    assert.equal(routes.length, 7 + guides.length + courses.length * 2 + lessonCount + dictionary.languages.length + dictionary.senses.length)
    assert.ok(routes.includes('practice'))
    const additions = ['bavarian', 'swabian', 'swiss-german', 'african-french', 'chinese', 'vietnamese', 'esperanto',
      'toki-pona', 'russian', 'ukrainian', 'czech', 'mexican-spanish', 'latin', 'european-portuguese',
      'hindi', 'urdu', 'nepali', 'hungarian', 'norwegian', 'flemish', 'spain-spanish', 'danish', 'romansh',
      'romanian', 'greek', 'bcms', 'arabic', 'persian', 'turkish', 'indonesian', 'finnish', 'icelandic',
      'catalan', 'galician', 'basque', 'irish', 'welsh', 'georgian']
    for (const id of additions) assert.ok(routes.includes('courses/' + id + '/introductions'), id)
    for (const { id, language, flag, lessons } of courses) {
      assert.ok(routes.includes('courses/' + id + '/introductions'))
      const route = 'courses/' + id + '/verb-game'
      assert.ok(routes.includes(route))
      const trainer = readFileSync(join(output, route, 'index.html'), 'utf8')
      assert.ok(trainer.includes('data-course="' + id + '"'))
      assert.ok(trainer.includes('name="answer" lang="' + language + '"'))
      if (flag) {
        assert.ok(trainer.includes('assets/flags/' + flag + '.svg'))
        assert.ok(existsSync(join(output, 'assets/flags', flag + '.svg')))
      } else {
        assert.doesNotMatch(trainer, /class="language-flag"/)
      }
      const coursePage = readFileSync(join(output, 'courses', id, 'index.html'), 'utf8')
      assert.ok(routes.includes('dictionary/' + id))
      assert.match(coursePage, /Browse dictionary/)
      assert.match(coursePage, /href="#study-guides"/)
      assert.match(coursePage, /id="study-guides"/)
      const ownGuides = guides.filter(guide => guide.course === id)
      assert.ok(ownGuides.length >= minimumGuides, id)
      assert.equal((coursePage.match(/class="guide-card"/g) ?? []).length, ownGuides.length)
      for (const guide of ownGuides) {
        assert.ok(coursePage.includes('blog/' + guide.id + '/'), guide.id)
      }
      assert.ok(coursePage.includes('data-course-progress="' + id + '"'))
      assert.match(coursePage, /data-resume-course href="introductions\/">Start course/)
      assert.match(coursePage, /src="[^"]+\/course-progress\.js"/)
      assert.equal((coursePage.match(/data-course-lesson=/g) ?? []).length, lessons.length)
      const introLesson = readFileSync(join(output, 'courses', id, 'introductions/index.html'), 'utf8')
      assert.ok(introLesson.includes('data-lesson-check data-course="' + id + '" data-lesson="introductions"'))
      for (const [level] of levels) {
        const anchor = 'level-' + level.toLowerCase()
        assert.ok(coursePage.includes('href="#' + anchor + '"'))
        assert.ok(coursePage.includes('id="' + anchor + '"'))
      }
      const c2 = readFileSync(join(output, 'courses', id, lessons.at(-1).id, 'index.html'), 'utf8')
      assert.match(c2, /C2 level, lesson/)
      assert.equal((c2.match(/class="lesson-passage"/g) ?? []).length, 2)
      if (verbCourses[id].onScreenKeyboard) assert.match(trainer, /<summary>On-screen keyboard<\/summary>/)
      if (id === 'hindi' || id === 'nepali') assert.match(trainer, /data-char="ा" lang="[^"]+">◌ा<\/button>/)
      if (id === 'urdu') {
        assert.match(trainer, /name="answer" lang="ur" dir="auto"/)
        assert.match(introLesson, /<dt lang="ur" dir="auto">/)
      }
    }
    assert.equal(files.filter(file => file.endsWith('.html')).length, routes.length + 1)
    assert.equal(files.length, routes.length + 24 + new Set(courses.map(course => course.flag).filter(Boolean)).size)
    for (const asset of ['icon.png', 'langcentral-logo.svg', 'github-mark.svg', 'github-mark-LICENSE.txt', 'dm-sans.woff2',
      'dm-sans-OFL.txt', 'styles.css', 'dictionary.js', 'dictionary-lookup.js', 'dictionary-data.js', 'trainer.js', 'verb-logic.js', 'lesson.js', 'verbs.js', 'globe.js', 'globe-motion.js', 'progress-store.js', 'course-progress.js', 'progress-settings.js', 'flags/LICENSE.txt']) {
      assert.ok(existsSync(join(output, 'assets', asset)), asset)
    }
    const titles = new Set()
    const descriptions = new Set()
    for (const route of [...routes, 'invalid/deep']) {
      const is404 = route === 'invalid/deep'
      const file = is404 ? join(output, '404.html') : join(output, route, 'index.html')
      const page = readFileSync(file, 'utf8')
      if (is404) assert.doesNotMatch(page, /rel="canonical"/)
      else {
        assert.ok(page.includes('<link rel="canonical" href="' + origin + base + (route ? route + '/' : '') + '">'))
        const title = page.match(/<title>([^<]+)<\/title>/)?.[1]
        const description = page.match(/<meta name="description" content="([^"]+)"/)?.[1]
        assert.ok(title && !titles.has(title), 'Missing or duplicate title at ' + route)
        assert.ok(description && !descriptions.has(description), 'Missing or duplicate description at ' + route)
        titles.add(title)
        descriptions.add(description)
      }
      assert.ok(page.includes('<meta http-equiv="Content-Security-Policy"'))
      assert.equal((page.match(/<img[^>]+langcentral-logo\.svg/g) ?? []).length, 2)
      const nav = page.match(/<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
      assert.ok(nav, 'Missing main navigation: ' + file)
      assert.equal((nav.match(/<svg[^>]+aria-hidden="true"[^>]*>/g) ?? []).length, 4)
      assert.match(nav, /<img[^>]+github-mark\.svg[^>]+alt=""[^>]+aria-hidden="true"/)
      assert.equal((nav.match(/<a\s/g) ?? []).length, 5)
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
    const home = readFileSync(join(output, 'index.html'), 'utf8')
    assert.doesNotMatch(home, /publisher\.js|google-adsense-account/)
    const blog = readFileSync(join(output, 'blog/index.html'), 'utf8')
    assert.equal((blog.match(/class="guide-card"/g) ?? []).length, guides.length)
    assert.equal(new Set(guides.map(guide => guide.id)).size, guides.length)
    assert.match(blog, /id="guides-georgian"/)
    assert.match(home, /<figure[^>]+data-globe>/)
    assert.match(home, /Browse all study guides/)
    assert.match(home, /<button[^>]+data-globe-toggle/)
    assert.doesNotMatch(home, /Hover to move letters|Click or tap to scatter them/)
    assert.match(home, /<script type="module" src="assets\/globe\.js">/)
    const privacy = readFileSync(join(output, 'privacy/index.html'), 'utf8')
    assert.match(privacy, /Clear saved progress/)
    assert.match(privacy, /src="[^"]+\/progress-settings\.js"/)
    const selfHost = readFileSync(join(output, 'self-host/index.html'), 'utf8')
    assert.ok(selfHost.includes('https://github.com/gabecodez/langcentral/archive/refs/heads/main.zip'))
    assert.ok(selfHost.includes('npm run build'))
    const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8')
    assert.equal((sitemap.match(/<loc>/g) ?? []).length, routes.length)
    assert.ok(sitemap.includes(origin + base + 'courses/german/verb-game/'))
    assert.ok(sitemap.includes(origin + base + 'dictionary/meaning/water/'))
    const dictionaryPage = readFileSync(join(output, 'dictionary/index.html'), 'utf8')
    assert.match(dictionaryPage, /aria-current="location"/)
    assert.match(dictionaryPage, /<noscript>/)
    const waterPage = readFileSync(join(output, 'dictionary/meaning/water/index.html'), 'utf8')
    assert.match(waterPage, /<h1>water<\/h1>/)
    assert.match(waterPage, /lang="ar" dir="auto">ماء/)
    assert.match(waterPage, /lang="ja" dir="auto">水/)
    const guide = readFileSync(join(output, 'blog/compare-a-meaning-across-languages/index.html'), 'utf8')
    assert.match(guide, /dictionary\/meaning\/no\//)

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
    const trainer = readFileSync(join(output, 'courses/dutch/verb-game/index.html'), 'utf8')
    assert.ok(trainer.includes('href="' + redirectSiteUrl + 'courses/dutch/verb-game/"'))
    assert.ok(readFileSync(join(output, '404.html'), 'utf8').includes('href="' + redirectSiteUrl + '"'))
    assert.ok(!existsSync(join(output, 'assets')))
    assert.throws(() => build({ output, siteUrl, redirectSiteUrl: siteUrl }), /distinct/)
  } finally {
    rmSync(output, { recursive: true, force: true })
  }
})

test('lesson check indexes and escaping stay valid', () => {
  const expanded = new Map([
    ['bavarian', 23], ['swabian', 23], ['esperanto', 23],
    ['catalan', 10], ['galician', 10], ['basque', 10], ['irish', 10], ['welsh', 10], ['georgian', 10],
    ['swiss-german', 14], ['toki-pona', 14], ['latin', 14],
  ])
  assert.equal(escape('<tag attr="x"> &'), '&lt;tag attr=&quot;x&quot;&gt; &amp;')
  for (const course of courses) {
    assert.ok(course.lessons.length >= minimumLessons, course.id)
    assert.ok(course.lessons.filter(lesson => !lesson.workbook).length >= (expanded.get(course.id) ?? 8), course.id)
    assert.ok(course.lessons.some(lesson => lesson.workbook && lesson.sections.some(part => part.passage)), course.id)
    const units = groupLessons(course)
    assert.deepEqual(units.flatMap(unit => unit.lessons), course.lessons)
    assert.deepEqual([...new Set(units.map(unit => unit.level))], levels.map(([level]) => level))
    assert.equal(new Set(course.lessons.map(lesson => lesson.id)).size, course.lessons.length)
    for (const { check } of course.lessons) {
      assert.equal(new Set(check.choices).size, check.choices.length)
      assert.ok(check.choices[check.answer])
      assert.ok(check.explanation)
    }
  }
})

test('verb trainer preserves the source forms and avoids an immediate repeat', () => {
  const german = verbCourses.german
  const all = makeQuestions(german)
  assert.equal(german.verbs.length, 20)
  assert.equal(new Set(all.map(question => question.id)).size, all.length)
  assert.ok(all.every(question => question.tense && question.answer && !question.prompt.startsWith('undefined')))
  const pool = makeQuestions(german, { infinitive: 'sein', form: 'präsens' })
  assert.equal(pool.length, 7)
  assert.equal(pool.find(question => question.id.endsWith('|ich')).answer, 'bin')
  assert.notEqual(nextQuestion(pool, pool[0].id, () => 0).id, pool[0].id)
  assert.equal(nextQuestion([], null), null)
  assert.ok(isAnswer('  BIST   GEWESEN ', 'bist gewesen'))
  assert.ok(isAnswer('ha\u0308tte', 'hätte'))
  assert.ok(!isAnswer('hatte', 'hätte'))
})

test('every course has a filterable trainer with appropriate forms and language', () => {
  assert.deepEqual(Object.keys(verbCourses).sort(), courses.map(course => course.id).sort())
  for (const course of courses) {
    const profile = verbCourses[course.id]
    assert.equal(profile.language, course.language)
    assert.ok(profile.verbs.length >= 8)
    const all = makeQuestions(profile)
    assert.equal(new Set(all.map(item => item.id)).size, all.length)
    for (const tense of Object.keys(profile.formLabels)) {
      assert.ok(makeQuestions(profile, { form: tense }).length >= profile.verbs.length)
    }
    for (const item of all) {
      assert.ok(item.tense && !item.prompt.startsWith('undefined'))
      assert.ok([item.answer].flat().every(answer => typeof answer === 'string' && answer.trim()))
    }
  }

  for (const [id, profile] of Object.entries(verbCourses)) {
    if (!profile.onScreenKeyboard) continue
    const keys = new Set(profile.characters)
    for (const { answer } of makeQuestions(profile)) {
      assert.ok([answer].flat().some(value => Array.from(value).every(char => keys.has(char))),
        'No fully typeable keyboard form for ' + id + ' / ' + answer)
    }
  }

  const examples = [
    ['french', 'aller', 'past', '1', 'suis allée'],
    ['spanish', 'leer', 'past', '3', 'leyó'],
    ['italian', 'andare', 'past', '1', 'sono andata'],
    ['portuguese', 'ter', 'present', '5', 'têm'],
    ['dutch', 'gaan', 'past', '1', 'ben gegaan'],
    ['polish', 'mieć', 'past', '4', 'mieliśmy'],
    ['polish', 'mieć', 'past', '4', 'miałyśmy'],
    ['swedish', 'äta', 'perfect', '1', 'har ätit'],
    ['japanese', '行く（いく）', 'te', '1', '行って'],
    ['japanese', '行く（いく）', 'te', '1', 'いって'],
    ['japanese', '来る（くる）', 'past', '1', 'きました'],
    ['korean', '듣다', 'present', '1', '들어요'],
    ['korean', '듣다', 'future', '1', '들을 거예요'.normalize('NFD')],
    ['bavarian', 'mögn (like)', 'negative', '1', 'i mog ned'],
    ['swabian', 'sei (be)', 'present', '1', 'i ben'],
    ['swiss-german', 'gaa (go)', 'negative', '1', 'ich gang nöd'],
    ['african-french', 'payer en francs', 'present', '1', 'je paye en francs'],
    ['chinese', '看书 (read a book)', 'ongoing', '1', '正在看书'],
    ['vietnamese', 'đọc sách', 'past', '1', 'đã đọc sách'.normalize('NFD')],
    ['esperanto', 'manĝi', 'conditional', '1', 'manĝus'],
    ['toki-pona', 'moku', 'third', '1', 'ona li moku'],
    ['russian', 'идти', 'polite', '1', 'идёте'],
    ['ukrainian', 'пити', 'first', '1', 'пʼю'],
    ['czech', 'psát', 'first', '1', 'píši'],
    ['mexican-spanish', 'platicar', 'past', '1', 'platicaron'],
    ['latin', 'vidēre', 'perfect', '1', 'vīdī'],
    ['european-portuguese', 'ler', 'progressive', '1', 'estás a ler'],
    ['bavarian', 'doa (do)', 'familiar', '1', 'du duasd'],
    ['swabian', 'sei (be)', 'familiar', '1', 'du bisch'],
    ['esperanto', 'fermi', 'volitive', '1', 'fermu'],
    ['esperanto', 'sendi', 'finished', '1', 'sendinta'],
    ['latin', 'legere', 'imperfect', '1', 'legebam'],
    ['hindi', 'करना', 'habitual', '1', 'मैं करती हूँ'],
    ['urdu', 'لکھنا', 'progressive', '1', 'میں لکھ رہی ہوں'],
    ['nepali', 'जानु', 'present', '1', 'जान्छु'],
    ['hungarian', 'olvas', 'definite', '1', 'olvasom'],
    ['norwegian', 'skrive', 'past', '1', 'skreiv'],
    ['flemish', 'wonen', 'second', '1', 'woont'],
    ['spain-spanish', 'leer', 'perfect', '1', 'habéis leído'],
    ['danish', 'drikke', 'past', '1', 'drak'],
    ['romansh', 'far', 'plural', '1', 'faschain'],
    ['romanian', 'a vorbi', 'third', '1', 'vorbește'],
    ['greek', 'είμαι', 'second', '1', 'είσαι'],
    ['bcms', 'pisati', 'plural', '1', 'pišu'],
    ['arabic', 'شرب', 'present', '1', 'أشرب'],
    ['persian', 'نوشتن', 'present', '1', 'می‌نویسم'],
    ['turkish', 'gitmek', 'past', '1', 'gittim'],
    ['indonesian', 'tulis', 'completed', '1', 'sudah menulis'],
    ['finnish', 'syödä', 'negative', '1', 'en syö'],
    ['icelandic', 'sjá', 'past', '1', 'sá'],
    ['catalan', 'llegir', 'past', '1', 'vaig llegir'],
    ['galician', 'ler', 'past', '1', 'lin'],
    ['basque', 'irakurri (read)', 'second', '1', 'irakurtzen duzu'],
    ['irish', 'oscail (open)', 'past', '1', "d'oscail mé"],
    ['welsh', 'darllen (read)', 'negative', '1', 'dydw i ddim yn darllen'],
    ['georgian', 'წერა (write)', 'third', '1', 'წერს'],
  ]
  const [swedish] = makeQuestions(verbCourses.swedish, { infinitive: 'gå', form: 'present' })
  assert.equal(swedish.prompt, 'gå')
  assert.equal(swedish.answer, 'går')
  for (const [course, infinitive, form, subject, answer] of examples) {
    const profile = verbCourses[course]
    const prompt = makeQuestions(profile, { infinitive, form }).find(item => item.id.endsWith('|' + subject))
    assert.ok(isAnswer(answer, prompt.answer, profile.language), course + ' ' + answer)
  }
})

test('dictionary matches whole meanings, accents and script variants and links to bilingual lessons', () => {
  const data = buildDictionary(courses)
  const lookup = createDictionaryLookup(data)
  assert.equal(data.languages.length, courses.length + 1)
  assert.ok(data.senses.length >= 70)
  assert.ok(data.examples.length >= 1200)
  const workbookExamples = data.examples.filter(example => example.lesson.startsWith('practice-'))
  assert.equal(workbookExamples.length, new Set(workbookExamples.map(({ course, text }) => course + '\n' + text)).size)
  assert.equal(workbookExamples.length, 4 * courses.length)
  const reading = courses.find(course => course.id === 'urdu').lessons.findLast(lesson => lesson.workbook)
  const reused = lookup({ from: 'urdu', lesson: reading.id }).examples
  assert.equal(reused.length, 2)
  assert.ok(reused.every(example => example.course === 'urdu' && example.lesson === reading.id && example.title === reading.title))
  for (const course of courses) {
    const entries = data.senses.filter(sense => sense.terms[course.id])
    assert.ok(entries.length >= 30, course.id)
    assert.ok(data.examples.some(example => example.course === course.id), course.id)
  }
  const water = lookup({ text: 'eau', from: 'french', to: 'german' }).entries[0]
  assert.deepEqual(water.sense.terms.german, ['Wasser'])
  assert.ok(water.sense.definition)
  const pair = lookup({ text: 'Buch', from: 'german', to: 'french' })
  assert.deepEqual(pair.entries[0].sense.terms.french, ['livre'])
  assert.deepEqual([...new Set(pair.examples.map(example => example.course))].sort(), ['french', 'german'])
  const book = lookup({ text: 'book', from: 'english', to: 'japanese' })
  assert.deepEqual(book.entries[0].sense.terms.japanese, ['本', 'ほん'])
  assert.ok(book.examples.length > 0)
  assert.ok(book.examples.every(example => example.course === 'japanese' && example.lesson && example.title))
  assert.equal(lookup({ text: 'hût', from: 'swiss-german' }).entries[0].sense.id, 'today')
  assert.equal(lookup({ text: 'كَتَبَ', from: 'arabic' }).entries[0].sense.id, 'write')
  assert.equal(lookup({ text: 'чај', from: 'bcms' }).entries[0].sense.id, 'tea')
  assert.deepEqual(lookup({ text: 'कल', from: 'hindi' }).entries.map(({ sense }) => sense.id), ['tomorrow', 'yesterday'])
  assert.equal(lookup({ text: '<svg onload=1>' }).entries.length, 0)
  const library = lookup({ text: 'liburutegi', from: 'basque', to: 'welsh' }).entries[0]
  assert.equal(library.sense.id, 'library')
  assert.deepEqual(library.sense.terms.welsh, ['llyfrgell'])
  assert.equal(lookup({ text: 'ტრენ', from: 'georgian', to: 'english' }).entries.length, 0)
  assert.equal(lookup({ text: 'მატარებელი', from: 'georgian', to: 'english' }).entries[0].sense.id, 'train')
  assert.deepEqual(lookup({ text: 'mañá', from: 'galician' }).entries.map(({ sense }) => sense.id), ['tomorrow', 'morning'])
  const scope = lookup({ from: 'bavarian', lesson: 'introductions' })
  assert.ok(scope.examples.length > 0)
  assert.ok(scope.examples.every(example => example.course === 'bavarian' && example.lesson === 'introductions'))
  assert.ok(scope.entries.some(({ sense }) => sense.id === 'hello'))
  assert.ok(!scope.entries.some(({ sense }) => sense.id === 'train-station'))
})

test('the globe rotates, repels nearby glyphs, and recovers after a click', () => {
  const globe = makeGlobe()
  stepGlobe(globe, 0, null)
  const point = globe.points[25]
  const original = point.sx
  stepGlobe(globe, .016, null)
  assert.notEqual(point.sx, original)

  const pointer = { x: point.sx - .25, y: point.sy }
  for (let i = 0; i < 12; i++) stepGlobe(globe, .016, pointer)
  assert.ok(point.dx > .04)

  scatterGlobe(globe, () => .5)
  assert.ok(globe.spin > 3)
  const speed = Math.hypot(point.vx, point.vy)
  assert.ok(speed > 1)
  for (let i = 0; i < 260; i++) stepGlobe(globe, .016, null)
  assert.ok(globe.spin < .01)
  assert.ok(globe.points.every(glyph => Math.hypot(glyph.dx, glyph.dy) < .01))
})

test('course resumption follows the last opened lesson and finds unfinished work', () => {
  const lessons = ['first', 'second', 'third', 'fourth']
  assert.equal(resumeLesson(lessons, [], null), 'first')
  assert.equal(resumeLesson(lessons, ['first'], 'third'), 'third')
  assert.equal(resumeLesson(lessons, ['first', 'third'], 'third'), 'fourth')
  assert.equal(resumeLesson(lessons, ['first', 'third', 'fourth'], 'fourth'), 'second')
  assert.equal(resumeLesson(lessons, ['first'], 'removed-lesson'), 'second')
  assert.equal(resumeLesson(lessons, lessons, 'third'), 'first')
})

test('only the public reading pages include the publisher module and matching CSP hash', () => {
  const output = mkdtempSync(join(tmpdir(), 'langcentral-publisher-'))
  try {
    build({ output, siteUrl: 'https://langcentral.net/' })
    assert.ok(existsSync(join(output, 'ads.txt')))
    const read = route => readFileSync(join(output, route, 'index.html'), 'utf8')
    for (const route of ['', 'blog', 'courses/german/introductions']) {
      const html = read(route)
      const hash = html.match(/publisher\.js" integrity="(sha384-[^"]+)"/)?.[1]
      assert.ok(hash && html.includes("'" + hash + "'"))
      assert.match(html, /google-adsense-account/)
    }
    for (const route of ['privacy', 'practice', 'dictionary', 'self-host']) {
      assert.doesNotMatch(read(route), /publisher\.js|google-adsense-account/)
    }
  } finally {
    rmSync(output, { recursive: true, force: true })
  }
})
