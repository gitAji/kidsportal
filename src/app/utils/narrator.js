// The one narration service for the whole site.
//
// Preference order: a natural (neural) voice from /api/tts, then the best
// matching voice installed on the device. Non-English text is never read by a
// voice for another language — if neither source has one, it stays silent.

const DEVICE_PRIORITY = {
  en: [
    'Google UK English Female', 'Google UK English Male', 'Daniel', 'Serena', 'Kate',
    'Samantha', 'Google US English', 'Premium', 'Natural', 'Victoria', 'Fiona',
  ],
  ta: ['Google தமிழ்', 'Google Tamil', 'Valluvar', 'Pallavi', 'Premium', 'Natural'],
};

const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/;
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

export const resolveLang = (text, lang = 'en-GB') => (TAMIL_SCRIPT.test(text || '') ? 'ta-IN' : lang);

export function pickVoice(voices, lang) {
  const code = langCodeOf(lang);
  const candidates = voices.filter(v => v.lang.toLowerCase().startsWith(code));
  for (const namePart of DEVICE_PRIORITY[code] || []) {
    const match = candidates.find(v => v.name.includes(namePart));
    if (match) return match;
  }
  // Network-backed voices are usually far clearer than local ones.
  return candidates.find(v => !v.localService) || candidates[0];
}

let neuralState = null; // null = not asked yet
let neuralRequest = null;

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

  const session = {
    finish() { onWord?.(-1, 0); onEnd?.(); },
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
    const voice = pickVoice(window.speechSynthesis.getVoices(), voiceLang);
    if (!voice && langCodeOf(voiceLang) !== 'en') return done();

    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = voiceLang;
    if (voice) utterance.voice = voice;
    utterance.rate = 0.92;
    utterance.onstart = () => onStart?.();
    utterance.onend = done;
    utterance.onerror = done;
    if (onWord) {
      utterance.onboundary = (e) => {
        if (e.name === 'word' || e.name === undefined) onWord(e.charIndex, e.charLength || 0);
      };
    }
    window.speechSynthesis.speak(utterance);
  };

  if (neuralState === false || clean.length > MAX_NEURAL_CHARS) {
    useDevice();
  } else {
    const audio = getPlayer();
    audio.src = `/api/tts?l=${langCodeOf(voiceLang)}&t=${encodeURIComponent(clean)}`;
    audio.onplaying = () => onStart?.();
    audio.onended = done;
    audio.onerror = useDevice;
    if (onWord) {
      // Audio files carry no word timings, so follow along proportionally.
      audio.ontimeupdate = () => {
        if (!audio.duration || !Number.isFinite(audio.duration)) return;
        const at = Math.floor((audio.currentTime / audio.duration) * clean.length);
        const start = clean.lastIndexOf(' ', at) + 1;
        const end = clean.indexOf(' ', start);
        onWord(start, (end === -1 ? clean.length : end) - start);
      };
    }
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
  if (await neuralAvailable()) return true;
  return hasDeviceSpeech() && !!pickVoice(window.speechSynthesis.getVoices(), lang);
}
