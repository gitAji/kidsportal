// The visitor's cookie choice, and what each category actually stores.
// Keep CATEGORIES in step with the code: it is what visitors are told.
import { msg } from '@/app/i18n/msg';
import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'cookie-consent';
const VERSION = 1;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // ask again after a year
const CHANGED = 'cookie-consent-changed';
export const OPEN_SETTINGS = 'cookie-settings-open';

export const CATEGORIES = [
  {
    id: 'essential', title: msg('Essential'), required: true,
    summary: msg('Signing in, staying safe and remembering this choice. The site cannot work without these.'),
    items: [
      { name: msg('Parent sign-in'), what: msg('Keeps you signed in on this browser (Google Firebase).'), kept: msg('Until you sign out') },
      { name: msg('Child sign-in'), what: msg('Remembers which child is learning and proves they signed in.'), kept: msg('Sign-in proof works for 30 days') },
      { name: msg('Your cookie choice'), what: msg('So we do not ask on every visit.'), kept: msg('12 months') },
    ],
  },
  {
    id: 'learning', title: msg('Learning progress and settings'), required: true,
    summary: msg('Saved on this device so your child can carry on where they stopped.'),
    items: [
      { name: msg('Unfinished quizzes and exams'), what: msg('The questions already answered.'), kept: msg('Until the quiz is finished') },
      { name: msg('Badges, streaks and game scores'), what: msg('Shown in the learning area.'), kept: msg('Until you clear this browser') },
      { name: msg('Settings and tips'), what: msg('Read-aloud on or off, tips already seen, review reminders.'), kept: msg('Until you clear this browser') },
    ],
  },
  {
    id: 'analytics', title: msg('Analytics'),
    summary: msg('Helps us see which pages are used so we can improve them. Always off in your child\u2019s learning area.'),
    items: [
      { name: msg('Google Analytics (_ga cookies)'), what: msg('Counts visits and pages viewed. Google processes this data.'), kept: msg('Up to 2 years') },
    ],
  },
  {
    id: 'location', title: msg('Country detection'),
    summary: msg('Pre-selects your country at the bottom of the page. You can always pick it yourself.'),
    items: [
      { name: msg('geojs.io lookup'), what: msg('Sends your IP address to geojs.io to guess your country. Nothing is stored.'), kept: msg('Not stored') },
    ],
  },
];

// Child-facing pages: nobody is asked for consent there and analytics stays off.
const CHILD_AREAS = ['/learning-zone', '/child-login', '/child-dashboard', '/child-settings', '/sticker-book', '/avatar-shop', '/avatar-customizer', '/grades'];
export const isChildArea = (pathname) => CHILD_AREAS.some(p => pathname === p || pathname?.startsWith(`${p}/`));

// null means "not chosen yet". The plain strings are what the old banner saved.
function parse(raw) {
  if (raw === 'accepted' || raw === 'rejected') return { analytics: raw === 'accepted', location: false, date: null };
  try {
    const c = JSON.parse(raw);
    if (c?.version !== VERSION || !(Date.now() - Date.parse(c.date) < MAX_AGE_MS)) return null;
    return { analytics: c.analytics === true, location: c.location === true, date: c.date };
  } catch {
    return null;
  }
}

let memory = null; // holds the choice for this visit if storage is blocked
let cache = { raw: undefined, value: null };

function snapshot() {
  let raw = memory;
  try { raw = localStorage.getItem(STORAGE_KEY) ?? memory; } catch { }
  if (raw !== cache.raw) cache = { raw, value: parse(raw) };
  return cache.value;
}

function subscribe(onChange) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener('storage', onChange); // changed in another tab
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** undefined while rendering on the server, null before a choice, else the choice. */
export const useConsent = () => useSyncExternalStore(subscribe, snapshot, () => undefined);

export function saveConsent({ analytics, location }) {
  memory = JSON.stringify({ version: VERSION, analytics: !!analytics, location: !!location, date: new Date().toISOString() });
  try { localStorage.setItem(STORAGE_KEY, memory); } catch { }
  window.dispatchEvent(new Event(CHANGED));
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS));

export function removeAnalyticsCookies() {
  const host = window.location.hostname;
  const parts = host.split('.');
  const domains = ['', host, ...parts.map((_, i) => `.${parts.slice(i).join('.')}`)];
  document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_g(a|id|at)/.test(n)).forEach((name) => {
    domains.forEach((d) => { document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`; });
  });
}
