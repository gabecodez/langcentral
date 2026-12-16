export function makeQuestions({ verbs, formLabels, subjectLabels }, { infinitive = '', form = '' } = {}) {
  return verbs.filter(verb => !infinitive || verb.infinitive === infinitive).flatMap(verb =>
    Object.entries(verb.conjugations).filter(([id]) => !form || form === id).flatMap(([id, values]) =>
      Object.entries(values).map(([subject, answer]) => ({
        id: [verb.infinitive, id, subject].join('|'),
        tense: formLabels[id],
        prompt: subjectLabels[subject] === '' ? verb.infinitive : subjectLabels[subject] + ' + ' + verb.infinitive,
        answer,
      }))))
}

function normalize(answer, language) {
  return answer.normalize('NFC').trim().replace(/\s+/g, ' ').replace(/[’ʼ]/g, "'").toLocaleLowerCase(language)
}

export function isAnswer(input, expected, language = 'de') {
  const normalized = normalize(input, language)
  return [expected].flat().some(answer => normalize(answer, language) === normalized)
}

export function nextQuestion(pool, previous, random = Math.random) {
  const options = pool.length > 1 ? pool.filter(question => question.id !== previous) : pool
  return options[Math.floor(random() * options.length)] ?? null
}
