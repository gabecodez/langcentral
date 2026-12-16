const databaseName = 'langcentral-progress:' + new URL('../', import.meta.url).pathname
const storeName = 'courses'
const sessionProgress = new Map()

let database
let sessionOnly = false
let channel

function emptyProgress() {
  return { completed: [], lastLesson: null, practice: { correct: 0, answered: 0, verb: '', form: null } }
}

function openDatabase() {
  database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(storeName)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(new Error('The progress database could not open.'))
    request.onsuccess = () => {
      const db = request.result
      db.onversionchange = () => db.close()
      resolve(db)
    }
  })
  return database
}

async function transaction(mode, operate) {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode)
    let result
    tx.oncomplete = () => resolve(result)
    tx.onabort = () => reject(tx.error ?? new Error('The progress change was interrupted.'))
    operate(tx.objectStore(storeName), value => { result = value })
  })
}

function progressChannel() {
  if (channel === undefined) {
    try {
      channel = new BroadcastChannel(databaseName)
    } catch {
      channel = null
    }
  }
  return channel
}

function announceChange(course) {
  try {
    progressChannel()?.postMessage(course)
  } catch {
    // Progress remains available after reloading if live tab updates are unavailable.
  }
}

async function courseProgress(course, change) {
  if (!sessionOnly) {
    try {
      let updated = false
      const progress = await transaction(change ? 'readwrite' : 'readonly', (store, done) => {
        const request = store.get(course)
        request.onsuccess = () => {
          const previous = request.result ?? emptyProgress()
          sessionProgress.set(course, previous)
          const next = change ? change(previous) : previous
          if (next !== previous) {
            store.put(next, course)
            updated = true
          }
          done(next)
        }
      })
      sessionProgress.set(course, progress)
      if (updated) announceChange(course)
      return { ...progress, persistent: true }
    } catch {
      sessionOnly = true
    }
  }

  const previous = sessionProgress.get(course) ?? emptyProgress()
  const progress = change ? change(previous) : previous
  sessionProgress.set(course, progress)
  return { ...progress, persistent: false }
}

export function readProgress(course) {
  return courseProgress(course)
}

export function saveLessonProgress(course, lesson, complete = false) {
  return courseProgress(course, progress => {
    const completed = complete && !progress.completed.includes(lesson)
      ? [...progress.completed, lesson] : progress.completed
    if (completed === progress.completed && lesson === progress.lastLesson) return progress
    return { ...progress, lastLesson: lesson, completed }
  })
}

export function recordPracticeAnswer(course, correct) {
  return courseProgress(course, progress => ({
    ...progress,
    practice: {
      ...progress.practice,
      correct: progress.practice.correct + Number(correct),
      answered: progress.practice.answered + 1,
    },
  }))
}

export function savePracticeFilters(course, verb, form) {
  return courseProgress(course, progress => ({
    ...progress, practice: { ...progress.practice, verb, form },
  }))
}

export function resumeLesson(lessons, completed, lastLesson) {
  const previous = Math.max(lessons.indexOf(lastLesson), 0)
  const candidates = [...lessons.slice(previous), ...lessons.slice(0, previous)]
  const complete = new Set(completed)
  return candidates.find(lesson => !complete.has(lesson)) ?? lessons[0]
}

export function watchProgress(course, refresh) {
  progressChannel()?.addEventListener('message', ({ data }) => {
    if (data === null) sessionProgress.clear()
    if (data === null || data === course) refresh()
  })
  window.addEventListener('pageshow', event => {
    if (event.persisted) refresh()
  })
}

export async function clearProgress() {
  try {
    await transaction('readwrite', store => store.clear())
  } catch {
    return false
  }
  sessionProgress.clear()
  announceChange(null)
  return true
}
