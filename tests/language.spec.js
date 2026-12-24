import { test, expect } from './fixtures';
import { PUBLIC_PAGES } from '../src/lib/seo';
import { SHOW_LANGUAGES } from '../src/app/i18n/config';

const norwegian = (context) => context.addCookies([{ name: 'locale', value: 'nb', url: 'http://localhost:3100' }]);
const switcher = (page) => page.getByRole('combobox', { name: /^(Language|Språk|Taal)$/ }).first();

test.describe('English only', () => {
    test.skip(SHOW_LANGUAGES);

    test('there is no language dropdown, even for someone who chose Norwegian', async ({ page, context }) => {
        await norwegian(context);
        for (const [path, headline] of [['/', 'Where Kids Fall in Love with'], ['/register', 'Create your free account']]) {
            await page.goto(path);
            // Wait for the page to come alive before looking at what it shows.
            await page.waitForLoadState('networkidle');
            await expect(page.locator('h1')).toContainText(headline);
            await expect(page.locator('html')).toHaveAttribute('lang', 'en');
            await expect(switcher(page)).toHaveCount(0);
        }
    });
});

test.describe('with languages on', () => {
    test.skip(!SHOW_LANGUAGES);

    test('the dropdown changes the language and is remembered', async ({ page }) => {
        await page.goto('/');
        const headline = page.locator('h1');
        await expect(headline).toContainText('Where Kids Fall in Love with');
        await switcher(page).selectOption('nb');
        await expect(headline).toContainText('Her blir barn glade i');
        await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
        await page.goto('/register');
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Opprett din gratis konto');
        await switcher(page).selectOption('en');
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
});
