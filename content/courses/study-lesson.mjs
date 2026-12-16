import { lesson, question, section } from './lesson.mjs'

export function studyLesson({ id, title, summary, passages, strategy, check, practice }) {
  const [prompt, choices, answer, explanation] = check
  return lesson(id, title, summary, [
    { ...section('Reading', '', passages), passage: true },
    section('What to notice', strategy, []),
  ], question(prompt, choices, answer, explanation), practice)
}
