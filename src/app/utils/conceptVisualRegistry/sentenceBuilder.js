import SentenceBuilder from '@/app/components/ui/concept-visuals/SentenceBuilder';

// Sentences drawn from each level's own lesson examples in db.json.
const JOINING_IDEAS = [
  { prompt: 'Tap the words in order to build the sentence', words: ['I', 'like', 'cats', 'and', 'dogs'] },
  { prompt: 'Tap the words in order to build the sentence', words: ['I', 'like', 'cats', 'but', 'not', 'spiders'] },
];

const REVIEW_BUILDING = [
  { prompt: 'Tap the words in order to build the sentence', words: ['My', 'dog', 'is', 'called', 'Max'] },
];

const QUESTION_WORDS = [
  { prompt: 'Tap the words in order to build the question', words: ['Where', 'is', 'the', 'cat'] },
  { prompt: 'Tap the words in order to build the question', words: ['Who', 'is', 'your', 'teacher'] },
];

const EXPANDED_NOUN_PHRASES_1 = [
  { prompt: 'Tap the words in order to build the noun phrase', words: ['the', 'big,', 'fluffy', 'dog'] },
];

const EXPANDED_NOUN_PHRASES_2 = [
  { prompt: 'Tap the words in order to build the noun phrase', words: ['the', 'tall,', 'ancient', 'oak', 'tree'] },
];

const COMPOUND_SENTENCES = [
  { prompt: 'Tap the words in order to build the compound sentence', words: ['The', 'dog', 'barked,', 'and', 'the', 'cat', 'ran', 'away'] },
];

const TA = 'ta-IN';

// --- Tamil additions, practicing subject-object-verb word order with the
// level's own example sentences ---
const SIMPLE_SENTENCES = [
  { prompt: 'Tap the words in order to build the Tamil sentence (I eat fruit)', words: ['நான்', 'பழம்', 'சாப்பிடுகிறேன்'] },
  { prompt: 'Tap the words in order to build the Tamil sentence (I laugh)', words: ['நான்', 'சிரிக்கிறேன்'] },
];

const TAMIL_SOV_ORDER = [
  { prompt: 'சொற்களைச் சரியான வரிசையில் தட்டுக', words: ['நான்', 'பாலை', 'குடிக்கிறேன்'] },
  { prompt: 'சொற்களைச் சரியான வரிசையில் தட்டுக', words: ['அவள்', 'பந்தை', 'எறிகிறாள்'] },
];

const TAMIL_REVIEW_BUILDING = [
  { prompt: 'சொற்களைச் சரியான வரிசையில் தட்டி வாக்கியத்தை அமைக்க', words: ['நான்', 'புத்தகத்தை', 'படிக்கிறேன்'] },
  { prompt: 'சொற்களைச் சரியான வரிசையில் தட்டி வாக்கியத்தை அமைக்க', words: ['நான்', 'பந்தை', 'எறிகிறேன்'] },
];

const TAMIL_SENTENCE_BUILDING = [
  { prompt: 'சொற்களைச் சரியான வரிசையில் தட்டி வாக்கியத்தை அமைக்க', words: ['பெரிய', 'நாய்', 'ஓடுகிறது'] },
];

const entry = (rounds) => ({ Component: SentenceBuilder, props: { rounds } });
const entryTamil = (rounds) => ({ Component: SentenceBuilder, props: { rounds, lang: TA } });

export default {
  'english-1-level-5-lesson': entry(JOINING_IDEAS),
  'english-1-level-10-lesson': entry(REVIEW_BUILDING),
  'english-1-level-14-lesson': entry(QUESTION_WORDS),
  'english-3-level-2-lesson': entry(EXPANDED_NOUN_PHRASES_1),
  'english-3-level-14-lesson': entry(EXPANDED_NOUN_PHRASES_2),
  'english-3-level-20-lesson': entry(COMPOUND_SENTENCES),
  // Grade 1
  'tamil-1-level-11-lesson': entryTamil(SIMPLE_SENTENCES),
  // Grade 2
  'tamil-2-level-4-lesson': entryTamil(TAMIL_SOV_ORDER),
  'tamil-2-level-10-lesson': entryTamil(TAMIL_REVIEW_BUILDING),
  'tamil-2-level-11-lesson': entryTamil(TAMIL_SENTENCE_BUILDING),
};
