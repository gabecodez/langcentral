import { lesson, question, section } from './lesson.mjs'

export function practicalLesson({ id, title, summary, explanation, examples, check, practice }) {
  const [prompt, choices, answer, why] = check
  return lesson(id, title, summary, [section('How it works', explanation, examples)],
    question(prompt, choices, answer, why), practice)
}
