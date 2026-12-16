const irishRows = [
  ['ól (drink)', 'ólaim', 'd’ól mé'], ['ith (eat)', 'ithim', 'd’ith mé'],
  ['léigh (read)', 'léim', 'léigh mé'], ['scríobh (write)', 'scríobhaim', 'scríobh mé'],
  ['ceannaigh (buy)', 'ceannaím', 'cheannaigh mé'], ['dún (close)', 'dúnaim', 'dhún mé'],
  ['oscail (open)', 'osclaím', 'd’oscail mé'], ['fan (wait)', 'fanaim', 'd’fhan mé'],
]

export const regionalVerbs = {
  catalan: {
    language: 'ca', characters: 'àèéíïòóúüç·',
    description: 'Use the first-person singular Central Catalan form. For the completed past, include vaig and the infinitive.',
    formLabels: { present: 'I (present)', past: 'I (passat perifràstic)' },
    rows: [
      ['parlar', 'parlo'], ['llegir', 'llegeixo'], ['escriure', 'escric'], ['menjar', 'menjo'],
      ['beure', 'bec'], ['venir', 'vinc'], ['fer', 'faig'], ['comprar', 'compro'],
    ].map(([verb, present]) => [verb, present, 'vaig ' + verb]),
  },
  galician: {
    language: 'gl', characters: 'áéíóúüñ',
    description: 'Practice first-person singular present and simple completed past. Write the verb without eu.',
    formLabels: { present: 'Eu (present)', past: 'Eu (preterite)' },
    rows: [
      ['falar', 'falo', 'falei'], ['comer', 'como', 'comín'], ['vivir', 'vivo', 'vivín'],
      ['ler', 'leo', 'lin'], ['escribir', 'escribo', 'escribín'], ['ir', 'vou', 'fun'],
      ['vir', 'veño', 'vin'], ['facer', 'fago', 'fixen'],
    ],
  },
  basque: {
    language: 'eu', characters: 'ñ',
    description: 'Practice standard ni (I) and zu (you singular) forms. Include the auxiliary on the phrases with a singular direct object.',
    formLabels: { first: 'Ni (present)', second: 'Zu (present)' },
    rows: [
      ['izan (be)', 'naiz', 'zara'], ['egon (be somewhere)', 'nago', 'zaude'],
      ['joan (go)', 'noa', 'zoaz'], ['etorri (come)', 'nator', 'zatoz'],
      ['ibili (move about)', 'nabil', 'zabiltza'],
      ['irakurri (read)', 'irakurtzen dut', 'irakurtzen duzu'],
      ['idatzi (write)', 'idazten dut', 'idazten duzu'],
      ['jan (eat)', 'jaten dut', 'jaten duzu'],
    ],
  },
  irish: {
    language: 'ga', characters: 'áéíóú’',
    description: 'Use the standard first-person singular. The habitual form has an ending. Include mé after the completed past form.',
    formLabels: { present: 'I (habitual present)', past: 'I (completed past)' },
    rows: irishRows,
  },
  welsh: {
    language: 'cy', characters: 'âêîôûŵŷ’',
    description: 'Use the whole colloquial first-person statement. The negative frame uses Dw i ddim yn and the same verb-noun.',
    formLabels: { present: 'I am doing this', negative: 'I am not doing this' },
    rows: [
      'darllen (read)', 'ysgrifennu (write)', 'siarad (speak)', 'bwyta (eat)',
      'yfed (drink)', 'mynd (go)', 'dod (come)', 'gweithio (work)',
    ].map(label => {
      const verb = label.split(' ')[0]
      return [label, 'dw i’n ' + verb + '/rydw i’n ' + verb, 'dw i ddim yn ' + verb + '/dydw i ddim yn ' + verb]
    }),
  },
  georgian: {
    language: 'ka', script: true,
    description: 'Write the Georgian present form without the subject pronoun. The prompt gives the verbal noun.',
    formLabels: { first: 'მე (I)', third: 'ის (he, she, it)' },
    rows: [
      ['წერა (write)', 'ვწერ', 'წერს'], ['კითხვა (read)', 'ვკითხულობ', 'კითხულობს'],
      ['ჭამა (eat)', 'ვჭამ', 'ჭამს'], ['სმა (drink)', 'ვსვამ', 'სვამს'],
      ['ლაპარაკი (speak)', 'ვლაპარაკობ', 'ლაპარაკობს'],
      ['მუშაობა (work)', 'ვმუშაობ', 'მუშაობს'],
      ['ცხოვრება (live)', 'ვცხოვრობ', 'ცხოვრობს'], ['თამაში (play)', 'ვთამაშობ', 'თამაშობს'],
    ],
  },
}
