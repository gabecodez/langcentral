import { lesson, section, question } from './lesson.mjs'

export const continued = [
  lesson('dative', 'The dative case', 'Use the dative after mit and recognize some common dative verbs.', [
    section('Learn the form after mit', 'Mit means “with” and takes the dative. In the singular, der and das become dem, while die becomes der. Many plural nouns also add -n in the dative if they do not already end in -n or -s.', [
      ['mit dem Bus', 'by bus'],
      ['mit der Bahn', 'by train'],
      ['mit den Kindern', 'with the children'],
    ]),
    section('Pay attention to the verb', 'Some verbs, including helfen and danken, take a dative object where English might lead you to expect a direct object. Compare helfen with sehen, which normally takes an accusative object.', [
      ['Ich helfe dem Mann.', 'I help the man.'],
      ['Ich sehe den Mann.', 'I see the man.'],
    ]),
  ], question('Complete “Wir fahren mit ___ Bus.”', ['den', 'dem', 'der'], 1, 'Mit takes the dative. Der Bus becomes dem Bus.'),
  'Say how you get around using mit. Then substitute a person or a group to practice a different article.'),
  lesson('modal-verbs', 'Modal verbs', 'Say what you can, must, or want to do.', [
    section('Conjugate the modal verb', 'Können expresses ability or possibility, müssen expresses necessity, and wollen expresses wanting or intending. The modal is the conjugated verb in a sentence such as Ich kann schwimmen.', [
      ['Ich kann schwimmen.', 'I can swim.'],
      ['Du musst heute arbeiten.', 'You have to work today.'],
      ['Wir wollen Deutsch lernen.', 'We want to learn German.'],
    ]),
    section('Keep the other verb in the infinitive', 'In a simple main clause, the infinitive normally comes at the end. In a question, the modal can move to the front. Use nicht müssen for “not have to.”', [
      ['Kannst du morgen kommen?', 'Can you come tomorrow?'],
      ['Du musst nicht warten.', 'You don’t have to wait.'],
    ]),
  ], question('Which means “We can come tomorrow”?', ['Wir kommen morgen können.', 'Wir können morgen kommst.', 'Wir können morgen kommen.'], 2,
  'Können agrees with wir. Kommen stays in the infinitive at the end.'),
  'Make one sentence about a skill and another about an obligation today.'),
  lesson('perfect-tense', 'Talking about the past', 'Build the conversational past with haben or sein and a participle.', [
    section('Put the auxiliary and participle together', 'The Perfekt often describes past events in conversation. Conjugate haben or sein and place the participle at the end of a simple main clause. Many regular participles have ge- and -t, but there are exceptions.', [
      ['Ich habe gestern gekocht.', 'I cooked yesterday.'],
      ['Wir haben ein Buch gelesen.', 'We read a book.'],
    ]),
    section('Learn the auxiliary with each verb', 'Most verbs use haben. Many intransitive verbs expressing a change of place or state use sein, including gehen and aufstehen. A separable prefix comes before ge- when ge- is added.', [
      ['Ich bin nach Hause gegangen.', 'I went home.'],
      ['Sie ist früh aufgestanden.', 'She got up early.'],
    ]),
  ], question('Which means “I went home”?', ['Ich bin nach Hause gegangen.', 'Ich habe nach Hause gegangen.', 'Ich bin nach Hause gehen.'], 0,
  'Gehen uses sein in the Perfekt, and the participle is gegangen.'),
  'Say one thing you did and one place you went yesterday.'),
  lesson('because-clauses', 'Give a reason with weil', 'Link an idea to its reason and move the conjugated verb.', [
    section('Give the reason after the main clause', 'Weil means “because.” In standard written German, the conjugated verb goes to the end of the weil clause. Use a comma between the two clauses.', [
      ['Ich bleibe zu Hause, weil ich krank bin.', 'I’m staying home because I’m ill.'],
      ['Wir gehen zu Fuß, weil der Bus nicht kommt.', 'We’re walking because the bus isn’t coming.'],
    ]),
    section('Start with the reason', 'You can put the weil clause first. It then occupies the first position of the sentence, so the main-clause verb comes immediately after the comma.', [
      ['Weil ich krank bin, bleibe ich zu Hause.', 'Because I’m ill, I’m staying home.'],
      ['Weil es regnet, nehme ich den Bus.', 'Because it’s raining, I’m taking the bus.'],
    ]),
  ], question('Complete “Ich lerne Deutsch, weil ___.”',
    ['ich möchte in Berlin arbeiten', 'ich in Berlin arbeiten möchte', 'möchte ich in Berlin arbeiten'], 1,
    'The conjugated modal möchte finishes the weil clause.'),
  'Say why you are learning German. Try beginning the same sentence with the reason.'),
]
