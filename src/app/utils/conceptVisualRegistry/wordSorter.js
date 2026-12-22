import WordSorter from '@/app/components/ui/concept-visuals/WordSorter';

// Rounds built from each level's own lesson/quiz examples in db.json,
// so the words a child sorts are exactly the ones they're taught and
// tested on.
const NOUNS_VERBS_ADJECTIVES = [
  { prompt: 'Sort each word: is it a Noun, a Verb, or an Adjective?', hint: 'A noun names a person, animal or thing. A verb is an action word, like something you do. An adjective describes what something is like.', bins: [
    { label: 'Noun' }, { label: 'Verb' }, { label: 'Adjective' },
  ], items: [
    { text: 'girl', binIndex: 0 },
    { text: 'dog', binIndex: 0 },
    { text: 'barks', binIndex: 1 },
    { text: 'runs', binIndex: 1 },
    { text: 'tiny', binIndex: 2 },
    { text: 'shiny', binIndex: 2 },
  ] },
];

const CONNECTIVES = [
  { prompt: 'Sort each connective: does it show Time, Cause, or Place?', bins: [
    { label: 'Time' }, { label: 'Cause' }, { label: 'Place' },
  ], items: [
    { text: 'meanwhile', binIndex: 0 },
    { text: 'afterwards', binIndex: 0 },
    { text: 'so', binIndex: 1 },
    { text: 'because', binIndex: 1 },
    { text: 'nearby', binIndex: 2 },
    { text: 'beyond', binIndex: 2 },
  ] },
];

const PREFIXES = [
  { prompt: "Sort each word by its prefix: un-, re-, or dis-", bins: [
    { label: 'un-' }, { label: 're-' }, { label: 'dis-' },
  ], items: [
    { text: 'unhappy', binIndex: 0 },
    { text: 'unkind', binIndex: 0 },
    { text: 'redo', binIndex: 1 },
    { text: 'rewrite', binIndex: 1 },
    { text: 'disagree', binIndex: 2 },
    { text: 'dislike', binIndex: 2 },
  ] },
];

const SUFFIXES = [
  { prompt: 'Sort each word by its suffix: -ful, -less, or -ly', bins: [
    { label: '-ful' }, { label: '-less' }, { label: '-ly' },
  ], items: [
    { text: 'careful', binIndex: 0 },
    { text: 'helpful', binIndex: 0 },
    { text: 'careless', binIndex: 1 },
    { text: 'hopeless', binIndex: 1 },
    { text: 'quickly', binIndex: 2 },
    { text: 'slowly', binIndex: 2 },
  ] },
];

const TA = 'ta-IN';

// --- Tamil additions, built from each level's own lesson/quiz/exam text ---
const SINGULAR_PLURAL = [
  { prompt: 'ஒவ்வொரு சொல்லையும் வரிசைப்படுத்துக: ஒருமையா, பன்மையா?',
    hint: '-கள் சேர்ந்தால் பன்மை; இல்லையென்றால் ஒருமை.',
    bins: [{ label: 'ஒருமை' }, { label: 'பன்மை' }],
    items: [
      { text: 'மரம்', binIndex: 0 },
      { text: 'மரங்கள்', binIndex: 1 },
      { text: 'பூ', binIndex: 0 },
      { text: 'பூக்கள்', binIndex: 1 },
      { text: 'புத்தகம்', binIndex: 0 },
      { text: 'புத்தகங்கள்', binIndex: 1 },
      { text: 'நாய்', binIndex: 0 },
      { text: 'நாய்கள்', binIndex: 1 },
    ] },
];

const NOUNS_PEYARCHOL = [
  { prompt: 'Sort each பெயர்ச்சொல் (naming word): is it a Person, a Place, or a Thing?',
    hint: 'மாணவன் and அம்மா name people. சென்னை and பள்ளி name places. மேசை, புத்தகம் and நாய் name things.',
    bins: [{ label: 'Person' }, { label: 'Place' }, { label: 'Thing' }],
    items: [
      { text: 'மாணவன் (student)', binIndex: 0 },
      { text: 'அம்மா (mother)', binIndex: 0 },
      { text: 'சென்னை (Chennai)', binIndex: 1 },
      { text: 'பள்ளி (school)', binIndex: 1 },
      { text: 'மேசை (table)', binIndex: 2 },
      { text: 'புத்தகம் (book)', binIndex: 2 },
      { text: 'நாய் (dog)', binIndex: 2 },
    ] },
];

const VERBS_VINAICHOL = [
  { prompt: 'Sort each வினைச்சொல் (verb) by who is doing it: நான் (I), அவன் (he), or அவள் (she)',
    hint: 'Look at the ending: -கிறேன் = நான் (I), -கிறான் = அவன் (he), -கிறாள் = அவள் (she).',
    bins: [{ label: 'நான் (I)' }, { label: 'அவன் (He)' }, { label: 'அவள் (She)' }],
    items: [
      { text: 'ஓடுகிறேன் (I run)', binIndex: 0 },
      { text: 'நடக்கிறேன் (I walk)', binIndex: 0 },
      { text: 'சாப்பிடுகிறேன் (I eat)', binIndex: 0 },
      { text: 'ஓடுகிறான் (he runs)', binIndex: 1 },
      { text: 'ஓடுகிறாள் (she runs)', binIndex: 2 },
      { text: 'படிக்கிறாள் (she reads)', binIndex: 2 },
    ] },
];

const ADJECTIVES_DESCRIBING = [
  { prompt: 'Sort each word: is it a Describing Word (பெயரடை) or a Naming Word (பெயர்ச்சொல்)?',
    hint: 'அழகான, பெரிய, சிறிய and சிவப்பு describe things. பூ, புத்தகம் and நாய் name things.',
    bins: [{ label: 'Adjective (பெயரடை)' }, { label: 'Noun (பெயர்ச்சொல்)' }],
    items: [
      { text: 'அழகான (beautiful)', binIndex: 0 },
      { text: 'பெரிய (big)', binIndex: 0 },
      { text: 'சிறிய (small)', binIndex: 0 },
      { text: 'சிவப்பு (red)', binIndex: 0 },
      { text: 'பூ (flower)', binIndex: 1 },
      { text: 'புத்தகம் (book)', binIndex: 1 },
      { text: 'நாய் (dog)', binIndex: 1 },
    ] },
];

const WRITING_SIMPLE_LETTERS = [
  { prompt: 'Sort each phrase: does it start a Tamil letter, or end one?',
    hint: "அன்புள்ள means 'Dear' — letters start with it. உன் அன்பு means 'Your loving' — letters end with it.",
    bins: [{ label: 'Opening (Start)' }, { label: 'Closing (End)' }],
    items: [
      { text: 'அன்புள்ள', binIndex: 0 },
      { text: 'அன்புள்ள அம்மா', binIndex: 0 },
      { text: 'அன்புள்ள கவி', binIndex: 0 },
      { text: 'அன்புள்ள ரவி', binIndex: 0 },
      { text: 'உன் அன்பு', binIndex: 1 },
    ] },
];

const NOUNS_PRONOUNS = [
  { prompt: 'Sort each word: is it a Noun (பெயர்ச்சொல்) or a Pronoun (பிரதிபெயர்)?',
    hint: 'A noun names a person, place or thing. A pronoun replaces a noun, like naan (I), nee (you), avan (he), aval (she).',
    bins: [{ label: 'Noun (பெயர்ச்சொல்)' }, { label: 'Pronoun (பிரதிபெயர்)' }],
    items: [
      { text: 'ஆசிரியர் (teacher)', binIndex: 0 },
      { text: 'பள்ளி (school)', binIndex: 0 },
      { text: 'வீடு (house)', binIndex: 0 },
      { text: 'naan (I)', binIndex: 1 },
      { text: 'nee (you)', binIndex: 1 },
      { text: 'avan (he)', binIndex: 1 },
      { text: 'aval (she)', binIndex: 1 },
    ] },
];

const PLURALS = [
  { prompt: 'Sort each word: is it Singular (ஒருமை) or Plural (பன்மை)?',
    hint: "Plural Tamil words usually end in '-gal'.",
    bins: [{ label: 'Singular (ஒருமை)' }, { label: 'Plural (பன்மை)' }],
    items: [
      { text: 'puthagam (book)', binIndex: 0 },
      { text: 'puthagangal (books)', binIndex: 1 },
      { text: 'maram (tree)', binIndex: 0 },
      { text: 'marangal (trees)', binIndex: 1 },
      { text: 'veedu (house)', binIndex: 0 },
      { text: 'veedugal (houses)', binIndex: 1 },
      { text: 'pazham (fruit)', binIndex: 0 },
      { text: 'pazhangal (fruits)', binIndex: 1 },
    ] },
];

const VERBS_TENSES = [
  { prompt: 'Sort each verb by its tense: Present, Past, or Future',
    hint: '-giren/-kiren endings are present, -tten is past, -uven is future.',
    bins: [{ label: 'Present' }, { label: 'Past' }, { label: 'Future' }],
    items: [
      { text: 'sapidugiren (I eat)', binIndex: 0 },
      { text: 'padigiren (I read)', binIndex: 0 },
      { text: 'sapitten (I ate)', binIndex: 1 },
      { text: 'sapiduven (I will eat)', binIndex: 2 },
    ] },
];

const TENSES_KAALAM = [
  { prompt: 'Sort each Tamil verb form: இறந்தகாலம் (Past), நிகழ்காலம் (Present), or எதிர்காலம் (Future)?',
    hint: 'சென்ற/படித்த endings = past. செல்கிற/படிக்கிற endings = present. செல்வே/படிப்பே endings = future.',
    bins: [
      { label: 'இறந்தகாலம் (Past)' },
      { label: 'நிகழ்காலம் (Present)' },
      { label: 'எதிர்காலம் (Future)' },
    ],
    items: [
      { text: 'சென்றேன் (I went)', binIndex: 0 },
      { text: 'படித்தேன் (I studied)', binIndex: 0 },
      { text: 'செல்கிறேன் (I go)', binIndex: 1 },
      { text: 'படிக்கிறேன் (I study)', binIndex: 1 },
      { text: 'செல்வேன் (I will go)', binIndex: 2 },
      { text: 'படிப்பேன் (I will study)', binIndex: 2 },
    ] },
];

const SYNONYMS_ANTONYMS = [
  { prompt: 'Sort each word pair: are they Synonyms (ஒத்த சொற்கள்) or Antonyms (எதிர்ச்சொற்கள்)?',
    hint: 'Synonyms mean almost the same thing. Antonyms mean the opposite.',
    bins: [
      { label: 'ஒத்த சொற்கள் (Synonyms)' },
      { label: 'எதிர்ச்சொற்கள் (Antonyms)' },
    ],
    items: [
      { text: 'மகிழ்ச்சி - சந்தோஷம் (happiness - happiness)', binIndex: 0 },
      { text: 'அழகு - சிறப்பு (beauty - fine/special)', binIndex: 0 },
      { text: 'பெரியது - சிறியது (big - small)', binIndex: 1 },
      { text: 'நல்லது - கெட்டது (good - bad)', binIndex: 1 },
    ] },
];

const CONSONANT_CLASSIFICATION = [
  { prompt: 'Sort each Tamil consonant into its group: வல்லினம், மெல்லினம், or இடையினம்',
    hint: 'வல்லினம் = hard sounds. மெல்லினம் = soft/nasal sounds. இடையினம் = medium sounds.',
    bins: [
      { label: 'வல்லினம் (Hard)' },
      { label: 'மெல்லினம் (Soft/Nasal)' },
      { label: 'இடையினம் (Medium)' },
    ],
    items: [
      { text: 'க', binIndex: 0 },
      { text: 'ச', binIndex: 0 },
      { text: 'ட', binIndex: 0 },
      { text: 'த', binIndex: 0 },
      { text: 'ப', binIndex: 0 },
      { text: 'ற', binIndex: 0 },
      { text: 'ங', binIndex: 1 },
      { text: 'ஞ', binIndex: 1 },
      { text: 'ண', binIndex: 1 },
      { text: 'ந', binIndex: 1 },
      { text: 'ம', binIndex: 1 },
      { text: 'ன', binIndex: 1 },
      { text: 'ய', binIndex: 2 },
      { text: 'ர', binIndex: 2 },
      { text: 'ல', binIndex: 2 },
      { text: 'வ', binIndex: 2 },
      { text: 'ழ', binIndex: 2 },
      { text: 'ள', binIndex: 2 },
    ] },
];

// Reuses verified items from levels 1, 2 and 5 as a review round.
const REVIEW_GRAMMAR_COMPOSITION = [
  { prompt: 'Review: sort each verb by tense — Past, Present, or Future',
    bins: [{ label: 'Past' }, { label: 'Present' }, { label: 'Future' }],
    items: [
      { text: 'சென்றேன் (I went)', binIndex: 0 },
      { text: 'செல்கிறேன் (I go)', binIndex: 1 },
      { text: 'செல்வேன் (I will go)', binIndex: 2 },
      { text: 'படித்தேன் (I studied)', binIndex: 0 },
      { text: 'படிப்பேன் (I will study)', binIndex: 2 },
    ] },
  { prompt: 'Review: are these pairs Synonyms or Antonyms?',
    bins: [{ label: 'Synonyms' }, { label: 'Antonyms' }],
    items: [
      { text: 'மகிழ்ச்சி - சந்தோஷம்', binIndex: 0 },
      { text: 'பெரியது - சிறியது', binIndex: 1 },
      { text: 'நல்லது - கெட்டது', binIndex: 1 },
    ] },
  { prompt: 'Review: sort each consonant by group — வல்லினம் or மெல்லினம்',
    bins: [{ label: 'வல்லினம்' }, { label: 'மெல்லினம்' }],
    items: [
      { text: 'க', binIndex: 0 },
      { text: 'ச', binIndex: 0 },
      { text: 'ங', binIndex: 1 },
      { text: 'ஞ', binIndex: 1 },
    ] },
];

// Transliterated roman-script content, exactly as the lesson itself
// writes it — no `lang: TA` since it isn't Tamil-script text for TTS.
const GRAMMAR_TENSES_TRANSLIT = [
  { prompt: 'Sort each verb form by tense: Past, Present, or Future',
    hint: '-ittEn / -nthadhu endings = past. -kiren / -kkiradhu endings = present. -duven / -kkum endings = future.',
    bins: [{ label: 'Past' }, { label: 'Present' }, { label: 'Future' }],
    items: [
      { text: 'naan saapittEn (I ate)', binIndex: 0 },
      { text: 'nadanthadhu (happened)', binIndex: 0 },
      { text: 'naan saapidukiren (I eat / am eating)', binIndex: 1 },
      { text: 'nadakkiradhu (is happening)', binIndex: 1 },
      { text: 'naan saapiduven (I will eat)', binIndex: 2 },
      { text: 'nadakkum (will happen)', binIndex: 2 },
    ] },
];

const entry = (rounds) => ({ Component: WordSorter, props: { rounds } });
const entryTamil = (rounds) => ({ Component: WordSorter, props: { rounds, lang: TA } });

export default {
  'english-1-level-4-lesson': entry(NOUNS_VERBS_ADJECTIVES),
  'english-2-level-4-lesson': entry(CONNECTIVES),
  'english-2-level-17-lesson': entry(PREFIXES),
  'english-2-level-20-lesson': entry(SUFFIXES),
  // Grade 2
  'tamil-2-level-7-lesson': entryTamil(SINGULAR_PLURAL),
  // Grade 3
  'tamil-3-level-1-lesson': entryTamil(NOUNS_PEYARCHOL),
  'tamil-3-level-2-lesson': entryTamil(VERBS_VINAICHOL),
  'tamil-3-level-3-lesson': entryTamil(ADJECTIVES_DESCRIBING),
  'tamil-3-level-10-lesson': entryTamil(WRITING_SIMPLE_LETTERS),
  'tamil-3-level-11-lesson': entryTamil(NOUNS_PRONOUNS),
  'tamil-3-level-14-lesson': entryTamil(PLURALS),
  'tamil-3-level-17-lesson': entryTamil(VERBS_TENSES),
  // Grade 4
  'tamil-4-level-1-lesson': entryTamil(TENSES_KAALAM),
  'tamil-4-level-2-lesson': entryTamil(SYNONYMS_ANTONYMS),
  'tamil-4-level-5-lesson': entryTamil(CONSONANT_CLASSIFICATION),
  'tamil-4-level-10-lesson': entryTamil(REVIEW_GRAMMAR_COMPOSITION),
  'tamil-4-level-11-lesson': entry(GRAMMAR_TENSES_TRANSLIT),
};
