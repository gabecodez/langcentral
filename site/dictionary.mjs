import { makeSenses } from '../content/dictionary-senses.mjs'
import { createDictionaryLookup } from './assets/dictionary-lookup.js'

export const dictionaryPath = course => 'dictionary/' + course.id
export const sensePath = sense => 'dictionary/meaning/' + sense.id

export function buildDictionary(courses) {
  const languages = [{ id: 'english', name: 'English', language: 'en' },
    ...courses.map(({ id, name, language }) => ({ id, name, language }))]
  const ids = new Set(languages.map(({ id }) => id))
  const senses = makeSenses(courses)
  const examples = courses.flatMap(course => {
    const seen = new Map()
    return course.lessons.flatMap(lesson => lesson.sections.flatMap(section =>
      section.examples.flatMap(([text, translation, reading]) => {
        if (lesson.workbook && !section.passage) return []
        if (!text?.trim() || !translation?.trim()) return []
        const key = (lesson.workbook ? '' : lesson.id) + '\n' + text + '\n' + translation
        const previous = seen.get(key)
        if (previous) {
          if (lesson.workbook && previous.lesson !== lesson.id) {
            previous.alsoIn ??= []
            previous.alsoIn.push([lesson.id, lesson.title])
          }
          return []
        }
        const example = {
          text, translation, ...(reading && { reading }),
          course: course.id, lesson: lesson.id, title: lesson.title,
        }
        seen.set(key, example)
        return [example]
      })))
  })
  if (new Set(senses.map(sense => sense.id)).size !== senses.length) throw new Error('Duplicate dictionary meaning')
  for (const { id, terms } of senses) {
    for (const [courseId, forms] of Object.entries(terms)) {
      if (!ids.has(courseId) || !forms.length || new Set(forms).size !== forms.length) {
        throw new Error('Invalid dictionary forms for ' + id + ' / ' + courseId)
      }
    }
  }
  return { languages, senses, examples }
}

export function examplesBySense(dictionary) {
  const lookup = createDictionaryLookup({ ...dictionary, senses: [] })
  const samples = new Map()
  for (const sense of dictionary.senses) {
    for (const [course, [first]] of Object.entries(sense.terms)) {
      if (course === 'english') continue
      const examples = lookup({ text: first, from: course, to: 'english' }).examples
      if (examples.length) samples.set(sense.id + '/' + course, examples[0])
    }
  }
  return samples
}
