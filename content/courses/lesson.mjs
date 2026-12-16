export const section = (title, text, examples) => ({ title, text, examples })
export const question = (prompt, choices, answer, explanation) => ({ prompt, choices, answer, explanation })
export const lesson = (id, title, summary, sections, check, practice) =>
  ({ id, title, summary, sections, check, practice })
