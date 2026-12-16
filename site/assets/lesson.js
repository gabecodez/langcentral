import { readProgress, saveLessonProgress, watchProgress } from './progress-store.js'

const form = document.querySelector('[data-lesson-check]')
if (form) {
  const { course, lesson } = form.dataset
  const result = form.querySelector('[data-result]')
  const explanation = form.parentElement.querySelector('[data-explanation] p:last-child')
  const completed = document.querySelector('[data-lesson-completed]')
  const storageNotice = document.querySelector('[data-progress-unavailable]')

  function showProgress(progress) {
    completed.hidden = !progress.completed.includes(lesson)
    storageNotice.hidden = progress.persistent
  }

  form.addEventListener('submit', async event => {
    event.preventDefault()
    const correct = new FormData(form).get('answer') === form.dataset.answer
    result.textContent = correct ? 'Correct. ' + explanation.textContent
      : 'Try again, or open the explanation below.'
    result.dataset.status = correct ? 'correct' : 'retry'
    if (correct) showProgress(await saveLessonProgress(course, lesson, true))
  })

  form.hidden = false
  watchProgress(course, async () => showProgress(await readProgress(course)))
  saveLessonProgress(course, lesson).then(showProgress)
}
