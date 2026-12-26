import { test, expect } from './fixtures';
import { firstChargeAt } from '../src/lib/trialEnd';
import { welcomeOfferId } from '../src/lib/offerServer';
import { cleanGiftSettings, formatGiftDate, giftAmount, giftExpiry, giftPerk } from '../src/lib/giftCards';
import { renderEmail } from '../src/lib/emailTemplate';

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

test('a gift card can be claimed for five years, to the end of the last day', () => {
    expect(giftExpiry(new Date('2027-01-10T09:00:00Z')).toISOString()).toBe('2032-01-10T23:59:59.999Z');
    expect(giftExpiry(new Date('2028-02-29T12:00:00Z')).toISOString()).toBe('2033-02-28T23:59:59.999Z');
    expect(formatGiftDate('2032-01-10T23:59:59.999Z')).toBe('10 January 2032');
});

test('admin gift settings are kept within safe limits', () => {
    const plain = cleanGiftSettings(undefined);
    expect(plain.validYears).toBe(5);
    expect(plain.options[12].maxChildren).toBe(4);
    expect(giftPerk(6, 'NOK', plain)).toBe('1 month free');

    const own = cleanGiftSettings({ validYears: '7', options: { 6: { maxChildren: '2', features: [' Maths ', ''], prices: { NOK: 19900, USD: 1 } } } });
    expect(own.validYears).toBe(7);
    expect(own.options[6]).toEqual({ maxChildren: 2, features: ['Maths'], prices: { NOK: 19900 } });
    expect(giftAmount(6, 'NOK', own)).toBe(19900);
    expect(giftAmount(6, 'USD', own)).toBe(giftAmount(6, 'USD'));
    // A price above paying monthly makes no saving claim.
    expect(giftPerk(6, 'NOK', cleanGiftSettings({ options: { 6: { prices: { NOK: 99900 } } } }))).toBeNull();
    expect(cleanGiftSettings({ validYears: 99, options: { 1: { maxChildren: 0 } } }).options[1].maxChildren).toBe(4);
    expect(giftExpiry(new Date('2027-01-10T09:00:00Z'), 2).toISOString()).toBe('2029-01-10T23:59:59.999Z');
});

test('the gift email shows the gold card, with typed names made safe', () => {
    const { html } = renderEmail({ title: 'Your gift card', text: 'Thank you!', giftCard: { label: '1 year', code: 'GIFT-ABCD-EFGH-JKMN', validUntil: '10 January 2032', to: '<b>Maya</b>', from: 'Gran' } });
    expect(html).toContain('GIFT-ABCD-EFGH-JKMN');
    expect(html).toContain('10 January 2032');
    expect(html).toContain('To &lt;b&gt;Maya&lt;/b&gt;<br>From Gran');
});

test('the buyer sees the card before paying, and can print it afterwards', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/gift');
    // While a page loads, React keeps a hidden copy of it outside <main> for a moment.
    const screen = page.locator('main');
    const card = screen.getByTestId('gold-card');
    const year = new Date().getUTCFullYear() + 5;
    await expect(card).toContainText(String(year));
    await screen.getByLabel('To (optional)').fill('Maya');
    await expect(card).toContainText('To Maya');
    await expect(card).toContainText('1 year of Premium');

    await page.route('**/api/gift/order', (r) => r.fulfill({ json: { code: 'GIFT-ABCD-EFGH-JKMN', months: 6, recipientName: 'Maximilian Alexander Featherstonehaugh', buyerName: 'Grandma and Grandpa', message: 'Happy birthday!', expiresAt: Date.parse('2032-09-30T23:59:59Z') } }));
    await page.goto('/gift/success?session_id=cs_test_123456');
    await expect(screen.getByTestId('gift-code')).toHaveText('GIFT-ABCD-EFGH-JKMN', { timeout: 60_000 });
    await expect(card).toContainText('30 September 2032');
    // Long names and the longest month still fit on a small phone.
    const outside = await card.evaluate((el) => {
        const edge = el.getBoundingClientRect();
        // (The rings in the background are meant to run off the card.)
        return [...el.querySelectorAll('p, img')].filter((part) => {
            const box = part.getBoundingClientRect();
            return box.left < edge.left || box.right > edge.right + 1 || box.top < edge.top || box.bottom > edge.bottom + 1;
        }).map((part) => part.textContent);
    });
    expect(outside).toEqual([]);
    await page.emulateMedia({ media: 'print' });
    await expect(card).toBeVisible();
    await expect(page.getByRole('button', { name: 'Print the card' })).toBeHidden();
});
