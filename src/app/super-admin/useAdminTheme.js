"use client";
import { useSyncExternalStore } from "react";

const KEY = "wp-admin-theme";
const listeners = new Set();
let chosen; // remembers the choice even where the browser blocks storage

function read() {
    if (chosen) return chosen;
    try {
        return localStorage.getItem(KEY) === "light" ? "light" : "dark";
    } catch {
        return "dark";
    }
}

function subscribe(onChange) {
    const onStorage = () => { chosen = undefined; onChange(); }; // changed in another tab
    listeners.add(onChange);
    window.addEventListener("storage", onStorage);
    return () => {
        listeners.delete(onChange);
        window.removeEventListener("storage", onStorage);
    };
}

function toggle() {
    chosen = read() === "dark" ? "light" : "dark";
    try {
        localStorage.setItem(KEY, chosen);
    } catch { }
    listeners.forEach((onChange) => onChange());
}

/** The super admin area's light/dark choice, kept on this device. Dark until changed. */
export default function useAdminTheme() {
    return [useSyncExternalStore(subscribe, read, () => "dark"), toggle];
}
