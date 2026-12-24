// Gift cards: what can be bought, what it costs and how a code looks. Shared by
// the gift pages, the server and the places that decide who has Premium.
import { CURRENCY_PRICES, NATIVE_CURRENCIES } from './pricingConfig';

// Six months and a year come with one month free.
export const GIFT_OPTIONS = [
    { months: 1, paidMonths: 1, label: '1 month' },
    { months: 6, paidMonths: 5, label: '6 months' },
    { months: 12, paidMonths: 11, label: '1 year' },
];
export const giftOption = (months) => GIFT_OPTIONS.find((o) => o.months === Number(months)) || null;

export const GIFT_CURRENCIES = [...NATIVE_CURRENCIES];

/** The monthly price in the currency's smallest unit ("kr 59" is 5900). */
export const monthlyMinor = (currency) => Math.round(parseFloat(CURRENCY_PRICES[currency].monthly.replace(/[^\d.]/g, '')) * 100);
export const giftAmount = (months, currency) => monthlyMinor(currency) * giftOption(months).paidMonths;

export function formatMoney(minor, currency) {
    const { symbol } = CURRENCY_PRICES[currency];
    const n = minor / 100;
    const text = Number.isInteger(n) ? String(n) : n.toFixed(2);
    return symbol === 'kr' ? `kr ${text}` : `${symbol}${text}`;
}

// No I, L, O, 0 or 1, so a code can be copied from a printed card.
export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

/** "gift abcd efgh jkmn" and the like become GIFT-ABCD-EFGH-JKMN; anything else is null. */
export function normalizeCode(value) {
    const raw = String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const body = raw.length === 16 && raw.startsWith('GIFT') ? raw.slice(4) : raw;
    return body.length === 12 ? `GIFT-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8)}` : null;
}

/** Adds calendar months; 31 January plus one month is the last day of February. */
export function addMonths(date, months) {
    const result = new Date(date);
    const day = result.getDate();
    result.setDate(1);
    result.setMonth(result.getMonth() + months);
    result.setDate(Math.min(day, new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate()));
    return result;
}

/** When a family's gifted time ends, however the date arrived (Firestore, JSON, string). */
export function giftEndsAt(userData) {
    const value = userData?.giftAccess?.until;
    if (!value) return null;
    if (value.toDate) return value.toDate();
    const seconds = value._seconds ?? value.seconds;
    return new Date(seconds ? seconds * 1000 : value);
}
export const hasGiftAccess = (userData) => giftEndsAt(userData) > new Date();
