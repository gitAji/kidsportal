// What the AI Tutor Pack is charged in and how much, for Stripe Checkout.
import { CURRENCY_PRICES, NATIVE_CURRENCIES } from './pricingConfig';

const RUNNING = ['active', 'trialing', 'past_due', 'unpaid', 'paused'];

/**
 * Stripe does not let one customer hold subscriptions in two currencies, so a
 * family that already subscribes is charged in that currency. Anyone else is
 * charged in the currency they picked, or USD when we only show it for reference.
 */
export function tutorCurrency(requested, subscriptions = []) {
    const existing = subscriptions.find((s) => RUNNING.includes(s.status))?.currency;
    const code = String(existing || requested || '').toUpperCase();
    return NATIVE_CURRENCIES.has(code) ? code : 'USD';
}

/** The monthly price in the currency's smallest unit ("kr 249" is 24900). */
export const tutorAmount = (currency) => Math.round(parseFloat(CURRENCY_PRICES[currency].tutor.replace(/[^\d.]/g, '')) * 100);
