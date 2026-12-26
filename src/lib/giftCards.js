// Gift cards: what can be bought, what it costs and how a code looks. Shared by
// the gift pages, the server and the places that decide who has Premium.
import { CURRENCY_PRICES, NATIVE_CURRENCIES } from './pricingConfig';

// Six months come with one month free. A year costs what a yearly subscription does.
export const GIFT_OPTIONS = [
    { months: 1, paidMonths: 1, label: '1 month' },
    { months: 6, paidMonths: 5, label: '6 months' },
    { months: 12, yearly: true, label: '1 year' },
];
export const giftOption = (months) => GIFT_OPTIONS.find((o) => o.months === Number(months)) || null;

export const GIFT_CURRENCIES = [...NATIVE_CURRENCIES];

/** A display price in the currency's smallest unit ("kr 59" is 5900). */
const minorUnits = (price) => Math.round(parseFloat(price.replace(/[^\d.]/g, '')) * 100);
export const monthlyMinor = (currency) => minorUnits(CURRENCY_PRICES[currency].monthly);
export const giftAmount = (months, currency) => {
    const { paidMonths, yearly } = giftOption(months);
    return yearly ? minorUnits(CURRENCY_PRICES[currency].yearly) : monthlyMinor(currency) * paidMonths;
};
/** How much less a gift costs than paying month by month, as a whole percentage. */
export const giftSaving = (months, currency) => Math.round((1 - giftAmount(months, currency) / (monthlyMinor(currency) * months)) * 100);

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

// How long a code can be claimed. Five years is the shortest a gift card may
// last under US law, and longer than elsewhere we sell it asks for.
export const GIFT_VALID_YEARS = 5;

/** The last moment a card bought at `from` can be claimed. */
export function giftExpiry(from = new Date()) {
    const end = addMonths(from, GIFT_VALID_YEARS * 12);
    end.setUTCHours(23, 59, 59, 999);
    return end;
}

export const formatGiftDate = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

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
