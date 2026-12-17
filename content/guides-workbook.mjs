import { makeQuestions } from '../site/assets/verb-logic.js'
import { workbookReadings } from './courses/workbook-readings.mjs'
import { makeSenses } from './dictionary-senses.mjs'

export const minimumGuides = 4

function studyGuide(course, { id, title, summary, lesson, meaning, trainer, sections }) {
  return {
    id: course.id + '-' + id, title, summary, minutes: 5,
    course: course.id, lesson, meaning, trainer, sections,
  }
}

function localizedExample(title, [text, translation]) {
  return [title, translation, text]
}

function verbExample(course, trainer) {
  const prompts = makeQuestions(trainer)
  const id = prompts[0].id.split('|')[0]
  const related = prompts.filter(prompt => prompt.id.split('|')[0] === id)
  const first = related[0]
  const alternate = related.find(prompt => prompt.tense !== first.tense)
    ?? related.find(prompt => prompt.id !== first.id)
  if (!alternate) throw new Error('Missing contrast for study guide: ' + course.id)
  return [first, alternate]
}

function buildGuideOptions(course, trainer, senses) {
  const [notice, message, record, feedback] = workbookReadings(course.id)
  const term = id => senses.get(id).terms[course.id].join(', ')
  const lessonIds = new Set(course.lessons.map(({ id }) => id))
  const lessonFor = (id, level) => lessonIds.has('practice-' + id)
    ? 'practice-' + id
    : course.units.find(unit => (unit[2] ?? 'A1') === level)[1]
  const [first, alternate] = verbExample(course, trainer)
  const form = item => [item.answer].flat()[0]
  return [
    {
      id: 'guide-to-reading-a-notice',
      title: 'Read a short notice in ' + course.name,
      summary: 'Find the time, place, and exception before checking the full translation.',
      lesson: lessonFor('read-a-changed-venue', 'A2'), meaning: 'library',
      sections: [
        ['Find the detail you came for', 'Hide the English line below and skim the notice. Write the time and destination as separate notes. Underline the phrase that explains why the other meeting spot is closed.'],
        localizedExample('Notice to annotate', notice),
        ['Check one word in context', 'Look up “' + term('library') + '” and compare its entry with the way it appears in the notice. Record the complete place phrase. If the form differs, copy both forms onto the same card.'],
        ['Test yourself with a new plan', 'Change the hour and the place. Write your own notice and give it to a partner. Ask them when and where to go and which place to avoid. Check whether they can answer without translating everything.'],
      ],
    },
    {
      id: 'guide-to-giving-a-useful-reply',
      title: 'Write a useful reply in ' + course.name,
      summary: 'Practice answering a request while preserving its timing and practical details.',
      lesson: lessonFor('ask-about-a-late-arrival', 'A2'), meaning: 'answer',
      sections: [
        localizedExample('Read the visitor’s message', message),
        ['Split the message into two jobs', 'Circle what the visitor has already told you about the two arrivals. Underline the question about leaving books. Read it as a request for permission. Plan a reply that directly answers it.'],
        ['Change how you address the reader', 'Write an affirmative response to a friend and a polite refusal from the front desk. Give a brief reason and an alternative in the refusal. Keep the timing consistent in both answers.'],
        ['Check with a new reader', 'Remove the original message and give someone just your reply. Ask them what action they should take. If their answer is uncertain, revise the instruction or the time reference.'],
      ],
    },
    {
      id: 'guide-to-verb-retrieval',
      title: 'Retrieve verb forms in ' + course.name,
      summary: 'Learn a contrast from the trainer, then use both forms in short sentences.',
      lesson: lessonFor('contrast-two-verb-forms', 'B1'), meaning: 'read', trainer: true,
      sections: [
        ['Start with a single verb', 'Filter the trainer to “' + first.id.split('|')[0] + '.” Begin with “' + first.tense + ',” then switch to “' + alternate.tense + '.” Read the full prompt each time. Say who or what the form represents before answering.'],
        ['Put the forms side by side', 'Use “' + form(first) + '” for “' + first.prompt + '” in the first prompt and “' + form(alternate) + '” for “' + alternate.prompt + '” in the second. Underline the part that changes. If the main verb stays the same, identify the subject, marker, or auxiliary that supplies the difference.'],
        ['Try the contrast in context', 'Write two short sentences that make the contrast useful. Ask someone to read one English gloss and try to say or write the course-language version from memory. Check it against the trainer before switching verbs.'],
      ],
    },
    {
      id: 'guide-to-summarizing-evidence',
      title: 'Summarize two sources in ' + course.name,
      summary: 'Write a short summary that keeps a count, an observation, and an open question distinct.',
      lesson: lessonFor('synthesize-a-decision-note', 'C2'), meaning: 'read',
      sections: [
        localizedExample('What the organizers recorded', record),
        localizedExample('What the volunteer observed', feedback),
        ['Name the thing being counted', 'Write the unit of the first account and identify the group that was omitted. In a second column record the volunteer’s observations and suggestion. Mark which details can be attributed to one source only.'],
        ['Write for someone deciding what to do', 'Draft two sentences that report the findings and one that recommends a reversible test. Keep the suggestion for a clearer sign distinct from what has already happened. Give one question for people who were left out of the records.'],
      ],
    },
  ]
}

export function completeStudyGuides(courses, authored, trainers) {
  const senses = new Map(makeSenses(courses).map(sense => [sense.id, sense]))
  return [...authored, ...courses.flatMap(course => {
    const count = authored.filter(guide => guide.course === course.id).length
    const needed = Math.max(0, minimumGuides - count)
    return buildGuideOptions(course, trainers[course.id], senses).slice(4 - needed).map(options => studyGuide(course, options))
  })]
}
