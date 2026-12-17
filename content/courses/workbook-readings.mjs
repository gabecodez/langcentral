import { westernReadings } from './workbook-western.mjs'
import { romanceReadings } from './workbook-romance.mjs'
import { centralReadings } from './workbook-central.mjs'
import { asianReadings } from './workbook-asian.mjs'

const readings = { ...westernReadings, ...romanceReadings, ...centralReadings, ...asianReadings }
const translations = [
  'The book exchange will take place at eleven at the library. The outdoor meeting place is closed because of the rain.',
  'I can come at eleven, but my friend will arrive later. Can we leave our books at the desk after the exchange?',
  'The organizers recorded more books exchanged this time. They did not count the people who came just to look.',
  'A volunteer says the new room was easier to find, but some visitors could not read the sign. She suggests a clearer sign next time.',
]

export const readingLabels = ['Event notice', 'Visitor message', 'Organizers’ account', 'Volunteer’s feedback']

export function workbookReadings(courseId) {
  const local = readings[courseId]
  if (local?.length !== translations.length || local.some(text => !text.trim())) {
    throw new Error('Missing localized workbook readings for ' + courseId)
  }
  return local.map((text, index) => [text, translations[index]])
}
