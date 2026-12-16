import { readProgress, resumeLesson, watchProgress } from './progress-store.js'

const panel = document.querySelector('[data-course-progress]')
const course = panel.dataset.courseProgress
const rows = [...document.querySelectorAll('[data-course-lesson]')]
const ids = rows.map(row => row.dataset.courseLesson)
const start = panel.querySelector('[data-resume-course]')
const count = panel.querySelector('[data-progress-count]')
const bar = panel.querySelector('progress')
const storageNotice = panel.querySelector('[data-progress-unavailable]')

async function refresh() {
  const { completed, lastLesson, persistent } = await readProgress(course)
  const finished = new Set(completed)
  const total = ids.filter(lesson => finished.has(lesson)).length

  for (const row of rows) {
    row.querySelector('[data-lesson-state]').hidden = !finished.has(row.dataset.courseLesson)
  }

  count.textContent = total + ' of ' + ids.length + ' lessons completed'
  bar.value = total
  bar.max = ids.length
  bar.hidden = false
  storageNotice.hidden = persistent

  const target = rows.find(row => row.dataset.courseLesson === resumeLesson(ids, completed, lastLesson))
  start.href = target.querySelector('a').href
  start.textContent = total === ids.length ? 'Review course' : lastLesson ? 'Continue course' : 'Start course'
}

watchProgress(course, refresh)
refresh()
