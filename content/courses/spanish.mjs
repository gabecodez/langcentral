import { lesson, section, question } from './lesson.mjs'

export const spanish = {
  id: 'spanish', name: 'Spanish', native: 'Español', language: 'es', flag: 'es',
  summary: 'Introduce yourself, build everyday sentences, and practice making plans and finding your way.',
  units: [
    ['Meet someone and build a sentence', 'introductions'],
    ['Describe places and preferences', 'ser-estar'],
    ['Make a plan and get around', 'stem-changes'],
  ],
  references: [
    ['Beginning Spanish · Empecemos por aquí', 'https://pdxscholar.library.pdx.edu/pdxopen/41/'],
    ['Verb patterns · Manual de gramática', 'https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Grammar_and_Linguistics_Bookshelf/Manual_de_gramatica_basica_y_avanzada_del_espanol_%28Thomas_and_McAlister%29/02%3A_La_oracion_simple/02.2%3A_La_estructura_de_la_oracion_simple%3A_La_tipologia_verbal'],
  ],
  lessons: [
    lesson('introductions', 'Greetings and introductions', 'Say hello, give your name, and ask where someone is from.', [
      section('Open and close a conversation', 'Hola is widely useful. Buenos días is a morning greeting. Hasta luego is a common way to say “see you later.”', [
        ['¡Hola! Buenos días.', 'Hello! Good morning.'],
        ['Hasta luego. ¡Gracias!', 'See you later. Thank you!'],
      ]),
      section('Give a name and a place', 'Me llamo introduces your name. Soy de introduces where you are from. Spanish questions use an opening ¿ and a closing ?.', [
        ['Me llamo Inés. Soy de Lima.', 'My name is Inés. I’m from Lima.'],
        ['¿Cómo te llamas? ¿De dónde eres?', 'What is your name? Where are you from?'],
      ]),
    ], question('Which gives your name?', ['Soy de Lima.', 'Me llamo Inés.', 'Hasta luego.'], 1, 'Me llamo means “my name is” in an introduction.'),
    'Greet someone, give your name, and tell them where you are from.'),
    lesson('articles', 'Nouns and their articles', 'Choose el, la, un, or una, and learn the plural as a pair.', [
      section('Learn the article with the noun', 'The definite articles el and la usually mark masculine and feminine singular nouns. Un and una are the corresponding indefinite articles. Learners often use the ending as a clue, but it can mislead.', [
        ['el libro / un libro', 'the book / a book'],
        ['la mesa / una mesa', 'the table / a table'],
        ['el problema', 'the problem'],
      ]),
      section('Make the noun phrase plural', 'Many words ending in a vowel add -s, and many ending in a consonant add -es. Make the article plural too: los/las or unos/unas.', [
        ['el libro → los libros', 'the book → the books'],
        ['la ciudad → las ciudades', 'the city → the cities'],
      ]),
    ], question('Which means “the cities”?', ['las ciudades', 'la ciudades', 'los ciudades'], 0,
    'Ciudad is feminine. Its plural is ciudades and the matching definite article is las.'),
    'Pick two objects, say their articles and nouns, then make both phrases plural.'),
    lesson('regular-present', 'The regular present tense', 'Build present forms from the stems of -ar, -er, and -ir verbs.', [
      section('Start with hablar', 'Remove -ar to get habl-. For yo, tú, and él/ella/usted, add -o, -as, and -a. Spanish often omits the subject pronoun when the subject is clear.', [
        ['Hablo español.', 'I speak Spanish.'],
        ['¿Hablas francés?', 'Do you speak French?'],
        ['Elena habla despacio.', 'Elena speaks slowly.'],
      ]),
      section('Compare three endings with nosotros', 'Regular -ar, -er, and -ir verbs use -amos, -emos, and -imos with nosotros/nosotras. The endings also help you identify the subject in short phrases.', [
        ['Hablamos español.', 'We speak Spanish.'],
        ['Comemos juntos.', 'We eat together.'],
        ['Vivimos cerca.', 'We live nearby.'],
      ]),
    ], question('Which means “we live nearby”?', ['Vives cerca.', 'Vivemos cerca.', 'Vivimos cerca.'], 2,
    'Vivir is an -ir verb. The nosotros ending is -imos.'),
    'Use hablar, comer, and vivir to say three short things about yourself or a group.'),
    lesson('ser-estar', 'Ser and estar', 'Use two verbs for identity, origin, location, and states.', [
      section('Use ser for identity and origin', 'Use ser to identify someone, name their origin, or say what something is. Learn forms such as soy, eres, es, somos, and son in complete phrases.', [
        ['Soy estudiante.', 'I’m a student.'],
        ['Somos de Quito.', 'We’re from Quito.'],
        ['Es una bicicleta.', 'It’s a bicycle.'],
      ]),
      section('Use estar for locations and states', 'Estar commonly tells where a person or object is, or how someone feels. Both ser and estar can describe things that last, so build your choice around the kind of information you give.', [
        ['El libro está en la mesa.', 'The book is on the table.'],
        ['Estamos cansados.', 'We’re tired.'],
      ]),
    ], question('Complete “El libro ___ en la mesa.”', ['es', 'está', 'hay'], 1,
    'Estar locates the book you have already identified.'),
    'Say where you are from, where you are now, and how you feel.'),
    lesson('hay-and-location', 'Say what is there', 'Use hay to introduce something and estar to locate something specific.', [
      section('Use hay for existence', 'Hay can mean “there is” or “there are.” Its form stays the same whether you introduce one thing or several. Negate it with no hay.', [
        ['Hay una farmacia cerca.', 'There is a pharmacy nearby.'],
        ['Hay dos sillas libres.', 'There are two free chairs.'],
        ['No hay agua.', 'There isn’t any water.'],
      ]),
      section('Locate something known', 'When you refer to a specific pharmacy or group of chairs, use estar to say where it is. Make estar agree with the subject.', [
        ['La farmacia está junto al banco.', 'The pharmacy is next to the bank.'],
        ['Las sillas están frente a la puerta.', 'The chairs are opposite the door.'],
      ]),
    ], question('How do you say “There are three cafés here”?', ['Hay tres cafés aquí.', 'Son tres cafés aquí.', 'Está tres cafés aquí.'], 0,
    'Hay introduces the presence of the cafés. It stays singular in form.'),
    'Describe what is near you with hay. Then locate one specific item with estar.'),
    lesson('gustar', 'Talk about what you like', 'Choose gusta or gustan based on what you like.', [
      section('Let the thing liked control the verb', 'Me gusta works with a singular noun or an infinitive. Use me gustan with a plural noun. Add the article to ordinary noun phrases in these examples.', [
        ['Me gusta el té.', 'I like tea.'],
        ['Me gusta cocinar.', 'I like cooking.'],
        ['Me gustan las películas.', 'I like films.'],
      ]),
      section('Change who likes it', 'Use te for the person you address informally and nos for “we.” Put no before the pronoun to make the sentence negative.', [
        ['¿Te gusta caminar?', 'Do you like walking?'],
        ['No nos gustan las películas largas.', 'We don’t like long films.'],
      ]),
    ], question('Complete “Me ___ los libros.”', ['gusto', 'gusta', 'gustan'], 2,
    'Los libros is plural, so use gustan. Me identifies the person who likes them.'),
    'Say one activity and one plural thing you like. Then ask someone about an activity.'),
    lesson('questions-negation', 'Ask and answer questions', 'Ask for information and put no in the right place.', [
      section('Choose a question word', 'Use dónde for where, cuándo for when, and qué for what. These words take an accent when used to ask a question.', [
        ['¿Dónde vives?', 'Where do you live?'],
        ['¿Cuándo abre el museo?', 'When does the museum open?'],
        ['¿Qué comes?', 'What are you eating?'],
      ]),
      section('Form a negative answer', 'Put no before the conjugated verb in a simple negative sentence. A separate No at the start can answer the yes/no question.', [
        ['¿Trabajas hoy?', 'Are you working today?'],
        ['No, no trabajo hoy.', 'No, I’m not working today.'],
      ]),
    ], question('Which asks when the museum opens?', ['¿Dónde abre el museo?', '¿Cuándo abre el museo?', '¿Qué abre el museo?'], 1,
    'Cuándo asks when. Dónde asks where.'),
    'Ask a yes/no question and an information question, then answer both.'),
    lesson('stem-changes', 'Present-tense stem changes', 'Recognize the patterns in querer, poder, and pedir.', [
      section('Keep the regular ending', 'Some common verbs change a stem vowel in stressed forms. Querer changes e to ie in quiero, and poder changes o to ue in puedo. Their endings still follow the -er pattern.', [
        ['Quiero un café.', 'I want a coffee.'],
        ['¿Puedes venir?', 'Can you come?'],
        ['Ella pide la cuenta.', 'She asks for the bill.'],
      ]),
      section('Hear where the stress goes', 'The nosotros forms of these verbs usually retain the original stem vowel in the present indicative. Compare quiero with queremos, puedo with podemos, and pido with pedimos.', [
        ['Quiero ir. Queremos ir.', 'I want to go. We want to go.'],
        ['¿Puedes ir? ¿Podemos ir?', 'Can you go? Can we go?'],
      ]),
    ], question('Which completes “Nosotros ___ venir”?', ['podemos', 'puedemos', 'pueden'], 0,
    'Podemos has the unchanged o with nosotros.'),
    'Say what you want to do and what you and a friend can do.'),
    lesson('near-future', 'Talk about plans', 'Use ir a and an infinitive to say what you are going to do.', [
      section('Conjugate ir', 'Ir is irregular: voy, vas, va, vamos, and van are common present forms. Add a and an infinitive to talk about a plan.', [
        ['Voy a estudiar esta noche.', 'I’m going to study tonight.'],
        ['Vamos a visitar el museo.', 'We’re going to visit the museum.'],
        ['¿Qué vas a hacer mañana?', 'What are you going to do tomorrow?'],
      ]),
      section('Distinguish a plan from a destination', 'Ir a also describes going to a place. An infinitive after a names the planned action. A place after a names the destination.', [
        ['Vamos al museo.', 'We’re going to the museum.'],
        ['Vamos a ver una exposición.', 'We’re going to see an exhibition.'],
      ]),
    ], question('Which means “They are going to eat”?', ['Van comer.', 'Van a comen.', 'Van a comer.'], 2,
    'Use a plus the infinitive comer after van.'),
    'Say one place you plan to go and one thing you plan to do there.'),
    lesson('directions', 'Ask for directions', 'Find a place, then follow short directions in a formal exchange.', [
      section('Ask where a place is', 'Use ¿Dónde está…? when asking about a specific place. Use ¿Hay… cerca? when you need to find any nearby example of that place.', [
        ['Perdone, ¿dónde está la estación?', 'Excuse me, where is the station?'],
        ['¿Hay una farmacia cerca?', 'Is there a pharmacy nearby?'],
      ]),
      section('Listen for the turn and the landmark', 'Siga and gire are polite singular command forms addressed to usted. Derecha is right, izquierda is left, and todo recto means straight ahead.', [
        ['Siga todo recto y gire a la derecha.', 'Go straight ahead and turn right.'],
        ['La estación está frente al parque.', 'The station is opposite the park.'],
      ]),
    ], question('What does “Gire a la izquierda” tell you to do?', ['Go straight ahead.', 'Turn left.', 'Turn right.'], 1,
    'A la izquierda means to the left.'),
    'Play both sides of an exchange asking for the station. Give one turn and one landmark.'),
  ],
}
