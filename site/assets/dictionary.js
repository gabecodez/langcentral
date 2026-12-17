
import { dictionary } from './dictionary-data.js'
import { createDictionaryLookup, exampleTitleInLesson } from './dictionary-lookup.js'

const root = document.querySelector('[data-dictionary]')
const form = root.querySelector('form')
const { q, from, to } = form.elements
const scope = root.querySelector('[data-scope]')
const scopeLabel = root.querySelector('[data-scope-label]')
const clearScope = root.querySelector('[data-clear-scope]')
const status = root.querySelector('[data-dictionary-status]')
const entries = root.querySelector('[data-entries]')
const examples = root.querySelector('[data-examples]')
const moreEntries = root.querySelector('[data-more-entries]')
const moreExamples = root.querySelector('[data-more-examples]')
const entrySection = root.querySelector('[data-entry-section]')
const exampleSection = root.querySelector('[data-example-section]')
const lookup = createDictionaryLookup(dictionary)
const languageMap = new Map(dictionary.languages.map(language => [language.id, language]))
const find = id => languageMap.get(id)
const step = 12
let lesson = ''
let results
let entryLimit
let exampleLimit

function node(tag, text, className) {
  const element = document.createElement(tag)
  if (text) element.textContent = text
  if (className) element.className = className
  return element
}

function localLink(text, route) {
  const link = node('a', text, 'text-link')
  link.href = root.dataset.root + route + '/'
  return link
}

function localized(tag, text, id, className) {
  const element = node(tag, text, className)
  element.lang = find(id).language
  element.dir = 'auto'
  return element
}

function entryCard({ sense, from: source }) {
  const card = node('article', '', 'dictionary-card')
  const targetIds = to.value ? [to.value] : Object.keys(sense.terms).filter(id => id !== source).slice(0, 4)
  const terms = node('dl', '', 'dictionary-translations')
  for (const id of targetIds) {
    terms.append(node('dt', find(id).name), localized('dd', sense.terms[id].join(', '), id))
  }
  card.append(
    node('p', find(source).name + ' · ' + sense.type, 'page-detail'),
    localized('h3', sense.terms[source].join(', '), source),
    node('p', sense.definition),
    terms,
    localLink('Compare all translations', 'dictionary/meaning/' + sense.id),
  )
  return card
}

function exampleCard({ text, translation, reading, course, lesson: lessonId, title }) {
  const card = node('article', '', 'dictionary-card')
  const quote = node('blockquote', '', 'dictionary-example')
  const source = localized('p', text, course)
  const english = localized('p', translation, 'english')
  if (from.value === 'english') {
    quote.append(english, source)
  } else {
    quote.append(source, english)
  }
  if (reading) quote.append(node('p', reading, 'page-detail'))
  card.append(node('p', find(course).name + ' · English', 'page-detail'), quote,
    localLink(title, 'courses/' + course + '/' + lessonId))
  return card
}

function renderEntries() {
  entries.replaceChildren(...results.entries.slice(0, entryLimit).map(entryCard))
  moreEntries.hidden = results.entries.length <= entryLimit
  entrySection.hidden = !results.entries.length
}

function renderExamples() {
  examples.replaceChildren(...results.examples.slice(0, exampleLimit).map(exampleCard))
  moreExamples.hidden = results.examples.length <= exampleLimit
  exampleSection.hidden = !results.examples.length
}

function render() {
  entryLimit = exampleLimit = step
  results = lookup({ text: q.value, from: from.value, to: to.value, lesson })
  const active = Boolean(q.value.trim() || from.value || to.value || lesson)
  if (!active) results.entries = []
  renderEntries()
  renderExamples()
  const total = results.entries.length + results.examples.length
  if (from.value && from.value === to.value) {
    status.textContent = 'Choose a different target language to compare translations.'
  } else if (!active) {
    status.textContent = ''
  } else if (!total) {
    status.textContent = 'No matches. Try a shorter phrase, another spelling, or a wider language filter.'
  } else {
    status.textContent = results.entries.length + ' meanings and ' + results.examples.length + ' lesson examples.'
  }
  const scopedExample = lesson && dictionary.examples.find(example => example.course === from.value &&
    exampleTitleInLesson(example, lesson))
  scope.hidden = !scopedExample
  scopeLabel.textContent = scopedExample ? 'Lesson: ' + exampleTitleInLesson(scopedExample, lesson) : ''
}

function replaceUrl() {
  const url = new URL(location.href)
  url.search = new URLSearchParams(Object.entries({ q: q.value.trim(), from: from.value, to: to.value, lesson })
    .filter(([, value]) => value))
  if (url.href !== location.href) history.pushState(null, '', url)
  render()
}

function readUrl() {
  const params = new URLSearchParams(location.search)
  q.value = (params.get('q') ?? '').slice(0, q.maxLength)
  from.value = find(params.get('from'))?.id ?? ''
  to.value = find(params.get('to'))?.id ?? ''
  const requestedLesson = params.get('lesson')
  lesson = dictionary.examples.some(example => example.course === from.value && exampleTitleInLesson(example, requestedLesson))
    ? requestedLesson : ''
  render()
}

form.addEventListener('submit', event => {
  event.preventDefault()
  replaceUrl()
})
from.addEventListener('change', () => {
  lesson = ''
  replaceUrl()
})
to.addEventListener('change', replaceUrl)
clearScope.addEventListener('click', () => {
  lesson = ''
  replaceUrl()
  q.focus()
})
moreEntries.addEventListener('click', () => {
  const firstNew = entryLimit
  entryLimit += step
  renderEntries()
  entries.children[firstNew].querySelector('a').focus()
})
moreExamples.addEventListener('click', () => {
  const firstNew = exampleLimit
  exampleLimit += step
  renderExamples()
  examples.children[firstNew].querySelector('a').focus()
})
window.addEventListener('popstate', readUrl)
readUrl()
root.hidden = false
