import { conversationEquivalents, conversationSenses } from './dictionary-conversation.mjs'
import { everydayEquivalents, everydaySenses } from './dictionary-everyday.mjs'

// Shared senses are deliberately narrow. A headword can appear under multiple senses.
const sharedSenses = [
  ['hello', 'hello', 'greeting', 'A greeting used when meeting someone or beginning an exchange.'],
  ['thank-you', 'thank you', 'expression', 'An expression of gratitude in response to a favor, gift, or kindness.'],
  ['yes', 'yes', 'response', 'An affirmative response to a question or offer.'],
  ['no', 'no', 'response', 'A negative response to a question or offer.'],
  ['today', 'today', 'time', 'On the day when the speaker is speaking.'],
  ['tomorrow', 'tomorrow', 'time', 'On the day after today.'],
  ['yesterday', 'yesterday', 'time', 'On the day before today.'],
  ['now', 'now', 'time', 'At the present moment or around the time of speaking.'],
  ['where', 'where', 'question word', 'Used to ask about the place or position of someone or something.'],
  ['water', 'water', 'noun', 'The liquid that people drink and that falls as rain.'],
  ['bread', 'bread', 'noun', 'A food normally made by baking dough prepared from flour and water.'],
  ['tea', 'tea', 'noun', 'A drink made by steeping tea leaves or other plant material in hot water.'],
  ['book', 'book', 'noun', 'A written or printed work that can be read as a unit.'],
  ['house', 'house', 'noun', 'A building used as a home.'],
  ['street', 'street', 'noun', 'A public way through a town or neighborhood, often lined with buildings.'],
  ['market', 'market', 'noun', 'A place where vendors sell goods to customers.'],
  ['station', 'train station', 'noun', 'A place where passengers board or leave trains.'],
  ['speak', 'speak', 'verb', 'To use your voice to say words or communicate in a language.'],
  ['read', 'read', 'verb', 'To look at written language and understand what it says.'],
  ['write', 'write', 'verb', 'To put words into a written form by hand or using a device.'],
  ['eat', 'eat', 'verb', 'To take food into the mouth and swallow it.'],
  ['drink', 'drink', 'verb', 'To take liquid into the mouth and swallow it.'],
  ['go', 'go', 'verb', 'To move or travel from one place to another.'],
  ['come', 'come', 'verb', 'To move toward the speaker or another place understood from the exchange.'],
  ['see', 'see', 'verb', 'To notice or recognize something using your eyes.'],
  ['learn', 'learn', 'verb', 'To gain knowledge or skill by study, practice, or experience.'],
]

// Columns follow sharedSenses. A slash separates alternative spellings or equivalents.
// Use an empty cell when a course does not teach a stand-alone equivalent for a sense.
const equivalents = {
  german: 'hallo|danke|ja|nein|heute|morgen|gestern|jetzt|wo|Wasser|Brot|Tee|Buch|Haus|Straße|Markt|Bahnhof|sprechen|lesen|schreiben|essen|trinken|gehen|kommen|sehen|lernen',
  french: 'bonjour/salut|merci|oui|non|aujourd’hui|demain|hier|maintenant|où|eau|pain|thé|livre|maison|rue|marché|gare|parler|lire|écrire|manger|boire|aller|venir|voir|apprendre',
  spanish: 'hola|gracias|sí|no|hoy|mañana|ayer|ahora|dónde|agua|pan|té|libro|casa|calle|mercado|estación de tren|hablar|leer|escribir|comer|beber|ir|venir|ver|aprender',
  italian: 'ciao/buongiorno|grazie|sì|no|oggi|domani|ieri|adesso/ora|dove|acqua|pane|tè|libro|casa|strada/via|mercato|stazione ferroviaria|parlare|leggere|scrivere|mangiare|bere|andare|venire|vedere|imparare',
  portuguese: 'olá/oi|obrigado/obrigada|sim|não|hoje|amanhã|ontem|agora|onde|água|pão|chá|livro|casa|rua|mercado|estação de trem|falar|ler|escrever|comer|beber|ir|vir|ver|aprender',
  dutch: 'hallo|bedankt/dank je|ja|nee|vandaag|morgen|gisteren|nu|waar|water|brood|thee|boek|huis|straat|markt|treinstation|spreken/praten|lezen|schrijven|eten|drinken|gaan|komen|zien|leren',
  polish: 'dzień dobry/cześć|dziękuję|tak|nie|dzisiaj/dziś|jutro|wczoraj|teraz|gdzie|woda|chleb|herbata|książka|dom|ulica|targ|dworzec kolejowy|mówić|czytać|pisać|jeść|pić|iść|przychodzić|widzieć|uczyć się',
  swedish: 'hej|tack|ja|nej|i dag/idag|i morgon/imorgon|i går/igår|nu|var|vatten|bröd|te|bok|hus|gata|marknad|tågstation|tala/prata|läsa|skriva|äta|dricka|gå|komma|se|lära sig',
  japanese: 'こんにちは|ありがとう|はい|いいえ|今日/きょう|明日/あした|昨日/きのう|今/いま|どこ|水/みず|パン|お茶/おちゃ|本/ほん|家/いえ|通り/とおり|市場/いちば|駅/えき|話す/はなす|読む/よむ|書く/かく|食べる/たべる|飲む/のむ|行く/いく|来る/くる|見る/みる|学ぶ/まなぶ',
  korean: '안녕하세요|감사합니다/고맙습니다|네/예|아니요|오늘|내일|어제|지금|어디|물|빵|차|책|집|거리|시장|기차역|말하다|읽다|쓰다|먹다|마시다|가다|오다|보다|배우다',
  bavarian: 'servus/griass di|dankschee|ja|naa|heid|moing|gestan|etz|wo|Wassa|Brot|Tee|Buach|Haus|Straß|Markt|Bahnhof|redn|lesn|schreibn|essn|trinka|geh|kemma|seng|lerna',
  swabian: 'Grüß Gott/Griaß di|danke|ja|noi|heit|morga|geschtern|jetzt|wo|Wasser|Brot|Tee|Buach|Haus|Straß|Markt|Bahnhof|schwätza|lesa|schreiba|essa|trinka|ganga|komma|seha|lerna',
  'swiss-german': 'grüezi/hallo|danke/merci|ja|nei|hüt|morn|geschter|jetzt|wo|Wasser|Brot|Tee|Buech|Huus|Strass|Märt|Bahnhof|rede|läse|schriibe|ässe|trinke|gaa|choo|gseh|lerne',
  'african-french': 'bonjour/salut|merci|oui|non|aujourd’hui|demain|hier|maintenant|où|eau|pain|thé|livre|maison|rue|marché|gare ferroviaire|parler|lire|écrire|manger|boire|aller|venir|voir|apprendre',
  chinese: '你好|谢谢|是的/对|不/不是|今天|明天|昨天|现在|哪里/哪儿|水|面包|茶|书|房子|街道|市场|火车站|说话|读|写|吃|喝|去|来|看见|学习',
  vietnamese: 'xin chào|cảm ơn|vâng/dạ|không|hôm nay|ngày mai|hôm qua|bây giờ|ở đâu|nước|bánh mì|trà/chè|sách|nhà|đường/phố|chợ|ga tàu|nói|đọc|viết|ăn|uống|đi|đến|thấy|học',
  esperanto: 'saluton|dankon|jes|ne|hodiaŭ|morgaŭ|hieraŭ|nun|kie|akvo|pano|teo|libro|domo|strato|merkato|stacidomo|paroli|legi|skribi|manĝi|trinki|iri|veni|vidi|lerni',
  'toki-pona': 'toki|pona tawa sina||ala|tenpo suno ni|tenpo suno kama|tenpo suno pini|tenpo ni|lon seme|telo|pan||lipu|tomo|nasin|esun||toki|lukin e lipu|sitelen|moku|moku e telo|tawa|kama|lukin|kama sona',
  russian: 'здравствуйте/привет|спасибо|да|нет|сегодня|завтра|вчера|сейчас|где|вода|хлеб|чай|книга|дом|улица|рынок|железнодорожная станция/вокзал|говорить|читать|писать|есть|пить|идти|приходить|видеть|учиться',
  ukrainian: 'вітаю/привіт|дякую|так|ні|сьогодні|завтра|вчора/учора|зараз|де|вода|хліб|чай|книжка/книга|дім/будинок|вулиця|ринок|залізнична станція/вокзал|говорити|читати|писати|їсти|пити|йти|приходити|бачити|вчитися/учитися',
  czech: 'dobrý den/ahoj|děkuji/děkuju|ano|ne|dnes|zítra|včera|teď|kde|voda|chléb/chleba|čaj|kniha|dům|ulice|trh|nádraží|mluvit|číst|psát|jíst|pít|jít|přicházet|vidět|učit se',
  'mexican-spanish': 'hola|gracias|sí|no|hoy|mañana|ayer|ahora|dónde|agua|pan|té|libro|casa|calle|mercado|estación de tren|hablar/platicar|leer|escribir|comer|beber/tomar|ir|venir|ver|aprender',
  latin: 'salvē/salvēte|grātiās agō|||hodiē|crās|herī|nunc|ubi|aqua|pānis||liber|domus|via|forum||loquī|legere|scrībere|edere|bibere|īre|venīre|vidēre|discere',
  'european-portuguese': 'olá|obrigado/obrigada|sim|não|hoje|amanhã|ontem|agora|onde|água|pão|chá|livro|casa|rua|mercado|estação de comboios|falar|ler|escrever|comer|beber|ir|vir|ver|aprender',
  hindi: 'नमस्ते|धन्यवाद/शुक्रिया|हाँ|नहीं|आज|कल|कल|अभी|कहाँ|पानी|रोटी|चाय|किताब|घर|सड़क|बाज़ार/बाजार|रेलवे स्टेशन|बोलना|पढ़ना|लिखना|खाना|पीना|जाना|आना|देखना|सीखना',
  urdu: 'السلام علیکم|شکریہ|ہاں|نہیں|آج|کل|کل|ابھی|کہاں|پانی|روٹی|چائے|کتاب|گھر|سڑک|بازار|ریلوے اسٹیشن|بولنا|پڑھنا|لکھنا|کھانا|پینا|جانا|آنا|دیکھنا|سیکھنا',
  nepali: 'नमस्ते|धन्यवाद|हो|होइन|आज|भोलि|हिजो|अहिले|कहाँ|पानी|रोटी|चिया|किताब|घर|सडक|बजार|रेलवे स्टेसन|बोल्नु|पढ्नु|लेख्नु|खानु|पिउनु|जानु|आउनु|हेर्नु|सिक्नु',
  hungarian: 'szia/jó napot|köszönöm|igen|nem|ma|holnap|tegnap|most|hol|víz|kenyér|tea|könyv|ház|utca|piac|vasútállomás|beszél|olvas|ír|eszik|iszik|megy|jön|lát|tanul',
  norwegian: 'hei|takk|ja|nei|i dag|i morgen|i går|nå|hvor|vann|brød|te|bok|hus|gate|marked|togstasjon|snakke|lese|skrive|spise|drikke|gå|komme|se|lære',
  flemish: 'hallo/goeiedag|bedankt/dank u|ja|nee|vandaag|morgen|gisteren|nu|waar|water|brood|thee|boek|huis|straat|markt|treinstation|spreken/praten|lezen|schrijven|eten|drinken|gaan|komen|zien|leren',
  'spain-spanish': 'hola|gracias|sí|no|hoy|mañana|ayer|ahora|dónde|agua|pan|té|libro|casa|calle|mercado|estación de tren|hablar|leer|escribir|comer|beber|ir|venir|ver|aprender',
  danish: 'hej|tak|ja|nej|i dag|i morgen|i går|nu|hvor|vand|brød|te|bog|hus|gade|marked|togstation|tale/snakke|læse|skrive|spise|drikke|gå|komme|se|lære',
  romansh: 'allegra|grazia|gea|na|oz|damaun|ier|ussa|nua|aua|paun|té|cudesch|chasa|via|martgà|staziun|discurrer|leger|scriver|mangiar|baiver|ir|vegnir|vesair|emprender',
  romanian: 'bună/bună ziua|mulțumesc|da|nu|astăzi/azi|mâine|ieri|acum|unde|apă|pâine|ceai|carte|casă|stradă|piață|gară|a vorbi|a citi|a scrie|a mânca|a bea|a merge|a veni|a vedea|a învăța',
  greek: 'γεια σου/γεια σας|ευχαριστώ|ναι|όχι|σήμερα|αύριο|χθες/χτες|τώρα|πού|νερό|ψωμί|τσάι|βιβλίο|σπίτι|δρόμος|αγορά|σιδηροδρομικός σταθμός|μιλάω/μιλώ|διαβάζω|γράφω|τρώω|πίνω|πηγαίνω|έρχομαι|βλέπω|μαθαίνω',
  bcms: 'zdravo/добар дан/dobar dan|hvala/хвала|da/да|ne/не|danas/данас|sutra/сутра|jučer/juče/јуче|sada/сада|gdje/gde/где|voda/вода|hljeb/kruh/hleb/хлеб|čaj/чај|knjiga/књига|kuća/кућа|ulica/улица|tržnica/pijaca/пијаца|željeznička stanica/železnička stanica/железничка станица|govoriti/говорити|čitati/читати|pisati/писати|jesti/јести|piti/пити|ići/ићи|doći/доћи|vidjeti/videti/видети|učiti/учити',
  arabic: 'مرحبا/السلام عليكم|شكرا|نعم|لا|اليوم|غدا|أمس|الآن|أين|ماء|خبز|شاي|كتاب|بيت/منزل|شارع|سوق|محطة القطار|تكلّم|قرأ|كتب|أكل|شرب|ذهب|جاء|رأى|تعلّم',
  persian: 'سلام|ممنون/متشکرم|بله|نه|امروز|فردا|دیروز|الان/اکنون|کجا|آب|نان|چای|کتاب|خانه|خیابان|بازار|ایستگاه قطار|حرف زدن|خواندن|نوشتن|خوردن|نوشیدن|رفتن|آمدن|دیدن|یاد گرفتن',
  turkish: 'merhaba|teşekkür ederim|evet|hayır|bugün|yarın|dün|şimdi|nerede|su|ekmek|çay|kitap|ev|sokak|pazar|tren istasyonu|konuşmak|okumak|yazmak|yemek|içmek|gitmek|gelmek|görmek|öğrenmek',
  indonesian: 'halo|terima kasih|ya|tidak|hari ini|besok|kemarin|sekarang|di mana|air|roti|teh|buku|rumah|jalan|pasar|stasiun kereta|berbicara|membaca|menulis|makan|minum|pergi|datang|melihat|belajar',
  finnish: 'hei/moi|kiitos|kyllä|ei|tänään|huomenna|eilen|nyt|missä|vesi|leipä|tee|kirja|talo|katu|tori|rautatieasema|puhua|lukea|kirjoittaa|syödä|juoda|mennä|tulla|nähdä|oppia',
  icelandic: 'halló/góðan dag|takk|já|nei|í dag|á morgun|í gær|núna|hvar|vatn|brauð|te|bók|hús|gata|markaður|járnbrautarstöð|tala|lesa|skrifa|borða|drekka|fara|koma|sjá|læra',
  catalan: 'hola|gràcies|sí|no|avui|demà|ahir|ara|on|aigua|pa|te|llibre|casa|carrer|mercat|estació de tren|parlar|llegir|escriure|menjar|beure|anar|venir|veure|aprendre',
  galician: 'ola|grazas|si|non|hoxe|mañá|onte|agora|onde|auga|pan|té|libro|casa|rúa|mercado|estación de tren|falar|ler|escribir|comer|beber|ir|vir|ver|aprender',
  basque: 'kaixo|eskerrik asko|bai|ez|gaur|bihar|atzo|orain|non|ur|ogi|te|liburu|etxe|kale|merkatu/azoka|tren geltoki|hitz egin|irakurri|idatzi|jan|edan|joan|etorri|ikusi|ikasi',
  irish: 'dia duit|go raibh maith agat| | |inniu|amárach|inné|anois|cá/cén áit|uisce|arán|tae|leabhar|teach|sráid|margadh|stáisiún traenach|labhair/labhairt|léigh/léamh|scríobh/scríobhadh|ith/ithe|ól|téigh/dul|tar/teacht|feic/feiceáil|foghlaim',
  welsh: 'helo/shwmae/s’mae|diolch|ie|nage|heddiw|yfory|ddoe|nawr/rŵan|ble/lle|dŵr|bara|te|llyfr|tŷ|stryd|marchnad|gorsaf drenau|siarad|darllen|ysgrifennu|bwyta|yfed|mynd|dod|gweld|dysgu',
  georgian: 'გამარჯობა|მადლობა|დიახ/კი|არა|დღეს|ხვალ|გუშინ|ახლა|სად|წყალი|პური|ჩაი|წიგნი|სახლი|ქუჩა|ბაზარი|რკინიგზის სადგური|ლაპარაკი|კითხვა|წერა|ჭამა|სმა|წასვლა|მოსვლა|დანახვა|სწავლა',
}

const localSenses = [
  ['my-name-is', 'my name is', 'expression', 'A formula used to give your name when introducing yourself.',
    { catalan: 'em dic', galician: 'chámome', basque: 'nire izena … da', irish: 'is mise', welsh: '… dw i', georgian: 'მე მქვია', german: 'ich heiße', french: 'je m’appelle', swabian: 'i heiß', esperanto: 'mi nomiĝas' }],
  ['where-are-you', 'where are you?', 'question', 'A question asking for the listener’s present location.',
    { basque: 'non zaude?', georgian: 'სად ხარ?', catalan: 'on ets?', galician: 'onde estás?', welsh: 'ble wyt ti?', irish: 'cá bhfuil tú?', hindi: 'आप कहाँ हैं?', japanese: 'どこにいますか', korean: '어디에 있어요?' }],
  ['good-morning', 'good morning', 'greeting', 'A greeting used when meeting someone during the morning.',
    { catalan: 'bon dia', galician: 'bos días', basque: 'egun on', welsh: 'bore da', irish: 'maidin mhaith', georgian: 'დილა მშვიდობისა', german: 'guten Morgen', 'swiss-german': 'guete Morge', italian: 'buongiorno', french: 'bonjour', esperanto: 'bonan matenon', indonesian: 'selamat pagi' }],
  ['go-together', 'go together', 'expression', 'To travel somewhere in company, at the same time.',
    { georgian: 'ერთად წასვლა', welsh: 'mynd gyda’n gilydd/efo’n gilydd', irish: 'dul le chéile', catalan: 'anar junts/anar juntes', galician: 'ir xuntos/ir xuntas', basque: 'elkarrekin joan', spanish: 'ir juntos/ir juntas', esperanto: 'iri kune' }],
  ['want-coffee', 'would like', 'polite request', 'A softened way to ask for something or say what you would like.',
    { bavarian: 'i hätt gern', swabian: 'i hätt gern', 'swiss-german': 'ich hett gärn', german: 'ich hätte gern', french: 'je voudrais', dutch: 'ik zou graag willen', flemish: 'ik zou graag willen' }],
  ['maquis', 'open-air restaurant', 'regional noun', 'A casual restaurant or bar in Côte d’Ivoire serving food and drinks.',
    { 'african-french': 'maquis' }],
  ['car-rapide', 'Dakar minibus', 'regional noun', 'A brightly decorated minibus traditionally used for public transport in Dakar.',
    { 'african-french': 'car rapide' }],
  ['street-market', 'street market', 'regional noun', 'A street market that can take place on a regular schedule.',
    { 'mexican-spanish': 'tianguis', italian: 'mercato di strada', german: 'Straßenmarkt' }],
  ['familiar-plural', 'you (familiar plural)', 'pronoun', 'Used to address two or more people familiarly in much of Spain.',
    { 'spain-spanish': 'vosotros/vosotras' }],
  ['feel-like', 'feel like', 'expression', 'Used when someone has the desire or appetite to do something.',
    { flemish: 'goesting hebben', dutch: 'zin hebben', german: 'Lust haben', french: 'avoir envie' }],
  ['wait-a-moment', 'wait a moment', 'request', 'A request for someone to wait briefly before continuing.',
    { japanese: 'ちょっと待ってください', korean: '잠깐만 기다려 주세요', chinese: '请等一下', esperanto: 'bonvolu atendi', german: 'warte kurz', french: 'attendez un instant', arabic: 'انتظر لحظة', indonesian: 'tunggu sebentar' }],
  ['no-longer', 'no longer', 'time', 'Signals that a situation which used to be true is now over.',
    { german: 'nicht mehr', bavarian: 'nimma', swabian: 'nimmer', 'swiss-german': 'nümme', french: 'ne … plus', italian: 'non … più', hindi: 'अब नहीं' }],
  ['because', 'because', 'conjunction', 'Introduces a reason for the situation described.',
    { esperanto: 'ĉar', 'toki-pona': 'tan ni:', french: 'parce que', latin: 'quia', swedish: 'eftersom', german: 'weil', swabian: 'weil', finnish: 'koska', icelandic: 'af því að', indonesian: 'karena', persian: 'چون', arabic: 'لأنّ' }],
  ['not-yet', 'not yet', 'time', 'Indicates that an expected action or change has still to happen.',
    { romansh: 'anc betg', german: 'noch nicht', dutch: 'nog niet', flemish: 'nog niet', norwegian: 'ikke ennå', finnish: 'ei vielä', indonesian: 'belum', hindi: 'अभी तक नहीं', urdu: 'ابھی تک نہیں' }],
  ['right-away', 'right away', 'time', 'Immediately, with no intentional delay.',
    { latin: 'statim', esperanto: 'tuj', english: 'right away/immediately', swedish: 'genast', czech: 'hned', russian: 'сразу', ukrainian: 'відразу', swabian: 'gloi' }],
  ['what-name', 'what is your name?', 'question', 'A question used to find out the name of the person being addressed.',
    { french: 'comment vous appelez-vous ?', german: 'wie heißen Sie?', japanese: 'お名前は何ですか', hindi: 'आपका नाम क्या है?', urdu: 'آپ کا نام کیا ہے؟', nepali: 'तपाईंको नाम के हो?', turkish: 'adınız ne?', persian: 'اسم شما چیست؟', arabic: 'ما اسمك؟' }],
]

const forms = value => value.split('/').map(form => form.trim()).filter(Boolean)

export function makeSenses(courses) {
  const definitions = [...sharedSenses, ...everydaySenses, ...conversationSenses]
  const columns = Object.fromEntries(Object.entries(equivalents).map(([course, terms]) => {
    const core = terms.split('|')
    const everyday = everydayEquivalents[course]?.split('|')
    const conversation = conversationEquivalents[course]?.split('|')
    if (core.length !== sharedSenses.length || everyday?.length !== everydaySenses.length ||
        conversation?.length !== conversationSenses.length) {
      throw new Error('Incorrect dictionary columns for ' + course)
    }
    return [course, [...core, ...everyday, ...conversation].map(forms)]
  }))
  for (const { id } of courses) {
    if (!columns[id]) throw new Error('Missing shared dictionary terms for ' + id)
  }
  return [
    ...definitions.map(([id, gloss, type, definition], index) => ({
      id, gloss, type, definition,
      terms: Object.fromEntries([['english', [gloss]], ...Object.entries(columns).flatMap(([course, row]) =>
        row[index].length ? [[course, row[index]]] : [])]),
    })),
    ...localSenses.map(([id, gloss, type, definition, entries]) => ({
      id, gloss, type, definition,
      terms: { english: [gloss], ...Object.fromEntries(Object.entries(entries).map(([course, entry]) => [course, forms(entry)])) },
    })),
  ]
}
