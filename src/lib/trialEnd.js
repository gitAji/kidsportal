// Stripe Checkout refuses a free period that ends less than 48 hours from now.
// The few minutes on top cover the time the parent spends on the way there.
const SHORTEST_SECONDS = 48 * 60 * 60 + 5 * 60;

/**
 * When the first charge of a new subscription should be, in Unix seconds, for
 * someone whose trial or gift runs until `endsAt`. Null if that has passed: they
 * are charged at once. Time that is nearly up is stretched to Stripe's minimum,
 * so nobody is charged before the day they were promised.
 */
export function firstChargeAt(endsAt, now = Date.now()) {
    const end = Math.floor(new Date(endsAt).getTime() / 1000);
    const today = Math.floor(now / 1000);
    return end > today ? Math.max(end, today + SHORTEST_SECONDS) : null;
}
