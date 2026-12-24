// What a Tamil game says, in Tamil until the child asks for English. Keys are
// the English strings the games and their rounds are written with. Anything not
// listed only loses its bracketed English gloss: "மாணவன் (student)" → "மாணவன்".
const TAMIL = {
  // Buttons and feedback
  'All sorted!': 'எல்லாம் சரியாகப் பிரித்தாய்!',
  'Gentle Hint': 'ஒரு குறிப்பு',
  'Think about "{word}" — which group does it belong in?': 'இந்தச் சொல் எந்தக் குழுவைச் சேர்ந்தது என்று யோசி: {word}',
  'Yes! {word} is a {group}.': 'ஆம்! {word} – {group}.',
  '{word} is a {group}': '{word} – {group}',
  'Not quite — try a different group!': 'அது இல்லை. வேறு குழுவை முயற்சி செய்!',
  'Done!': 'முடிந்தது!',
  'Next Round': 'அடுத்த சுற்று',
  'Tap words below to build the sentence': 'வாக்கியம் அமைக்கக் கீழே உள்ள சொற்களைத் தொடு',
  'Start over': 'மீண்டும் தொடங்கு',
  'Tap the steps in the order they should happen': 'சரியான வரிசையில் ஒவ்வொன்றாகத் தொடு',
  "Great job — that's the right order!": 'அருமை! இதுதான் சரியான வரிசை!',
  'Think about what happens first, then what comes next.': 'முதலில் வருவது எது, அடுத்து வருவது எது என்று யோசி.',
  "Well done! That's the right order: {steps}.": 'அருமை! இதுதான் சரியான வரிசை: {steps}.',
  "That's not quite the order — let's try again!": 'வரிசை சரியில்லை. மீண்டும் முயற்சி செய்வோம்!',
  'The right order is: {steps}.': 'சரியான வரிசை: {steps}.',
  'Tap each card to hear the word': 'சொல்லைக் கேட்க ஒவ்வொரு அட்டையையும் தொடு',
  'Tap to find out!': 'தொட்டுப் பார்!',
  'What could this be? Think, then tap to find out!': 'இது என்னவாக இருக்கும்? யோசித்துவிட்டுத் தொட்டுப் பார்!',
  "That's it!": 'சரி!',
  'Try again!': 'மீண்டும் முயற்சி செய்!',
  'Not quite — try another one!': 'அது இல்லை. வேறொன்றை முயற்சி செய்!',
  "That's not the safest choice — try again!": 'அது நல்ல தேர்வு இல்லை. மீண்டும் முயற்சி செய்!',

  // Sorting games
  'Sort each பெயர்ச்சொல் (naming word): is it a Person, a Place, or a Thing?': 'ஒவ்வொரு பெயர்ச்சொல்லும் ஆளா, இடமா, பொருளா? பிரித்துப் போடு.',
  'Sort each வினைச்சொல் (verb) by who is doing it: நான் (I), அவன் (he), or அவள் (she)': 'செயலைச் செய்வது யார்? நான், அவன், அவள் என்று பிரித்துப் போடு.',
  'Sort each word: is it a Describing Word (பெயரடை) or a Naming Word (பெயர்ச்சொல்)?': 'ஒவ்வொரு சொல்லும் பெயரடையா, பெயர்ச்சொல்லா?',
  'Sort each phrase: does it start a Tamil letter, or end one?': 'ஒவ்வொரு தொடரும் கடிதத்தின் தொடக்கத்தில் வருமா, முடிவில் வருமா?',
  'Sort each word: is it a Noun (பெயர்ச்சொல்) or a Pronoun (பிரதிபெயர்)?': 'ஒவ்வொரு சொல்லும் பெயர்ச்சொல்லா, பிரதிப்பெயரா?',
  'Sort each word: is it Singular (ஒருமை) or Plural (பன்மை)?': 'ஒவ்வொரு சொல்லும் ஒருமையா, பன்மையா?',
  'Sort each verb by its tense: Present, Past, or Future': 'ஒவ்வொரு வினைச்சொல்லும் எந்தக் காலம்: நிகழ்காலம், இறந்தகாலம், எதிர்காலம்?',
  'Sort each Tamil verb form: இறந்தகாலம் (Past), நிகழ்காலம் (Present), or எதிர்காலம் (Future)?': 'ஒவ்வொரு வினைச்சொல்லும் எந்தக் காலம்: இறந்தகாலம், நிகழ்காலம், எதிர்காலம்?',
  'Sort each word pair: are they Synonyms (ஒத்த சொற்கள்) or Antonyms (எதிர்ச்சொற்கள்)?': 'ஒவ்வொரு சொல் இணையும் ஒத்த சொற்களா, எதிர்ச்சொற்களா?',
  'Sort each Tamil consonant into its group: வல்லினம், மெல்லினம், or இடையினம்': 'ஒவ்வொரு மெய்யெழுத்தையும் அதன் இனத்தில் சேர்: வல்லினம், மெல்லினம், இடையினம்.',
  'Review: sort each verb by tense — Past, Present, or Future': 'மீள்பார்வை: ஒவ்வொரு வினைச்சொல்லையும் அதன் காலத்தில் சேர்.',
  'Review: are these pairs Synonyms or Antonyms?': 'மீள்பார்வை: இவை ஒத்த சொற்களா, எதிர்ச்சொற்களா?',
  'Review: sort each consonant by group — வல்லினம் or மெல்லினம்': 'மீள்பார்வை: ஒவ்வொரு எழுத்தும் வல்லினமா, மெல்லினமா?',
  'Sort each verb form by tense: Past, Present, or Future': 'ஒவ்வொரு வினைச்சொல்லும் எந்தக் காலம்: இறந்தகாலம், நிகழ்காலம், எதிர்காலம்?',

  'மாணவன் and அம்மா name people. சென்னை and பள்ளி name places. மேசை, புத்தகம் and நாய் name things.': 'மாணவன், அம்மா என்பவை ஆட்களின் பெயர்கள். சென்னை, பள்ளி என்பவை இடங்களின் பெயர்கள். மேசை, புத்தகம், நாய் என்பவை மற்றவற்றின் பெயர்கள்.',
  'Look at the ending: -கிறேன் = நான் (I), -கிறான் = அவன் (he), -கிறாள் = அவள் (she).': 'சொல்லின் முடிவைப் பார்: கிறேன் என்றால் நான், கிறான் என்றால் அவன், கிறாள் என்றால் அவள்.',
  'அழகான, பெரிய, சிறிய and சிவப்பு describe things. பூ, புத்தகம் and நாய் name things.': 'அழகான, பெரிய, சிறிய, சிவப்பு என்பவை பண்பைச் சொல்லும். பூ, புத்தகம், நாய் என்பவை பெயர்கள்.',
  "அன்புள்ள means 'Dear' — letters start with it. உன் அன்பு means 'Your loving' — letters end with it.": 'கடிதம் அன்புள்ள என்று தொடங்கும். உன் அன்பு என்று முடியும்.',
  'A noun names a person, place or thing. A pronoun replaces a noun, like naan (I), nee (you), avan (he), aval (she).': 'பெயர்ச்சொல் ஒன்றின் பெயரைச் சொல்லும். நான், நீ, அவன், அவள் என்பவை பெயருக்குப் பதிலாக வரும் பிரதிப்பெயர்கள்.',
  "Plural Tamil words usually end in '-gal'.": 'பன்மைச் சொற்கள் பெரும்பாலும் கள் என்று முடியும்.',
  '-giren/-kiren endings are present, -tten is past, -uven is future.': 'கிறேன் நிகழ்காலம், ட்டேன் இறந்தகாலம், வேன் எதிர்காலம்.',
  'சென்ற/படித்த endings = past. செல்கிற/படிக்கிற endings = present. செல்வே/படிப்பே endings = future.': 'சென்ற, படித்த என்பவை இறந்தகாலம். செல்கிற, படிக்கிற என்பவை நிகழ்காலம். செல்வேன், படிப்பேன் என்பவை எதிர்காலம்.',
  'Synonyms mean almost the same thing. Antonyms mean the opposite.': 'ஒத்த சொற்கள் ஏறக்குறைய ஒரே பொருள் தரும். எதிர்ச்சொற்கள் எதிரான பொருள் தரும்.',
  'வல்லினம் = hard sounds. மெல்லினம் = soft/nasal sounds. இடையினம் = medium sounds.': 'வல்லினம் வன்மையாக ஒலிக்கும். மெல்லினம் மென்மையாக மூக்கொலியோடு ஒலிக்கும். இடையினம் இரண்டுக்கும் இடையில் ஒலிக்கும்.',
  'Look at the middle of the word: த் and ட் show the past, கிறு the present, வ் and ப் the future.': 'சொல்லின் நடுவில் பார்: த், ட் இறந்தகாலம்; கிறு நிகழ்காலம்; வ், ப் எதிர்காலம்.',

  'Person': 'ஆள்',
  'Place': 'இடம்',
  'Thing': 'பொருள்',
  'Adjective (பெயரடை)': 'பெயரடை',
  'Noun (பெயர்ச்சொல்)': 'பெயர்ச்சொல்',
  'Pronoun (பிரதிபெயர்)': 'பிரதிப்பெயர்',
  'Singular (ஒருமை)': 'ஒருமை',
  'Plural (பன்மை)': 'பன்மை',
  'Opening (Start)': 'தொடக்கம்',
  'Closing (End)': 'முடிவு',
  'Present': 'நிகழ்காலம்',
  'Past': 'இறந்தகாலம்',
  'Future': 'எதிர்காலம்',
  'Synonyms': 'ஒத்த சொற்கள்',
  'Antonyms': 'எதிர்ச்சொற்கள்',

  // Sentence building
  'Tap the words in order to build the Tamil sentence (I eat fruit)': 'சொற்களை வரிசையாகத் தொட்டு வாக்கியம் அமை.',
  'Tap the words in order to build the Tamil sentence (I laugh)': 'சொற்களை வரிசையாகத் தொட்டு வாக்கியம் அமை.',

  // Punctuation
  'Pick the mark that finishes this statement': 'இந்த வாக்கியத்தை முடிக்கும் குறியைத் தேர்ந்தெடு',
  'Pick the mark that finishes this question': 'இந்தக் கேள்வியை முடிக்கும் குறியைத் தேர்ந்தெடு',
  'Pick the mark that finishes this exclamation': 'இந்த வியப்பு வாக்கியத்தை முடிக்கும் குறியைத் தேர்ந்தெடு',
  'Pick the mark that pauses this sentence before a question': 'கேள்விக்கு முன் சற்று நிறுத்தும் குறியைத் தேர்ந்தெடு',
  'Pick the mark that separates these list items': 'பட்டியலில் உள்ளவற்றைப் பிரிக்கும் குறியைத் தேர்ந்தெடு',

  // Aathichudi situations
  "Your friend makes you really angry. What does Auvaiyar's saying 'ஆறுவது சினம்' (let your anger cool down) teach you to do?": "நண்பர் ஒருவர் உனக்கு மிகுந்த கோபம் வரச் செய்கிறார். 'ஆறுவது சினம்' என்னும் ஔவையார் வாக்கு உன்னை என்ன செய்யச் சொல்கிறது?",
  "You have an extra toy and a classmate has none. What does 'ஈவது விலக்கேல்' (do not stop someone from giving) remind us to do?": "உன்னிடம் கூடுதலாக ஒரு பொம்மை உள்ளது. உன் வகுப்புத் தோழரிடம் எதுவும் இல்லை. 'ஈவது விலக்கேல்' என்ன நினைவூட்டுகிறது?",
  "You're halfway through a hard puzzle and want to quit. What does 'ஊக்கமது கைவிடேல்' (never give up your effort) tell you to do?": "கடினமான புதிர் பாதியில் உள்ளது. விட்டுவிடலாம் என்று தோன்றுகிறது. 'ஊக்கமது கைவிடேல்' என்ன சொல்கிறது?",
  "You see a chance to do a good deed today. What does 'அறம் செய விரும்பு' (wish to do good deeds) teach you to do?": "இன்று ஒரு நல்ல செயல் செய்ய வாய்ப்புக் கிடைக்கிறது. 'அறம் செய விரும்பு' என்ன கற்பிக்கிறது?",
  'Let your anger cool down and calm yourself': 'கோபத்தைத் தணித்து அமைதியாக இரு',
  'Yell back right away': 'உடனே திருப்பிக் கத்து',
  'Stay angry for the rest of the day': 'நாள் முழுவதும் கோபமாகவே இரு',
  'Stop your friend from sharing with others': 'நண்பர் மற்றவர்களுடன் பகிர்வதைத் தடு',
  'Let people give and share generously': 'பிறர் கொடுப்பதையும் பகிர்வதையும் தடுக்காதே',
  'Keep everything for yourself': 'எல்லாவற்றையும் நீயே வைத்துக்கொள்',
  'Give up right away': 'உடனே விட்டுவிடு',
  'Keep trying and never give up your effort': 'முயற்சியைக் கைவிடாமல் தொடர்ந்து செய்',
  'Ask someone else to finish it for you': 'வேறொருவரை முடித்துத் தரச் சொல்',
  'Ignore the chance to help': 'உதவும் வாய்ப்பைக் கண்டுகொள்ளாதே',
  'Wish to do good deeds and act on it': 'நல்லது செய்ய விரும்பு; அதைச் செய்',
  'Wait for someone else to do it': 'வேறொருவர் செய்யட்டும் என்று காத்திரு',
  "'ஆறுவது சினம்' means 'let your anger cool down' — it reminds us not to stay angry.": "'ஆறுவது சினம்' என்றால் கோபம் தணிய வேண்டும் என்பது பொருள். கோபத்தை நீட்டிக்கக் கூடாது.",
  "'ஈவது விலக்கேல்' means 'do not stop someone from giving to others' — it teaches us to support generosity.": "'ஈவது விலக்கேல்' என்றால் ஒருவர் பிறருக்குக் கொடுப்பதைத் தடுக்காதே என்பது பொருள்.",
  "'ஊக்கமது கைவிடேல்' means 'never give up your effort'.": "'ஊக்கமது கைவிடேல்' என்றால் முயற்சியை ஒருபோதும் கைவிடாதே என்பது பொருள்.",
  "'அறம் செய விரும்பு' means 'wish to do good deeds' — it's the very first saying in the Aathichudi.": "'அறம் செய விரும்பு' என்றால் நல்ல செயல்களைச் செய்ய விரும்பு என்பது பொருள். இது ஆத்திசூடியின் முதல் வாக்கு.",

  // Word card clues
  'You say this when you first see someone — hands together!': 'ஒருவரைப் பார்த்ததும் கைகூப்பி இதைச் சொல்வோம்!',
  'You say this when someone helps you or gives you something.': 'ஒருவர் உதவினாலோ ஏதாவது தந்தாலோ இதைச் சொல்வோம்.',
  "You ask this to find out if someone's doing well.": 'ஒருவர் நலமா என்று அறிய இதைக் கேட்போம்.',
  'You say this when you make a mistake or bump into someone.': 'தவறு செய்தாலோ ஒருவர் மீது இடித்தாலோ இதைச் சொல்வோம்.',
  'This bird is called to come eat rice in the song.': 'பாட்டில் சோறு உண்ண அழைக்கப்படும் பறவை இது.',
  'The song repeats this word to call the crow closer.': 'காகத்தை அருகே அழைக்கப் பாட்டில் திரும்பத் திரும்ப வரும் சொல் இது.',
  'This is what the lullaby calls the little one.': 'தாலாட்டில் குழந்தையை இப்படி அழைப்பார்கள்.',
  'This is the swaying, dancing motion in the lullaby.': 'தாலாட்டில் அசைந்து ஆடுவதைக் காட்டும் சொல் இது.',
  'Think of an elephant — is it big or small?': 'யானையை நினை. அது பெரியதா, சிறியதா?',
  "This idiom isn't about literal clapping — it describes a feeling!": 'இந்த மரபுத்தொடர் ஓர் உணர்வைக் குறிக்கிறது!',
  'Say this to agree with a plan.': 'ஒரு திட்டத்தை ஏற்கும்போது இதைச் சொல்.',
  'Say this when someone apologizes to you.': 'ஒருவர் உன்னிடம் மன்னிப்புக் கேட்டால் இதைச் சொல்.',
  'Say this when you make a mistake.': 'நீ தவறு செய்தால் இதைச் சொல்.',
  'Think: பள்ளி (school) + கூடம் (hall)': 'யோசி: பள்ளி + கூடம்',
  'Think: மாம் (mango tree) + பழம் (fruit)': 'யோசி: மா + பழம்',
  'Think: பூ (flower) + தோட்டம் (garden/grove)': 'யோசி: பூ + தோட்டம்',
  'Think: நூல் (book) + நிலையம் (place)': 'யோசி: நூல் + நிலையம்',
  "Used in 'இது என்ன?' (What is this?)": 'இது என்ன? என்ற கேள்வியில் வரும்.',
  "Used in 'அவர் யார்?' (Who is that?)": 'அவர் யார்? என்ற கேள்வியில் வரும்.',
};

const GLOSS = /\s*\([^)]*[A-Za-z][^)]*\)/g;
const fill = (text, values) => Object.entries(values || {}).reduce((out, [key, value]) => out.replace(`{${key}}`, value), text);

export function gameWords(lang, english) {
  const tamil = String(lang || '').startsWith('ta') && !english;
  return {
    tamil,
    // The game's own words: buttons, feedback and what it reads aloud.
    say: (text, values) => fill((tamil && TAMIL[text]) || text, values),
    // Words that come with a round: prompts, hints, group names, items.
    show: (text) => (tamil && typeof text === 'string' ? TAMIL[text] ?? text.replace(GLOSS, '') : text),
  };
}
