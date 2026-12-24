// Picks the picture for a lesson card: something the card actually talks about,
// or nothing. There is deliberately no stand-in (no stars or subject icons).
// Files are in public/images/lesson; see the README there.

// [picture, English words that mean it]. A word here must almost always mean
// the thing in the picture: leave out words like "key", "table" or "watch".
const THINGS = [
    // food
    ['red-apple', 'apples?'], ['banana', 'bananas?'], ['grapes', 'grapes'], ['tangerine', 'an orange(?![ -]?\\p{L})|oranges(?! and)'],
    ['mango', 'mango(?:es|s)?'], ['watermelon', 'watermelons?'], ['strawberry', 'strawberr(?:y|ies)'], ['lemon', 'lemons?'], ['pineapple', 'pineapples?'],
    ['carrot', 'carrots?'], ['potato', 'potato(?:es)?'], ['tomato', 'tomato(?:es)?'], ['bread', 'bread'], ['cheese-wedge', 'cheese'], ['glass-of-milk', 'milk'],
    ['cooked-rice', 'rice'], ['egg', 'eggs?'], ['birthday-cake', 'birthday|cakes?'], ['cookie', 'cookies?(?!.*\\b(?:website|browser|data)s?\\b)|biscuits?'], ['ice-cream', 'ice[- ]creams?'],
    ['pizza', 'pizzas?'], ['chocolate-bar', 'chocolate'], ['salt', 'salt'],
    // animals
    ['dog-face', 'dogs?|pupp(?:y|ies)'], ['cat-face', 'cats?|kittens?'], ['cow', 'cows?|cattle'], ['goat', 'goats?'], ['horse', 'horses?'], ['pig', 'pigs?'],
    ['ewe', 'sheep'], ['elephant', 'elephants?'], ['lion', 'lions?'], ['tiger-face', 'tigers?'], ['monkey', 'monkeys?'], ['rabbit', 'rabbits?'], ['deer', 'deer'],
    ['fox', 'fox(?:es)?'], ['bear', '(?:a|the) bear|bears(?! in)'], ['frog', 'frogs?|tadpoles?'], ['snake', 'snakes?(?!_| case)'], ['turtle', 'turtles?|tortoises?'],
    ['crocodile', 'crocodiles?'], ['whale', 'whales?'], ['dolphin', 'dolphins?'], ['shark', 'sharks?'], ['fish', 'fish(?:es)?'], ['butterfly', 'butterfl(?:y|ies)|caterpillars?'],
    ['honeybee', 'bees?'], ['ant', 'ants?'], ['spider', 'spiders?'], ['snail', 'snails?'], ['bird', 'birds?'], ['chicken', 'chickens?|hens?'], ['duck', 'ducks?'],
    ['owl', 'owls?'], ['parrot', 'parrots?'], ['peacock', 'peacocks?'], ['eagle', 'eagles?'], ['penguin', 'penguins?'], ['camel', 'camels?'], ['giraffe', 'giraffes?'], ['zebra', 'zebras?(?! crossing)'],
    // sky, weather and land
    ['sun', 'the sun|sunlight|sunshine|sunny'], ['crescent-moon', 'the moon|moonlight'], ['star', 'stars in the (?:sky|night)|the stars'], ['cloud', 'clouds?(?! (?:storage|computing))'],
    ['cloud-with-rain', 'rain(?:s|y|ing|fall)?'], ['snowflake', 'snow(?:y|fall|flakes?)?'], ['rainbow', 'rainbows?'], ['high-voltage', 'electricity|lightning|electric current'],
    ['fire', 'fire(?!wall)|flames?'], ['droplet', 'water(?! cycle)|droplets?'], ['water-wave', 'oceans?|the sea|seas|rivers?|water cycle'], ['mountain', 'mountains?'], ['volcano', 'volcano(?:es|s)?'],
    ['evergreen-tree', 'forests?'], ['palm-tree', 'coconut (?:trees?|palms?)|palm trees?'], ['deciduous-tree', '(?:a|the|an old) tree(?! (?:diagram|structure))(?!.*\\bnode)|trees(?! diagrams?)'],
    ['seedling', 'seeds?|seedlings?|plants(?! to)|a plant'], ['hibiscus', 'flowers?'], ['mushroom', 'mushrooms?|fungi|fungus'], ['desert', 'deserts?'],
    ['globe-showing-asia-australia', 'the earth|earth\'s|the world'], ['world-map', 'maps?(?! each)'], ['ringed-planet', 'planets?|solar system'], ['rocket', 'rockets?|astronauts?|outer space'],
    // science
    ['telescope', 'telescopes?'], ['microscope', 'microscopes?'], ['test-tube', 'test tubes?|chemical reactions?|experiments?'], ['dna', 'dna|genes?|chromosomes?'], ['atom-symbol', 'atoms?'],
    ['magnet', 'magnets?|magnetism|magnetic'], ['thermometer', 'thermometers?|temperatures?'], ['rock', 'rocks?|stones?|minerals?'], ['leaf', 'leaf|leaves(?= are| grow| on)'], ['microbe', 'germs?|bacteria|virus(?:es)?(?!.*\\b(?:file|program|computer|software)s?\\b)|microbes?'],
    // body and health
    ['eye', 'eyes?(?!-catching)'], ['ear', 'ears?'], ['nose', 'nose'], ['mouth', 'mouth'], ['tooth', 'tooth|teeth'], ['bone', 'bones?|skeletons?'], ['brain', 'brains?(?!storm)'], ['lungs', 'lungs?|breathing'],
    ['anatomical-heart', 'the heart|heart(?:beat| rate)'], ['drop-of-blood', 'blood'], ['flexed-biceps', 'muscles?'], ['soap', 'soap|wash(?:ing)? (?:your )?hands'], ['toothbrush', 'toothbrush|brush(?:ing)? (?:your )?teeth'],
    ['stethoscope', 'doctors?|nurses?'], ['hospital', 'hospitals?'], ['syringe', 'vaccines?|vaccination'],
    // places
    ['school', 'schools?'], ['house', 'houses?|a home|at home'], ['books', 'librar(?:y|ies)'], ['convenience-store', 'shops?|supermarkets?'], ['factory', 'factor(?:y|ies)'], ['castle', 'castles?'], ['tent', 'tents?'],
    // getting about
    ['bus', 'bus(?:es)?'], ['automobile', 'cars?'], ['bicycle', 'bicycles?|bikes?'], ['locomotive', '(?:a|the) train'], ['airplane', 'aeroplanes?|airplanes?'], ['sailboat', 'boats?'], ['ship', 'ships?'],
    ['helicopter', 'helicopters?'], ['ambulance', 'ambulances?'], ['tractor', 'tractors?'], ['delivery-truck', 'lorr(?:y|ies)|trucks?'],
    // computers
    ['computer-mouse', 'computer mouse|the mouse|a mouse'], ['keyboard', 'keyboards?'], ['printer', 'printers?'], ['desktop-computer', 'monitors? (?:shows|displays)|the screen'], ['mobile-phone', 'mobile phones?|smartphones?|phones?'],
    ['laptop', 'computers?|laptops?'], ['robot', 'robots?'], ['file-folder', 'folders?'], ['globe-with-meridians', 'internet|websites?|web ?pages?|world wide web'], ['magnifying-glass-tilted-left', 'search engines?|magnifying glass'],
    ['locked', 'passwords?'], ['television', 'television|tv'], ['video-game', 'video games?|computer games?'],
    // everyday things
    ['open-book', 'books?|story|stories'], ['newspaper', 'newspapers?'], ['pencil', 'pencils?'], ['crayon', 'crayons?'], ['straight-ruler', 'a ruler'], ['scissors', 'scissors'], ['envelope', 'envelopes?|e?-?mails?'],
    ['spiral-calendar', 'calendars?|days of the week|months of the year'], ['alarm-clock', 'clocks?|o\'clock'], ['coin', 'coins?|money|rupees?'], ['balance-scale', 'weighs?(?! up)|weighing(?! up)|balance scale'], ['light-bulb', '(?:light )?bulbs?|lamps?'],
    ['battery', 'batter(?:y|ies)'], ['artist-palette', 'paint(?:s|ing|ings)?|colou?rs'], ['musical-note', 'music|songs?|sing(?:s|ing)?'], ['drum', 'drums?'], ['guitar', 'guitars?'], ['bell', '(?:a|the) bell|bells'],
    ['soccer-ball', 'football|(?:a|the) ball|balls'], ['cricket-game', 'cricket'], ['kite', 'kites?'], ['balloon', 'balloons?'], ['wrapped-gift', '(?:a|the) gift|gifts'], ['umbrella', 'umbrellas?'], ['backpack', '(?:school )?bags?'],
    ['t-shirt', 'shirts?|clothes|clothing'], ['running-shoe', 'shoes?'], ['wastebasket', 'rubbish|dustbins?'], ['recycling-symbol', 'recycl(?:e|es|ed|ing)'],
    // shapes
    ['red-circle', '(?:a|the) circle|circles'], ['blue-square', '(?:a|the) square(?! (?:number|root|of|metre|centimetre|unit))|squares(?! (?:number|of))'], ['red-triangle', 'triangles?'],
    ['people-hugging', '(?<!word )(?:family|families(?! of))'], ['baby', 'bab(?:y|ies)'],
];

// Broad words lose to anything more exact on the same card ("a dog is an animal").
const BROAD = [
    ['paw-prints', 'animals?|pets?'], ['fork-and-knife-with-plate', 'food|meals?'], ['grapes', 'fruits?'], ['leafy-green', 'vegetables?'],
];

// Tamil words. Short words must match whole; longer stems also match with endings.
const TAMIL = [
    ['cat-face', ['பூனை']], ['dog-face', ['நாய்', 'நாயை', 'நாய்க']], ['elephant', ['யானை']], ['lion', ['சிங்கம்', 'சிங்கத்']], ['tiger-face', ['புலி'], true], ['monkey', ['குரங்']], ['cow', ['மாடு', 'பசு'], true], ['goat', ['ஆடு'], true],
    ['bird', ['பறவை']], ['parrot', ['கிளி'], true], ['peacock', ['மயில்'], true], ['fish', ['மீன்'], true], ['sun', ['சூரிய']], ['crescent-moon', ['நிலா', 'நிலவு'], true], ['star', ['நட்சத்திர']],
    ['cloud-with-rain', ['மழை']], ['water-wave', ['கடல்', 'கடலில்'], true], ['mountain', ['மலை'], true], ['droplet', ['தண்ணீர்', 'நீர்'], true], ['fire', ['நெருப்பு'], true], ['deciduous-tree', ['மரம்', 'மரத்த', 'மரங்க']], ['hibiscus', ['பூ', 'பூக்கள்', 'மலர்'], true],
    ['banana', ['வாழைப்பழ']], ['mango', ['மாம்பழ', 'மாங்கா']], ['house', ['வீடு', 'வீட்டில்', 'வீட்டு'], true], ['school', ['பள்ளி']], ['open-book', ['புத்தக']], ['eye', ['கண்', 'கண்கள்'], true], ['ear', ['காது', 'காதுகள்'], true], ['nose', ['மூக்கு'], true], ['tooth', ['பல்', 'பற்கள்'], true],
    ['bus', ['பேருந்']], ['airplane', ['விமான']], ['ship', ['கப்பல்']], ['laptop', ['கணினி']], ['spiral-calendar', ['கிழமை']],
    ['leaf', ['இலை'], true], ['red-apple', ['ஆப்பிள்']], ['banana', ['வாழைப்பழம்']], ['glass-of-milk', ['பால்'], true], ['cloud', ['வானம்'], true], ['cow', ['பசு'], true], ['people-hugging', ['குடும்ப']],
];

const compile = (list) => list.map(([file, words]) => [file, new RegExp(`(?<![\\p{L}\\p{N}-])(?:${words})(?![\\p{L}\\p{N}])`, 'giu')]);
const EXACT = compile(THINGS);
const GENERAL = compile(BROAD);

function firstMatches(list, text) {
    const found = [];
    for (const [file, pattern] of list) {
        pattern.lastIndex = 0;
        const match = pattern.exec(text);
        if (match) found.push({ file, at: match.index });
    }
    return found.sort((a, b) => a.at - b.at);
}

function english(text) {
    // In "The letter A says 'ah', like in apple" the example is the thing to show.
    const example = /\b(?:letter|sound|vowel|consonant)/i.test(text) && text.match(/\b(?:like(?: in)?|such as|for example,?|as in)\s+(.*)/i);
    if (example) {
        const found = firstMatches(EXACT, example[1])[0];
        if (found && found.at <= 6) return found.file;
    }
    return (firstMatches(EXACT, text)[0] || firstMatches(GENERAL, text)[0])?.file || null;
}

function tamil(text) {
    const words = text.split(/[^\u0B80-\u0BFF]+/).filter(Boolean);
    for (const word of words) {
        const found = TAMIL.find(([, forms, whole]) => forms.some((form) => (whole ? word === form : word.startsWith(form))));
        if (found) return found[0];
    }
    return null;
}

/** `lesson` is the whole lesson's text, for words the card alone leaves open. */
export function lessonPicture(sentence, lesson = '') {
    const text = String(sentence || '');
    const file = /[\u0B80-\u0BFF]/.test(text) ? tamil(text) || english(text) : english(text);
    // A lesson about cheese is about the animal, not the one on the desk.
    return file === 'computer-mouse' && /\bcheese\b/i.test(lesson) ? 'mouse-face' : file;
}

export const PICTURE_FILES = [...new Set([...THINGS, ...BROAD, ...TAMIL].map(([file]) => file)), 'mouse-face'];
