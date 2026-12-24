// The visitor's country and currency, shared by the footer and every price on
// the site. The first guess comes from the device's time zone, so nothing is
// sent anywhere; a choice made by the visitor is remembered on this device.
import { useMemo, useSyncExternalStore } from 'react';
import { countryByCode, countryForZone } from '@/lib/countries';
import { CURRENCY_PRICES } from '@/lib/pricingConfig';

const KEY = 'wp-region';
const CHANGED = 'wp-region-changed';
let memory = null; // holds the choice for this visit if storage is blocked

function saved() {
    try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
}

function snapshot() {
    try {
        const choice = JSON.parse(saved());
        if (CURRENCY_PRICES[choice?.currency]) return `${countryByCode(choice.country).code}:${choice.currency}`;
    } catch { }
    const found = countryForZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    return `${found.code}:${found.currency}`;
}

function subscribe(onChange) {
    window.addEventListener(CHANGED, onChange);
    window.addEventListener('storage', onChange);
    return () => {
        window.removeEventListener(CHANGED, onChange);
        window.removeEventListener('storage', onChange);
    };
}

function save(country, currency) {
    memory = JSON.stringify({ country, currency });
    try { localStorage.setItem(KEY, memory); } catch { }
    window.dispatchEvent(new Event(CHANGED));
}

export const setCountry = (code) => save(code, countryByCode(code).currency);

export function useRegion() {
    const value = useSyncExternalStore(subscribe, snapshot, () => 'GLOBAL:USD');
    return useMemo(() => {
        const [country, currency] = value.split(':');
        // Read the country when it is called: the first render only has the server's guess.
        return { country, currency, setCurrency: (next) => save(snapshot().split(':')[0], next) };
    }, [value]);
}
