import StarterActivities from '@/app/components/ui/concept-visuals/StarterActivities';

// Tracing and picture matching in the first lessons of pre-school and Grade 1,
// using the letters, numbers and words those lessons teach.
// `compact` drops the lesson player's own title, to leave room on small phones.
const activity = (lang, ...steps) => ({ Component: StarterActivities, compact: true, props: { lang, steps } });
const pairs = (list) => ({ match: list.map(([picture, word]) => ({ picture, word })) });

// Pre-school: pictures from public/images/lesson where there is one.
const pic = (name) => `/images/lesson/${name}.svg`;
const thing = ([picture, word]) => ({ picture: picture.length > 2 && /^[a-z]/.test(picture) ? pic(picture) : picture, word });
const match = (list) => ({ match: list.map(thing) });
// Four things, and the ones to be found among them in turn.
const find = (list, asks) => ({ find: asks.map(([answer, ask]) => ({ ask, answer, things: list.map(thing) })) });
const sort = (ask, bins, list) => ({ sort: { ask, bins: bins.map(thing), things: list.map(([picture, word, bin]) => ({ ...thing([picture, word]), bin })) } });

const preschool = {
  'english-0-level-1-lesson': activity('en-GB',
    match([['👋', 'Hello'], ['wrapped-gift', 'Thank you'], ['🙏', 'Please']])),
  'english-0-level-2-lesson': activity('en-GB',
    find([['👩', 'Mother'], ['👨', 'Father'], ['👵', 'Grandma'], ['👶', 'Baby']], [['Mother', 'Tap Mother.'], ['Grandma', 'Tap Grandma.'], ['Baby', 'Tap the baby.']])),
  'english-0-level-3-lesson': activity('en-GB',
    find([['red-apple', 'the apple'], ['leaf', 'the leaf'], ['banana', 'the banana'], ['blue-square', 'the square']], [['the apple', 'Tap the red thing.'], ['the leaf', 'Tap the green thing.'], ['the banana', 'Tap the yellow thing.']])),
  'english-0-level-4-lesson': activity('en-GB',
    match([['dog-face', 'Woof'], ['cat-face', 'Meow'], ['cow', 'Moo']])),
  'english-0-level-5-lesson': activity('en-GB',
    match([['🏃', 'Run'], ['😴', 'Sleep'], ['open-book', 'Read']])),

  'tamil-0-level-1-lesson': activity('ta-IN',
    { trace: ['அ', 'ஆ'] },
    match([['👩', 'அம்மா'], ['goat', 'ஆடு'], ['turtle', 'ஆமை']])),
  'tamil-0-level-2-lesson': activity('ta-IN',
    { trace: ['இ', 'ஈ'] },
    find([['leaf', 'இலை'], ['date-palm', 'ஈச்சமரம்'], ['goat', 'ஆடு'], ['turtle', 'ஆமை']], [['இலை', 'இலையைத் தொடுங்கள்.'], ['ஈச்சமரம்', 'ஈச்சமரத்தைத் தொடுங்கள்.']])),
  'tamil-0-level-3-lesson': activity('ta-IN',
    find([['👩', 'அம்மா'], ['👨', 'அப்பா'], ['👵', 'பாட்டி'], ['👴', 'தாத்தா']], [['அம்மா', 'அம்மாவைத் தொடுங்கள்.'], ['அப்பா', 'அப்பாவைத் தொடுங்கள்.'], ['பாட்டி', 'பாட்டியைத் தொடுங்கள்.']])),
  'tamil-0-level-4-lesson': activity('ta-IN',
    match([['dog-face', 'நாய்'], ['cat-face', 'பூனை'], ['elephant', 'யானை']])),
  'tamil-0-level-5-lesson': activity('ta-IN',
    match([['red-apple', 'சிவப்பு'], ['leaf', 'பச்சை'], ['banana', 'மஞ்சள்']])),

  'science-0-level-1-lesson': activity('en-GB',
    find([['soccer-ball', 'the ball'], ['open-book', 'the book'], ['alarm-clock', 'the clock'], ['umbrella', 'the umbrella']], [['the ball', 'Tap the ball.'], ['the book', 'Tap the book.'], ['the clock', 'Tap the clock.']]),
    match([['pencil', 'Pencil'], ['bell', 'Bell'], ['backpack', 'Bag']])),
  'science-0-level-2-lesson': activity('en-GB',
    find([['rock', 'the stone'], ['leaf', 'the leaf'], ['soccer-ball', 'the ball'], ['hibiscus', 'the flower']], [['the stone', 'Tap the stone.'], ['the leaf', 'Tap the leaf.']]),
    sort('Is it hard or soft?', [['rock', 'Hard'], ['leaf', 'Soft']], [['rock', 'Stone', 0], ['coin', 'Coin', 0], ['bone', 'Bone', 0], ['leaf', 'Leaf', 1], ['hibiscus', 'Flower', 1], ['bread', 'Bread', 1]])),
  'science-0-level-3-lesson': activity('en-GB',
    sort('Is it living?', [['seedling', 'Living'], ['rock', 'Not living']], [['dog-face', 'Dog', 0], ['deciduous-tree', 'Tree', 0], ['fish', 'Fish', 0], ['rock', 'Stone', 1], ['automobile', 'Car', 1], ['open-book', 'Book', 1]])),
  'science-0-level-4-lesson': activity('en-GB',
    find([['eye', 'the eye'], ['ear', 'the ear'], ['nose', 'the nose'], ['mouth', 'the mouth']], [['the eye', 'What do you see with? Tap it.'], ['the ear', 'What do you hear with? Tap it.'], ['the nose', 'What do you smell with? Tap it.']])),
  'science-0-level-5-lesson': activity('en-GB',
    find([['sun', 'the sun'], ['cloud-with-rain', 'the rain'], ['umbrella', 'the umbrella'], ['seedling', 'the plant']], [['the sun', 'Tap the sun.'], ['the rain', 'Tap the rain.'], ['the umbrella', 'What keeps you dry? Tap it.']])),
};

const starterActivities = {
  ...preschool,
  'math-0-level-1-lesson': activity('en-GB',
    { trace: ['1', '2', '3'] },
    pairs([['⭐', '1'], ['🐟🐟', '2'], ['🎈🎈🎈', '3']])),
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
