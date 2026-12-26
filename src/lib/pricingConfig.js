import { msg } from '../app/i18n/msg';
// ─── Single source of truth for all pricing across the site ──────────────────
// Import this wherever prices need to be displayed or used in checkout.

/**
 * Display prices per currency (monthly / yearly, and the AI Tutor Pack a month).
 * Native currencies (NOK, SEK, DKK, EUR, GBP, USD) are charged directly by Stripe.
 * All others are displayed for convenience but charged in USD.
 */
export const CURRENCY_PRICES = {
    USD: { symbol: "$", monthly: "$7.99", yearly: "$49", tutor: "$25", flag: "🇺🇸", name: msg("US Dollar") },
    EUR: { symbol: "€", monthly: "€4.99", yearly: "€44.99", tutor: "€22.99", flag: "🇪🇺", name: msg("Euro") },
    GBP: { symbol: "£", monthly: "£4.29", yearly: "£38.99", tutor: "£19.99", flag: "🇬🇧", name: msg("British Pound") },
    NOK: { symbol: "kr", monthly: "kr 59", yearly: "kr 539", tutor: "kr 249", flag: "🇳🇴", name: msg("Norwegian Krone") },
    SEK: { symbol: "kr", monthly: "kr 59", yearly: "kr 539", tutor: "kr 259", flag: "🇸🇪", name: msg("Swedish Krona") },
    DKK: { symbol: "kr", monthly: "kr 39", yearly: "kr 359", tutor: "kr 169", flag: "🇩🇰", name: msg("Danish Krone") },
    // Display-only — charged in USD via Stripe
    AED: { symbol: "د.إ", monthly: "د.إ 29.35", yearly: "د.إ 179.95", tutor: "د.إ 91.80", flag: "🇦🇪", name: msg("UAE Dirham") },
    AUD: { symbol: "A$", monthly: "A$12.35", yearly: "A$75.90", tutor: "A$38.65", flag: "🇦🇺", name: msg("Australian Dollar") },
    CAD: { symbol: "C$", monthly: "C$10.85", yearly: "C$66.70", tutor: "C$33.95", flag: "🇨🇦", name: msg("Canadian Dollar") },
    CHF: { symbol: "Fr", monthly: "Fr 7.05", yearly: "Fr 43.10", tutor: "Fr 22.05", flag: "🇨🇭", name: msg("Swiss Franc") },
};

/** Currencies that have dedicated Stripe Price IDs (charged natively). */
export const NATIVE_CURRENCIES = new Set(["USD", "EUR", "GBP", "NOK", "SEK", "DKK"]);

/**
 * Map a country name (as stored in the user's profile) to its currency code.
 * Falls back to USD.
 */
export function countryToCurrency(country = "") {
    const map = {
        Norway: "NOK",
        Sweden: "SEK",
        Denmark: "DKK",
        "United Kingdom": "GBP",
        France: "EUR",
        Germany: "EUR",
        Switzerland: "CHF",
        Finland: "EUR",
        Iceland: "EUR",
        // UAE, Australia, Canada default to display-only
    };
    return map[country] || "USD";
}

/**
 * Return the Stripe currency key (lowercase) to pass to the checkout API.
 * Non-native currencies fall back to "usd" (charged in USD).
 */
export function checkoutCurrency(country = "") {
    const code = countryToCurrency(country);
    return NATIVE_CURRENCIES.has(code) ? code.toLowerCase() : "usd";
}

/**
 * Plan metadata shown on cards / badges.
 */
export const PLAN_META = {
    // 'trial' is the plan value resolveSubscription() actually returns for
    // free-trial accounts (see subscriptionStatus.js / firebase/auth.js) —
    // keep this key in sync with that, not with the planType/label string.
    trial: { label: "Free Trial", children: 2, color: "amber" },
    premium_monthly: { label: "Premium Monthly", children: 4, color: "blue" },
    premium_yearly: { label: "Premium Yearly", children: 4, color: "indigo" },
    premium_gift: { label: "Premium (gift card)", children: 4, color: "indigo" },
    free: { label: "Free", children: 2, color: "slate" },
};

/** How many child profiles a plan allows. Falls back to the trial cap for
 * any plan not in PLAN_META (e.g. no subscription yet). */
export function childLimitForPlan(plan) {
    return PLAN_META[plan]?.children ?? PLAN_META.trial.children;
}
