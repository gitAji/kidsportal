// The Cloudflare human check. It is on only when both keys are set on the
// server, so a site without them (local work, tests) is left open.
// Shared by the middleware and the API, so it uses Web Crypto only.
import { PUBLIC_PAGES } from './seo';

export const HUMAN_COOKIE = 'wp-human';
export const PASS_SECONDS = 24 * 60 * 60;

export const humanCheckOn = () => !!(process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY);

// Google (search and ad review) and Meta (ad review and link previews) are let
// in without the check. A name can be faked, so they only get to read the public
// pages: never a sign-in page, the app or the API.
export const CRAWLERS = ['Googlebot', 'AdsBot-Google', 'AdsBot-Google-Mobile', 'Google-InspectionTool', 'facebookexternalhit', 'meta-externalads'];
const CRAWLABLE = [...PUBLIC_PAGES.map((page) => page.path), '/sitemap.xml', '/opengraph-image'];

export function crawlerMayRead(method, pathname, userAgent) {
    const name = userAgent.toLowerCase();
    return (method === 'GET' || method === 'HEAD') && CRAWLABLE.includes(pathname) && CRAWLERS.some((c) => name.includes(c.toLowerCase()));
}

const bytes = (text) => new TextEncoder().encode(text);

async function sign(text) {
    const key = await crypto.subtle.importKey('raw', bytes(`human-check:${process.env.TURNSTILE_SECRET_KEY}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const mac = await crypto.subtle.sign('HMAC', key, bytes(text));
    return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Tied to the browser that passed, so a copied cookie is no use to another one.
export async function createPass(userAgent) {
    const expires = Math.floor(Date.now() / 1000) + PASS_SECONDS;
    return `${expires}.${await sign(`${expires}.${userAgent}`)}`;
}

/** Seconds left on a pass; 0 if it is missing, forged, copied or out of date. */
export async function passSecondsLeft(pass, userAgent) {
    const [expires, mac] = String(pass || '').split('.');
    const left = Number(expires) - Math.floor(Date.now() / 1000);
    if (!(left > 0) || !mac) return 0;
    const good = await sign(`${expires}.${userAgent}`);
    let differs = good.length ^ mac.length;
    for (let i = 0; i < good.length; i++) differs |= good.charCodeAt(i) ^ mac.charCodeAt(i);
    return differs ? 0 : left;
}

export const passCookie = (value) => ({
    name: HUMAN_COOKIE, value, maxAge: PASS_SECONDS, path: '/', httpOnly: true, sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
});
