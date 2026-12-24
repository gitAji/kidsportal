// What this device knows about the welcome offer: when it was shown, whether it
// was claimed and whether it has been used.
import { useSyncExternalStore } from 'react';

const KEY = 'wp-offer';
const CHANGED = 'wp-offer-changed';
let memory = null; // holds it for this visit if storage is blocked

function raw() {
    try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
}

export function readOffer() {
    try { return JSON.parse(raw()) || {}; } catch { return {}; }
}

export function saveOffer(changes) {
    memory = JSON.stringify({ ...readOffer(), ...changes });
    try { localStorage.setItem(KEY, memory); } catch { }
    window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange) {
    window.addEventListener(CHANGED, onChange);
    window.addEventListener('storage', onChange);
    return () => {
        window.removeEventListener(CHANGED, onChange);
        window.removeEventListener('storage', onChange);
    };
}

export const useOfferClaimed = () => useSyncExternalStore(subscribe, () => !!readOffer().claimed, () => false);
