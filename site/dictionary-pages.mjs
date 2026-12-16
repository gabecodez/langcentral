
import { coursePath, escape as e, intro, lessonPath } from './templates.mjs'
import { dictionaryPath, sensePath } from './dictionary.mjs'

function exampleCard(example, course, links) {
  return `<blockquote class="dictionary-example">
    <p lang="${e(course.language)}" dir="auto">${e(example.text)}</p>
    ${example.reading ? `<p class="page-detail" dir="auto">${e(example.reading)}</p>` : ''}
    <p>${e(example.translation)}</p>
    <a href="${links.page(lessonPath(course, { id: example.lesson }))}">${e(example.title)}</a>
  </blockquote>`
}

export function dictionaryHome({ languages, senses, examples }, links) {
  const options = languages.map(({ id, name }) => `<option value="${e(id)}">${e(name)}</option>`).join('')
  return intro('Dictionary', 'Look up words, compare meanings across courses, and find bilingual examples from lessons.') + `
    <section class="dictionary-search" data-dictionary data-root="${links.page('')}" hidden>
      <form role="search" class="dictionary-form">
        <div class="dictionary-query">
          <label for="dictionary-query">Word or phrase</label>
          <input class="answer" id="dictionary-query" type="search" name="q" dir="auto" maxlength="120" placeholder="Search water, eau, or 水">
        </div>
        <div>
          <label for="dictionary-from">From</label>
          <select id="dictionary-from" name="from"><option value="">Any language</option>${options}</select>
        </div>
        <div>
          <label for="dictionary-to">To</label>
          <select id="dictionary-to" name="to"><option value="">Any language</option>${options}</select>
        </div>
        <button class="button" type="submit">Search</button>
      </form>
      <div class="dictionary-scope" data-scope hidden><span data-scope-label></span><button class="button secondary" type="button" data-clear-scope>Search all lessons</button></div>
      <p class="page-detail" role="status" data-dictionary-status></p>
      <section aria-labelledby="dictionary-terms" data-entry-section hidden>
        <h2 id="dictionary-terms">Meanings</h2>
        <div class="dictionary-list" data-entries></div>
        <button class="button secondary" type="button" data-more-entries hidden>Show more meanings</button>
      </section>
      <section aria-labelledby="dictionary-examples" data-example-section hidden>
        <h2 id="dictionary-examples">Examples from lessons</h2>
        <p class="page-detail">Each example includes its English translation and a link to the lesson.</p>
        <div class="dictionary-list" data-examples></div>
        <button class="button secondary" type="button" data-more-examples hidden>Show more examples</button>
      </section>
    </section>
    <noscript><p>Search requires JavaScript. The language and meaning indexes below are available without it.</p></noscript>
    <section class="page-section">
      <h2>Browse by language</h2>
      <ul class="dictionary-index">${languages.map(language => `<li><a href="${links.page(dictionaryPath(language))}">${e(language.name)}</a></li>`).join('')}</ul>
    </section>
    <section class="page-section">
      <h2>Browse by meaning</h2>
      <ul class="dictionary-index">${senses.map(sense => `<li><a href="${links.page(sensePath(sense))}">${e(sense.gloss)}</a></li>`).join('')}</ul>
    </section>
    <p class="page-detail">This learner’s dictionary has ${senses.length} meanings and ${examples.length.toLocaleString('en')} bilingual lesson examples. Translations are grouped by meaning and can vary with region, register, and context.</p>`
}

export function languageDictionary(language, data, samples, links) {
  const words = data.senses.filter(sense => sense.terms[language.id])
    .sort((a, b) => a.terms[language.id][0].localeCompare(b.terms[language.id][0], language.language))
  return `<a class="back-link" href="${links.page('dictionary')}">← Dictionary</a>` +
    intro(language.name + ' dictionary', 'Browse words and expressions with definitions, equivalent terms, and lesson examples.') + `
    <div class="actions">
      <a class="button" href="${links.page('dictionary')}?from=${e(language.id)}">Search ${e(language.name)}</a>
      ${language.id === 'english' ? '' : `<a class="button secondary" href="${links.page(coursePath(language))}">View course</a>`}
    </div>
    <section class="dictionary-list" aria-label="Dictionary entries">
      ${words.map(sense => {
        const example = samples.get(sense.id + '/' + language.id)
        return `<article class="dictionary-card">
          <h2 lang="${e(language.language)}" dir="auto">${e(sense.terms[language.id].join(', '))}</h2>
          <p><strong>${e(sense.gloss)}</strong> <span class="page-detail">${e(sense.type)}</span></p>
          <p>${e(sense.definition)}</p>
          ${example ? exampleCard(example, language, links) : ''}
          <a class="text-link" href="${links.page(sensePath(sense))}">Compare this meaning across languages</a>
        </article>`
      }).join('')}
    </section>`
}

export function meaningDictionary(sense, data, samples, links) {
  return `<a class="back-link" href="${links.page('dictionary')}">← Dictionary</a>` + intro(sense.gloss, sense.definition) + `
    <p class="page-detail">${e(sense.type)}</p>
    <section class="dictionary-list" aria-label="Translations by language">
      ${data.languages.flatMap(language => {
        const terms = sense.terms[language.id]
        if (!terms || language.id === 'english') return []
        const example = samples.get(sense.id + '/' + language.id)
        return [`<article class="dictionary-card">
          <h2><a href="${links.page(dictionaryPath(language))}">${e(language.name)}</a></h2>
          <p class="dictionary-word" lang="${e(language.language)}" dir="auto">${e(terms.join(', '))}</p>
          ${example ? exampleCard(example, language, links) : ''}
          <a class="text-link" href="${links.page('dictionary')}?from=${e(language.id)}&amp;q=${encodeURIComponent(terms[0])}">Find in context</a>
        </article>`]
      }).join('')}
    </section>`
}
