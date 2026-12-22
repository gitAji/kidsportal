import PunctuationPicker from '@/app/components/ui/concept-visuals/PunctuationPicker';

// Sentences and options drawn from each level's own lesson/quiz
// examples in db.json.
const SENTENCE_TYPES = [
  { prompt: 'Pick the mark that finishes this statement', sentence: 'The cat is sleeping___', options: ['.', '?', '!'], correctIndex: 0 },
  { prompt: 'Pick the mark that finishes this question', sentence: 'Is the cat sleeping___', options: ['.', '?', '!'], correctIndex: 1 },
  { prompt: 'Pick the mark that finishes this exclamation', sentence: 'The cat is huge___', options: ['.', '?', '!'], correctIndex: 2 },
];

const PUNCTUATION_BASICS = [
  { prompt: 'Pick the mark that finishes this statement', sentence: 'My friend Sam lives in London___', options: ['.', '?', '!'], correctIndex: 0 },
  { prompt: 'Pick the mark that finishes this question', sentence: 'What is your name___', options: ['.', '?', '!'], correctIndex: 1 },
];

const TYPES_OF_SENTENCES = [
  { prompt: 'Pick the mark that finishes this statement', sentence: 'The dog is running___', options: ['.', '?', '!'], correctIndex: 0 },
  { prompt: 'Pick the mark that finishes this question', sentence: 'Where is my hat___', options: ['.', '?', '!'], correctIndex: 1 },
  { prompt: 'Pick the mark that finishes this exclamation', sentence: 'What a day___', options: ['.', '?', '!'], correctIndex: 2 },
];

const APOSTROPHES_POSSESSION = [
  { prompt: "Pick how to show one cat's toy belongs to it", sentence: 'the cat___ toy', options: ["'s", "s'", "'"], correctIndex: 0 },
  { prompt: 'Pick how to show several dogs own the toys', sentence: 'the dogs___ toys', options: ["'s", "s'", "'"], correctIndex: 1 },
];

const COMMAS_IN_LISTS = [
  { prompt: 'Pick the mark that separates these list items', sentence: 'I like cats___ dogs, and rabbits', options: [',', '.', '!'], correctIndex: 0 },
  { prompt: 'Pick the mark that separates these list items', sentence: 'She bought pens___ pencils, and erasers', options: [',', '.', '!'], correctIndex: 0 },
];

const FRONTED_ADVERBIALS = [
  { prompt: 'Pick the mark that follows this fronted adverbial', sentence: 'Suddenly___ the lights went out', options: [',', '.', '!'], correctIndex: 0 },
  { prompt: 'Pick the mark that follows this fronted adverbial', sentence: 'Later that day___ we went to the beach', options: [',', '.', '!'], correctIndex: 0 },
];

const POSSESSIVE_PRONOUNS = [
  { prompt: "Pick the correct possessive — no apostrophe needed", sentence: 'The dog wagged ___ tail', options: ['its', "it's", "its'"], correctIndex: 0 },
  { prompt: 'Pick the correct possessive pronoun', sentence: 'Is this pencil ___?', options: ['yours', "your's", "yours'"], correctIndex: 0 },
];

const TA = 'ta-IN';

// Grade 3: the lesson's own worked examples (a statement, a question, an
// exclamation) plus a comma round reusing already-established vocabulary.
// Options are the bare marks themselves (matching every other entry in
// this file) rather than their spelled-out Tamil names — the option
// buttons are a fixed-size square sized for a single glyph, and a full
// word like "முற்றுப்புள்ளி" overflows and overlaps its neighbours.
const PUNCTUATION_TAMIL = [
  { prompt: 'Pick the mark that finishes this statement', sentence: 'நான் ஓடுகிறேன்___', options: ['.', '?', '!'], correctIndex: 0 },
  { prompt: 'Pick the mark that finishes this question', sentence: 'நீ எப்படி இருக்கிறாய்___', options: ['.', '?', '!'], correctIndex: 1 },
  { prompt: 'Pick the mark that finishes this exclamation', sentence: 'அருமை___', options: ['.', '?', '!'], correctIndex: 2 },
  { prompt: 'Pick the mark that pauses this sentence before a question', sentence: 'வணக்கம்___ நீ எப்படி இருக்கிறாய்?', options: [',', '.', '!'], correctIndex: 0 },
];

// Grade 4: the lesson gives no concrete Tamil sentence, only the 3 rules
// themselves (full stop/question mark/comma) — tested with plain English
// examples since punctuation logic is language-universal, introducing no
// translation risk.
const PUNCTUATION_RULES = [
  { prompt: 'Pick the mark that finishes this statement', sentence: 'The children are reading___', options: ['.', '?', '!'], correctIndex: 0 },
  { prompt: 'Pick the mark that finishes this question', sentence: 'Where is the book___', options: ['.', '?', '!'], correctIndex: 1 },
  { prompt: 'Pick the mark that separates these list items', sentence: 'I like rice___ dosa, and idli', options: [',', '.', '!'], correctIndex: 0 },
];

const entry = (rounds) => ({ Component: PunctuationPicker, props: { rounds } });
const entryTamil = (rounds) => ({ Component: PunctuationPicker, props: { rounds, lang: TA } });

export default {
  'english-1-level-3-lesson': entry(SENTENCE_TYPES),
  'english-1-level-6-lesson': entry(PUNCTUATION_BASICS),
  'english-1-level-20-lesson': entry(TYPES_OF_SENTENCES),
  'english-2-level-8-lesson': entry(APOSTROPHES_POSSESSION),
  'english-2-level-15-lesson': entry(COMMAS_IN_LISTS),
  'english-3-level-3-lesson': entry(FRONTED_ADVERBIALS),
  'english-3-level-8-lesson': entry(POSSESSIVE_PRONOUNS),
  'tamil-3-level-8-lesson': entryTamil(PUNCTUATION_TAMIL),
  'tamil-4-level-22-lesson': entry(PUNCTUATION_RULES),
};
