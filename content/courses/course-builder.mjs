import { practicalLesson } from './practical-lesson.mjs'
import { studyLesson } from './study-lesson.mjs'
import { addStudyPath } from './levels.mjs'

export function foundation(id, title, summary, explanation, examples, check, practice, resources) {
  return { ...practicalLesson({ id, title, summary, explanation, examples, check, practice }), resources }
}

export function reading(id, title, summary, passages, strategy, check, practice, resources) {
  return { ...studyLesson({ id, title, summary, passages, strategy, check, practice }), resources }
}

export function makeCourse({ basics, path, extension = {}, units = [['Foundations', 'introductions']], ...course }) {
  const groupedPath = Object.fromEntries(Object.entries(path).map(([level, lessons]) =>
    [level, [lessons].flat().concat(extension[level] ?? [])]))
  return addStudyPath({ ...course, units, lessons: [...basics, ...(extension.A1 ?? [])] }, groupedPath)
}
