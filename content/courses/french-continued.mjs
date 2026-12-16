import { lesson, section, question } from './lesson.mjs'

export const continued = [
  lesson('regular-er-verbs', 'Regular -er verbs', 'Use parler and aimer to learn a common present-tense pattern.', [
    section('Separate the stem and ending', 'Remove -er from parler to get parl-. Add -e, -es, -e, -ons, -ez, or -ent for je, tu, il/elle/on, nous, vous, or ils/elles respectively.', [
      ['Je parle français.', 'I speak French.'],
      ['Nous parlons ensemble.', 'We speak together.'],
      ['Vous parlez très vite.', 'You speak very quickly.'],
    ]),
    section('Listen for the forms that sound alike', 'The written endings of parle, parles and parlent are usually silent. In writing, keep the ending that matches the subject. Before a vowel sound, je becomes j’.', [
      ['Tu aimes ce livre.', 'You like this book.'],
      ['Elles aiment ce livre.', 'They like this book.'],
      ['J’aime les cafés calmes.', 'I like quiet cafés.'],
    ]),
  ], question('Which ending completes “Nous parl___ français”?', ['-ez', '-ons', '-ent'], 1, 'Nous takes -ons in this pattern.'),
  'Say what languages you and a friend speak. Use je once and nous once.'),
  lesson('adjectives', 'Describe people and things', 'Match an adjective to the noun and choose where it goes.', [
    section('Make the adjective agree', 'French adjectives normally agree in gender and number with the noun. A common pattern adds -e for feminine and -s for plural. Adjectives that already end in -e often keep the same singular form.', [
      ['un sac vert', 'a green bag'],
      ['une veste verte', 'a green jacket'],
      ['des portes rouges', 'red doors'],
    ]),
    section('Notice the adjective’s position', 'Many adjectives, including ordinary color adjectives, come after the noun. Some frequent adjectives, including petit and grand in common uses, go before it.', [
      ['une petite table', 'a small table'],
      ['une petite table ronde', 'a small round table'],
    ]),
  ], question('Which phrase means “a green jacket”?', ['une veste vert', 'un veste verte', 'une veste verte'], 2,
  'Veste is feminine, so use une and the adjective verte.'),
  'Describe two things near you using a color or a size.'),
  lesson('near-future', 'Make plans with aller', 'Talk about what you are going to do.', [
    section('Conjugate aller in the present', 'Learn vais, vas, va, allons, allez, and vont with their subjects. To talk about a plan, follow the conjugated form of aller with an infinitive.', [
      ['Je vais préparer le dîner.', 'I’m going to make dinner.'],
      ['Nous allons visiter Lyon.', 'We’re going to visit Lyon.'],
      ['Elles vont regarder un film.', 'They’re going to watch a film.'],
    ]),
    section('Ask about the plan', 'Keep the same verb order after est-ce que. If you negate a plan, put ne and pas around the conjugated form of aller.', [
      ['Est-ce que tu vas appeler Lina ?', 'Are you going to call Lina?'],
      ['Je ne vais pas sortir ce soir.', 'I’m not going out tonight.'],
    ]),
  ], question('Which means “We’re going to study tomorrow”?', ['Nous allons étudier demain.', 'Nous allons étudions demain.', 'Nous va étudier demain.'], 0,
  'Allons agrees with nous, and étudier stays in the infinitive.'),
  'Say what you are going to do tomorrow and what you are going to skip.'),
  lesson('passe-compose', 'The passé composé', 'Use a helping verb and participle to talk about a completed action.', [
    section('Start with avoir', 'Most verbs use a form of avoir plus a past participle. Regular -er verbs generally change -er to -é. Some frequent verbs have irregular participles, such as faire → fait.', [
      ['J’ai préparé le dîner.', 'I made dinner.'],
      ['Nous avons regardé un film.', 'We watched a film.'],
      ['Elle a fait un gâteau.', 'She made a cake.'],
    ]),
    section('Recognize a common verb with être', 'Aller uses être in the passé composé. Its participle agrees with the subject. In a negative sentence, ne and pas generally surround the auxiliary.', [
      ['Lina est allée à Lyon.', 'Lina went to Lyon.'],
      ['Je n’ai pas regardé le film.', 'I didn’t watch the film.'],
    ]),
  ], question('Which means “We watched a film”?', ['Nous sommes regardé un film.', 'Nous avons regardé un film.', 'Nous avons regarder un film.'], 1,
  'Regarder takes avoir, and its past participle is regardé.'),
  'Say one thing you watched, cooked, or did yesterday.'),
  lesson('at-a-cafe', 'Order at a café', 'Make a polite request and finish the conversation.', [
    section('Make a request', 'Je voudrais is a useful polite phrase for “I’d like.” Follow it with what you want, and add s’il vous plaît. You can specify sur place or à emporter when asked.', [
      ['Bonjour. Je voudrais un thé, s’il vous plaît.', 'Hello. I’d like a tea, please.'],
      ['Sur place ou à emporter ?', 'For here or to go?'],
      ['À emporter, merci.', 'To go, thank you.'],
    ]),
    section('Check the price or ask for the bill', 'Combien asks how much. At a table, you can ask for l’addition when you are ready to pay.', [
      ['Combien ça coûte ?', 'How much does it cost?'],
      ['L’addition, s’il vous plaît.', 'The bill, please.'],
    ]),
  ], question('How can you ask for the bill?', ['Sur place, merci.', 'Je voudrais un thé.', 'L’addition, s’il vous plaît.'], 2,
  'L’addition is the bill in this setting.'),
  'Order two things aloud, say whether they are for here, and ask for the bill.'),
]
