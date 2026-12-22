// One set of voice rules for everything that narrates.
const PRIORITY = {
  en: [
    'Google UK English Female', 'Google UK English Male', 'Daniel', 'Serena', 'Kate',
    'Samantha', 'Google US English', 'Premium', 'Natural', 'Victoria', 'Fiona',
  ],
  ta: ['Google தமிழ்', 'Google Tamil', 'Valluvar', 'Pallavi', 'Premium', 'Natural'],
};

const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/;

const langCodeOf = (lang) => lang.split('-')[0].toLowerCase();

export function pickVoice(voices, lang) {
  const code = langCodeOf(lang);
  const candidates = voices.filter(v => v.lang.toLowerCase().startsWith(code));
  for (const namePart of PRIORITY[code] || []) {
    const match = candidates.find(v => v.name.includes(namePart));
    if (match) return match;
  }
  // Network-backed voices are usually far clearer than local ones.
  return candidates.find(v => !v.localService) || candidates[0];
}

// Voice lists load asynchronously, so ask early.
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
}

export function speakUtterance(utterance) {
  if (TAMIL_SCRIPT.test(utterance.text)) utterance.lang = 'ta-IN';
  const lang = utterance.lang || 'en-GB';
  const voice = pickVoice(window.speechSynthesis.getVoices(), lang);
  // Without a matching voice, anything but English would be mispronounced.
  if (!voice && langCodeOf(lang) !== 'en') return;
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}
