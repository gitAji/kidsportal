import { test, expect } from './fixtures';
import { firstChargeAt } from '../src/lib/trialEnd';
import { welcomeOfferId } from '../src/lib/offerServer';

test('the first charge never comes before the free time ends, and suits Stripe', () => {
    const now = Date.parse('2027-01-10T12:00:00Z');
    const hours = (n) => new Date(now + n * 3600000);
    const after = (n) => (firstChargeAt(hours(n), now) - now / 1000) / 3600;
    expect(after(24 * 20)).toBe(24 * 20);
    expect(after(2)).toBeGreaterThan(48);
    expect(after(47)).toBeGreaterThan(48);
    expect(firstChargeAt(hours(-1), now)).toBeNull();
});

// Just enough of Stripe to watch what happens to the welcome code.
const fakeStripe = (codes) => ({
    coupons: { create: async () => ({ id: 'coupon' }), retrieve: async () => ({ id: 'coupon', percent_off: 20 }) },
    promotionCodes: {
        list: async () => ({ data: codes.slice(0, 1) }),
        create: async ({ restrictions }) => {
            const made = { id: `code${codes.length + 1}`, active: true, restrictions, coupon: { id: 'coupon', percent_off: 20 } };
            codes.unshift(made);
            return made;
        },
        update: async (id, changes) => Object.assign(codes.find((c) => c.id === id), changes),
    },
});

test('the welcome code is for first purchases only, and an open one is replaced', async () => {
    const fresh = [];
    await welcomeOfferId(fakeStripe(fresh));
    expect(fresh[0].restrictions.first_time_transaction).toBe(true);

    const open = [{ id: 'code1', active: true, restrictions: { first_time_transaction: false }, coupon: { id: 'coupon', percent_off: 20 } }];
    expect(await welcomeOfferId(fakeStripe(open))).toBe('code2');
    expect(open.map((c) => [c.id, c.active])).toEqual([['code2', true], ['code1', false]]);

    const off = [{ id: 'code1', active: false, coupon: { id: 'coupon', percent_off: 20 } }];
    expect(await welcomeOfferId(fakeStripe(off))).toBeNull();
    expect(off).toHaveLength(1);
});
