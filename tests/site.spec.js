import { test, expect } from './fixtures';
import { PUBLIC_PAGES } from '../src/lib/seo';

for (const { path } of PUBLIC_PAGES) {
    test(`${path} loads with a headline and canonical address`, async ({ page }) => {
        const response = await page.goto(path);
        expect(response.status()).toBe(200);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    });
}

test('search and AI files are served', async ({ request }) => {
    for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt', '/llms.xml']) {
        expect((await request.get(path)).status(), path).toBe(200);
    }
});

test('paid AI routes refuse anyone not signed in', async ({ request }) => {
    for (const name of ['chat', 'evaluate-answer', 'generate-level', 'generate-task', 'recognize-handwriting', 'sync-research', 'translate', 'translate-question', 'tutor']) {
        expect((await request.post(`/api/${name}`, { data: {} })).status(), name).toBe(401);
    }
});

test('the homepage headline is in the server HTML', async ({ request }) => {
    expect(await (await request.get('/')).text()).toContain('Where Kids Fall in Love with');
});

test('the hero background is animated', async ({ page }) => {
    await page.goto('/');
    const transforms = () => page.locator('h1').evaluate((h1) =>
        [...h1.closest('section').querySelectorAll('*')].map((el) => getComputedStyle(el).transform).join());
    const before = await transforms();
    await expect.poll(transforms).not.toBe(before);
});

test('hero quiz: retry only when wrong, then three questions and sign-up', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Reject all' }).click();
    const answer = (name) => page.getByRole('button', { name, exact: true }).click();
    const retry = page.getByRole('button', { name: 'Retry' });

    await answer('Square');
    await retry.click();
    await answer('Triangle');
    await expect(retry).toHaveCount(0);
    await expect(page.getByText('Question 2 of 3')).toBeVisible();
    await answer('Circle');
    await expect(page.getByText('Question 3 of 3')).toBeVisible();
    await answer('Square');
    await expect(page.getByRole('link', { name: 'Sign up today' })).toHaveAttribute('href', '/register');
});

test('a phone sees no sideways scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('choosing a paid plan without an account leads to sign-up, not log-in', async ({ page }) => {
    await page.goto('/pricing');
    await page.getByRole('button', { name: 'Get Premium' }).click();
    await expect(page).toHaveURL(/\/register\?next=/, { timeout: 30_000 });
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Create your free account');
    await expect(page.getByRole('list', { name: 'Sign-up progress' })).toContainText('Start Premium');
    // Someone who already has an account can still log in and come back to the plan.
    await expect(page.getByRole('link', { name: 'Parent log in' })).toHaveAttribute('href', /^\/login\?redirect=%2Fpricing%3Ffinish%3Dpremium%26billing%3Dmonthly%26currency%3DUSD$/);
});

test('lessons are served one class at a time, and public pages stay light', async ({ request }) => {
    const grade = await (await request.get('/api/curriculum/grade-3')).json();
    expect(grade.gradeId).toBe('grade-3');
    expect(grade.subjects.length).toBeGreaterThan(0);
    expect((await request.get('/api/curriculum/grade-99')).status()).toBe(404);
    for (const path of ['/', '/learning']) {
        const html = await (await request.get(path)).text();
        expect(html.length, path).toBeLessThan(600_000);
        expect(html, path).not.toContain('correctAnswer');
    }
});

test('the page links under the heading are split into related groups', async ({ page }) => {
    const links = page.getByRole('navigation', { name: 'About WonderPupil' }).getByRole('link');
    await page.goto('/privacy');
    await expect(links).toHaveText(['Child Safety', 'Privacy', 'Cookies', 'Terms']);
    await page.goto('/gift');
    await expect(links).toHaveText(['Curriculum', 'Free Maths', 'Pricing', 'Gift Cards']);
    await page.goto('/contact');
    await expect(links).toHaveText(['About Us', 'Help Centre', 'Contact']);
});
