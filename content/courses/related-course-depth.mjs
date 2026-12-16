import { foundation as a, reading as r } from './course-builder.mjs'

const zurich = ['voCHabular Zürich German materials', 'https://vochabular.ch/']
const linku = ['lipu Linku dictionary and audio', 'https://linku.la/']
const latinSyntax = ['Dickinson College Commentaries on Latin syntax', 'https://dcc.dickinson.edu/grammar/latin/important-rules-syntax']

export const swissGermanDepth = {
  A1: [
    a('ask-with-ha-and-haesch', 'Ask whether someone has time', 'Pair ich ha with du häsch and recognize an omitted subject.',
      'Ich ha means “I have,” and du häsch means “you have” in this Zürich model. In Häsch Ziit?, the familiar subject is understood. Kei means “no” before a noun in expressions such as kei Ziit.',
      [['Ich ha Ziit.', 'I have time.'], ['Häsch Ziit?', 'Do you have time?'], ['Ich ha kei Ziit.', 'I don’t have time.']],
      ['Which line asks if the listener has time?', ['Ich ha Ziit.', 'Häsch Ziit?', 'Ich ha kei Ziit.'], 1, 'Häsch addresses the familiar listener.'],
      'Ask a partner about their time and give one positive and one negative answer.', [zurich]),
  ],
  A2: [
    r('confirm-swiss-german-time', 'Confirm a half-hour meeting time', 'Read halbi nüni and copy the correct time into a reply.',
      [['Mir träffed eus um halbi nüni vor em Baanhof. Wenn das z’früeh isch, chume-n-i um nüni.', 'We’ll meet at half past eight in front of the station. If that is too early, I’ll come at nine.']],
      'Halbi nüni names the halfway point toward nine, which is 8:30. Um nüni is the fallback at nine exactly.',
      ['When is the first proposed meeting?', ['8:30', '9:00', '9:30'], 0, 'Halbi nüni is half an hour before nine.'],
      'Write a brief confirmation using digits and then words for the agreed time.'),
  ],
  B1: [
    r('follow-going-to-do-something', 'Understand a doubled motion verb', 'Read gang go and chunsch cho with an activity.',
      [['Ich gang go poschte. Chunsch nachhär cho ässe? Ich ha nach dem Poschte Ziit zum Choche.', 'I’m going shopping. Are you coming to eat afterward? I have time to cook after shopping.']],
      'In gang go poschte, go introduces the activity attached to gaa. In chunsch cho ässe, cho similarly introduces what the visitor comes to do. These links occur in Swiss German motion constructions.',
      ['What is the speaker asking the other person to come and do?', ['Shop', 'Eat', 'Cook'], 1, 'Cho ässe states the invited activity.'],
      'Write a two-part invitation with one errand you will do first and one activity someone can come and share.', [zurich]),
  ],
  B2: [
    r('negotiate-a-polite-request', 'Make a request at a service desk', 'Distinguish a polite request from a condition that limits it.',
      [['Chönd Si mer bitte säge, öb ich de Ruum no bruuche cha? Ich würd ihn gern bis am füüfi bhalte, falls d’nächsti Gruppe nöd früener chunnt.', 'Could you tell me whether I can still use the room? I’d like to keep it until five if the next group doesn’t arrive earlier.']],
      'Chönd Si mer bitte is polite address. Falls gives the limit on the request. The speaker wants to keep the room and has not been granted it yet.',
      ['Under what condition does the speaker want to keep the room?', ['The next group does not arrive earlier.', 'They can leave at four.', 'The request is already approved.'], 0, 'The falls clause states the condition.'],
      'Rewrite the request for a familiar colleague, then for a public service desk. Keep the same time and condition.'),
  ],
  C1: [
    r('interpret-doch-in-a-reply', 'Interpret doch in a reply', 'Work out the assumption a speaker is bringing back into the conversation.',
      [['Mir chönd nöd i de Saal. — De Huuswart hät doch gseit, dass mer de Schlüssele dörfed hole. Ich frag lieber nomal, ob das no gilt.', 'We can’t get into the hall. — But the caretaker did say we could collect the keys. I’d better ask again whether that still applies.']],
      'Doch recalls a permission the other person may have forgotten or questioned. Lieber nomal points to checking its present status. Report past permission and current confirmation separately.',
      ['What is the speaker going to verify?', ['Whether the prior permission still applies', 'Whether the hall exists', 'Whether the caretaker ever spoke'], 0, 'Ob das no gilt explicitly asks about the permission’s continuing validity.'],
      'Write a paraphrase for a colleague who missed the earlier conversation. Keep the remembered permission and the plan to check it.'),
  ],
  C2: [
    r('adapt-two-swiss-announcements', 'Adapt two Swiss announcements for new readers', 'Preserve a practical restriction and move from a chat to Swiss Standard German.',
      [['Mir möchted d’Tür spöter zue mache, demit d’Lüüt nach de Arbet no chönd ine. Wenn s’Team z’chli isch, gaht das nume am Mäntig.', 'We want to close the door later so people can still come after work. If the team is too small, that only works on Mondays.'], ['Für alli, wo de Ruum nöd känned, sötted mir dä eigentli Iigang aagee. D’Stund, woni im Chat gnennt ha, isch no nöd bestätigt.', 'For everyone unfamiliar with the room, we should identify the actual entrance. The time I named in chat has not been confirmed yet.']],
      'The first account distinguishes the purpose of later opening from the staffing limit. The second adds information new visitors need and flags an unconfirmed time. Preserve the distinction between an aim, a condition, and an actual decision.',
      ['Which detail can be stated as a firm schedule?', ['The chat time', 'Every evening will have late access.', 'The accounts establish no confirmed time yet.'], 2, 'The first message is conditional and the second explicitly withholds confirmation.'],
      'Write a factual Swiss Standard German notice and a private Zürich German recap. Give an action visitors can take without treating a tentative time as confirmed.'),
  ],
}

export const tokiPonaDepth = {
  A1: [
    a('speak-with-short-syllables', 'Read short Toki Pona syllables', 'Recognize a few basic syllable shapes and initial stress.',
      'Toki Pona syllables generally consist of a vowel with an optional opening consonant and optional final n. A word’s first syllable normally carries stress. Read pona as po-na, with both vowels audible.',
      [['toki', 'speech or speaking, to-ki'], ['pona', 'good or improvement, po-na'], ['jan', 'person, one syllable'], ['olin', 'love, o-lin']],
      ['How many syllables are in olin?', ['One', 'Two', 'Three'], 1, 'O-lin has two syllables and begins with a vowel.'],
      'Say the examples slowly. Look up two words in Linku and compare your reading with the available audio.', [linku]),
  ],
  A2: [
    r('address-someone-with-o', 'Address someone and make a request', 'Place o after a name or at the beginning of a request.',
      [['jan Tana o, o kute e ni. o pana e lipu tawa mi.', 'Tana, please listen to this. Please give me the paper.']],
      'O after jan Tana addresses the named person. O before a predicate marks a request, instruction, or wish. E keeps identifying what the action affects.',
      ['Which phrase requests that the paper be given?', ['jan Tana o', 'o pana e lipu tawa mi', 'lipu tawa mi'], 1, 'O pana gives the request and e lipu identifies the object.'],
      'Address a person, give one request, and then ask for two different objects using the same frame.'),
  ],
  B1: [
    r('connect-la-and-tan', 'Connect context and cause', 'Use la to set the scene and tan to explain an action.',
      [['tenpo pini la mi wile tawa tomo sona. mi ken ala tawa tan ni: telo sewi li kama mute. tenpo ante la mi tawa.', 'Earlier I wanted to go to the library. I couldn’t go because it was raining hard. I went at another time.']],
      'The first la phrase places the plan earlier. Tan ni points to the reason supplied in the next clause. The last la phrase signals a change of time.',
      ['Why was the first plan interrupted?', ['Heavy rain', 'The speaker lost a book.', 'The library moved.'], 0, 'Telo sewi li kama mute supplies the cause in context.'],
      'Tell a brief story about a changed plan using a time frame, an explicit cause, and a new outcome.'),
  ],
  B2: [
    r('control-modifier-grouping-with-pi', 'Control modifier grouping with pi', 'Keep the number of things distinct from the degree of an attribute.',
      [['mi jo e kili loje mute. kili ante li kili pi loje mute. ona li wan.', 'I have many red fruits. Another fruit is very red. There is one of that other kind.']],
      'In kili loje mute, mute applies to the whole phrase red fruit and suggests quantity here. In kili pi loje mute, pi groups loje mute together as an intensified color. Ona li wan confirms the number in context.',
      ['Which phrase most directly describes the very red fruit?', ['kili loje mute', 'kili pi loje mute', 'kili mute'], 1, 'Pi groups the color and its modifier.'],
      'Describe many small houses and one very small house. Read both descriptions to a partner and check how they determine the number.'),
  ],
  C1: [
    r('interpret-tawa-in-context', 'Interpret tawa in context', 'Distinguish physical direction from a person’s point of view.',
      [['jan li tawa mi. ona li toki e ni: tawa mi la nasin ni li pona. taso mi wile sona e pilin sina.', 'Someone moves toward me. They say: “In my view this method is good. But I want to know how you feel.”']],
      'In the opening sentence tawa is movement directed toward mi. Inside the quotation, tawa mi la places an opinion within the quoted speaker’s frame. Track which person mi refers to after the speech begins.',
      ['Whose point of view frames nasin ni li pona?', ['The quoted speaker’s', 'The person addressed by sina', 'Nobody’s in particular'], 0, 'Tawa mi la belongs to the person speaking in the quote.'],
      'Write two brief sentences with tawa that keep physical movement and opinion unmistakable. Then retell both in reported form.'),
  ],
  C2: [
    r('mediate-the-meanings-of-free-access', 'Mediate two meanings of free access', 'Use separate clauses and concrete criteria to avoid ambiguity in a short public notice.',
      [['jan wan li toki e ni: jan li ken kama lon tomo. ona li wile ala pana e mani. ni la mi toki e ni: tomo li pona tawa jan mute.', 'One person says people can come to the room without paying. That is why they say the room serves many people.'], ['jan ante li toki e ni: mi wile pana ala e mani. taso mi ken kama lon tenpo lili taso. mi wile sona e tenpo open.', 'Another person says they do not want to pay, but can only come at certain times and need to know when the room is open.']],
      'Both accounts touch the cost of entering, while the second adds a separate time constraint. Use one clause for cost and another for hours. A broad label may be easy to remember, but the concrete clauses are easier to act on.',
      ['What two things belong in a usable notice?', ['Only the fact that people may enter', 'The absence of a fee and the hours people can come', 'An unsupported promise that it is open every day'], 1, 'Both cost and timing affect whether a reader can use the place.'],
      'Write a short Toki Pona notice with a clear fee statement and a separate opening-time statement. Then write an explanation for a learner who reads free as freedom of entry only.'),
  ],
}

export const latinDepth = {
  A1: [
    a('read-four-principal-parts', 'Read a verb’s principal parts', 'Find the dictionary forms that help build present and perfect stems.',
      'A dictionary often lists first-person present, present infinitive, first-person perfect, and a fourth form such as the supine. Learn the perfect separately. Its stem is not always the present stem with the same ending.',
      [['amō, amāre, amāvī, amātum', 'I love, to love, I loved, the listed supine'], ['legō, legere, lēgī, lēctum', 'I read, to read, I read or have read, the listed supine'], ['dō, dare, dedī, datum', 'I give, to give, I gave, the listed supine']],
      ['Which principal part supplies the form “I gave”?', ['dō', 'dare', 'dedī'], 2, 'Dedī is the first-person perfect.'],
      'Look up one other verb. Identify the infinitive and the first-person perfect before using the trainer.', [['Dickinson College Latin verb forms', 'https://dcc.dickinson.edu/grammar/latin/noun-and-adjective-forms-verb']]),
  ],
  A2: [
    r('describe-background-with-the-imperfect', 'Describe background with the imperfect', 'Read an action already in progress beside a completed event.',
      [['In hortō ambulābam, cum amīcus vēnit. Is epistulam portābat. Epistulam lēgī.', 'I was walking in the garden when a friend arrived. He was carrying a letter. I read the letter.']],
      'Ambulābam and portābat give ongoing background. Vēnit and lēgī give events that advance this particular story. A translation can make the distinction clear with “was walking” and “arrived.”',
      ['Which verb describes what the narrator was doing first?', ['vēnit', 'lēgī', 'ambulābam'], 2, 'Ambulābam sets the initial scene in the imperfect.'],
      'Write two short clauses with one action in progress and one completed event. Try the imperfect forms in the trainer.', [latinSyntax]),
  ],
  B1: [
    r('parse-an-ablative-absolute', 'Parse an ablative absolute', 'Find the ablative noun and participle that set the scene.',
      [['Portīs apertīs, cīvēs in forum vēnērunt. Nūntiō acceptō, magister discipulōs convocāvit.', 'When the gates were opened, the citizens came to the forum. After receiving the message, the teacher summoned the pupils.']],
      'Portīs apertīs and nūntiō acceptō each pair an ablative noun with an agreeing participle. The constructions set circumstances for the verbs. Translate with a time or cause phrase as context warrants.',
      ['Which words form the first ablative absolute?', ['cīvēs in forum', 'portīs apertīs', 'forum vēnērunt'], 1, 'The gates and the participle agree in the ablative plural.'],
      'Translate the passages in two ways, with a subordinate clause and a phrase. Note any change in the implied causal link.', [latinSyntax]),
  ],
  B2: [
    r('read-the-time-of-an-infinitive', 'Read relative time in indirect speech', 'Use the infinitive to distinguish earlier, simultaneous, and later events.',
      [['Dīcit puellam venīre. Dīcit puellam vēnisse. Dīcit puellam ventūram esse.', 'She says the girl is coming. She says the girl has come. She says the girl will come.']],
      'Puellam is the accusative subject in each indirect statement. Venīre is simultaneous relative to dīcit. Vēnisse gives earlier time, and ventūram esse gives later time.',
      ['Which form makes the coming earlier than the report?', ['venīre', 'vēnisse', 'ventūram esse'], 1, 'Vēnisse is the perfect infinitive.'],
      'Change the reporting verb to dīxit. Translate all three sentences again, preserving each relative time.', [['Dickinson College on substantive and infinitive clauses', 'https://dcc.dickinson.edu/grammar/latin/substantive-clauses']]),
  ],
  C1: [
    r('read-an-invitation-in-the-vulgate', 'Read an invitation in the Vulgate', 'Identify imperative, address, and promise in a short Ecclesiastical reading.',
      [['Venite ad me, omnes qui laboratis et onerati estis, et ego reficiam vos.', 'Come to me, all of you who labor and are burdened, and I will refresh you.']],
      'In Matthew 11:28, venite invites a plural audience to act. The relative clause specifies the audience and reficiam voices a promise. Keep the person speaking visible in a translation so the promise remains attributable.',
      ['Which verb expresses the promise?', ['venite', 'laboratis', 'reficiam'], 2, 'Reficiam is the first-person future.'],
      'Read the line in the Italianate Ecclesiastical convention. Write one translation for reading aloud and one close rendering that marks the imperative and future.', [['Vatican Nova Vulgata', 'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_index_lt.html']]),
  ],
  C2: [
    r('interpret-basilica-in-two-registers', 'Interpret basilica across two registers', 'Use genre and action to disambiguate a building’s role.',
      [['Si pluet, conventus in basilica habebitur. Magistratus ibi verba faciet, deinde cives sententias suas dicent.', 'If it rains, the assembly will take place in the basilica. The magistrate will speak there, and then citizens will give their views.'], ['Fratres ad basilicam conveniant, ut vespere una orent. Ibi post preces hospites accipientur.', 'Let the brothers gather at the basilica so that they may pray together in the evening. The visitors will be received there after prayers.']],
      'The constructed civic passage presents a public hall used by a magistrate and citizens. The ecclesiastical model uses the building as a place for prayer and reception. Conveniant is an exhortation, whereas habebitur is a future assertion under an explicit condition.',
      ['Which rendering preserves the distinction?', ['The first concerns a civic assembly, and the second calls a group to prayer.', 'Both are fixed announcements of church services.', 'Each requires a civic election.'], 0, 'The actions and speakers establish the functions of the building in each account.'],
      'Translate each example for a public history exhibit. Decide whether to retain basilica as a term or gloss the function, and explain how your choice preserves the distinction in genre.', [latinSyntax]),
  ],
}
