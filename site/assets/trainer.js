import { verbCourses } from './verbs.js'
import { isAnswer, makeQuestions, nextQuestion } from './verb-logic.js'
import { readProgress, recordPracticeAnswer, savePracticeFilters, watchProgress } from './progress-store.js'

const trainer = document.querySelector('[data-trainer]')
const course = trainer.dataset.course
const config = verbCourses[course]
const form = trainer.querySelector('form')
const input = form.elements.answer
const result = form.querySelector('[data-result]')
const tense = form.querySelector('[data-tense]')
const prompt = form.querySelector('[data-prompt]')
const announcement = form.querySelector('[data-announcement]')
const next = form.querySelector('[data-next]')
const verbFilter = trainer.querySelector('[data-verb]')
const tenseFilter = trainer.querySelector('[data-form]')
const score = trainer.querySelector('[data-score]')
const storageNotice = trainer.querySelector('[data-progress-unavailable]')
const submit = form.querySelector('[type=submit]')

let current = null
let answered = false

function showProgress({ practice, persistent }) {
  score.textContent = practice.correct + ' correct out of ' + practice.answered + ' answered'
  storageNotice.hidden = persistent
}

function advance() {
  current = nextQuestion(makeQuestions(config, { infinitive: verbFilter.value, form: tenseFilter.value }), current?.id)
  answered = false
  tense.textContent = current?.tense ?? ''
  prompt.textContent = current?.prompt ?? 'No matching forms'
  announcement.textContent = current ? current.tense + '. ' + current.prompt : 'No matching forms'
  input.value = ''
  result.textContent = ''
  delete result.dataset.status
  submit.disabled = !current
  input.disabled = !current
}

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (!current || answered || !input.value.trim()) return
  answered = true
  const correct = isAnswer(input.value, current.answer, config.language)
  result.textContent = correct ? 'Correct.' : 'Possible answer: ' + [current.answer].flat().join(' / ')
  result.dataset.status = correct ? 'correct' : 'retry'
  submit.disabled = true
  next.focus()
  showProgress(await recordPracticeAnswer(course, correct))
})

next.addEventListener('click', () => {
  advance()
  input.focus()
})
async function changeFilters() {
  advance()
  showProgress(await savePracticeFilters(course, verbFilter.value, tenseFilter.value))
}
verbFilter.addEventListener('change', changeFilters)
tenseFilter.addEventListener('change', changeFilters)

for (const button of form.querySelectorAll('[data-char]')) {
  button.addEventListener('click', () => {
    if (input.disabled) return
    input.setRangeText(button.dataset.char, input.selectionStart, input.selectionEnd, 'end')
    if (!config.onScreenKeyboard) input.focus()
  })
}

const saved = await readProgress(course)
if ([...verbFilter.options].some(option => option.value === saved.practice.verb)) {
  verbFilter.value = saved.practice.verb
}
if ([...tenseFilter.options].some(option => option.value === saved.practice.form)) {
  tenseFilter.value = saved.practice.form
}
showProgress(saved)
watchProgress(course, async () => showProgress(await readProgress(course)))
trainer.hidden = false
advance()
