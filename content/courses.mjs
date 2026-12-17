import { lesson, question, section } from './courses/lesson.mjs'
import { continued as germanLessons } from './courses/german-continued.mjs'
import { continued as frenchLessons } from './courses/french-continued.mjs'
import { spanish } from './courses/spanish.mjs'
import { italian } from './courses/italian.mjs'
import { portuguese } from './courses/portuguese.mjs'
import { dutch } from './courses/dutch.mjs'
import { polish } from './courses/polish.mjs'
import { swedish } from './courses/swedish.mjs'
import { japanese } from './courses/japanese.mjs'
import { korean } from './courses/korean.mjs'
import { addStudyPath } from './courses/levels.mjs'
import { additionalCourses } from './courses/expansion.mjs'
import { completePracticePaths } from './courses/workbook.mjs'
import { verbCourses } from './verb-courses.mjs'
import { germanPath, frenchPath, spanishPath, italianPath } from './courses/path-german-romance.mjs'
import { portuguesePath, dutchPath, polishPath, swedishPath } from './courses/path-other-european.mjs'
import { japanesePath, koreanPath } from './courses/path-east-asian.mjs'
import { germanNext, frenchNext, spanishNext, italianNext } from './courses/next-lessons.mjs'

const foundations = [
  {
    id: 'german', name: 'German', native: 'Deutsch', language: 'de', flag: 'de',
    summary: 'Build everyday sentences, use the three common cases, and learn to give reasons and talk about the past.',
    references: [
      ['German main clauses · Lingolia', 'https://deutsch.lingolia.com/en/grammar/sentence-structure/main-clauses'],
      ['German questions · Lingolia', 'https://deutsch.lingolia.com/en/grammar/sentence-structure/questions'],
      ['German articles · Lingolia', 'https://deutsch.lingolia.com/en/grammar/nouns-and-articles/articles-noun-markers'],
      ['Separable verbs · Lingolia', 'https://deutsch.lingolia.com/en/grammar/verbs/separable-verbs'],
      ['German tenses · Lingolia', 'https://deutsch.lingolia.com/en/grammar/tenses'],
    ],
    lessons: [
      lesson('introductions', 'Greetings and introductions', 'Say hello, give your name, and choose between du and Sie.', [
        section('Start with a greeting', 'Hallo works informally in many settings. Guten Tag is a useful polite default during the day. Auf Wiedersehen is a more formal goodbye than Tschüss.', [
          ['Guten Tag! Ich heiße Mira.', 'Hello! My name is Mira.'],
          ['Hallo! Ich komme aus Kanada.', 'Hi! I’m from Canada.'],
        ]),
        section('Choose a form of address', 'Use Sie with someone you address formally. Use du with someone you are on informal terms with. Notice how the verb changes with the pronoun.', [
          ['Wie heißen Sie?', 'What is your name? (formal)'],
          ['Wie heißt du?', 'What is your name? (informal)'],
        ]),
      ], question('How would you ask someone their name in a formal setting?',
        ['Wie heißt du?', 'Wie heißen Sie?', 'Wo wohnen Sie?'], 1, 'Sie is the polite form. The matching verb is heißen.')),
      lesson('present-tense', 'The present tense', 'Match a verb ending to the person doing the action.', [
        section('Find the stem', 'For many verbs, remove -en from the infinitive to find the stem. Lernen becomes lern-. Add -e for ich, -st for du, and -t for er, sie or es.', [
          ['Ich lerne Deutsch.', 'I’m learning German.'],
          ['Du lernst Französisch.', 'You’re learning French.'],
          ['Er lernt heute.', 'He’s studying today.'],
        ]),
        section('Move to the plural', 'The common endings for wir, ihr, and sie are -en, -t, and -en. Formal Sie also takes -en. Some common verbs have irregular forms, such as ich bin and du bist.', [
          ['Wir lernen zusammen.', 'We study together.'],
          ['Ihr lernt jeden Tag.', 'You all study every day.'],
        ]),
      ], question('Which form of lernen fits “Du ___ Deutsch”?', ['lernst', 'lernen', 'lerne'], 0, 'Du takes -st with lernen.')),
      lesson('noun-gender', 'Nouns and their articles', 'Learn der, die, and das with the noun as a pair.', [
        section('Learn the article with the noun', 'In the nominative singular, the definite articles are der for masculine, die for feminine, and das for neuter. German nouns start with a capital letter.', [
          ['der Tisch', 'the table'],
          ['die Lampe', 'the lamp'],
          ['das Buch', 'the book'],
        ]),
        section('Learn the plural too', 'The nominative plural uses die for all genders. Plural endings vary, so record the plural next to the singular when you learn a word.', [
          ['der Tisch → die Tische', 'the table → the tables'],
          ['das Buch → die Bücher', 'the book → the books'],
        ]),
      ], question('Which is the nominative plural of das Buch?',
        ['das Bücher', 'der Bücher', 'die Bücher'], 2, 'The plural is Bücher and the nominative plural article is die.')),
      lesson('accusative', 'The accusative case', 'Spot the direct object and change the masculine article.', [
        section('Find what the verb acts on', 'With a verb such as sehen or lesen, the direct object is usually accusative. In the examples, the person doing the action is the subject, while the thing seen or read is the direct object.', [
          ['Der Mann sieht den Hund.', 'The man sees the dog.'],
          ['Ich lese das Buch.', 'I’m reading the book.'],
        ]),
        section('Watch the masculine singular', 'Masculine der becomes den, and ein becomes einen. Feminine and neuter singular articles and the plural definite article use the same forms as in the nominative.', [
          ['Ich kaufe einen Stift.', 'I’m buying a pen.'],
          ['Ich kaufe eine Lampe.', 'I’m buying a lamp.'],
        ]),
      ], question('Complete “Ich sehe ___ Hund.” The noun is der Hund.',
        ['der', 'den', 'dem'], 1, 'Hund is the masculine direct object. Use the accusative article den.')),
      lesson('word-order', 'Word order and questions', 'Put the finite verb in the right position in statements and questions.', [
        section('Keep the verb in second position', 'In a main-clause statement, the conjugated verb follows the first phrase. A phrase can be longer than one word. If a time phrase goes first, the subject can follow the verb.', [
          ['Mira lernt am Montag Deutsch.', 'Mira studies German on Monday.'],
          ['Am Montag lernt Mira Deutsch.', 'On Monday, Mira studies German.'],
        ]),
        section('Change the order to ask', 'In a yes/no question, the conjugated verb normally comes first. An information question usually starts with a question word, followed by the verb.', [
          ['Lernst du heute?', 'Are you studying today?'],
          ['Wann lernst du?', 'When are you studying?'],
        ]),
      ], question('Which statement starts with “Heute” and follows the verb-second pattern?',
        ['Heute lerne ich Deutsch.', 'Heute ich lerne Deutsch.', 'Heute Deutsch ich lerne.'], 0, 'Heute takes the first position. The conjugated verb lerne follows it.')),
      lesson('separable-verbs', 'Separable verbs', 'See what happens to the prefix in a main clause.', [
        section('Split the verb in a main clause', 'A verb such as aufstehen has a separable prefix. In a simple present-tense statement, the conjugated part stands in second position and the prefix usually goes at the end.', [
          ['Ich stehe um sieben Uhr auf.', 'I get up at seven o’clock.'],
          ['Der Zug fährt gleich ab.', 'The train is leaving shortly.'],
        ]),
        section('Keep the infinitive together', 'When a modal verb such as müssen is conjugated, the separable verb can stay together in the infinitive at the end.', [
          ['Ich muss morgen früh aufstehen.', 'I have to get up early tomorrow.'],
          ['Der Zug soll gleich abfahren.', 'The train is supposed to leave shortly.'],
        ]),
      ], question('Which sentence uses aufstehen in a simple present-tense statement?',
        ['Ich aufstehe früh.', 'Ich stehe auf früh.', 'Ich stehe früh auf.'], 2, 'Stehe is the finite verb. Auf goes to the end in this sentence.')),
    ],
  },
  {
    id: 'french', name: 'French', native: 'Français', language: 'fr', flag: 'fr',
    summary: 'Start a conversation, ask questions, talk about plans and past events, and order at a café.',
    references: [
      ['French verb forms · Tex’s French Grammar', 'https://www.laits.utexas.edu/tex/gr/v1.html'],
      ['French indefinite articles · Tex’s French Grammar', 'https://www.laits.utexas.edu/tex/gr/det4.html'],
      ['French questions · Tex’s French Grammar', 'https://www.laits.utexas.edu/tex/gr/int1.html'],
      ['Passé composé · Tex’s French Grammar', 'https://www.laits.utexas.edu/tex/gr/tap3.html'],
    ],
    lessons: [
      lesson('introductions', 'Greetings and introductions', 'Introduce yourself and ask someone their name.', [
        section('Say hello and give your name', 'Bonjour is a dependable daytime greeting. Salut is informal. To give your name, use je m’appelle followed by your name.', [
          ['Bonjour, je m’appelle Lina.', 'Hello, my name is Lina.'],
          ['Salut, moi, c’est Sam.', 'Hi, I’m Sam. (informal)'],
        ]),
        section('Choose tu or vous', 'Tu is singular and informal. Vous addresses several people or one person formally. Notice how the pronoun and verb both change in these questions.', [
          ['Comment tu t’appelles ?', 'What is your name? (informal)'],
          ['Comment vous appelez-vous ?', 'What is your name? (formal)'],
        ]),
      ], question('Which phrase politely greets someone and gives your name?',
        ['Au revoir, Lina.', 'Bonjour, je m’appelle Lina.', 'Comment tu t’appelles ?'], 1, 'Bonjour greets the person and je m’appelle gives your name.')),
      lesson('articles', 'Definite and indefinite articles', 'Choose between a specific thing and one you are introducing.', [
        section('Point to something specific', 'The definite article is le for masculine singular, la for feminine singular, and les for plural. Use l’ before a vowel sound or silent h in the singular.', [
          ['le livre', 'the book'],
          ['la table', 'the table'],
          ['l’école', 'the school'],
        ]),
        section('Introduce one or several', 'Use un for masculine singular, une for feminine singular, and des for an indefinite plural. Learn the gender with each new noun.', [
          ['un livre', 'a book'],
          ['une table', 'a table'],
          ['des livres', 'some books'],
        ]),
      ], question('Which phrase means “a table”?', ['une table', 'la table', 'des tables'], 0, 'Table is feminine, and une is the singular indefinite article.')),
      lesson('etre-avoir', 'Être and avoir', 'Use two essential verbs to talk about identity, age, and what you have.', [
        section('Describe someone with être', 'Être means “to be.” Learn its frequent present forms as phrases. With a profession after être, French usually omits the article in a simple description.', [
          ['Je suis à Paris.', 'I’m in Paris.'],
          ['Elle est médecin.', 'She is a doctor.'],
          ['Nous sommes prêts.', 'We are ready.'],
        ]),
        section('Talk about possession and age with avoir', 'Avoir means “to have.” French also uses avoir for age. Je becomes j’ before ai.', [
          ['J’ai un vélo.', 'I have a bicycle.'],
          ['Tu as vingt ans.', 'You’re twenty years old.'],
          ['Ils ont deux chats.', 'They have two cats.'],
        ]),
      ], question('Which sentence gives a person’s age?', ['J’ai un chat.', 'Je suis à Paris.', 'J’ai vingt ans.'], 2, 'Age uses avoir in French. Vingt ans means twenty years.')),
      lesson('questions', 'Ask yes/no questions', 'Turn a statement into a question with est-ce que.', [
        section('Keep the statement order', 'Put est-ce que before a statement to make a yes/no question without moving the subject and verb. Que becomes qu’ before a vowel sound.', [
          ['Est-ce que tu parles français ?', 'Do you speak French?'],
          ['Est-ce qu’elle habite ici ?', 'Does she live here?'],
        ]),
        section('Listen for rising intonation', 'In everyday speech, a change in intonation can also turn a statement into a question. Use est-ce que when you want the question word order to be explicit.', [
          ['Vous parlez français ?', 'Do you speak French?'],
          ['Est-ce que vous parlez français ?', 'Do you speak French?'],
        ]),
      ], question('How do you turn “Il habite ici” into an est-ce que question?',
        ['Est-ce que il habite ici ?', 'Est-ce qu’il habite ici ?', 'Il est-ce que habite ici ?'], 1, 'Que loses its final e before il, so the question starts est-ce qu’il.')),
      lesson('negation', 'Make a negative sentence', 'Use ne and pas around a present-tense verb.', [
        section('Put ne and pas around the verb', 'In a simple written sentence, use ne before the conjugated verb and pas after it. Ne becomes n’ before a vowel sound. In informal speech, you will often hear pas without ne.', [
          ['Je ne parle pas espagnol.', 'I don’t speak Spanish.'],
          ['Elle n’habite pas ici.', 'She doesn’t live here.'],
        ]),
        section('Notice what happens to some articles', 'After a negated verb such as avoir, un, une, and des often become de or d’. Start by learning the pattern j’ai … → je n’ai pas de … .', [
          ['J’ai un vélo.', 'I have a bicycle.'],
          ['Je n’ai pas de vélo.', 'I don’t have a bicycle.'],
        ]),
      ], question('Which is the standard written negative of “Elle habite ici”?',
        ['Elle n’habite pas ici.', 'Elle habite ne pas ici.', 'Elle n’habite ici.'], 0, 'N’ goes before habite and pas goes immediately after it.')),
    ],
  },
]

const [german, french] = foundations

const studyPaths = {
  german: germanPath, french: frenchPath, spanish: spanishPath, italian: italianPath,
  portuguese: portuguesePath, dutch: dutchPath, polish: polishPath, swedish: swedishPath,
  japanese: japanesePath, korean: koreanPath,
}

const existingCourses = [
  { ...german, lessons: [...german.lessons, ...germanLessons, ...germanNext], units: [
    ['Introductions and sentence basics', 'introductions'],
    ['Cases, word order, and modal verbs', 'accusative'],
    ['Past events and reasons', 'perfect-tense'],
    ['Locations, comparisons, and requests', 'two-way-prepositions'],
  ] },
  { ...french, lessons: [...french.lessons, ...frenchLessons, ...frenchNext], units: [
    ['Introductions and everyday words', 'introductions'],
    ['Questions, verbs, and descriptions', 'questions'],
    ['Plans, past events, and cafés', 'near-future'],
    ['Food, routines, and comparisons', 'partitives'],
  ] },
  { ...spanish, lessons: [...spanish.lessons, ...spanishNext], units: [...spanish.units,
    ['Obligations, past events, and comparisons', 'have-to']] },
  { ...italian, lessons: [...italian.lessons, ...italianNext], units: [...italian.units,
    ['Locations, routines, and comparisons', 'prepositions-articles']] },
  portuguese,
  dutch,
  polish,
  swedish,
  japanese,
  korean,
].map(course => addStudyPath(course, studyPaths[course.id]))

export const courses = completePracticePaths([...existingCourses, ...additionalCourses], verbCourses)
