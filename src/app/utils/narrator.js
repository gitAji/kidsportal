// The one narration service for the whole site.
//
// Preference order: a natural (neural) voice from /api/tts, then the best
// matching voice installed on the device. Non-English text is never read by a
// voice for another language — if neither source has one, it stays silent.

// The site narrates in a woman's voice. Named voices come first, best first.
const DEVICE_PRIORITY = {
  en: [
    'Google UK English Female', 'Sonia', 'Libby', 'Serena', 'Kate', 'Martha', 'Stephanie',
    'Samantha', 'Google US English', 'Jenny', 'Aria', 'Natural', 'Premium', 'Karen', 'Moira',
    'Tessa', 'Fiona', 'Victoria', 'Female', 'Hazel', 'Susan', 'Zira',
  ],
  ta: ['Google தமிழ்', 'Google Tamil', 'Pallavi', 'Vani', 'Natural', 'Premium'],
};
const MALE_VOICE = /\b(male|daniel|arthur|oliver|ryan|thomas|george|david|mark|guy|alex|fred|aaron|gordon|rishi|valluvar)\b/i;
const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/;
const count = (text, pattern) => (text.match(pattern) || []).length;
// Must match MAX_CHARS in api/tts/route.js.
const MAX_NEURAL_CHARS = 900;

const langCodeOf = (lang) => String(lang || 'en').split('-')[0].toLowerCase();
const inBrowser = () => typeof window !== 'undefined';
const hasDeviceSpeech = () => inBrowser() && 'speechSynthesis' in window;

export function speechText(text) {
  return String(text || '')
    .replace(/[*#_]+/g, ' ')
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// The language most of the text is written in: an English sentence that quotes
// a Tamil word is still English.
export function resolveLang(text, lang = 'en-GB') {
  const value = String(text || '');
  const tamil = count(value, /[\u0B80-\u0BFF]/g);
  const latin = count(value, /[A-Za-z]/g);
  if (tamil > latin) return 'ta-IN';
  return latin && langCodeOf(lang) === 'ta' ? 'en-GB' : lang;
}

// Splits mixed text into runs of one script, so each gets its own device voice.
export function splitByScript(text, lang) {
  const runs = [];
  for (const { 0: word, index } of String(text).matchAll(/\S+/g)) {
    const own = TAMIL_SCRIPT.test(word) ? 'ta-IN' : /[A-Za-z]/.test(word) ? 'en-GB' : null;
    const last = runs[runs.length - 1];
    // Numbers and punctuation stay with whatever came before them.
    if (last && (!own || langCodeOf(own) === langCodeOf(last.lang))) last.end = index + word.length;
    else runs.push({ lang: own || lang, start: index, end: index + word.length });
  }
  return runs.map((run) => ({ lang: run.lang, start: run.start, text: String(text).slice(run.start, run.end) }));
}

export function pickVoice(voices, lang) {
  const code = langCodeOf(lang);
  const all = voices.filter(v => v.lang.toLowerCase().startsWith(code));
  // A man's voice only if the device has nothing else for this language.
  const others = all.filter(v => !MALE_VOICE.test(v.name));
  const candidates = others.length ? others : all;
  for (const namePart of DEVICE_PRIORITY[code] || []) {
    const match = candidates.find(v => v.name.includes(namePart));
    if (match) return match;
  }
  // Network-backed voices are usually far clearer than local ones.
  return candidates.find(v => !v.localService) || candidates[0];
}

let neuralState = null; // null = not asked yet
let neuralRequest = null;

const failed = new Set();
export const UNAVAILABLE_EVENT = 'kp-narration-unavailable';

export function neuralAvailable() {
  if (!neuralRequest) {
    neuralRequest = fetch('/api/tts')
      .then(r => (r.ok ? r.json() : { available: false }))
      .then(d => !!d.available)
      .catch(() => false)
      .then(available => (neuralState = available));
  }
  return neuralRequest;
}

// Ask early so the first tap doesn't wait; device voice lists also load async.
if (inBrowser()) {
  neuralAvailable();
  if (hasDeviceSpeech()) window.speechSynthesis.getVoices();
}

let player = null;
let current = null;

// The word being read right now, for ReadAlong.
let spoken = null;
const listeners = new Set();
export const subscribeSpoken = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
export const getSpoken = () => spoken;
function setSpoken(next) {
  if (next?.text === spoken?.text && next?.index === spoken?.index) return;
  spoken = next;
  listeners.forEach((listener) => listener());
}

const getPlayer = () => (player ||= new Audio());

// Browsers (iOS Safari above all) only let audio start from a tap. Call this
// from a "Start" button so later cards can narrate themselves.
export function unlockAudio() {
  if (!inBrowser()) return;
  const audio = getPlayer();
  if (audio.src) return;
  audio.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  audio.play().catch(() => {});
}

// The first tap anywhere is enough, whichever screen a child arrives on.
if (inBrowser()) window.addEventListener('pointerdown', unlockAudio, { once: true, capture: true });

function detachPlayer() {
  if (!player) return;
  player.onplaying = player.onended = player.onerror = player.ontimeupdate = null;
  player.pause();
}

export function stopNarration() {
  const session = current;
  current = null;
  detachPlayer();
  if (hasDeviceSpeech()) window.speechSynthesis.cancel();
  session?.finish();
}

// A voice can take a few seconds to start, so the button that was tapped pulses
// until it does (see [data-audio-loading] in globals.css). Nothing is marked
// when the narration starts by itself.
function markTapped() {
  const button = window.event?.type === 'click' ? window.event.target?.closest?.('button') : null;
  button?.setAttribute('data-audio-loading', '');
  return () => button?.removeAttribute('data-audio-loading');
}

/**
 * Narrate `text`. Returns { stop() }, which only stops this narration (not a
 * newer one started by somebody else).
 * onWord(charIndex, charLength) drives read-along highlighting; (-1, 0) clears.
 */
export function narrate({ text, lang, onStart, onEnd, onWord }) {
  stopNarration();
  const clean = speechText(text);
  if (!clean || !inBrowser()) return { stop() {} };
  const voiceLang = resolveLang(clean, lang);

  const follow = (index, length) => {
    setSpoken(index < 0 ? null : { text: clean, index });
    onWord?.(index, length);
  };
  const settle = markTapped();
  let started = false;
  const begin = () => { started = true; settle(); onStart?.(); };
  const session = {
    finish() { settle(); follow(-1, 0); onEnd?.(); },
  };
  current = session;
  const done = () => {
    if (current !== session) return;
    current = null;
    session.finish();
  };

  let onDevice = false;
  const useDevice = () => {
    if (onDevice || current !== session) return;
    onDevice = true;
    detachPlayer();
    if (!hasDeviceSpeech()) return done();
    const voices = window.speechSynthesis.getVoices();
    const voice = pickVoice(voices, voiceLang);
    if (!voice && langCodeOf(voiceLang) !== 'en') {
      failed.add(langCodeOf(voiceLang));
      window.dispatchEvent(new Event(UNAVAILABLE_EVENT));
      return done();
    }

    // Without a voice for every script, one voice reads the whole line.
    let runs = splitByScript(clean, voiceLang).map((run) => ({ ...run, voice: pickVoice(voices, run.lang) }));
    if (runs.length < 2 || runs.some((run) => !run.voice)) runs = [{ text: clean, start: 0, lang: voiceLang, voice }];

    // Kept on the session: Chrome drops events of utterances nothing refers to.
    session.utterances = runs.map((run, i) => {
      const utterance = new SpeechSynthesisUtterance(run.text);
      utterance.lang = run.lang;
      if (run.voice) utterance.voice = run.voice;
      utterance.rate = 0.92;
      if (i === 0) utterance.onstart = begin;
      if (i === runs.length - 1) utterance.onend = done;
      utterance.onerror = done;
      utterance.onboundary = (e) => {
        if (current === session && (e.name === 'word' || e.name === undefined)) follow(run.start + e.charIndex, e.charLength || 0);
      };
      return utterance;
    });
    session.utterances.forEach((utterance) => window.speechSynthesis.speak(utterance));
    // Some devices drop speech without saying so: don't leave the button waiting.
    setTimeout(() => {
      if (!started && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) done();
    }, 5000);
  };

  if (neuralState === false || clean.length > MAX_NEURAL_CHARS) {
    useDevice();
  } else {
    const audio = getPlayer();
    // Browsers and the CDN keep audio for a year: raise v when the sound changes.
    audio.src = `/api/tts?v=${TAMIL_SCRIPT.test(clean) ? 3 : 2}&l=${langCodeOf(voiceLang)}&t=${encodeURIComponent(clean)}`;
    audio.onplaying = begin;
    audio.onended = done;
    audio.onerror = useDevice;
    // Audio files carry no word timings, so follow along proportionally.
    audio.ontimeupdate = () => {
      if (!audio.duration || !Number.isFinite(audio.duration)) return;
      const at = Math.floor((audio.currentTime / audio.duration) * clean.length);
      const start = clean.lastIndexOf(' ', at) + 1;
      const end = clean.indexOf(' ', start);
      follow(start, (end === -1 ? clean.length : end) - start);
    };
    audio.play().catch((err) => {
      if (err.name === 'NotAllowedError') done(); // needs a tap first
      else if (err.name !== 'AbortError') useDevice();
    });
  }

  return { stop() { if (current === session) stopNarration(); } };
}

// Drop-in replacement for speechSynthesis.speak() used by the concept visuals.
export function speakUtterance(utterance) {
  narrate({ text: utterance.text, lang: utterance.lang });
}

export async function canNarrate(lang) {
  if (langCodeOf(lang) === 'en') return true;
  if (!failed.has(langCodeOf(lang)) && await neuralAvailable()) return true;
  return hasDeviceSpeech() && !!pickVoice(window.speechSynthesis.getVoices(), lang);
}
