import VocabFlashcards from '@/app/components/ui/concept-visuals/VocabFlashcards';

// Vocabulary pulled directly from each level's own quiz content in
// db.json, so every card matches what the child is actually tested on
// — not a fresh (and possibly inconsistent) translation.
const TA = 'ta-IN';

const GREETINGS = [
  { emoji: '🙏', word: 'வணக்கம்', meaning: 'Hello', hint: 'You say this when you first see someone — hands together!' },
  { emoji: '🙏', word: 'நன்றி', meaning: 'Thank you', hint: 'You say this when someone helps you or gives you something.' },
  { emoji: '🤔', word: 'எப்படி இருக்கீங்க?', meaning: 'How are you?', hint: "You ask this to find out if someone's doing well." },
  { emoji: '😅', word: 'மன்னிக்கவும்', meaning: 'Sorry / excuse me', hint: 'You say this when you make a mistake or bump into someone.' },
];

const NUMBERS_1_10 = [
  { emoji: '1️⃣', word: 'ஒன்று', meaning: 'One' },
  { emoji: '2️⃣', word: 'இரண்டு', meaning: 'Two' },
  { emoji: '3️⃣', word: 'மூன்று', meaning: 'Three' },
  { emoji: '4️⃣', word: 'நான்கு', meaning: 'Four' },
  { emoji: '5️⃣', word: 'ஐந்து', meaning: 'Five' },
  { emoji: '🔟', word: 'பத்து', meaning: 'Ten' },
];

const COLOURS_SHAPES = [
  { emoji: '🔴', word: 'சிவப்பு', meaning: 'Red' },
  { emoji: '🟡', word: 'மஞ்சள்', meaning: 'Yellow' },
  { emoji: '🔵', word: 'நீலம்', meaning: 'Blue' },
  { emoji: '🟢', word: 'பச்சை', meaning: 'Green' },
  { emoji: '⚪', word: 'வட்டம்', meaning: 'Circle' },
  { emoji: '🔺', word: 'முக்கோணம்', meaning: 'Triangle' },
];

const FAMILY_1 = [
  { emoji: '👩', word: 'அம்மா', meaning: 'Mother' },
  { emoji: '👨', word: 'அப்பா', meaning: 'Father' },
  { emoji: '👦', word: 'அண்ணன்', meaning: 'Older brother' },
  { emoji: '👧', word: 'அக்கா', meaning: 'Older sister' },
  { emoji: '👦', word: 'தம்பி', meaning: 'Younger brother' },
  { emoji: '👧', word: 'தங்கை', meaning: 'Younger sister' },
];

const ANIMALS = [
  { emoji: '🐶', word: 'நாய்', meaning: 'Dog' },
  { emoji: '🐱', word: 'பூனை', meaning: 'Cat' },
  { emoji: '🐘', word: 'யானை', meaning: 'Elephant' },
  { emoji: '🐴', word: 'குதிரை', meaning: 'Horse' },
  { emoji: '🐄', word: 'மாடு', meaning: 'Cow' },
];

const FRUITS_FOOD = [
  { emoji: '🥭', word: 'மாம்பழம்', meaning: 'Mango' },
  { emoji: '🍌', word: 'வாழைப்பழம்', meaning: 'Banana' },
  { emoji: '🍚', word: 'அரிசி', meaning: 'Rice' },
  { emoji: '🥛', word: 'பால்', meaning: 'Milk' },
];

const DAYS_OF_WEEK = [
  { emoji: '📅', word: 'திங்கள்', meaning: 'Monday' },
  { emoji: '📅', word: 'செவ்வாய்', meaning: 'Tuesday' },
  { emoji: '📅', word: 'புதன்', meaning: 'Wednesday' },
  { emoji: '📅', word: 'வியாழன்', meaning: 'Thursday' },
  { emoji: '📅', word: 'வெள்ளி', meaning: 'Friday' },
  { emoji: '📅', word: 'சனி', meaning: 'Saturday' },
  { emoji: '📅', word: 'ஞாயிறு', meaning: 'Sunday' },
];

const SCHOOL_OBJECTS = [
  { emoji: '📖', word: 'புத்தகம்', meaning: 'Book' },
  { emoji: '🧑‍🏫', word: 'ஆசிரியர்', meaning: 'Teacher' },
  { emoji: '🖊️', word: 'பேனா', meaning: 'Pen' },
  { emoji: '🏫', word: 'பள்ளி', meaning: 'School' },
];

const WEATHER = [
  { emoji: '🌧️', word: 'மழை', meaning: 'Rain' },
  { emoji: '💨', word: 'காற்று', meaning: 'Wind' },
  { emoji: '☀️', word: 'வெயில்', meaning: 'Sunshine' },
  { emoji: '❄️', word: 'குளிர்', meaning: 'Cold' },
];

const VEHICLES_PLACES = [
  { emoji: '🚗', word: 'கார்', meaning: 'Car' },
  { emoji: '🏥', word: 'மருத்துவமனை', meaning: 'Hospital' },
  { emoji: '🚌', word: 'பேருந்து', meaning: 'Bus' },
  { emoji: '🚆', word: 'ரயில்', meaning: 'Train' },
];

const FAMILY_TREE = [
  { emoji: '👨', word: 'தந்தை', meaning: 'Father' },
  { emoji: '👩', word: 'தாய்', meaning: 'Mother' },
  { emoji: '👦', word: 'மூத்தவன்', meaning: 'Older brother' },
  { emoji: '👧', word: 'மூத்தவள்', meaning: 'Older sister' },
  { emoji: '👦', word: 'இளையவன்', meaning: 'Younger brother' },
];

const SCHOOL_VOCAB = [
  { emoji: '🏫', word: 'பள்ளிக்கூடம்', meaning: 'School' },
  { emoji: '🧑‍🏫', word: 'ஆசிரியர்', meaning: 'Teacher' },
  { emoji: '📖', word: 'புத்தகம்', meaning: 'Book' },
  { emoji: '👦', word: 'மாணவன்', meaning: 'Boy student' },
  { emoji: '👧', word: 'மாணவி', meaning: 'Girl student' },
];

const SHAPE_WORDS = [
  { emoji: '⚪', word: 'வட்டம்', meaning: 'Circle' },
  { emoji: '⬜', word: 'சதுரம்', meaning: 'Square' },
  { emoji: '🔺', word: 'முக்கோணம்', meaning: 'Triangle' },
];

const CLOTHES = [
  { emoji: '👕', word: 'சட்டை', meaning: 'Shirt' },
  { emoji: '👗', word: 'பாவாடை', meaning: 'Skirt' },
  { emoji: '🧵', word: 'வேட்டி', meaning: "Veshti (men's traditional wear)" },
];

const FESTIVALS = [
  { emoji: '🌾', word: 'பொங்கல்', meaning: 'Pongal — harvest festival' },
  { emoji: '🪔', word: 'தீபாவளி', meaning: 'Deepavali — festival of lights' },
];

const PROFESSIONS = [
  { emoji: '🩺', word: 'டாக்டர்', meaning: 'Doctor' },
  { emoji: '🌾', word: 'விவசாயி', meaning: 'Farmer' },
  { emoji: '👮', word: 'காவலர்', meaning: 'Police officer' },
  { emoji: '🧑‍🏫', word: 'ஆசிரியர்', meaning: 'Teacher' },
];

const DIRECTIONS = [
  { emoji: '⬅️', word: 'இடது', meaning: 'Left' },
  { emoji: '➡️', word: 'வலது', meaning: 'Right' },
  { emoji: '⬆️', word: 'நேராக', meaning: 'Straight ahead' },
];

const NUMBERS_LARGE = [
  { emoji: '1️⃣', word: 'ஒன்று', meaning: 'One (ondru)' },
  { emoji: '5️⃣', word: 'ஐந்து', meaning: 'Five (ainthu)' },
  { emoji: '🔟', word: 'பத்து', meaning: 'Ten (paththu)' },
  { emoji: '2️⃣0️⃣', word: 'இருபது', meaning: 'Twenty (irupadhu)' },
  { emoji: '💯', word: 'நூறு', meaning: 'Hundred (nooru)' },
];

// --- Grade 1 additions ---
const RHYME_WORDS = [
  { emoji: '🐦‍⬛', word: 'காக்கா', meaning: 'Crow', hint: 'This bird is called to come eat rice in the song.' },
  { emoji: '👋', word: 'வா', meaning: 'Come (here)', hint: 'The song repeats this word to call the crow closer.' },
  { emoji: '👶', word: 'பாப்பா', meaning: 'Baby / little child', hint: 'This is what the lullaby calls the little one.' },
  { emoji: '💃', word: 'ஆடி', meaning: 'Dance / sway', hint: 'This is the swaying, dancing motion in the lullaby.' },
];

const DAYS_OF_WEEK_1 = [
  { emoji: '☀️', word: 'ஞாயிறு', meaning: 'Sunday' },
  { emoji: '🌙', word: 'திங்கள்', meaning: 'Monday' },
  { emoji: '🔴', word: 'செவ்வாய்', meaning: 'Tuesday' },
  { emoji: '💧', word: 'புதன்', meaning: 'Wednesday' },
  { emoji: '🌳', word: 'வியாழன்', meaning: 'Thursday' },
  { emoji: '✨', word: 'வெள்ளி', meaning: 'Friday' },
  { emoji: '🪐', word: 'சனி', meaning: 'Saturday' },
];

const ACTION_VERBS = [
  { emoji: '🍽️', word: 'சாப்பிடு', meaning: 'Eat' },
  { emoji: '🥤', word: 'குடி', meaning: 'Drink' },
  { emoji: '🚶', word: 'நட', meaning: 'Walk' },
  { emoji: '🏃', word: 'ஓடு', meaning: 'Run' },
  { emoji: '📖', word: 'படி', meaning: 'Read / study' },
  { emoji: '✍️', word: 'எழுது', meaning: 'Write' },
];

// Near-duplicate content of level 5, which is already wired — kept as its
// own data set here since this is a separate taskId with its own lesson/quiz.
const COLOURS_SHAPES_14 = [
  { emoji: '🔴', word: 'சிவப்பு', meaning: 'Red' },
  { emoji: '🟡', word: 'மஞ்சள்', meaning: 'Yellow' },
  { emoji: '🔵', word: 'நீலம்', meaning: 'Blue' },
  { emoji: '🟢', word: 'பச்சை', meaning: 'Green' },
  { emoji: '⚫', word: 'கருப்பு', meaning: 'Black' },
  { emoji: '⚪', word: 'வட்டம்', meaning: 'Circle' },
  { emoji: '🟧', word: 'சதுரம்', meaning: 'Square' },
  { emoji: '🔺', word: 'முக்கோணம்', meaning: 'Triangle' },
];

const BODY_PARTS = [
  { emoji: '🧠', word: 'தலை', meaning: 'Head' },
  { emoji: '👁️', word: 'கண்', meaning: 'Eye' },
  { emoji: '✋', word: 'கை', meaning: 'Hand' },
  { emoji: '🦵', word: 'கால்', meaning: 'Leg' },
  { emoji: '👄', word: 'வாய்', meaning: 'Mouth' },
];

const SIMPLE_COMMANDS = [
  { emoji: '🪑', word: 'அமர்', meaning: 'Sit' },
  { emoji: '🧍', word: 'நில்', meaning: 'Stand' },
  { emoji: '👋', word: 'வா', meaning: 'Come' },
  { emoji: '🚶', word: 'போ', meaning: 'Go' },
  { emoji: '👀', word: 'பார்', meaning: 'Look' },
];

// 1-10 plus the two numbers the lesson explicitly calls out beyond ten
// (11 and 20), all confirmed by the quiz.
const NUMBERS_1_20 = [
  { emoji: '1️⃣', word: 'ஒன்று', meaning: 'One' },
  { emoji: '2️⃣', word: 'இரண்டு', meaning: 'Two' },
  { emoji: '3️⃣', word: 'மூன்று', meaning: 'Three' },
  { emoji: '5️⃣', word: 'ஐந்து', meaning: 'Five' },
  { emoji: '6️⃣', word: 'ஆறு', meaning: 'Six' },
  { emoji: '7️⃣', word: 'ஏழு', meaning: 'Seven' },
  { emoji: '9️⃣', word: 'ஒன்பது', meaning: 'Nine' },
  { emoji: '🔟', word: 'பத்து', meaning: 'Ten' },
  { emoji: '🔢', word: 'பதினொன்று', meaning: 'Eleven' },
  { emoji: '🔢', word: 'இருபது', meaning: 'Twenty' },
];

// Overlaps நாய்/பூனை/யானை with level 7, but adds மான், குருவி, மீன் which
// level 7 doesn't cover.
const ANIMALS_18 = [
  { emoji: '🐕', word: 'நாய்', meaning: 'Dog' },
  { emoji: '🐈', word: 'பூனை', meaning: 'Cat' },
  { emoji: '🐘', word: 'யானை', meaning: 'Elephant' },
  { emoji: '🦌', word: 'மான்', meaning: 'Deer' },
  { emoji: '🐦', word: 'குருவி', meaning: 'Sparrow' },
  { emoji: '🐟', word: 'மீன்', meaning: 'Fish' },
];

// Overlaps பால் with level 8, but சோறு/மாங்காய்/தண்ணீர் are new words not
// in level 8's set.
const FOOD_19 = [
  { emoji: '🍚', word: 'சோறு', meaning: 'Cooked rice' },
  { emoji: '🍌', word: 'பழம்', meaning: 'Fruit (usually banana)' },
  { emoji: '🥭', word: 'மாங்காய்', meaning: 'Mango' },
  { emoji: '💧', word: 'தண்ணீர்', meaning: 'Water' },
  { emoji: '🥛', word: 'பால்', meaning: 'Milk' },
];

const WEATHER_WORDS_20 = [
  { emoji: '🌧️', word: 'மழை', meaning: 'Rain' },
  { emoji: '☀️', word: 'வெயில்', meaning: 'Sun / heat' },
  { emoji: '❄️', word: 'குளிர்', meaning: 'Cold' },
  { emoji: '💨', word: 'காற்று', meaning: 'Wind' },
];

// Extended-family words distinct from level 6's immediate-family set.
const FAMILY_ROLES_21 = [
  { emoji: '👴', word: 'தாத்தா', meaning: 'Grandfather' },
  { emoji: '👵', word: 'பாட்டி', meaning: 'Grandmother' },
  { emoji: '👨', word: 'சித்தப்பா', meaning: "Uncle (father's younger brother)" },
  { emoji: '👩', word: 'சித்தி', meaning: "Aunt (mother's younger sister)" },
];

// --- Grade 2 additions ---
const OPPOSITES_6 = [
  { emoji: '📏', word: 'பெரிய', meaning: 'Big (opposite: சிறிய)', hint: 'Think of an elephant — is it big or small?' },
  { emoji: '🔎', word: 'சிறிய', meaning: 'Small (opposite: பெரிய)' },
  { emoji: '😊', word: 'நல்ல', meaning: 'Good (opposite: கெட்ட)' },
  { emoji: '😞', word: 'கெட்ட', meaning: 'Bad (opposite: நல்ல)' },
  { emoji: '📐', word: 'உயரம்', meaning: 'Tall (opposite: குள்ளம்)' },
  { emoji: '📉', word: 'குள்ளம்', meaning: 'Short (opposite: உயரம்)' },
];

const OPPOSITES_12 = [
  { emoji: '📏', word: 'பெரிய', meaning: 'Big (opposite: சிறிய)' },
  { emoji: '🔎', word: 'சிறிய', meaning: 'Small (opposite: பெரிய)' },
  { emoji: '😊', word: 'நல்ல', meaning: 'Good (opposite: கெட்ட)' },
  { emoji: '😞', word: 'கெட்ட', meaning: 'Bad (opposite: நல்ல)' },
  { emoji: '🆕', word: 'புதிய', meaning: 'New (opposite: பழைய)' },
  { emoji: '📦', word: 'பழைய', meaning: 'Old (opposite: புதிய)' },
];

// Level 17 teaches the exact same four pairs as level 12 — reusing the
// same card set rather than inventing a fake distinction.
const OPPOSITES_17 = OPPOSITES_12;

const IDIOMS_13 = [
  { emoji: '👏', word: 'கை தட்டிச் சிரி', meaning: 'To clap and laugh with joy — an idiom for great happiness', hint: "This idiom isn't about literal clapping — it describes a feeling!" },
];

const ADJECTIVES_14 = [
  { emoji: '🌸', word: 'அழகு', meaning: 'Beautiful' },
  { emoji: '📏', word: 'பெரிய', meaning: 'Big' },
  { emoji: '🔎', word: 'சிறிய', meaning: 'Small' },
  { emoji: '🌶️', word: 'காரமான', meaning: 'Spicy' },
];

// Near-duplicate of WEATHER (already wired at tamil-2-level-5-lesson) —
// same four words, reused rather than inventing a fake distinction.
const WEATHER_16 = WEATHER;

const TELLING_TIME_20 = [
  { emoji: '🕐', word: 'ஒரு மணி', meaning: '1 o\u2019clock' },
  { emoji: '🕑', word: 'ரெண்டு மணி', meaning: '2 o\u2019clock' },
  { emoji: '🕒', word: 'மூன்று மணி', meaning: '3 o\u2019clock' },
  { emoji: '❓', word: 'என்ன மணி?', meaning: 'What time is it?' },
];

// --- Grade 3 additions ---
const TELLING_TIME_3 = [
  { emoji: '🕐', word: 'மணி', meaning: "O'clock" },
  { emoji: '🌅', word: 'காலை', meaning: 'Morning' },
  { emoji: '☀️', word: 'மதியம்', meaning: 'Afternoon' },
  { emoji: '🌙', word: 'இரவு', meaning: 'Night' },
  { emoji: '🕔', word: 'ஐந்து மணி', meaning: "5 o'clock" },
  { emoji: '🕗', word: 'எட்டு மணி', meaning: "8 o'clock" },
  { emoji: '🕙', word: 'பத்து மணி', meaning: "10 o'clock" },
];

// Overlaps with level 4 "Tamil Festivals & Celebrations" (already wired
// with greeting phrases) — this level's own text defines the festivals
// instead, so it's wired separately with different cards.
const FESTIVALS_TRADITIONS = [
  { emoji: '🌾', word: 'பொங்கல்', meaning: 'A harvest festival giving thanks for a good crop (January)' },
  { emoji: '🎉', word: 'Puthandu', meaning: 'Tamil New Year (usually April)' },
  { emoji: '🪔', word: 'தீபாவளி', meaning: 'The festival of lights' },
];

const SIMPLE_CONVERSATIONS = [
  { emoji: '🤔', word: 'Eppadi irukeenga?', meaning: 'How are you?' },
  { emoji: '😊', word: 'Nalla irukken', meaning: 'I am fine' },
  { emoji: '🙋', word: 'Ungal peyar enna?', meaning: 'What is your name?' },
];

const POSTPOSITIONS = [
  { emoji: '⬆️', word: 'mael', meaning: 'On top of' },
  { emoji: '⬇️', word: 'keezh', meaning: 'Under' },
  { emoji: '📍', word: 'arugil', meaning: 'Near' },
  { emoji: '🪑', word: 'measai mael', meaning: 'On top of the table' },
];

// --- Grade 4 additions ---
const COMMON_EXPRESSIONS = [
  { emoji: '👍', word: 'சரி', meaning: 'Okay / alright', hint: 'Say this to agree with a plan.' },
  { emoji: '🙆', word: 'பரவாயில்லை', meaning: "It's okay / no problem", hint: 'Say this when someone apologizes to you.' },
  { emoji: '😅', word: 'மன்னிக்கவும்', meaning: 'Sorry! / excuse me', hint: 'Say this when you make a mistake.' },
  { emoji: '✅', word: 'தெரியும்', meaning: 'I know' },
  { emoji: '❓', word: 'தெரியாது', meaning: "I don't know" },
];

const COMPOUND_WORDS = [
  { emoji: '🏫', word: 'பள்ளிக்கூடம்', meaning: 'School', hint: 'Think: பள்ளி (school) + கூடம் (hall)' },
  { emoji: '🥭', word: 'மாம்பழம்', meaning: 'Mango', hint: 'Think: மாம் (mango tree) + பழம் (fruit)' },
  { emoji: '🌺', word: 'பூந்தோட்டம்', meaning: 'Garden', hint: 'Think: பூ (flower) + தோட்டம் (garden/grove)' },
  { emoji: '📚', word: 'நூலகம்', meaning: 'Library', hint: 'Think: நூல் (book) + நிலையம் (place)' },
];

// Transliterated roman-script content, exactly as the lesson writes it —
// no `lang: TA` since it isn't Tamil-script text for TTS to read.
const QUESTION_WORDS = [
  { emoji: '❓', word: 'enna', meaning: 'what', hint: "Used in 'Idhu enna?' (What is this?)" },
  { emoji: '🙋', word: 'yaar', meaning: 'who', hint: "Used in 'Avar yaar?' (Who is he/she?)" },
  { emoji: '📍', word: 'engae', meaning: 'where' },
  { emoji: '⏰', word: 'eppo', meaning: 'when' },
  { emoji: '🤷', word: 'yean', meaning: 'why' },
];

const NATURE_SEASONS = [
  { emoji: '🌧️', word: 'மழை (mazhai)', meaning: 'Rain' },
  { emoji: '☀️', word: 'வெயில் (veyil)', meaning: 'Sunshine / heat' },
  { emoji: '💨', word: 'காற்று (kaathu)', meaning: 'Wind' },
  { emoji: '⛰️', word: 'மலை (malai)', meaning: 'Mountain' },
  { emoji: '🌊', word: 'கடல் (kadal)', meaning: 'Sea / ocean' },
];

const entry = (cards) => ({ Component: VocabFlashcards, props: { cards, lang: TA } });
const entryNoLang = (cards) => ({ Component: VocabFlashcards, props: { cards } });

export default {
  // Grade 1
  'tamil-1-level-3-lesson': entry(GREETINGS),
  'tamil-1-level-4-lesson': entry(NUMBERS_1_10),
  'tamil-1-level-5-lesson': entry(COLOURS_SHAPES),
  'tamil-1-level-6-lesson': entry(FAMILY_1),
  'tamil-1-level-7-lesson': entry(ANIMALS),
  'tamil-1-level-8-lesson': entry(FRUITS_FOOD),
  'tamil-1-level-9-lesson': entry(RHYME_WORDS),
  'tamil-1-level-12-lesson': entry(DAYS_OF_WEEK_1),
  'tamil-1-level-13-lesson': entry(ACTION_VERBS),
  'tamil-1-level-14-lesson': entry(COLOURS_SHAPES_14),
  'tamil-1-level-15-lesson': entry(BODY_PARTS),
  'tamil-1-level-16-lesson': entry(SIMPLE_COMMANDS),
  'tamil-1-level-17-lesson': entry(NUMBERS_1_20),
  'tamil-1-level-18-lesson': entry(ANIMALS_18),
  'tamil-1-level-19-lesson': entry(FOOD_19),
  'tamil-1-level-20-lesson': entry(WEATHER_WORDS_20),
  'tamil-1-level-21-lesson': entry(FAMILY_ROLES_21),
  // Grade 2
  'tamil-2-level-2-lesson': entry(DAYS_OF_WEEK),
  'tamil-2-level-3-lesson': entry(SCHOOL_OBJECTS),
  'tamil-2-level-5-lesson': entry(WEATHER),
  'tamil-2-level-6-lesson': entry(OPPOSITES_6),
  'tamil-2-level-9-lesson': entry(VEHICLES_PLACES),
  'tamil-2-level-12-lesson': entry(OPPOSITES_12),
  'tamil-2-level-13-lesson': entry(IDIOMS_13),
  'tamil-2-level-14-lesson': entry(ADJECTIVES_14),
  'tamil-2-level-15-lesson': entry(FAMILY_TREE),
  'tamil-2-level-16-lesson': entry(WEATHER_16),
  'tamil-2-level-17-lesson': entry(OPPOSITES_17),
  'tamil-2-level-18-lesson': entry(SCHOOL_VOCAB),
  'tamil-2-level-20-lesson': entry(TELLING_TIME_20),
  'tamil-2-level-21-lesson': entry(SHAPE_WORDS),
  'tamil-2-level-22-lesson': entry(CLOTHES),
  // Grade 3
  'tamil-3-level-4-lesson': entry(FESTIVALS),
  'tamil-3-level-5-lesson': entry(PROFESSIONS),
  'tamil-3-level-6-lesson': entry(TELLING_TIME_3),
  'tamil-3-level-7-lesson': entry(DIRECTIONS),
  'tamil-3-level-13-lesson': entry(NUMBERS_LARGE),
  'tamil-3-level-15-lesson': entry(FESTIVALS_TRADITIONS),
  'tamil-3-level-16-lesson': entry(SIMPLE_CONVERSATIONS),
  'tamil-3-level-20-lesson': entry(POSTPOSITIONS),
  // Grade 4
  'tamil-4-level-4-lesson': entry(COMMON_EXPRESSIONS),
  'tamil-4-level-6-lesson': entry(COMPOUND_WORDS),
  'tamil-4-level-14-lesson': entryNoLang(QUESTION_WORDS),
  'tamil-4-level-18-lesson': entry(NATURE_SEASONS),
};
