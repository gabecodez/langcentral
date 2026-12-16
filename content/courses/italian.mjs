import { lesson, section, question } from './lesson.mjs'

export const italian = {
  id: 'italian', name: 'Italian', native: 'Italiano', language: 'it', flag: 'it',
  summary: 'Start a conversation, describe what you see, and practice Italian for daily errands.',
  units: [
    ['Introduce yourself and build a sentence', 'introductions'],
    ['Describe and ask', 'there-is'],
    ['Put it together in conversation', 'modal-verbs'],
  ],
  references: [
    ['Basic Italian grammar · University of Cambridge', 'https://www.langcen.cam.ac.uk/opencourseware/italian/italian.html'],
    ['Beginner Italian grammar · Online Italian Club', 'https://onlineitalianclub.com/free-italian-exercises-and-resources/online-italian-course-beginner-level-a1/'],
    ['C’è and ci sono · Online Italian Club', 'https://onlineitalianclub.com/free-italian-exercises-and-resources/online-italian-course-beginner-level-a1/ce-ci-sono/'],
  ],
  lessons: [
    lesson('introductions', 'Greetings and introductions', 'Greet someone politely and introduce yourself.', [
      section('Choose a greeting for the situation', 'Ciao is informal and works both when you arrive and when you leave. Buongiorno is a polite daytime greeting. Arrivederci is a dependable way to say goodbye in a polite exchange.', [
        ['Buongiorno! Come sta?', 'Good morning! How are you? (formal)'],
        ['Ciao! Come stai?', 'Hi! How are you? (informal)'],
      ]),
      section('Share your name and where you are from', 'Mi chiamo introduces your name. Sono di can introduce your home city. Piacere is a short way to say “nice to meet you.”', [
        ['Mi chiamo Luca. Piacere!', 'My name is Luca. Nice to meet you!'],
        ['Sono di Bologna.', 'I’m from Bologna.'],
      ]),
    ], question('Which gives your name?', ['Mi chiamo Luca.', 'Come sta?', 'Sono di Bologna.'], 0,
    'Mi chiamo followed by a name is how you introduce yourself.'),
    'Try a polite greeting, give your name and city, then close the exchange.'),
    lesson('articles', 'Italian nouns and articles', 'Pick an article that matches the noun’s gender, number, and first sound.', [
      section('Start with il and la', 'Use il with many masculine singular nouns and la with feminine singular nouns beginning with a consonant. L’ appears before a vowel. Lo appears before certain masculine beginnings, such as z or s plus another consonant.', [
        ['il libro / la casa', 'the book / the house'],
        ['l’amico / l’amica', 'the friend (masculine / feminine)'],
        ['lo studente / lo zaino', 'the student / the backpack'],
      ]),
      section('Learn singular and plural together', 'Il generally becomes i, masculine lo and l’ generally become gli, and feminine la and l’ become le. Common noun patterns change -o to -i and -a to -e, though there are exceptions.', [
        ['il libro → i libri', 'the book → the books'],
        ['lo studente → gli studenti', 'the student → the students'],
        ['la casa → le case', 'the house → the houses'],
      ]),
    ], question('Which is the plural of lo studente?', ['i studenti', 'gli studenti', 'le studenti'], 1,
    'Lo pairs with the masculine plural gli.'),
    'Say or write the singular and plural of three nouns with their articles.'),
    lesson('essere-avere', 'Essere and avere', 'Use “to be” for a description and “to have” for possession and age.', [
      section('Use essere for identity and descriptions', 'Essere has irregular present forms: sono, sei, è, siamo, siete, and sono. The same form sono can mean “I am” or “they are,” depending on context.', [
        ['Sono di Torino.', 'I’m from Turin.'],
        ['Lei è pronta.', 'She’s ready.'],
        ['Siamo a casa.', 'We’re at home.'],
      ]),
      section('Use avere for age and things you have', 'The present forms of avere are ho, hai, ha, abbiamo, avete, and hanno. Italian expresses age with avere rather than essere.', [
        ['Ho un biglietto.', 'I have a ticket.'],
        ['Ho vent’anni.', 'I’m twenty years old.'],
        ['Abbiamo due biciclette.', 'We have two bicycles.'],
      ]),
    ], question('How do you say “I’m twenty years old”?', ['Sono vent’anni.', 'Ha vent’anni.', 'Ho vent’anni.'], 2,
    'Use the io form ho with the number of years.'),
    'Say where you are, one thing you have, and how old you are.'),
    lesson('regular-present', 'Regular present-tense verbs', 'Recognize the regular patterns of parlare, prendere, and dormire.', [
      section('Start with the -are pattern', 'Remove -are from parlare to find parl-. The endings are -o, -i, -a, -iamo, -ate, -ano. Italian routinely leaves out subject pronouns when the subject is clear.', [
        ['Parlo italiano.', 'I speak Italian.'],
        ['Parli piano.', 'You speak softly.'],
        ['Parliamo insieme.', 'We speak together.'],
      ]),
      section('Compare forms across verb groups', 'Prendere is a regular -ere verb and dormire is one type of -ire verb. The io forms prendo and dormo both end in -o. Some -ire verbs add -isc- in several forms, so look up unfamiliar ones.', [
        ['Prendo il treno.', 'I take the train.'],
        ['Dormiamo a casa.', 'We sleep at home.'],
      ]),
    ], question('Which means “we speak Italian”?', ['Parliamo italiano.', 'Parlate italiano.', 'Parlano italiano.'], 0,
    'The noi ending in this pattern is -iamo.'),
    'Say what you speak, how you travel, and where you sleep using the three model verbs.'),
    lesson('there-is', 'C’è and ci sono', 'Say what is present and ask what is nearby.', [
      section('Match the number of things', 'Use c’è for one thing and ci sono for more than one. In this construction the form changes according to what follows it.', [
        ['C’è una farmacia qui vicino.', 'There’s a pharmacy nearby.'],
        ['Ci sono due sedie libere.', 'There are two free chairs.'],
      ]),
      section('Ask and negate', 'In speech, a rising voice can turn these words into a question. Place non before c’è or ci sono to say something is absent.', [
        ['C’è un bagno?', 'Is there a restroom?'],
        ['Non ci sono posti liberi.', 'There are no free seats.'],
      ]),
    ], question('Complete “___ due biglietti.”', ['C’è', 'Ci sono', 'Sono c’è'], 1,
    'Due biglietti is plural, so use ci sono.'),
    'Name one thing that is in the room and two things that are absent.'),
    lesson('adjectives', 'Describe people and places', 'Make adjectives agree with the noun in gender and number.', [
      section('Follow the pattern of piccolo', 'Many adjectives in -o use -o, -a, -i, and -e for masculine singular, feminine singular, masculine plural, and feminine plural. Match the form to the noun.', [
        ['un tavolo piccolo', 'a small table'],
        ['una casa piccola', 'a small house'],
        ['due case piccole', 'two small houses'],
      ]),
      section('Recognize adjectives in -e', 'Many adjectives ending in -e use the same singular form for both genders and change to -i in the plural. Common descriptive adjectives can follow the noun in these examples.', [
        ['un libro interessante', 'an interesting book'],
        ['una storia interessante', 'an interesting story'],
        ['due storie interessanti', 'two interesting stories'],
      ]),
    ], question('Which means “two small houses”?', ['due case piccoli', 'due case piccola', 'due case piccole'], 2,
    'Case is feminine plural, so piccolo becomes piccole.'),
    'Describe a room or street. Include one singular noun and one plural noun.'),
    lesson('questions-negation', 'Ask a question and say no', 'Use everyday question words and put non before the verb.', [
      section('Begin with the information you need', 'Dove asks where, quando asks when, and come asks how. Dove often becomes dov’ before è.', [
        ['Dov’è la stazione?', 'Where is the station?'],
        ['Quando parte il treno?', 'When does the train leave?'],
        ['Come ti chiami?', 'What is your name?'],
      ]),
      section('Make a negative statement', 'Put non before the conjugated verb in a simple negative statement. Non lo so is a useful fixed answer when you don’t know.', [
        ['Non parlo italiano molto bene.', 'I don’t speak Italian very well.'],
        ['Mi dispiace, non lo so.', 'I’m sorry, I don’t know.'],
      ]),
    ], question('Which asks when the train leaves?', ['Quando parte il treno?', 'Dov’è il treno?', 'Come vai in stazione?'], 0,
    'Quando means when.'),
    'Ask about a place and a time. Answer one question with non lo so.'),
    lesson('modal-verbs', 'Say what you can or must do', 'Use potere, dovere, or volere followed by an infinitive.', [
      section('Conjugate the modal', 'Potere expresses ability or permission, dovere expresses necessity, and volere expresses a wish or intention. Conjugate the modal and leave the following verb in the infinitive.', [
        ['Posso entrare?', 'May I come in?'],
        ['Devo prendere il treno.', 'I have to take the train.'],
        ['Voglio imparare l’italiano.', 'I want to learn Italian.'],
      ]),
      section('Use a modal to make a request', 'Può is the form of potere used with formal Lei. Vorrei is a useful polite form of volere for making requests in shops or cafés.', [
        ['Può ripetere, per favore?', 'Could you repeat that, please?'],
        ['Vorrei pagare.', 'I’d like to pay.'],
      ]),
    ], question('How do you politely ask someone to repeat?', ['Devo ripetere.', 'Può ripetere, per favore?', 'Voglio pagare.'], 1,
    'Può followed by ripetere and per favore makes a polite request.'),
    'Practice saying what you need to do, then ask someone to speak again.'),
    lesson('passato-prossimo', 'Talk about a completed action', 'Form the passato prossimo with an auxiliary and a participle.', [
      section('Use avere in common patterns', 'A form of avere plus a past participle can describe a completed action. Many -are verbs have participles ending in -ato, but common verbs also have irregular participles.', [
        ['Ieri ho parlato con Sara.', 'I spoke with Sara yesterday.'],
        ['Abbiamo preso il treno.', 'We took the train.'],
      ]),
      section('Learn common verbs with essere', 'Andare is one verb that uses essere in the passato prossimo. With essere in this pattern, make the participle agree with the subject.', [
        ['Marco è andato a Roma.', 'Marco went to Rome.'],
        ['Sara è andata a Roma.', 'Sara went to Rome.'],
      ]),
    ], question('Which means “Sara went to Rome”?', ['Sara ha andato a Roma.', 'Sara è andato a Roma.', 'Sara è andata a Roma.'], 2,
    'Andare uses essere here, and andata agrees with Sara.'),
    'Say one thing you did and one place you went last weekend.'),
    lesson('at-a-cafe', 'Order at a café', 'Make a polite order, choose how to pay, and ask for the bill.', [
      section('Use vorrei to order', 'Start with buongiorno and follow vorrei with what you want. In Italy un caffè usually means an espresso. Use per favore or grazie to keep the exchange polite.', [
        ['Buongiorno. Vorrei un caffè, per favore.', 'Good morning. I’d like a coffee, please.'],
        ['Per me un cappuccino, grazie.', 'A cappuccino for me, thanks.'],
      ]),
      section('Ask about payment', 'Il conto means the bill. Posso pagare con la carta? asks whether you can pay by card. Al banco refers to the counter.', [
        ['Il conto, per favore.', 'The bill, please.'],
        ['Posso pagare con la carta?', 'Can I pay by card?'],
      ]),
    ], question('Which asks whether you can pay by card?', ['Posso pagare con la carta?', 'Vorrei un caffè.', 'Dov’è il banco?'], 0,
    'Pagare means to pay, and con la carta means by card.'),
    'Order two items aloud and ask how you can pay.'),
  ],
}
