import { test, expect } from './fixtures';
import { tutorAmount, tutorCurrency } from '../src/lib/tutorPrice';
import { CURRENCY_PRICES, NATIVE_CURRENCIES } from '../src/lib/pricingConfig';

test('the tutor is charged in the currency the family picked or already pays in', () => {
    expect(tutorCurrency('NOK')).toBe('NOK');
    expect(tutorCurrency('AUD')).toBe('USD'); // shown for reference only
    expect(tutorCurrency(undefined)).toBe('USD');
    // Stripe can't mix currencies on one customer.
    expect(tutorCurrency('EUR', [{ status: 'trialing', currency: 'nok' }])).toBe('NOK');
    expect(tutorCurrency('NOK', [{ status: 'active', currency: 'usd' }])).toBe('USD');
    expect(tutorCurrency('NOK', [{ status: 'canceled', currency: 'usd' }])).toBe('NOK');

    expect(tutorAmount('USD')).toBe(2500);
    expect(tutorAmount('NOK')).toBe(24900);
    expect(tutorAmount('EUR')).toBe(2299);
    for (const code of NATIVE_CURRENCIES) expect(tutorAmount(code)).toBeGreaterThan(0);
    for (const price of Object.values(CURRENCY_PRICES)) expect(price.tutor).toBeTruthy();
});

test('the pricing page shows the tutor in the chosen currency', async ({ page }) => {
    await page.goto('/pricing?currency=NOK');
    await expect(page.getByRole('button', { name: 'Add AI Tutor · kr 249/mo' })).toBeVisible();
    await expect(page.getByText('+ kr 249/month')).toBeVisible();
    await expect(page.getByText('$25')).toHaveCount(0);

    await page.goto('/pricing?currency=USD');
    await expect(page.getByRole('button', { name: 'Add AI Tutor · $25/mo' })).toBeVisible();
});
