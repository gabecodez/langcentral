import { verbCourses } from './verbs.js'
import { isAnswer, makeQuestions, nextQuestion } from './verb-logic.js'

const trainer = document.querySelector('[data-trainer]')
const config = verbCourses[trainer.dataset.course]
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
const submit = form.querySelector('[type=submit]')

let current = null
let answered = false
let correctCount = 0
let totalCount = 0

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

form.addEventListener('submit', event => {
  event.preventDefault()
  if (!current || answered || !input.value.trim()) return
  answered = true
  totalCount += 1
  const correct = isAnswer(input.value, current.answer, config.language)
  if (correct) correctCount += 1
  result.textContent = correct ? 'Correct.' : 'Possible answer: ' + [current.answer].flat().join(' / ')
  result.dataset.status = correct ? 'correct' : 'retry'
  score.textContent = correctCount + ' correct out of ' + totalCount + ' answered'
  submit.disabled = true
  next.focus()
})

next.addEventListener('click', () => {
  advance()
  input.focus()
})
verbFilter.addEventListener('change', advance)
tenseFilter.addEventListener('change', advance)

for (const button of form.querySelectorAll('[data-char]')) {
  button.addEventListener('click', () => {
    if (input.disabled) return
    input.setRangeText(button.dataset.char, input.selectionStart, input.selectionEnd, 'end')
    if (!config.onScreenKeyboard) input.focus()
  })
}

trainer.hidden = false
advance()
