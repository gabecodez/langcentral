export const formLabels = Object.freeze({
  präsens: 'Präsens', präteritum: 'Präteritum', perfekt: 'Perfekt',
  plusquamperfekt: 'Plusquamperfekt', futurI: 'Futur I', futurII: 'Futur II',
  imperativ: 'Imperativ', konjunktivI: 'Konjunktiv I', konjunktivII: 'Konjunktiv II',
})

const subjectLabels = { ich: 'ich', du: 'du', er: 'er / sie / es', wir: 'wir',
  ihr: 'ihr', sie: 'sie (plural)', SieF: 'Sie (formal)' }

export function makeQuestions(verbs, { infinitive = '', form = '' } = {}) {
  return verbs.filter(verb => !infinitive || verb.infinitive === infinitive).flatMap(verb =>
    Object.entries(verb.conjugations).filter(([id]) => !form || form === id).flatMap(([id, values]) =>
      Object.entries(values).map(([subject, answer]) => ({
        id: [verb.infinitive, id, subject].join('|'),
        tense: formLabels[id],
        prompt: subjectLabels[subject] + ' + ' + verb.infinitive,
        answer,
      }))))
}

function normalize(answer) {
  return answer.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('de')
}

export function isAnswer(input, expected) {
  return normalize(input) === normalize(expected)
}

export function nextQuestion(pool, previous, random = Math.random) {
  const options = pool.length > 1 ? pool.filter(question => question.id !== previous) : pool
  return options[Math.floor(random() * options.length)] ?? null
}
