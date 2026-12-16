const hindiStems = [['जाना', 'जा'], ['करना', 'कर'], ['पढ़ना', 'पढ़'], ['लिखना', 'लिख'],
  ['बोलना', 'बोल'], ['खाना', 'खा'], ['पीना', 'पी'], ['देखना', 'देख']]
const urduStems = [['جانا', 'جا'], ['کرنا', 'کر'], ['پڑھنا', 'پڑھ'], ['لکھنا', 'لکھ'],
  ['بولنا', 'بول'], ['کھانا', 'کھا'], ['پینا', 'پی'], ['دیکھنا', 'دیکھ']]

export const newVerbData = {
  hindi: {
    language: 'hi', script: true,
    description: 'Write the full phrase beginning with मैं. Choose a masculine or feminine form that fits the speaker.',
    formLabels: { habitual: 'I do this regularly', progressive: 'I am doing this now' },
    rows: hindiStems.map(([verb, stem]) => [verb,
      'मैं ' + stem + 'ता हूँ/मैं ' + stem + 'ती हूँ',
      'मैं ' + stem + ' रहा हूँ/मैं ' + stem + ' रही हूँ']),
  },
  urdu: {
    language: 'ur', script: true,
    description: 'Write the full phrase starting with میں. Both masculine and feminine speaker forms are accepted.',
    formLabels: { habitual: 'I do this regularly', progressive: 'I am doing this now' },
    rows: urduStems.map(([verb, stem]) => [verb,
      'میں ' + stem + 'تا ہوں/میں ' + stem + 'تی ہوں',
      'میں ' + stem + ' رہا ہوں/میں ' + stem + ' رہی ہوں']),
  },
  nepali: {
    language: 'ne', script: true,
    description: 'Write the verb form alone. The request mode uses a polite imperative.',
    formLabels: { present: 'म (present)', polite: 'Polite request' },
    rows: [
      ['जानु', 'जान्छु', 'जानुहोस्'], ['गर्नु', 'गर्छु', 'गर्नुहोस्'],
      ['पढ्नु', 'पढ्छु', 'पढ्नुहोस्'], ['लेख्नु', 'लेख्छु', 'लेख्नुहोस्'],
      ['बोल्नु', 'बोल्छु', 'बोल्नुहोस्'], ['खानु', 'खान्छु', 'खानुहोस्'],
      ['पिउनु', 'पिउँछु', 'पिउनुहोस्'], ['हेर्नु', 'हेर्छु', 'हेर्नुहोस्'],
    ],
  },
  hungarian: {
    language: 'hu', characters: 'áéíóöőúüű',
    description: 'Use the first-person singular. The indefinite prompt uses an unspecified object; the definite prompt uses a specific object.',
    formLabels: { indefinite: 'I (indefinite object)', definite: 'I (definite object)' },
    rows: [
      ['olvas', 'olvasok', 'olvasom'], ['lát', 'látok', 'látom'], ['ír', 'írok', 'írom'],
      ['kér', 'kérek', 'kérem'], ['néz', 'nézek', 'nézem'], ['ismer', 'ismerek', 'ismerem'],
      ['keres', 'keresek', 'keresem'], ['vár', 'várok', 'várom'],
    ],
  },
  norwegian: {
    language: 'nb', characters: 'æøå',
    description: 'Practice Bokmål present and preterite forms. Write only the verb form.',
    formLabels: { present: 'Presens', past: 'Preteritum' },
    rows: [
      ['være', 'er', 'var'], ['ha', 'har', 'hadde'], ['lese', 'leser', 'leste'],
      ['skrive', 'skriver', 'skrev/skreiv'], ['gå', 'går', 'gikk'], ['komme', 'kommer', 'kom'],
      ['spise', 'spiser', 'spiste'], ['drikke', 'drikker', 'drakk'],
    ],
  },
  flemish: {
    language: 'nl-BE', characters: 'éëï',
    description: 'Enter the standard Belgian Dutch present form. The jij prompt uses normal statement order.',
    formLabels: { first: 'ik (present)', second: 'jij (present)' },
    rows: [
      ['zijn', 'ben', 'bent'], ['hebben', 'heb', 'hebt'], ['werken', 'werk', 'werkt'],
      ['wonen', 'woon', 'woont'], ['lezen', 'lees', 'leest'], ['gaan', 'ga', 'gaat'],
      ['komen', 'kom', 'komt'], ['maken', 'maak', 'maakt'],
    ],
  },
  'spain-spanish': {
    language: 'es-ES', characters: 'áéíóúñü',
    description: 'Practice familiar plural vosotros or vosotras. Include habéis when the present perfect is requested.',
    formLabels: { present: 'Vosotros (present)', perfect: 'Vosotros (present perfect)' },
    rows: [
      ['ser', 'sois', 'habéis sido'], ['estar', 'estáis', 'habéis estado'],
      ['hablar', 'habláis', 'habéis hablado'], ['comer', 'coméis', 'habéis comido'],
      ['vivir', 'vivís', 'habéis vivido'], ['ir', 'vais', 'habéis ido'],
      ['hacer', 'hacéis', 'habéis hecho'], ['leer', 'leéis', 'habéis leído'],
    ],
  },
  danish: {
    language: 'da', characters: 'æøå',
    description: 'Practice the present and simple past. The form stays the same across subjects.',
    formLabels: { present: 'Nutid', past: 'Datid' },
    rows: [
      ['være', 'er', 'var'], ['have', 'har', 'havde'], ['læse', 'læser', 'læste'],
      ['skrive', 'skriver', 'skrev'], ['gå', 'går', 'gik'], ['komme', 'kommer', 'kom'],
      ['spise', 'spiser', 'spiste'], ['drikke', 'drikker', 'drak'],
    ],
  },
  romansh: {
    language: 'rm', characters: 'àèéìòù',
    description: 'Practice the Rumantsch Grischun present model. Write the verb without jau or nus.',
    formLabels: { first: 'jau (present)', plural: 'nus (present)' },
    rows: [
      ['esser', 'sun', 'essan'], ['avair', 'hai', 'avain'], ['gidar', 'gid', 'gidain'],
      ['chantar', 'chant', 'chantain'], ['temair', 'tem', 'temain'],
      ['vender', 'vend', 'vendain'], ['partir', 'part', 'partin'], ['far', 'fatsch', 'faschain'],
    ],
  },
  romanian: {
    language: 'ro', characters: 'ăâîșț',
    description: 'Practice the present forms of common Romanian verbs. Leave the subject out of the answer.',
    formLabels: { first: 'eu (present)', third: 'el / ea (present)' },
    rows: [
      ['a fi', 'sunt', 'este/e'], ['a avea', 'am', 'are'], ['a merge', 'merg', 'merge'],
      ['a face', 'fac', 'face'], ['a vorbi', 'vorbesc', 'vorbește'], ['a citi', 'citesc', 'citește'],
      ['a bea', 'beau', 'bea'], ['a scrie', 'scriu', 'scrie'],
    ],
  },
  greek: {
    language: 'el', script: true,
    description: 'Enter the Modern Greek present form. Use the written stress accent where the form needs one.',
    formLabels: { second: 'εσύ (present)', third: 'αυτός / αυτή (present)' },
    rows: [
      ['είμαι', 'είσαι', 'είναι'], ['έχω', 'έχεις', 'έχει'], ['κάνω', 'κάνεις', 'κάνει'],
      ['γράφω', 'γράφεις', 'γράφει'], ['διαβάζω', 'διαβάζεις', 'διαβάζει'], ['βλέπω', 'βλέπεις', 'βλέπει'],
      ['πίνω', 'πίνεις', 'πίνει'], ['τρώω', 'τρως', 'τρώει'],
    ],
  },
  bcms: {
    language: 'sh', characters: 'čćđšž',
    description: 'Enter a shared Latin-script present form. These examples practice grammar common to the four standards.',
    formLabels: { first: 'ja (present)', plural: 'oni / one (present)' },
    rows: [
      ['biti', 'sam/jesam', 'su/jesu'], ['imati', 'imam', 'imaju'],
      ['pisati', 'pišem', 'pišu'], ['čitati', 'čitam', 'čitaju'], ['raditi', 'radim', 'rade'],
      ['govoriti', 'govorim', 'govore'], ['ići', 'idem', 'idu'], ['piti', 'pijem', 'piju'],
    ],
  },
}
