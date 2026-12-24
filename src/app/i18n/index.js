'use client';

// The site's language: English, or Norwegian (Bokmål). The English text is the
// key, so anything without a translation simply stays in English.
import { useCallback, useSyncExternalStore } from 'react';
import nb from './nb';

export const LOCALES = [{ code: 'en', label: 'EN', name: 'English' }, { code: 'nb', label: 'NO', name: 'Norsk' }];
const CHANGED = 'locale-changed';

export function getLocale() {
    if (typeof document === 'undefined') return 'en';
    return /(?:^|; )locale=nb(?:;|$)/.test(document.cookie) ? 'nb' : 'en';
}

export function setLocale(locale) {
    document.cookie = `locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = locale;
    window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange) {
    window.addEventListener(CHANGED, onChange);
    return () => window.removeEventListener(CHANGED, onChange);
}

// The server always renders English; a Norwegian visitor's page switches as it loads.
export const useLocale = () => useSyncExternalStore(subscribe, getLocale, () => 'en');

/** For code outside React, such as a PDF or an alert. */
export function translate(text, values, locale = getLocale()) {
    const found = (locale === 'nb' && nb[text]) || text;
    return values ? found.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all) : found;
}

export function useT() {
    const locale = useLocale();
    return useCallback((text, values) => translate(text, values, locale), [locale]);
}

/** The locale to format dates and numbers with. */
export const dateLocale = (locale = getLocale()) => (locale === 'nb' ? 'nb-NO' : 'en-GB');

/** "Grade 3" in the visitor's language; other grade names are looked up as they are. */
export function gradeLabel(tr, name) {
    const number = /^Grade (\d+)$/.exec(name || '')?.[1];
    return number ? tr('Grade {number}', { number }) : tr(name);
}
