import ScenarioPicker from '@/app/components/ui/concept-visuals/ScenarioPicker';

// "What would you do?" / "what's the right response?" decision rounds for
// Tamil levels, built from each level's own lesson content in db.json.
// Kept in its own file (rather than lifeSkillsScenarios.js, which is
// scoped to Life Skills) so a new subject's wiring can't collide with
// another subject's new-visual PR landing on the same lines — see the
// comment in conceptVisuals.js for why that split exists.
const TA = 'ta-IN';
const entry = (rounds) => ({ Component: ScenarioPicker, props: { rounds, lang: TA } });

// Grade 2, level 8: Short Conversations — the lesson's own three
// exchange phrases, each as a situation + correct reply.
const SHORT_CONVERSATIONS = [
  { situation: 'ஒரு நண்பன் உன்னைச் சந்தித்து உன் பெயரைத் தெரிந்துகொள்ள விரும்புகிறான்.', options: ['நான் போறேன்', 'உன் பெயர் என்ன?', 'இது என்ன?'], correctIndex: 1, why: "ஒருவரின் பெயரைக் கேட்க 'உன் பெயர் என்ன?' என்று கேட்கிறோம்." },
  { situation: 'ஒருவர் உன்னிடம் "உன் பெயர் என்ன?" எனக் கேட்கிறார்.', options: ['நான் போறேன்', 'என் பெயர் ரவி', 'இது புத்தகம்'], correctIndex: 1, why: "பெயரைக் கேட்கும்போது 'என் பெயர் ...' என்று பதில் சொல்கிறோம்." },
  { situation: 'நண்பன் வேறு இடத்திற்குச் செல்கிறான் என நினைக்கிறாய். அவன் எங்கே செல்கிறான் எனக் கேட்க வேண்டும்.', options: ['நீ எங்கே போறே?', 'வணக்கம்', 'நலம் தானா?'], correctIndex: 0, why: "ஒருவர் எங்கே செல்கிறார் எனக் கேட்க 'நீ எங்கே போறே?' எனக் கேட்கிறோம்." },
];

// Grade 3, level 9: Aathichudi — Auvaiyar's Wisdom. Each round uses one
// of the four couplets the lesson actually quotes, with its own given
// translation — no proverbs invented beyond the lesson's own text.
const AATHICHUDI = [
  {
    situation: "Your friend makes you really angry. What does Auvaiyar's saying 'ஆறுவது சினம்' (let your anger cool down) teach you to do?",
    options: ['Let your anger cool down and calm yourself', 'Yell back right away', 'Stay angry for the rest of the day'],
    correctIndex: 0,
    why: "'ஆறுவது சினம்' means 'let your anger cool down' — it reminds us not to stay angry.",
  },
  {
    situation: "You have an extra toy and a classmate has none. What does 'ஈவது விலக்கேல்' (do not stop someone from giving) remind us to do?",
    options: ['Stop your friend from sharing with others', 'Let people give and share generously', 'Keep everything for yourself'],
    correctIndex: 1,
    why: "'ஈவது விலக்கேல்' means 'do not stop someone from giving to others' — it teaches us to support generosity.",
  },
  {
    situation: "You're halfway through a hard puzzle and want to quit. What does 'ஊக்கமது கைவிடேல்' (never give up your effort) tell you to do?",
    options: ['Give up right away', 'Keep trying and never give up your effort', 'Ask someone else to finish it for you'],
    correctIndex: 1,
    why: "'ஊக்கமது கைவிடேல்' means 'never give up your effort'.",
  },
  {
    situation: "You see a chance to do a good deed today. What does 'அறம் செய விரும்பு' (wish to do good deeds) teach you to do?",
    options: ['Ignore the chance to help', 'Wish to do good deeds and act on it', 'Wait for someone else to do it'],
    correctIndex: 1,
    why: "'அறம் செய விரும்பு' means 'wish to do good deeds' — it's the very first saying in the Aathichudi.",
  },
];

export default {
  'tamil-2-level-8-lesson': entry(SHORT_CONVERSATIONS),
  'tamil-3-level-9-lesson': entry(AATHICHUDI),
};
