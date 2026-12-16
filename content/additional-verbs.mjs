function dialect(language, negative, subject, familiar, rows, description) {
  return {
    language, characters: 'äöüß', description,
    formLabels: { present: subject + ' (present)', negative: subject + ' (negative)', familiar: familiar + ' (present)' },
    rows: rows.map(([verb, forms, second]) => [verb, forms, forms.split('/').map(form => form + ' ' + negative).join('/'), second]),
  }
}

export const additionalVerbData = {
  bavarian: dialect('bar', 'ned', 'i', 'du', [
    ['sei (be)', 'i bin', 'du bist/du bisd'], ['ham (have)', 'i hab/i hoab/i hob', 'du host/du hast'],
    ['geh (go)', 'i geh', 'du gehst'], ['kemma (come)', 'i kimm', 'du kimmst'],
    ['mögn (like)', 'i mog', 'du mogst'], ['wissen (know)', 'i woaß', 'du woaßt'],
    ['machn (do)', 'i mach', 'du machst'], ['kenna (can)', 'i ko', 'du kannst/du konnst'],
    ['sogn (say)', 'i sog', 'du sogst'], ['doa (do)', 'i dua', 'du duasd/du duast'],
    ['seng (see)', 'i sigg', 'du siggsd/du siggst'],
  ], 'Write the whole phrase with i or du as shown. Use ned for the negative in this Central Bavarian model.'),
  swabian: dialect('swg', 'net', 'i', 'du', [
    ['sei (be)', 'i ben', 'du bisch'], ['ha (have)', 'i han', 'du hosch'],
    ['macha (do)', 'i mach', 'du machsch'], ['komma (come)', 'i komm/i kumm', 'du kommsch/du kummsch'],
    ['ganga (go)', 'i gang', 'du gangsch/du gesch'], ['wissa (know)', 'i weiß/i woiss', 'du woisch/du weißt'],
    ['schaffa (work)', 'i schaff', 'du schaffsch'], ['kenna (can)', 'i ka/i kann', 'du kasch/du kannsch'],
    ['kaufa (buy)', 'i kauf', 'du kaufsch'], ['höra (hear)', 'i hör', 'du hörsch'], ['wohna (live)', 'i wohn', 'du wohnsch'],
  ], 'Write the whole phrase with i or du. The examples use Swabian model spellings and net for the negative.'),
  'swiss-german': dialect('gsw', 'nöd', 'ich', 'du', [
    ['sii (be)', 'ich bi', 'du bisch'], ['haa (have)', 'ich ha', 'du häsch'],
    ['mache (do)', 'ich mach', 'du machsch'], ['choo (come)', 'ich chume', 'du chunsch'],
    ['gaa (go)', 'ich gang', 'du gasch/du gaasch'], ['wüsse (know)', 'ich weiss', 'du weisch'],
    ['schaffe (work)', 'ich schaffe', 'du schaffsch'], ['chönne (can)', 'ich cha', 'du chasch'],
    ['luege (look)', 'ich luege', 'du luegsch'], ['rede (talk)', 'ich rede', 'du redsch'],
  ], 'Write the whole phrase with ich or du. Use nöd for the negative in this Zürich German model.'),
  'african-french': {
    language: 'fr', characters: 'àâçéèêëîïôùûüœ',
    description: 'Practice widely used French forms in situational phrases from the course. Type the whole phrase, including je or j’.',
    formLabels: { present: 'Présent', past: 'Passé composé' },
    rows: [
      ['prendre le car rapide', 'je prends le car rapide', 'j’ai pris le car rapide'],
      ['arriver au marché', 'j’arrive au marché', 'je suis arrivé au marché/je suis arrivée au marché'],
      ['demander le prix', 'je demande le prix', 'j’ai demandé le prix'],
      ['manger au maquis', 'je mange au maquis', 'j’ai mangé au maquis'],
      ['payer en francs', 'je paie en francs/je paye en francs', 'j’ai payé en francs'],
      ['acheter des mangues', 'j’achète des mangues', 'j’ai acheté des mangues'],
      ['retrouver mes amis', 'je retrouve mes amis', 'j’ai retrouvé mes amis'],
      ['parler avec la vendeuse', 'je parle avec la vendeuse', 'j’ai parlé avec la vendeuse'],
    ],
  },
  chinese: {
    language: 'zh-Hans', script: true,
    description: 'Build a verb phrase in simplified characters for the requested pattern. 正在 shows ongoing action and 打算 introduces an intention.',
    formLabels: { ongoing: 'Ongoing (正在)', plan: 'Plan (打算)' },
    rows: [
      ['看书 (read a book)', '正在看书', '打算看书'],
      ['写字 (write characters)', '正在写字', '打算写字'],
      ['喝茶 (drink tea)', '正在喝茶', '打算喝茶'],
      ['吃饭 (eat a meal)', '正在吃饭', '打算吃饭'],
      ['买菜 (buy groceries)', '正在买菜', '打算买菜'],
      ['做饭 (cook)', '正在做饭', '打算做饭'],
      ['学中文 (study Chinese)', '正在学中文', '打算学中文'],
      ['听音乐 (listen to music)', '正在听音乐', '打算听音乐'],
    ],
  },
  vietnamese: {
    language: 'vi', script: true,
    description: 'Build a phrase using the requested time or aspect marker. Keep the verb unchanged.',
    formLabels: { ongoing: 'Ongoing (đang)', past: 'Earlier (đã)', plan: 'Future (sẽ)' },
    rows: ['đọc sách', 'viết thư', 'ăn cơm', 'uống trà', 'đi học', 'làm việc', 'nghe nhạc', 'mua rau']
      .map(verb => [verb, 'đang ' + verb, 'đã ' + verb, 'sẽ ' + verb]),
  },
  esperanto: {
    language: 'eo', characters: 'ĉĝĥĵŝŭ',
    description: 'Replace the infinitive ending with the requested tense, mood, or active participle ending.',
    formLabels: { present: 'Present (-as)', past: 'Past (-is)', future: 'Future (-os)', conditional: 'Conditional (-us)',
      volitive: 'Request or wish (-u)', ongoing: 'Ongoing active participle (-anta)', finished: 'Completed active participle (-inta)' },
    rows: ['esti', 'havi', 'lerni', 'legi', 'skribi', 'fari', 'iri', 'manĝi', 'trinki', 'aŭdi', 'fermi', 'malfermi', 'sendi', 'varmigi', 'varmiĝi', 'raporti']
      .map(verb => [verb, ...['as', 'is', 'os', 'us', 'u', 'anta', 'inta'].map(ending => verb.slice(0, -1) + ending)]),
  },
  'toki-pona': {
    language: 'tok', characters: '',
    description: 'Write the whole sentence with its subject. Practice omitting li after bare mi and keeping li after ona.',
    formLabels: { first: 'I do this', third: 'They do this', negative: 'I do not do this', desire: 'I want to do this' },
    rows: ['moku', 'lape', 'lukin', 'toki', 'pali', 'tawa', 'kama', 'musi', 'awen', 'pana', 'kute', 'alasa']
      .map(verb => [verb, 'mi ' + verb, 'ona li ' + verb, 'mi ' + verb + ' ala', 'mi wile ' + verb]),
  },
  russian: {
    language: 'ru', script: true,
    description: 'Type the present form for the pronoun shown. Leave the pronoun out of the answer.',
    formLabels: { first: 'я (present)', polite: 'вы (present)' },
    rows: [
      ['читать', 'читаю', 'читаете'], ['писать', 'пишу', 'пишете'], ['говорить', 'говорю', 'говорите'],
      ['работать', 'работаю', 'работаете'], ['жить', 'живу', 'живёте/живете'],
      ['делать', 'делаю', 'делаете'], ['смотреть', 'смотрю', 'смотрите'],
      ['идти', 'иду', 'идёте/идете'], ['есть (eat)', 'ем', 'едите'], ['пить', 'пью', 'пьёте/пьете'],
    ],
  },
  ukrainian: {
    language: 'uk', script: true,
    description: 'Type the Ukrainian present form for the pronoun shown. Leave the pronoun out of the answer.',
    formLabels: { first: 'я (present)', polite: 'ви (present)' },
    rows: [
      ['читати', 'читаю', 'читаєте'], ['писати', 'пишу', 'пишете'], ['говорити', 'говорю', 'говорите'],
      ['працювати', 'працюю', 'працюєте'], ['жити', 'живу', 'живете'],
      ['робити', 'роблю', 'робите'], ['дивитися', 'дивлюся', 'дивитеся/дивитесь'],
      ['іти', 'іду/йду', 'ідете/йдете'], ['їсти', 'їм', 'їсте'], ['пити', 'п’ю', 'п’єте'],
    ],
  },
  czech: {
    language: 'cs', characters: 'áčďéěíňóřšťúůýž',
    description: 'Practice standard Czech present forms for já and vy. Leave the pronoun out of the answer.',
    formLabels: { first: 'já (present)', polite: 'vy (present)' },
    rows: [
      ['být', 'jsem', 'jste'], ['mít', 'mám', 'máte'], ['dělat', 'dělám', 'děláte'],
      ['mluvit', 'mluvím', 'mluvíte'], ['číst', 'čtu', 'čtete'], ['psát', 'píšu/píši', 'píšete'],
      ['jít', 'jdu', 'jdete'], ['jíst', 'jím', 'jíte'], ['pít', 'piju/piji', 'pijete'],
      ['pracovat', 'pracuju/pracuji', 'pracujete'],
    ],
  },
  'mexican-spanish': {
    language: 'es-MX', characters: 'áéíóúñü',
    description: 'Practice ustedes for both formal and familiar plural address. Type the verb form without ustedes.',
    formLabels: { present: 'Ustedes (present)', past: 'Ustedes (preterite)' },
    rows: [
      ['platicar', 'platican', 'platicaron'], ['manejar', 'manejan', 'manejaron'],
      ['comprar', 'compran', 'compraron'], ['pagar', 'pagan', 'pagaron'],
      ['comer', 'comen', 'comieron'], ['vivir', 'viven', 'vivieron'],
      ['ir', 'van', 'fueron'], ['tener', 'tienen', 'tuvieron'],
      ['poder', 'pueden', 'pudieron'], ['hacer', 'hacen', 'hicieron'],
    ],
  },
  latin: {
    language: 'la', characters: 'āēīōū',
    description: 'Type the requested Latin verb form. The listed forms with or without teaching macrons are accepted.',
    formLabels: { first: 'Present, I', third: 'Present, he/she/it', perfect: 'Perfect, I', imperfect: 'Imperfect, I' },
    rows: [
      ['amāre', 'amō/amo', 'amat', 'amāvī/amavi', 'amābam/amabam'], ['portāre', 'portō/porto', 'portat', 'portāvī/portavi', 'portābam/portabam'],
      ['docēre', 'doceō/doceo', 'docet', 'docuī/docui', 'docēbam/docebam'], ['vidēre', 'videō/video', 'videt', 'vīdī/vidi', 'vidēbam/videbam'],
      ['legere', 'legō/lego', 'legit', 'lēgī/legi', 'legēbam/legebam'], ['audīre', 'audiō/audio', 'audit', 'audīvī/audivi', 'audiēbam/audiebam'],
      ['venīre', 'veniō/venio', 'venit', 'vēnī/veni', 'veniēbam/veniebam'], ['dare', 'dō/do', 'dat', 'dedī/dedi', 'dabam'],
      ['facere', 'faciō/facio', 'facit', 'fēcī/feci', 'faciēbam/faciebam'], ['esse', 'sum', 'est', 'fuī/fui', 'eram'],
    ],
  },
  'european-portuguese': {
    language: 'pt-PT', characters: 'áâãàçéêíóôõú',
    description: 'Practice the familiar tu forms and the European Portuguese progressive with estar a. Leave out the pronoun.',
    formLabels: { present: 'Tu (present)', progressive: 'Tu (estar a + infinitive)' },
    rows: [
      ['falar', 'falas'], ['comer', 'comes'], ['abrir', 'abres'], ['ler', 'lês'], ['beber', 'bebes'],
      ['ver', 'vês'], ['escrever', 'escreves'], ['dormir', 'dormes'], ['ir', 'vais'], ['fazer', 'fazes'],
    ].map(([verb, present]) => [verb, present, 'estás a ' + verb]),
  },
}
