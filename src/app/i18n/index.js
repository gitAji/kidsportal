'use client';

// The site's languages. The English text is the key, so anything without a
// translation simply stays in English. Only the chosen language's words are
// downloaded.
import { useCallback, useSyncExternalStore } from 'react';
import { SHOW_LANGUAGES } from './config';

export const LOCALES = [
    { code: 'en', label: 'EN', name: 'English', dates: 'en-GB', weekdays: 'MTWTFSS' },
    { code: 'nb', label: 'NO', name: 'Norsk', dates: 'nb-NO', weekdays: 'MTOTFLS', words: () => import('./nb') },
    { code: 'nl', label: 'NL', name: 'Nederlands', dates: 'nl-NL', weekdays: 'MDWDVZZ', words: () => import('./nl') },
];
const CHANGED = 'locale-changed';
const tables = {};
const loading = {};

const find = (locale) => LOCALES.find(({ code }) => code === locale) || LOCALES[0];

/** The language the visitor chose. */
export function getLocale() {
    if (!SHOW_LANGUAGES || typeof document === 'undefined') return 'en';
    return find(/(?:^|; )locale=(\w+)/.exec(document.cookie)?.[1]).code;
}

function load(locale) {
    const { words } = find(locale);
    if (!words || tables[locale]) return;
    loading[locale] ||= words()
        .then((module) => {
            tables[locale] = module.default;
            window.dispatchEvent(new Event(CHANGED));
        })
        // Try again the next time it is asked for.
        .catch(() => { delete loading[locale]; });
}

export function setLocale(locale) {
    document.cookie = `locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    load(locale);
    window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange) {
    window.addEventListener(CHANGED, onChange);
    load(getLocale());
    return () => window.removeEventListener(CHANGED, onChange);
}

// What the page is showing: it changes once the new language's words arrive.
let shown = 'en';
function getShown() {
    const locale = getLocale();
    if (locale === 'en' || tables[locale]) shown = locale;
    return shown;
}

// The server always renders English; other visitors' pages switch as they load.
export const useLocale = () => useSyncExternalStore(subscribe, getShown, () => 'en');

/** For code outside React, such as a PDF or an alert. */
export function translate(text, values, locale = getShown()) {
    const found = tables[locale]?.[text] || text;
    return values ? found.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all) : found;
}

export function useT() {
    const locale = useLocale();
    return useCallback((text, values) => translate(text, values, locale), [locale]);
}

/** The locale to format dates and numbers with. */
export const dateLocale = (locale = getShown()) => find(locale).dates;

/** The first letter of each day, Monday first. */
export const weekdayLetters = (locale) => find(locale).weekdays.split('');

/** "Grade 3" in the visitor's language; other grade names are looked up as they are. */
export function gradeLabel(tr, name) {
    const number = /^Grade (\d+)$/.exec(name || '')?.[1];
    return number ? tr('Grade {number}', { number }) : tr(name);
}
