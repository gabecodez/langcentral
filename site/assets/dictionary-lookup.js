
export const normalizeLookup = (text, language = 'en') => text.normalize('NFC')
  .toLocaleLowerCase(language).replace(/[’ʼ]/gu, "'").replace(/[\u200c\u200d]/gu, '')
  .replace(/[\p{Punctuation}\s]+/gu, ' ').trim()

// Keep Indic vowel signs. Accent-insensitive matches are a fallback for Latin and Greek;
// optional Arabic and Hebrew points can be omitted at lookup time.
function relaxedLookup(text) {
  return text.normalize('NFD')
    .replace(/([\p{Script=Latin}\p{Script=Greek}\p{Script=Arabic}\p{Script=Hebrew}])\p{Mark}+/gu, '$1')
    .normalize('NFC')
}

function lookupKeys(text, language) {
  const exact = normalizeLookup(text, language)
  return [exact, relaxedLookup(exact)]
}

function containsPhrase(text, query) {
  if (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(query)) return text.includes(query)
  return (' ' + text + ' ').includes(' ' + query + ' ')
}

function scoreTerms(keys, query) {
  if (!query[0]) return 1
  const [term, relaxedTerm] = keys
  const [exact, relaxed] = query
  if (term === exact) return 6
  if (relaxedTerm === relaxed) return 5
  if (term.startsWith(exact)) return 4
  if (relaxedTerm.startsWith(relaxed)) return 3
  if (containsPhrase(term, exact)) return 2
  return containsPhrase(relaxedTerm, relaxed) ? 1 : 0
}

function scoreContext(keys, query) {
  if (!query[0]) return 1
  const [text, relaxedText] = keys
  const [exact, relaxed] = query
  if (text === exact) return 4
  if (relaxedText === relaxed) return 3
  if (containsPhrase(text, exact)) return 2
  return containsPhrase(relaxedText, relaxed) ? 1 : 0
}

export function exampleTitleInLesson(example, lesson) {
  if (example.lesson === lesson) return example.title
  return example.alsoIn?.find(([id]) => id === lesson)?.[1]
}

export function createDictionaryLookup({ languages, senses, examples }) {
  const languageById = Object.fromEntries(languages.map(item => [item.id, item.language]))
  const keysFor = (text, id) => lookupKeys(text, languageById[id])

  const terms = senses.flatMap(sense => Object.entries(sense.terms).map(([from, forms]) => ({
    from, sense, keys: forms.map(form => keysFor(form, from)),
  })))
  const context = examples.map(example => ({
    example, source: keysFor(example.text, example.course), translation: keysFor(example.translation, 'english'),
    reading: keysFor(example.reading ?? '', 'english'),
  }))

  return function lookup({ text = '', from = '', to = '', lesson = '' }) {
    const queries = Object.fromEntries(languages.map(({ id }) => [id, keysFor(text, id)]))
    const lessonContexts = lesson && !text.trim() ? context.filter(({ example }) =>
      example.course === from && exampleTitleInLesson(example, lesson)) : null
    const termsFound = terms.flatMap(({ from: id, sense, keys }) => {
      if ((from && from !== id) || (to && (id === to || !sense.terms[to]))) return []
      const score = lessonContexts
        ? Math.max(0, ...lessonContexts.flatMap(({ source }) => keys.map(key => scoreContext(source, key))))
        : Math.max(...keys.map(key => scoreTerms(key, queries[id])))
      return score ? [{ sense, from: id, score }] : []
    }).sort((a, b) => b.score - a.score)
    // When searching across all languages, collapse cross-language spelling matches to one row per sense.
    const matched = new Set()
    const entries = termsFound.filter(({ sense }) => {
      if (matched.has(sense.id)) return false
      matched.add(sense.id)
      return true
    })

    const directPair = from && to && from !== to && from !== 'english' && to !== 'english'
    // For a non-English pair, look up the equivalent headwords in the target course.
    // Each example keeps its original English translation and lesson reference.
    const equivalentQueries = directPair && !lesson ? entries.filter(({ score }) => score >= 5)
      .flatMap(({ sense }) => sense.terms[to].map(form => keysFor(form, to))) : []
    const matches = text.trim() || lesson ? context.flatMap(({ example, source, translation, reading }) => {
      const { course } = example
      const scopedTitle = lesson ? exampleTitleInLesson(example, lesson) : ''
      if (lesson && (!scopedTitle || course !== from)) return []
      const allowSource = (!from || from === course) && (!to || to === 'english' || directPair)
      const allowEnglish = (!from || from === 'english') && (!to || to === course)
      const score = Math.max(
        allowSource ? scoreContext(source, queries[course]) : 0,
        allowEnglish ? scoreContext(translation, queries.english) : 0,
        allowSource ? scoreContext(reading, queries.english) : 0,
        ...(to === course ? equivalentQueries.map(query => scoreContext(source, query)) : []),
      )
      const result = scopedTitle ? { ...example, lesson, title: scopedTitle } : example
      return score ? [{ example: result, score }] : []
    }).sort((a, b) => b.score - a.score).map(({ example }) => example) : []
    return { entries, examples: matches }
  }
}
