export const levels = [
  ['A1', 'Beginner', 'Start with familiar phrases, core forms, and everyday exchanges.'],
  ['A2', 'Elementary', 'Read short everyday messages and give practical replies.'],
  ['B1', 'Intermediate', 'Connect events, explain reasons, and describe a next step.'],
  ['B2', 'Upper intermediate', 'Make a case, weigh alternatives, and address objections.'],
  ['C1', 'Advanced', 'Interpret implied meaning and qualify claims precisely.'],
  ['C2', 'Proficiency', 'Synthesize different perspectives and fine-tune wording for an audience.'],
]

export const cefrReference = 'https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale'

export function addStudyPath(course, path) {
  const advancedUnits = levels.slice(1).map(([level, label]) => {
    const lessons = path?.[level]
    if (!lessons?.length) throw new Error('Missing ' + level + ' lessons for ' + course.id)
    return [[label, lessons[0].id, level], lessons]
  })
  return {
    ...course,
    units: [...course.units, ...advancedUnits.map(([unit]) => unit)],
    lessons: [...course.lessons, ...advancedUnits.flatMap(([, lessons]) => lessons)],
  }
}
