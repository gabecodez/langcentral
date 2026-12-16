export const moreVerbs = {
  arabic: {
    language: 'ar', script: true,
    description: 'Write the first-person singular form in Modern Standard Arabic. The prompt gives the dictionary form, which is the masculine third-person singular past. Leave short vowels unwritten.',
    formLabels: { present: 'I (present)', past: 'I (past)' },
    rows: [
      ['كتب', 'أكتب', 'كتبت'], ['قرأ', 'أقرأ', 'قرأت'], ['ذهب', 'أذهب', 'ذهبت'],
      ['شرب', 'أشرب', 'شربت'], ['أكل', 'آكل', 'أكلت'], ['فتح', 'أفتح', 'فتحت'],
      ['سمع', 'أسمع', 'سمعت'], ['درس', 'أدرس', 'درست'],
    ],
  },
  persian: {
    language: 'fa', script: true,
    description: 'Write the first-person singular form of the Iranian Persian verb. The present prefix می can be followed by a half-space or a space.',
    formLabels: { present: 'I (present)', past: 'I (past)' },
    rows: [
      ['خواندن', 'خوانم', 'خواندم'], ['نوشتن', 'نویسم', 'نوشتم'], ['رفتن', 'روم', 'رفتم'],
      ['آمدن', 'آیم', 'آمدم'], ['خوردن', 'خورم', 'خوردم'], ['دیدن', 'بینم', 'دیدم'],
      ['شنیدن', 'شنوم', 'شنیدم'], ['گفتن', 'گویم', 'گفتم'],
    ].map(([verb, present, past]) => [verb, 'می‌' + present + '/می ' + present, past]),
  },
  turkish: {
    language: 'tr', characters: 'çğıöşüİ',
    description: 'Practice first-person forms in the ongoing present or the definite past. Include the verb ending and leave ben out.',
    formLabels: { present: 'I (ongoing present)', past: 'I (definite past)' },
    rows: [
      ['okumak', 'okuyorum', 'okudum'], ['yazmak', 'yazıyorum', 'yazdım'],
      ['gitmek', 'gidiyorum', 'gittim'], ['gelmek', 'geliyorum', 'geldim'],
      ['içmek', 'içiyorum', 'içtim'], ['yemek', 'yiyorum', 'yedim'],
      ['konuşmak', 'konuşuyorum', 'konuştum'], ['görmek', 'görüyorum', 'gördüm'],
    ],
  },
  indonesian: {
    language: 'id', characters: '',
    description: 'Write the full verb phrase. Choose the active form and place sedang before an ongoing event or sudah before a completed one.',
    formLabels: { ongoing: 'In progress', completed: 'Already completed' },
    rows: [
      ['baca', 'membaca'], ['tulis', 'menulis'], ['makan', 'makan'], ['minum', 'minum'],
      ['pergi', 'pergi'], ['datang', 'datang'], ['lihat', 'melihat'], ['beli', 'membeli'],
    ].map(([root, verb]) => [root, 'sedang ' + verb, 'sudah ' + verb]),
  },
  finnish: {
    language: 'fi', characters: 'äö',
    description: 'Use the first-person singular present. Include en in a negative answer and leave minä out.',
    formLabels: { present: 'I (present)', negative: 'I do not (present)' },
    rows: [
      ['lukea', 'luen', 'en lue'], ['kirjoittaa', 'kirjoitan', 'en kirjoita'],
      ['puhua', 'puhun', 'en puhu'], ['syödä', 'syön', 'en syö'],
      ['juoda', 'juon', 'en juo'], ['mennä', 'menen', 'en mene'],
      ['tulla', 'tulen', 'en tule'], ['nähdä', 'näen', 'en näe'],
    ],
  },
  icelandic: {
    language: 'is', characters: 'áéíóúýþæðö',
    description: 'Practice first-person singular present and simple past. Write only the verb form, without ég.',
    formLabels: { present: 'Ég (present)', past: 'Ég (past)' },
    rows: [
      ['lesa', 'les', 'las'], ['skrifa', 'skrifa', 'skrifaði'], ['fara', 'fer', 'fór'],
      ['koma', 'kem', 'kom'], ['borða', 'borða', 'borðaði'], ['drekka', 'drekk', 'drakk'],
      ['sjá', 'sé', 'sá'], ['tala', 'tala', 'talaði'],
    ],
  },
}
