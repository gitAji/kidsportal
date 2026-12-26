// The languages a parent can choose for lessons, keyed by the name saved on
// their account. `speech` is the voice to read with; `name` is what the AI
// services are told.
export const LESSON_LANGUAGES = {
    Norwegian: { code: 'no', speech: 'nb-NO', name: 'Norwegian Bokmål' },
    Danish: { code: 'da', speech: 'da-DK', name: 'Danish' },
};

export const lessonLanguage = (code) => Object.values(LESSON_LANGUAGES).find((l) => l.code === code);

/** English and Tamil are courses in the language itself, so they are never translated. */
export const isLanguageCourse = (subjectId) => /^(english|tamil)/i.test(String(subjectId || ''));
