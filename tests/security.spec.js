import { test, expect } from './fixtures';

// Stands in for Cloudflare: the test decides when the visitor passes.
async function checkOn(page) {
    await page.route('**/api/human-check', (route) => route.fulfill({
        json: route.request().method() === 'GET' ? { siteKey: 'test-key' } : { ok: true },
    }));
    await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({
        contentType: 'text/javascript',
        body: 'window.turnstile = { render(box, options) { box.textContent = "[Cloudflare box]"; window.passCheck = () => options.callback("token"); return "w"; }, remove() {} };',
    }));
}

for (const [path, button] of [['/login', 'Log in'], ['/child-login', 'Start learning']]) {
    test(`${path} waits for the robot check, then shows the secure mark`, async ({ page }) => {
        await checkOn(page);
        await page.goto(path);
        const submit = page.getByRole('button', { name: button, exact: true });
        await expect(page.getByText('[Cloudflare box]')).toBeVisible();
        await expect(submit).toBeDisabled();
        await page.evaluate(() => window.passCheck());
        await expect(page.getByText('Secure. Protected by Cloudflare.')).toBeVisible();
        await expect(submit).toBeEnabled();
    });
}

test('the home page shows the check and the secure mark', async ({ page }) => {
    await checkOn(page);
    await page.goto('/');
    await expect(page.getByText('[Cloudflare box]')).toBeVisible();
    await page.evaluate(() => window.passCheck());
    await expect(page.getByText('Secure. Protected by Cloudflare.')).toBeVisible();
});

test('with the check switched off, log in works and no mark is claimed', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('button', { name: 'Log in', exact: true })).toBeEnabled();
    await expect(page.getByText('Protected by Cloudflare')).toHaveCount(0);
});
