import { test as base, expect } from '@playwright/test';

// Tests never leave this machine, so they can't read or change real data.
export const test = base.extend({
    context: async ({ context }, use) => {
        await context.route('**/*', (route) =>
            new URL(route.request().url()).hostname === 'localhost' ? route.fallback() : route.abort());
        await use(context);
    },
    pageErrors: [async ({ page }, use) => {
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        await use(errors);
        expect(errors, 'errors thrown in the page').toEqual([]);
    }, { auto: true }],
});
export { expect };
