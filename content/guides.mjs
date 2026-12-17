import { courses } from './courses.mjs'
import { verbCourses } from './verb-courses.mjs'
import { completeStudyGuides } from './guides-workbook.mjs'
import { practiceGuides } from './guides-practice.mjs'

import { dictionaryGuides } from './guides-dictionary.mjs'

import { regionalGuides } from './guides-regional.mjs'

const authoredGuides = [
  ...regionalGuides,
  ...dictionaryGuides,
  ...practiceGuides,
  {
    id: 'recall-before-you-reread', minutes: 4,
    title: 'Recall before you reread',
    summary: 'Turn a familiar-looking page into a check of what you can actually produce.',
    sections: [
      ['Close the page', 'After a lesson, say or write three examples from memory. If you just practiced French articles, try a book, a table, and some books. Give yourself a moment to find each answer before looking it up.'],
      ['Use mistakes to choose what to review', 'Open the lesson and compare your examples. Circle the part you missed, then make a fresh sentence with that same pattern. If you wrote la table for “a table,” practice une table in a full phrase.'],
      ['Try again later', 'Repeat the short check the next day. Keep one example that felt easy as a warm-up, and spend the rest of the session on patterns you still miss.'],
    ],
    course: 'french', lesson: 'articles',
  },
  {
    id: 'learn-nouns-in-pairs', minutes: 3,
    title: 'Learn the article with the noun',
    summary: 'Build vocabulary cards that also help you assemble a sentence.',
    sections: [
      ['Record a complete phrase', 'Write das Buch rather than Buch on the German side of a flashcard. Add die Bücher on the same card if you want to learn the plural. Practice both directions so you can recognize and produce the phrase.'],
      ['Keep the examples small', 'Put the new noun into a simple sentence such as Ich lese das Buch. Swap it for another word you know. You can reuse nearly the same sentence when you practice a new article.'],
      ['Check one detail at a time', 'Make one pass for meaning and another for articles or plurals. Treat the article as part of what you are trying to recall, even when you could make yourself understood without it.'],
    ],
    course: 'german', lesson: 'noun-gender',
  },
  {
    id: 'one-pattern-five-sentences', minutes: 4,
    title: 'One pattern, five sentences',
    summary: 'Practice a grammar rule by making a few deliberate changes to one sentence.',
    sections: [
      ['Choose a sentence you understand', 'Start with a short statement such as Mira lernt heute Deutsch. Identify its subject and conjugated verb before changing anything.'],
      ['Change one piece at a time', 'Move the time word to the front. Then switch the subject to ich and adjust the verb. Next turn the sentence into a yes/no question. Each change lets you check one part of the grammar.'],
      ['Finish with a sentence that matters to you', 'Use the same pattern to say what you will study or do today. Compare it with a lesson example, then say it aloud without reading.'],
    ],
    course: 'german', lesson: 'word-order',
  },
]

export const guides = completeStudyGuides(courses, authoredGuides, verbCourses)
