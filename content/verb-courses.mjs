import { verbs as germanVerbs } from './german-verbs.mjs'

function profile(language, pronouns, formLabels, characters, rows) {
  const subjectLabels = Object.fromEntries(pronouns.split('|').map((label, i) => [i + 1, label]))
  const subjects = Object.keys(subjectLabels)
  const verbs = rows.map(([infinitive, ...forms]) => {
    if (forms.length !== Object.keys(formLabels).length) throw new Error('Missing verb forms for ' + infinitive)
    return {
      infinitive,
      conjugations: Object.fromEntries(Object.keys(formLabels).map((form, i) => {
        const values = forms[i].split('|')
        if (values.length !== subjects.length) throw new Error('Wrong subject count for ' + infinitive + ' / ' + form)
        return [form, Object.fromEntries(subjects.map((subject, j) => {
          const alternatives = values[j].split('/')
          return [subject, alternatives.length > 1 ? alternatives : alternatives[0]]
        }))]
      })),
    }
  })
  return { language, subjectLabels, formLabels, characters: Array.from(characters), verbs }
}

function compound(auxiliary, lastWord) {
  return auxiliary.split('|').map(part => lastWord.split('/').map(ending => part + ' ' + ending).join('/')).join('|')
}

const frenchHave = 'ai|as|a|avons|avez|ont'
const frenchGo = 'vais|vas|va|allons|allez|vont'
const spanishGo = 'voy|vas|va|vamos|van'
const italianHave = 'ho|hai|ha|abbiamo|avete|hanno'
const portugueseGo = 'vou|vai|vai|vamos|vão'
const dutchHave = 'heb|hebt|heeft|hebben|hebben'
const dutchBe = 'ben|bent|is|zijn|zijn'
const avecAvoir = ([verb, present, participle]) =>
  [verb, present, compound(frenchHave, participle), compound(frenchGo, verb)]
const conIr = ([verb, present, past]) => [verb, present, past, compound(spanishGo, 'a ' + verb)]
const conAvere = ([verb, present, participle]) => [verb, present, compound(italianHave, participle)]
const comIr = ([verb, present, past]) => [verb, present, past, compound(portugueseGo, verb)]
const metHebben = ([verb, present, participle]) => [verb, present, compound(dutchHave, participle)]

// The second stem supplies masculine-personal plurals for verbs such as mieć.
function polishPast(stem, pluralStem = stem) {
  return [
    stem + 'łem/' + stem + 'łam',
    stem + 'łeś/' + stem + 'łaś',
    stem + 'ł/' + stem + 'ła/' + stem + 'ło',
    pluralStem + 'liśmy/' + stem + 'łyśmy',
    pluralStem + 'liście/' + stem + 'łyście',
    pluralStem + 'li/' + stem + 'ły',
  ].join('|')
}

export const verbCourses = {
  german: {
    language: 'de',
    subjectLabels: { ich: 'ich', du: 'du', er: 'er / sie / es', wir: 'wir', ihr: 'ihr', sie: 'sie (plural)', SieF: 'Sie (formal)' },
    formLabels: {
      präsens: 'Präsens', präteritum: 'Präteritum', perfekt: 'Perfekt',
      plusquamperfekt: 'Plusquamperfekt', futurI: 'Futur I', futurII: 'Futur II',
      imperativ: 'Imperativ', konjunktivI: 'Konjunktiv I', konjunktivII: 'Konjunktiv II',
    },
    characters: ['ä', 'ö', 'ü', 'ß'],
    verbs: germanVerbs,
  },
  french: profile('fr', 'je|tu|il / elle|nous|vous|ils / elles', {
    present: 'Présent', past: 'Passé composé', future: 'Futur proche',
  }, 'àâçéèêëîïôùûüœ', [
    ...[
      ['être', 'suis|es|est|sommes|êtes|sont', 'été'],
      ['avoir', frenchHave, 'eu'],
      ['parler', 'parle|parles|parle|parlons|parlez|parlent', 'parlé'],
      ['manger', 'mange|manges|mange|mangeons|mangez|mangent', 'mangé'],
      ['finir', 'finis|finis|finit|finissons|finissez|finissent', 'fini'],
      ['faire', 'fais|fais|fait|faisons|faites|font', 'fait'],
      ['prendre', 'prends|prends|prend|prenons|prenez|prennent', 'pris'],
      ['lire', 'lis|lis|lit|lisons|lisez|lisent', 'lu'],
      ['écrire', 'écris|écris|écrit|écrivons|écrivez|écrivent', 'écrit'],
    ].map(avecAvoir),
    ['aller', frenchGo, 'suis allé/suis allée|es allé/es allée|est allé/est allée|sommes allés/sommes allées|êtes allé/êtes allée/êtes allés/êtes allées|sont allés/sont allées', compound(frenchGo, 'aller')],
  ]),
  spanish: profile('es', 'yo|tú|él / ella / usted|nosotros / nosotras|ellos / ellas / ustedes', {
    present: 'Presente', past: 'Pretérito indefinido', future: 'Futuro próximo',
  }, 'áéíóúñü', [
    ['hablar', 'hablo|hablas|habla|hablamos|hablan', 'hablé|hablaste|habló|hablamos|hablaron'],
    ['comer', 'como|comes|come|comemos|comen', 'comí|comiste|comió|comimos|comieron'],
    ['vivir', 'vivo|vives|vive|vivimos|viven', 'viví|viviste|vivió|vivimos|vivieron'],
    ['ser', 'soy|eres|es|somos|son', 'fui|fuiste|fue|fuimos|fueron'],
    ['estar', 'estoy|estás|está|estamos|están', 'estuve|estuviste|estuvo|estuvimos|estuvieron'],
    ['tener', 'tengo|tienes|tiene|tenemos|tienen', 'tuve|tuviste|tuvo|tuvimos|tuvieron'],
    ['ir', spanishGo, 'fui|fuiste|fue|fuimos|fueron'],
    ['hacer', 'hago|haces|hace|hacemos|hacen', 'hice|hiciste|hizo|hicimos|hicieron'],
    ['poder', 'puedo|puedes|puede|podemos|pueden', 'pude|pudiste|pudo|pudimos|pudieron'],
    ['leer', 'leo|lees|lee|leemos|leen', 'leí|leíste|leyó|leímos|leyeron'],
  ].map(conIr)),
  italian: profile('it', 'io|tu|lui / lei|noi|voi|loro', {
    present: 'Presente', past: 'Passato prossimo',
  }, 'àèéìòù', [
    ...[
      ['avere', italianHave, 'avuto'],
      ['parlare', 'parlo|parli|parla|parliamo|parlate|parlano', 'parlato'],
      ['mangiare', 'mangio|mangi|mangia|mangiamo|mangiate|mangiano', 'mangiato'],
      ['prendere', 'prendo|prendi|prende|prendiamo|prendete|prendono', 'preso'],
      ['leggere', 'leggo|leggi|legge|leggiamo|leggete|leggono', 'letto'],
      ['dormire', 'dormo|dormi|dorme|dormiamo|dormite|dormono', 'dormito'],
      ['finire', 'finisco|finisci|finisce|finiamo|finite|finiscono', 'finito'],
      ['fare', 'faccio|fai|fa|facciamo|fate|fanno', 'fatto'],
    ].map(conAvere),
    ['essere', 'sono|sei|è|siamo|siete|sono', 'sono stato/sono stata|sei stato/sei stata|è stato/è stata|siamo stati/siamo state|siete stati/siete state|sono stati/sono state'],
    ['andare', 'vado|vai|va|andiamo|andate|vanno', 'sono andato/sono andata|sei andato/sei andata|è andato/è andata|siamo andati/siamo andate|siete andati/siete andate|sono andati/sono andate'],
  ]),
  portuguese: profile('pt-BR', 'eu|você|ele / ela|nós|vocês / eles / elas', {
    present: 'Presente', past: 'Pretérito perfeito', future: 'Futuro com ir',
  }, 'áâãàçéêíóôõú', [
    ['falar', 'falo|fala|fala|falamos|falam', 'falei|falou|falou|falamos|falaram'],
    ['comer', 'como|come|come|comemos|comem', 'comi|comeu|comeu|comemos|comeram'],
    ['abrir', 'abro|abre|abre|abrimos|abrem', 'abri|abriu|abriu|abrimos|abriram'],
    ['ser', 'sou|é|é|somos|são', 'fui|foi|foi|fomos|foram'],
    ['estar', 'estou|está|está|estamos|estão', 'estive|esteve|esteve|estivemos|estiveram'],
    ['ter', 'tenho|tem|tem|temos|têm', 'tive|teve|teve|tivemos|tiveram'],
    ['ir', portugueseGo, 'fui|foi|foi|fomos|foram'],
    ['fazer', 'faço|faz|faz|fazemos|fazem', 'fiz|fez|fez|fizemos|fizeram'],
    ['querer', 'quero|quer|quer|queremos|querem', 'quis|quis|quis|quisemos|quiseram'],
    ['gostar', 'gosto|gosta|gosta|gostamos|gostam', 'gostei|gostou|gostou|gostamos|gostaram'],
  ].map(comIr)),
  dutch: profile('nl', 'ik|jij|hij / zij / het|wij|jullie / zij (plural)', {
    present: 'Tegenwoordige tijd', past: 'Voltooide tijd',
  }, 'éëï', [
    ...[
      ['hebben', dutchHave, 'gehad'],
      ['werken', 'werk|werkt|werkt|werken|werken', 'gewerkt'],
      ['wonen', 'woon|woont|woont|wonen|wonen', 'gewoond'],
      ['lezen', 'lees|leest|leest|lezen|lezen', 'gelezen'],
      ['eten', 'eet|eet|eet|eten|eten', 'gegeten'],
      ['drinken', 'drink|drinkt|drinkt|drinken|drinken', 'gedronken'],
      ['maken', 'maak|maakt|maakt|maken|maken', 'gemaakt'],
    ].map(metHebben),
    ['zijn', dutchBe, compound(dutchBe, 'geweest')],
    ['gaan', 'ga|gaat|gaat|gaan|gaan', compound(dutchBe, 'gegaan')],
    ['komen', 'kom|komt|komt|komen|komen', compound(dutchBe, 'gekomen')],
  ]),
  polish: profile('pl', 'ja|ty|on / ona / ono|my|wy|oni / one', {
    present: 'Czas teraźniejszy', past: 'Czas przeszły',
  }, 'ąćęłńóśźż', [
    ['czytać', 'czytam|czytasz|czyta|czytamy|czytacie|czytają', polishPast('czyta')],
    ['mieszkać', 'mieszkam|mieszkasz|mieszka|mieszkamy|mieszkacie|mieszkają', polishPast('mieszka')],
    ['pracować', 'pracuję|pracujesz|pracuje|pracujemy|pracujecie|pracują', polishPast('pracowa')],
    ['robić', 'robię|robisz|robi|robimy|robicie|robią', polishPast('robi')],
    ['mówić', 'mówię|mówisz|mówi|mówimy|mówicie|mówią', polishPast('mówi')],
    ['lubić', 'lubię|lubisz|lubi|lubimy|lubicie|lubią', polishPast('lubi')],
    ['pisać', 'piszę|piszesz|pisze|piszemy|piszecie|piszą', polishPast('pisa')],
    ['być', 'jestem|jesteś|jest|jesteśmy|jesteście|są', polishPast('by')],
    ['mieć', 'mam|masz|ma|mamy|macie|mają', polishPast('mia', 'mie')],
    ['jeść', 'jem|jesz|je|jemy|jecie|jedzą', 'jadłem/jadłam|jadłeś/jadłaś|jadł/jadła/jadło|jedliśmy/jadłyśmy|jedliście/jadłyście|jedli/jadły'],
  ]),
  // Swedish verbs use one form across subjects, represented by an empty label.
  swedish: profile('sv', '', {
    present: 'Presens', past: 'Preteritum', perfect: 'Perfekt',
  }, 'åäö', [
    ['prata', 'pratar', 'pratade', 'pratat'],
    ['läsa', 'läser', 'läste', 'läst'],
    ['skriva', 'skriver', 'skrev', 'skrivit'],
    ['vara', 'är', 'var', 'varit'],
    ['ha', 'har', 'hade', 'haft'],
    ['gå', 'går', 'gick', 'gått'],
    ['komma', 'kommer', 'kom', 'kommit'],
    ['köpa', 'köper', 'köpte', 'köpt'],
    ['jobba', 'jobbar', 'jobbade', 'jobbat'],
    ['äta', 'äter', 'åt', 'ätit'],
  ].map(([verb, present, past, supine]) => [verb, present, past, 'har ' + supine])),
}
