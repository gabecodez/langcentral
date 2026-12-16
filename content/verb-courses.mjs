import { verbs as germanVerbs } from './german-verbs.mjs'
import { additionalVerbData } from './additional-verbs.mjs'
import { newVerbData } from './new-verb-courses.mjs'
import { moreVerbs } from './more-verb-courses.mjs'
import { regionalVerbs } from './regional-verbs.mjs'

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

function scriptProfile(language, formLabels, rows, keyPattern = /[ \p{Script=Hiragana}\p{Script=Hangul}]/u) {
  // Derive keys from accepted readings and syllables so every answer is typeable.
  const symbols = rows.flatMap(([, ...forms]) => Array.from(forms.join('')))
  const collator = new Intl.Collator(language)
  const keys = [...new Set(symbols.filter(symbol => keyPattern.test(symbol)))]
    .sort(collator.compare)
  return { ...profile(language, '', formLabels, keys, rows), onScreenKeyboard: true }
}

function kanaSuffix(stems, suffix) {
  return stems.split('/').map(stem => stem + suffix).join('/')
}

const additionalProfiles = Object.fromEntries(Object.entries({ ...additionalVerbData, ...newVerbData, ...moreVerbs, ...regionalVerbs }).map(([id, entry]) => {
  const { language, formLabels, characters, rows, description, script } = entry
  const trainer = script ? scriptProfile(language, formLabels, rows, /[ \u200c\p{Letter}\p{Mark}’]/u)
    : profile(language, '', formLabels, characters, rows)
  return [id, { ...trainer, description }]
}))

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
  japanese: scriptProfile('ja', {
    present: 'ます (polite nonpast)', negative: 'ません (polite negative)',
    past: 'ました (polite past)', te: 'て形 (te-form)',
  }, [
    ['書く（かく）', '書き/かき', '書いて/かいて'],
    ['読む（よむ）', '読み/よみ', '読んで/よんで'],
    ['食べる（たべる）', '食べ/たべ', '食べて/たべて'],
    ['飲む（のむ）', '飲み/のみ', '飲んで/のんで'],
    ['行く（いく）', '行き/いき', '行って/いって'],
    ['来る（くる）', '来/き', '来て/きて'],
    ['見る（みる）', '見/み', '見て/みて'],
    ['聞く（きく）', '聞き/きき', '聞いて/きいて'],
    ['買う（かう）', '買い/かい', '買って/かって'],
    ['話す（はなす）', '話し/はなし', '話して/はなして'],
    ['帰る（かえる）', '帰り/かえり', '帰って/かえって'],
    ['する', 'し', 'して'],
  ].map(([verb, stems, te]) => [verb, kanaSuffix(stems, 'ます'), kanaSuffix(stems, 'ません'), kanaSuffix(stems, 'ました'), te])),
  korean: scriptProfile('ko', {
    present: '현재 (polite present)', past: '과거 (polite past)',
    negative: '부정 (long negative)', future: '미래 (future plan)',
  }, [
    ['가다', '가요', '갔어요', '가지 않아요', '갈 거예요'],
    ['오다', '와요', '왔어요', '오지 않아요', '올 거예요'],
    ['먹다', '먹어요', '먹었어요', '먹지 않아요', '먹을 거예요'],
    ['마시다', '마셔요', '마셨어요', '마시지 않아요', '마실 거예요'],
    ['보다', '봐요/보아요', '봤어요/보았어요', '보지 않아요', '볼 거예요'],
    ['읽다', '읽어요', '읽었어요', '읽지 않아요', '읽을 거예요'],
    ['쓰다', '써요', '썼어요', '쓰지 않아요', '쓸 거예요'],
    ['듣다', '들어요', '들었어요', '듣지 않아요', '들을 거예요'],
    ['하다', '해요', '했어요', '하지 않아요', '할 거예요'],
    ['사다', '사요', '샀어요', '사지 않아요', '살 거예요'],
    ['기다리다', '기다려요', '기다렸어요', '기다리지 않아요', '기다릴 거예요'],
    ['만나다', '만나요', '만났어요', '만나지 않아요', '만날 거예요'],
  ]),
  ...additionalProfiles,
}
