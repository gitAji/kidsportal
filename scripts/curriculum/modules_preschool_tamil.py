# Pre-school Tamil: the rest of the vowels, then first words.
NEW_SUBJECTS = {}


def L(name, title, lesson, english, quiz, exam):
    return {'name': name, 'title': title, 'lesson': lesson, 'english': english, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('tamil-0', 2, 'உயிர் எழுத்துகள்', [
        L('உ, ஊ', 'உ and ஊ',
          ['இது உ.', 'உ, உப்பு.', 'உ, உரல்.', 'இது ஊ.', 'ஊ, ஊஞ்சல்.', 'ஊ, ஊசி.'],
          ['This is the letter உ.', 'உ is for உப்பு (salt).', 'உ is for உரல் (grinding stone).', 'This is the letter ஊ.', 'ஊ is for ஊஞ்சல் (swing).', 'ஊ is for ஊசி (needle).'],
          """"உப்பு" எந்த எழுத்தில் தொடங்குகிறது?|உ|ஊ|அ;;Which letter does "உப்பு" (salt) start with?|உ|ஊ|அ
             "ஊஞ்சல்" எந்த எழுத்தில் தொடங்குகிறது?|ஊ|உ|இ;;Which letter does "ஊஞ்சல்" (swing) start with?|ஊ|உ|இ
             எது "உ" எழுத்தில் தொடங்கும்?|உரல்|ஆடு|இலை;;Which word starts with உ?|Grinding stone (உரல்)|Goat (ஆடு)|Leaf (இலை)
             எது "ஊ" எழுத்தில் தொடங்கும்?|ஊசி|அணில்|ஈசல்;;Which word starts with ஊ?|Needle (ஊசி)|Squirrel (அணில்)|Winged termite (ஈசல்)""",
          """நாம் எதில் ஆடுவோம்?|ஊஞ்சல்|உப்பு|ஊசி;;What do we swing on?|Swing (ஊஞ்சல்)|Salt (உப்பு)|Needle (ஊசி)
             உணவில் சுவைக்கு எதைச் சேர்ப்போம்?|உப்பு|உரல்|ஊஞ்சல்;;What do we add to food for taste?|Salt (உப்பு)|Grinding stone (உரல்)|Swing (ஊஞ்சல்)
             தைக்க உதவுவது எது?|ஊசி|உப்பு|உரல்;;What helps us sew?|Needle (ஊசி)|Salt (உப்பு)|Grinding stone (உரல்)
             "உ" என்பதற்குப் பிறகு வரும் எழுத்து எது?|ஊ|ஆ|எ;;Which letter comes after "உ"?|ஊ|ஆ|எ"""),
        L('எ, ஏ', 'எ and ஏ',
          ['இது எ.', 'எ, எலி.', 'எ, எறும்பு.', 'இது ஏ.', 'ஏ, ஏணி.', 'ஏ, ஏரி.'],
          ['This is the letter எ.', 'எ is for எலி (mouse).', 'எ is for எறும்பு (ant).', 'This is the letter ஏ.', 'ஏ is for ஏணி (ladder).', 'ஏ is for ஏரி (lake).'],
          """"எலி" எந்த எழுத்தில் தொடங்குகிறது?|எ|ஏ|ஐ;;Which letter does "எலி" (mouse) start with?|எ|ஏ|ஐ
             "ஏணி" எந்த எழுத்தில் தொடங்குகிறது?|ஏ|எ|உ;;Which letter does "ஏணி" (ladder) start with?|ஏ|எ|உ
             எது "எ" எழுத்தில் தொடங்கும்?|எறும்பு|ஊஞ்சல்|ஆமை;;Which word starts with எ?|Ant (எறும்பு)|Swing (ஊஞ்சல்)|Tortoise (ஆமை)
             எது "ஏ" எழுத்தில் தொடங்கும்?|ஏரி|உரல்|இளநீர்;;Which word starts with ஏ?|Lake (ஏரி)|Grinding stone (உரல்)|Young coconut (இளநீர்)""",
          """மேலே ஏற உதவுவது எது?|ஏணி|எலி|ஏரி;;What helps us climb up?|Ladder (ஏணி)|Mouse (எலி)|Lake (ஏரி)
             மிகச் சிறியது எது?|எறும்பு|ஏரி|ஏணி;;Which is the smallest?|Ant (எறும்பு)|Lake (ஏரி)|Ladder (ஏணி)
             தண்ணீர் நிறைந்திருப்பது எது?|ஏரி|ஏணி|எலி;;Which is full of water?|Lake (ஏரி)|Ladder (ஏணி)|Mouse (எலி)
             "எ" என்பதற்குப் பிறகு வரும் எழுத்து எது?|ஏ|ஈ|ஒ;;Which letter comes after "எ"?|ஏ|ஈ|ஒ"""),
        L('ஐ, ஒ', 'ஐ and ஒ',
          ['இது ஐ.', 'ஐ, ஐந்து.', 'இது ஒ.', 'ஒ, ஒன்று.', 'ஒ, ஒட்டகம்.'],
          ['This is the letter ஐ.', 'ஐ is for ஐந்து (five).', 'This is the letter ஒ.', 'ஒ is for ஒன்று (one).', 'ஒ is for ஒட்டகம் (camel).'],
          """"ஐந்து" எந்த எழுத்தில் தொடங்குகிறது?|ஐ|ஒ|ஏ;;Which letter does "ஐந்து" (five) start with?|ஐ|ஒ|ஏ
             "ஒட்டகம்" எந்த எழுத்தில் தொடங்குகிறது?|ஒ|ஐ|எ;;Which letter does "ஒட்டகம்" (camel) start with?|ஒ|ஐ|எ
             எது "ஒ" எழுத்தில் தொடங்கும்?|ஒன்று|ஐந்து|ஏணி;;Which word starts with ஒ?|One (ஒன்று)|Five (ஐந்து)|Ladder (ஏணி)
             எது "ஐ" எழுத்தில் தொடங்கும்?|ஐந்து|ஒன்று|எலி;;Which word starts with ஐ?|Five (ஐந்து)|One (ஒன்று)|Mouse (எலி)""",
          """பாலைவனத்தில் நடப்பது எது?|ஒட்டகம்|எறும்பு|ஆமை;;Which walks in the desert?|Camel (ஒட்டகம்)|Ant (எறும்பு)|Tortoise (ஆமை)
             ஒரு கையில் எத்தனை விரல்கள்?|ஐந்து|ஒன்று|பத்து;;How many fingers on one hand?|Five (ஐந்து)|One (ஒன்று)|Ten (பத்து)
             நமக்கு எத்தனை மூக்கு?|ஒன்று|ஐந்து|இரண்டு;;How many noses do we have?|One (ஒன்று)|Five (ஐந்து)|Two (இரண்டு)
             இவற்றில் எண் எது?|ஐந்து|ஒட்டகம்|ஏரி;;Which of these is a number?|Five (ஐந்து)|Camel (ஒட்டகம்)|Lake (ஏரி)"""),
        L('ஓ, ஔ', 'ஓ and ஔ',
          ['இது ஓ.', 'ஓ, ஓடம்.', 'ஓ, ஓநாய்.', 'இது ஔ.', 'ஔ, ஔவையார்.'],
          ['This is the letter ஓ.', 'ஓ is for ஓடம் (boat).', 'ஓ is for ஓநாய் (wolf).', 'This is the letter ஔ.', 'ஔ is for ஔவையார் (Avvaiyar, a Tamil poet).'],
          """"ஓடம்" எந்த எழுத்தில் தொடங்குகிறது?|ஓ|ஔ|ஒ;;Which letter does "ஓடம்" (boat) start with?|ஓ|ஔ|ஒ
             "ஔவையார்" எந்த எழுத்தில் தொடங்குகிறது?|ஔ|ஓ|அ;;Which letter does "ஔவையார்" (Avvaiyar) start with?|ஔ|ஓ|அ
             எது "ஓ" எழுத்தில் தொடங்கும்?|ஓநாய்|ஒட்டகம்|ஊசி;;Which word starts with ஓ?|Wolf (ஓநாய்)|Camel (ஒட்டகம்)|Needle (ஊசி)
             எது "ஔ" எழுத்தில் தொடங்கும்?|ஔவையார்|ஓடம்|ஐந்து;;Which word starts with ஔ?|Avvaiyar (ஔவையார்)|Boat (ஓடம்)|Five (ஐந்து)""",
          """தண்ணீரில் செல்வது எது?|ஓடம்|ஏணி|உரல்;;Which travels on water?|Boat (ஓடம்)|Ladder (ஏணி)|Grinding stone (உரல்)
             காட்டில் வாழும் விலங்கு எது?|ஓநாய்|ஓடம்|ஊஞ்சல்;;Which animal lives in the forest?|Wolf (ஓநாய்)|Boat (ஓடம்)|Swing (ஊஞ்சல்)
             பாட்டுகள் எழுதிய பாட்டி யார்?|ஔவையார்|ஓநாய்|ஒட்டகம்;;Which grandmother wrote poems?|Avvaiyar (ஔவையார்)|Wolf (ஓநாய்)|Camel (ஒட்டகம்)
             "ஒ" என்பதற்குப் பிறகு வரும் எழுத்து எது?|ஓ|ஐ|ஊ;;Which letter comes after "ஒ"?|ஓ|ஐ|ஊ"""),
    ]),
    ('tamil-0', 3, 'என் உலகம்', [
        L('எண்கள்', 'Numbers',
          ['ஒன்று.', 'இரண்டு.', 'மூன்று.', 'நான்கு.', 'ஐந்து.', 'எண்ணிப் பழகுவோம்.'],
          ['One.', 'Two.', 'Three.', 'Four.', 'Five.', 'Let us practise counting.'],
          """ஒன்றுக்குப் பிறகு வரும் எண் எது?|இரண்டு|நான்கு|ஐந்து;;Which number comes after one?|Two (இரண்டு)|Four (நான்கு)|Five (ஐந்து)
             இரண்டுக்குப் பிறகு வரும் எண் எது?|மூன்று|ஒன்று|ஐந்து;;Which number comes after two?|Three (மூன்று)|One (ஒன்று)|Five (ஐந்து)
             மூன்றுக்குப் பிறகு வரும் எண் எது?|நான்கு|இரண்டு|ஒன்று;;Which number comes after three?|Four (நான்கு)|Two (இரண்டு)|One (ஒன்று)
             நமக்கு எத்தனை கண்கள்?|இரண்டு|ஒன்று|மூன்று;;How many eyes do we have?|Two (இரண்டு)|One (ஒன்று)|Three (மூன்று)""",
          """நான்குக்குப் பிறகு வரும் எண் எது?|ஐந்து|மூன்று|இரண்டு;;Which number comes after four?|Five (ஐந்து)|Three (மூன்று)|Two (இரண்டு)
             மிகப் பெரிய எண் எது?|ஐந்து|இரண்டு|ஒன்று;;Which is the biggest number?|Five (ஐந்து)|Two (இரண்டு)|One (ஒன்று)
             மிகச் சிறிய எண் எது?|ஒன்று|நான்கு|மூன்று;;Which is the smallest number?|One (ஒன்று)|Four (நான்கு)|Three (மூன்று)
             ஒரு பூனைக்கு எத்தனை கால்கள்?|நான்கு|இரண்டு|ஐந்து;;How many legs does a cat have?|Four (நான்கு)|Two (இரண்டு)|Five (ஐந்து)"""),
        L('என் உடல்', 'My body',
          ['இது என் கண்.', 'இது என் காது.', 'இது என் மூக்கு.', 'இது என் வாய்.', 'இவை என் கைகள்.', 'இவை என் கால்கள்.'],
          ['This is my eye.', 'This is my ear.', 'This is my nose.', 'This is my mouth.', 'These are my hands.', 'These are my legs.'],
          """நாம் எதனால் பார்க்கிறோம்?|கண்|காது|கால்;;What do we see with?|Eye (கண்)|Ear (காது)|Leg (கால்)
             நாம் எதனால் கேட்கிறோம்?|காது|கண்|கை;;What do we hear with?|Ear (காது)|Eye (கண்)|Hand (கை)
             நாம் எதனால் நடக்கிறோம்?|கால்|வாய்|மூக்கு;;What do we walk with?|Leg (கால்)|Mouth (வாய்)|Nose (மூக்கு)
             நாம் எதனால் மணம் அறிகிறோம்?|மூக்கு|காது|கால்;;What do we smell with?|Nose (மூக்கு)|Ear (காது)|Leg (கால்)""",
          """நாம் எதனால் சாப்பிடுகிறோம்?|வாய்|காது|கண்;;What do we eat with?|Mouth (வாய்)|Ear (காது)|Eye (கண்)
             நாம் எதனால் கைதட்டுகிறோம்?|கை|மூக்கு|வாய்;;What do we clap with?|Hand (கை)|Nose (மூக்கு)|Mouth (வாய்)
             முகத்தில் இல்லாதது எது?|கால்|கண்|வாய்;;Which is not on the face?|Leg (கால்)|Eye (கண்)|Mouth (வாய்)
             காலணியை எதில் அணிவோம்?|கால்|கை|காது;;Where do we wear shoes?|Leg (கால்)|Hand (கை)|Ear (காது)"""),
        L('பழங்கள்', 'Fruits',
          ['இது மாம்பழம்.', 'இது வாழைப்பழம்.', 'இது பலாப்பழம்.', 'இது திராட்சை.', 'பழங்கள் உடலுக்கு நல்லவை.'],
          ['This is a mango.', 'This is a banana.', 'This is a jackfruit.', 'These are grapes.', 'Fruits are good for the body.'],
          """இவற்றில் பழம் எது?|மாம்பழம்|நாற்காலி|புத்தகம்;;Which of these is a fruit?|Mango (மாம்பழம்)|Chair (நாற்காலி)|Book (புத்தகம்)
             நீளமாகவும் மஞ்சளாகவும் இருக்கும் பழம் எது?|வாழைப்பழம்|திராட்சை|பலாப்பழம்;;Which fruit is long and yellow?|Banana (வாழைப்பழம்)|Grapes (திராட்சை)|Jackfruit (பலாப்பழம்)
             கொத்தாகக் காய்க்கும் சிறிய பழம் எது?|திராட்சை|மாம்பழம்|பலாப்பழம்;;Which small fruit grows in bunches?|Grapes (திராட்சை)|Mango (மாம்பழம்)|Jackfruit (பலாப்பழம்)
             மிகப் பெரிய பழம் எது?|பலாப்பழம்|திராட்சை|வாழைப்பழம்;;Which is the biggest fruit?|Jackfruit (பலாப்பழம்)|Grapes (திராட்சை)|Banana (வாழைப்பழம்)""",
          """தோலில் முள் போன்ற பகுதி உள்ள பழம் எது?|பலாப்பழம்|வாழைப்பழம்|திராட்சை;;Which fruit has a spiky skin?|Jackfruit (பலாப்பழம்)|Banana (வாழைப்பழம்)|Grapes (திராட்சை)
             பழங்கள் உடலுக்கு எப்படி?|நல்லவை|கெட்டவை|கனமானவை;;How are fruits for the body?|Good (நல்லவை)|Bad (கெட்டவை)|Heavy (கனமானவை)
             சாப்பிடும் முன் பழத்தை என்ன செய்ய வேண்டும்?|கழுவ வேண்டும்|வீச வேண்டும்|மறைக்க வேண்டும்;;What should we do to fruit before eating?|Wash it (கழுவ வேண்டும்)|Throw it (வீச வேண்டும்)|Hide it (மறைக்க வேண்டும்)
             "மா" மரத்தில் காய்ப்பது எது?|மாம்பழம்|வாழைப்பழம்|திராட்சை;;What grows on the "மா" tree?|Mango (மாம்பழம்)|Banana (வாழைப்பழம்)|Grapes (திராட்சை)"""),
        L('பறவைகள்', 'Birds',
          ['இது காகம்.', 'இது கிளி.', 'இது மயில்.', 'இது கோழி.', 'பறவைகளுக்கு இறக்கைகள் உண்டு.'],
          ['This is a crow.', 'This is a parrot.', 'This is a peacock.', 'This is a hen.', 'Birds have wings.'],
          """கருப்பு நிறப் பறவை எது?|காகம்|கிளி|மயில்;;Which bird is black?|Crow (காகம்)|Parrot (கிளி)|Peacock (மயில்)
             பச்சை நிறப் பறவை எது?|கிளி|காகம்|கோழி;;Which bird is green?|Parrot (கிளி)|Crow (காகம்)|Hen (கோழி)
             அழகான தோகை உள்ள பறவை எது?|மயில்|காகம்|கோழி;;Which bird has a beautiful tail?|Peacock (மயில்)|Crow (காகம்)|Hen (கோழி)
             நமக்கு முட்டை தரும் பறவை எது?|கோழி|மயில்|கிளி;;Which bird gives us eggs?|Hen (கோழி)|Peacock (மயில்)|Parrot (கிளி)""",
          """பறவைகள் எதனால் பறக்கின்றன?|இறக்கை|காது|வால் மட்டும்;;What do birds fly with?|Wings (இறக்கை)|Ears (காது)|Only the tail (வால் மட்டும்)
             "கா கா" என்று கரையும் பறவை எது?|காகம்|கோழி|கிளி;;Which bird says "kaa kaa"?|Crow (காகம்)|Hen (கோழி)|Parrot (கிளி)
             பறவைகள் எங்கே கூடு கட்டும்?|மரத்தில்|தண்ணீருக்குள்|படுக்கையில்;;Where do birds build nests?|In trees (மரத்தில்)|Under water (தண்ணீருக்குள்)|In a bed (படுக்கையில்)
             இவற்றில் பறவை எது?|மயில்|பசு|மீன்;;Which of these is a bird?|Peacock (மயில்)|Cow (பசு)|Fish (மீன்)"""),
    ]),
]
