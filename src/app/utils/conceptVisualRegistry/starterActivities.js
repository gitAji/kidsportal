import StarterActivities from '@/app/components/ui/concept-visuals/StarterActivities';

// Tracing and picture matching in the first lessons of pre-school and Grade 1,
// using the letters, numbers and words those lessons teach.
// `compact` drops the lesson player's own title, to leave room on small phones.
const activity = (lang, ...steps) => ({ Component: StarterActivities, compact: true, props: { lang, steps } });
const pairs = (list) => ({ match: list.map(([picture, word]) => ({ picture, word })) });

const starterActivities = {
  'earlylearning-0-level-1-lesson': activity('en-GB',
    { trace: ['A', 'B', 'C'] },
    pairs([['🍎', 'Apple'], ['⚽', 'Ball'], ['🐱', 'Cat']])),
  'earlylearning-0-level-2-lesson': activity('en-GB',
    { trace: ['1', '2', '3'] },
    pairs([['🍎', '1'], ['🐟🐟', '2'], ['⭐⭐⭐', '3']])),
  'english-1-level-1-lesson': activity('en-GB',
    { trace: ['s', 'a', 't'] },
    pairs([['☀️', 'sun'], ['🐜', 'ant'], ['🐯', 'tiger']])),
  'math-1-level-1-lesson': activity('en-GB',
    { trace: ['4', '5', '6'] },
    pairs([['🍎🍎', 'two'], ['⭐⭐⭐⭐', 'four'], ['🐟🐟🐟', 'three']])),
  'tamil-1-level-1-lesson': activity('ta-IN',
    { trace: ['அ', 'ஆ'] },
    pairs([['👩', 'அம்மா'], ['🐐', 'ஆடு'], ['🍃', 'இலை']])),
};

export default starterActivities;
