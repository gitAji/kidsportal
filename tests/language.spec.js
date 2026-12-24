import { test, expect } from './fixtures';
import { PUBLIC_PAGES } from '../src/lib/seo';

const norwegian = (context) => context.addCookies([{ name: 'locale', value: 'nb', url: 'http://localhost:3100' }]);

test('the EN | NO switch changes the language and is remembered', async ({ page }) => {
    await page.goto('/');
    const headline = page.locator('h1');
    await expect(headline).toContainText('Where Kids Fall in Love with');
    await page.getByRole('button', { name: 'Norsk' }).first().click();
    await expect(headline).toContainText('Her blir barn glade i');
    await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
    await page.goto('/register');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Opprett din gratis konto');
    await page.getByRole('button', { name: 'English' }).first().click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Create your free account');
});

test('every public page opens in Norwegian', async ({ page, context }) => {
    test.setTimeout(120000);
    await norwegian(context);
    for (const { path } of PUBLIC_PAGES) {
        await page.goto(path);
        await expect(page.locator('html'), path).toHaveAttribute('lang', 'nb');
        await expect(page.locator('h1'), path).toHaveCount(1);
    }
});

test('the student sign-in page is offered in Norwegian', async ({ page, context }) => {
    await norwegian(context);
    await page.goto('/child-login');
    await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Elevinnlogging');
});
