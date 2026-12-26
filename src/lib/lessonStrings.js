// What gets translated for a lesson, quiz or exam. Translation only changes what
// is shown: answers are still marked against the English originals.
import en from './learningZoneEn';
import tamil from './learningZoneTamil';
import { cleanLabel, isCode } from '../app/utils/lessonText';

// Screen words that have no Tamil wording and so aren't in that list.
const ALSO = ['Type your answer…', 'Answer in your own words…', 'Reading your handwriting…'];

const worthTranslating = (text) => typeof text === 'string' && /\p{L}.*\p{L}/su.test(text) && !isCode(text);

export const labelStrings = () => [...new Set([...Object.values(en), ...Object.keys(tamil), ...ALSO].filter(worthTranslating))];

// The module, level and lesson titles of one subject, for its lists.
export function nameStrings(subject) {
    const names = (subject?.levels || []).flatMap((level) => [
        level.moduleName, level.levelName, ...(level.tasks || []).map((task) => cleanLabel(task.taskName)),
    ]);
    return [...new Set(names.filter(worthTranslating))];
}

export function lessonStrings(task) {
    const found = new Set();
    const add = (text) => { if (worthTranslating(text)) found.add(text); };
    add(cleanLabel(task?.taskName));
    add(task?.content);
    add(task?.yourTurn);
    for (const q of task?.questions || []) {
        // Spelling and punctuation questions test the English itself.
        if (q.strict) continue;
        add(cleanLabel(q.questionText));
        add(q.passage);
        (q.options || []).forEach((option) => add(cleanLabel(option)));
        // Word-order tiles stay in English: the order belongs to that sentence.
        (q.pairs || []).forEach((pair) => { add(pair.left); add(pair.right); });
        if (q.type === 'identification') add(cleanLabel(q.correctAnswer));
    }
    return [...found];
}
