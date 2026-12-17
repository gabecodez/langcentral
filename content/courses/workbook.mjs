import { makeQuestions, isAnswer } from '../../site/assets/verb-logic.js'
import { makeSenses } from '../dictionary-senses.mjs'
import { lesson, question, section } from './lesson.mjs'
import { levels } from './levels.mjs'
import { readingActivities } from './workbook-activities.mjs'
import { workbookNotes } from './workbook-notes.mjs'
import { readingLabels, workbookReadings } from './workbook-readings.mjs'

export const minimumLessons = 30
const workbookId = id => 'practice-' + id

function checkAt(position, prompt, correct, distractors, explanation) {
  const choices = [...distractors]
  const answer = position % (choices.length + 1)
  choices.splice(answer, 0, correct)
  return question(prompt, choices, answer, explanation)
}

function vocabularyLesson({ id, title, goal, tip, senseIds, target, prompt, task }, terms, position) {
  const words = senseIds.map(senseId => {
    const entry = terms.get(senseId)
    if (!entry) throw new Error('Missing workbook vocabulary: ' + senseId)
    return [entry.forms.join(', '), entry.gloss]
  })
  const [correct, gloss] = words[target]
  const others = [...new Set(words.filter((_, index) => index !== target).map(([term]) => term))]
    .filter(term => term !== correct)
  if (others.length < 2) throw new Error('Insufficient distinct workbook vocabulary: ' + id)
  const check = checkAt(position, prompt, correct, others, 'In this set, ' + correct + ' corresponds to “' + gloss + '.”')
  return lesson(workbookId(id), title, goal, [section('Vocabulary in this task', tip, words)], check, task)
}

const vocabularyActivities = {
  A1: [
    {
      id: 'pack-three-everyday-items', title: 'Recognize everyday items',
      goal: 'Match common words to objects you could carry or use today.',
      tip: 'Say each word while picturing its object. Look for accent marks or script features that let you recognize the word again. When there are alternatives, pick one for speaking practice.',
      senseIds: ['book', 'bread', 'water', 'food'], target: 1,
      prompt: 'Which entry names bread?',
      task: 'List three items for a study break, then recall each word from the English name. Use the dictionary to check its spelling.',
    },
    {
      id: 'read-time-and-place-words', title: 'Recognize time and place words',
      goal: 'Distinguish words for when something happens from a question about its location.',
      tip: 'Make a time column and a place column. Some languages use the same word for two days relative to today. In context, use the verb or the surrounding sentence to decide which time is meant.',
      senseIds: ['today', 'tomorrow', 'now', 'where'], target: 3,
      prompt: 'Which entry asks a question about location?',
      task: 'Use two time words with a familiar action. Then ask where that action takes place. Copy a question from the course as a model.',
    },
  ],
  A2: [
    {
      id: 'look-up-a-venue', title: 'Find the right place on a notice',
      goal: 'Tell public buildings apart and choose the right term for a destination.',
      tip: 'Compare the meanings before you turn the nouns into destination phrases. If a form changes in a sentence, write that form next to the dictionary form.',
      senseIds: ['library', 'school', 'market', 'house'], target: 0,
      prompt: 'Which entry is the right destination for borrowing a book?',
      task: 'Make two short notices for the same event in different places. Give a place and time in each. Then give a friend only one notice and ask them to identify the destination.',
    },
  ],
}

function readingLesson(activity, texts, notes, position) {
  const { id, title, goal, passages, method, check: [prompt, correct, ...others], why, task } = activity
  const inputs = passages.map(index => ({ ...section(readingLabels[index], '', [texts[index]]), passage: true }))
  const note = passages.includes(0) ? notes[0] : passages.includes(2) || passages.includes(3) ? notes[1] : ''
  return lesson(workbookId(id), title, goal, [
    ...inputs,
    section('What to notice', method, []),
    ...(note ? [section('Language notes', note, [])] : []),
  ],
    checkAt(position, prompt, correct, others, why), task)
}

function verbLesson(trainer, position) {
  const items = makeQuestions(trainer).map(item => ({ ...item, display: [item.answer].flat().join(' / ') }))
  const first = items[0]
  const sameVerb = items.filter(item => item.id.split('|')[0] === first.id.split('|')[0])
  const other = sameVerb.find(item => item.tense !== first.tense && item.display !== first.display)
    ?? sameVerb.find(item => item.display !== first.display)
  if (!other) throw new Error('Missing verb contrast for ' + trainer.language)
  const distractors = new Set([first.display, other.display])
  const third = items.find(item => !distractors.has(item.display) &&
    ![item.answer].flat().some(form => isAnswer(form, other.answer, trainer.language)))
  if (!third) throw new Error('Missing additional verb example for ' + trainer.language)
  const format = item => item.prompt + ' — ' + item.tense
  const check = checkAt(position, 'Which answer matches “' + format(other) + '”?', other.display,
    [first.display, third.display], '“' + format(other) + '” calls for ' + other.display + '.')
  return lesson(workbookId('contrast-two-verb-forms'), 'Compare two verb prompts',
    'Choose a form or sentence pattern from the speaker and situation in the prompt.',
    [section('Compare the prompt and the answer',
      'Read each prompt with its label. Say what changed between the first two answers. It may be a person, time, aspect, or the kind of sentence the prompt asks for.',
      [first, other, third].map(item => [item.display, format(item)]))],
    check,
    'Use the verb trainer to repeat both prompts. Then pick a new verb and write two sentences that make the reason for the change clear.')
}

function lessonStages(course) {
  const stages = new Map(levels.map(([level]) => [level, { units: [], lessons: [], practice: [] }]))
  const indices = new Map(course.lessons.map(({ id }, index) => [id, index]))
  for (const [index, unit] of course.units.entries()) {
    const stage = stages.get(unit[2] ?? 'A1')
    const start = indices.get(unit[1])
    const stop = indices.get(course.units[index + 1]?.[1]) ?? course.lessons.length
    if (start === undefined || start >= stop) throw new Error('Invalid unit in ' + course.id)
    stage.units.push(unit)
    stage.lessons.push(...course.lessons.slice(start, stop))
  }
  return stages
}

function addCoursePractice(course, senses, trainer, courseIndex) {
  const texts = workbookReadings(course.id)
  const notes = workbookNotes[course.id]
  if (notes?.length !== 2) throw new Error('Missing workbook language notes for ' + course.id)
  const terms = new Map(senses.filter(({ terms }) => terms[course.id]).map(({ id, gloss, terms }) =>
    [id, { gloss, forms: terms[course.id] }]))
  const stages = lessonStages(course)
  const options = [...stages].map(([level, stage]) => {
    const available = [
      ...(vocabularyActivities[level] ?? []).map(activity => position => vocabularyLesson(activity, terms, position)),
      ...(readingActivities[level] ?? []).map(activity => position => readingLesson(activity, texts, notes, position)),
    ]
    if (level === 'B1') available.push(position => verbLesson(trainer, position))
    return { stage, available }
  })
  for (let count = course.lessons.length; count < minimumLessons; count++) {
    const choice = options.filter(({ available, stage }) => available.length > stage.practice.length)
      .sort((a, b) => (a.stage.lessons.length + a.stage.practice.length) -
        (b.stage.lessons.length + b.stage.practice.length))[0]
    if (!choice) throw new Error('Not enough workbook activities for ' + course.id)
    const { stage, available } = choice
    stage.practice.push({ ...available[stage.practice.length](courseIndex + count), workbook: true })
  }
  return {
    ...course,
    units: [...stages].flatMap(([level, { units, practice }]) =>
      practice.length ? [...units, ['Applied practice', practice[0].id, level]] : units),
    lessons: [...stages.values()].flatMap(({ lessons, practice }) => [...lessons, ...practice]),
  }
}

export function completePracticePaths(courses, trainers) {
  const senses = makeSenses(courses)
  return courses.map((course, index) => {
    const trainer = trainers[course.id]
    if (trainer?.language !== course.language) throw new Error('Missing workbook trainer for ' + course.id)
    return addCoursePractice(course, senses, trainer, index)
  })
}
