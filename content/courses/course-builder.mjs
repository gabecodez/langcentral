import { practicalLesson } from './practical-lesson.mjs'
import { studyLesson } from './study-lesson.mjs'
import { addStudyPath } from './levels.mjs'

export function foundation(id, title, summary, explanation, examples, check, practice) {
  return practicalLesson({ id, title, summary, explanation, examples, check, practice })
}

export function reading(id, title, summary, passages, strategy, check, practice) {
  return studyLesson({ id, title, summary, passages, strategy, check, practice })
}

export function makeCourse({ basics, path, units = [['Foundations', 'introductions']], ...course }) {
  const groupedPath = Object.fromEntries(Object.entries(path).map(([level, lessons]) => [level, [lessons].flat()]))
  return addStudyPath({ ...course, units, lessons: basics }, groupedPath)
}
