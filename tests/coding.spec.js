import { test, expect } from './fixtures';
import db from '../src/app/data/db.json';
import { PRACTICE, practiceFor } from '../src/lib/codePractice';

const lessons = db.grades.flatMap((g) => g.subjects)
    .filter((s) => /^coding-(6|7|8|9|10)$/.test(s.subjectId))
    .flatMap((s) => s.levels.flatMap((l) => l.tasks.filter((t) => t.type === 'lesson')));

test('every coding lesson in grades 6 to 10 has code practice', () => {
    expect(lessons.filter((l) => !practiceFor(l.taskId)).map((l) => l.taskId)).toEqual([]);
    expect(Object.keys(PRACTICE)).toHaveLength(lessons.length);
    expect(practiceFor('coding-5-level-1-lesson')).toBeNull();
});

async function open(page, context, grade, level) {
    await context.addInitScript((gradeId) => {
        // Not in the sealed preview frame, which has no storage.
        if (window !== window.top) return;
        localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId }));
        localStorage.setItem('cookie-consent', JSON.stringify({ version: 1, analytics: false, location: false, date: new Date().toISOString() }));
    }, `grade-${grade}`);
    await context.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: `Grade ${grade}` } } }));
    await context.route('**/api/child-stats', (r) => r.fulfill({ json: {} }));
    await context.route('**/api/behavior-event', (r) => r.fulfill({ json: {} }));
    const id = `coding-${grade}-level-${level}`;
    await page.goto(`/learning-zone/subjects/coding-${grade}/${id}/${id}-lesson`);
    await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
    await page.getByRole('button', { name: /now code it/i }).click();
    return PRACTICE[id];
}

test('a Python lesson runs, is watched step by step, and is checked', async ({ page, context }) => {
    const practice = await open(page, context, 7, 4);
    const editor = page.getByRole('textbox', { name: 'Python code' });
    const check = page.getByRole('button', { name: 'Check my code' });
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await expect(page.locator('pre').filter({ hasText: 'Lap 4' })).toBeVisible({ timeout: 60_000 });

    await page.getByRole('button', { name: 'Watch it run' }).click();
    await expect(page.getByText(/Step 1 of \d+/)).toBeVisible({ timeout: 30_000 });
    await page.getByRole('button', { name: 'Next step' }).click();
    await expect(page.getByText(/It showed: Lap 0/)).toBeVisible();
    await page.getByRole('button', { name: 'Back to editing' }).click();

    await check.click();
    await expect(page.getByText(/Not quite/)).toBeVisible({ timeout: 30_000 });
    await expect(page.locator('pre[aria-label="It should print"]')).toContainText('35');
    await editor.fill(practice.solution);
    await check.click();
    await expect(page.getByText('You did it. Brilliant!')).toBeVisible({ timeout: 30_000 });

    // A loop that never ends is stopped, and Python still works afterwards.
    await editor.fill('while True:\n    pass');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await expect(page.getByRole('alert').filter({ hasText: 'ran for too long' })).toBeVisible({ timeout: 30_000 });
    await editor.fill('def again():\n    again()\nagain()');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await expect(page.getByRole('alert').filter({ hasText: /RecursionError|keep calling itself/ })).toBeVisible({ timeout: 60_000 });
});

test('the way a question is worded does not fail the check', async ({ page, context }) => {
    await open(page, context, 6, 12);
    await page.getByRole('textbox', { name: 'Python code' })
        .fill('x = int(input("Give me one: "))\ny = int(input("And another: "))\nprint("Total:", x + y)');
    await page.getByRole('button', { name: 'Check my code' }).click();
    await expect(page.getByText('You did it. Brilliant!')).toBeVisible({ timeout: 60_000 });
});

test('a web lesson shows the page live and checks it', async ({ page, context }) => {
    const practice = await open(page, context, 6, 4);
    const editor = page.getByRole('textbox', { name: 'HTML and CSS code' });
    const preview = page.frameLocator('iframe[title="Your page"]');
    await expect(preview.locator('h1')).toHaveText('Styled page');
    await page.getByRole('button', { name: 'Check my code' }).click();
    await expect(page.getByText(/Still to do: The paragraph has a colour/)).toBeVisible();
    await editor.fill(practice.solution);
    await expect(preview.locator('p')).toHaveCSS('color', 'rgb(0, 128, 0)');
    await page.getByRole('button', { name: 'Check my code' }).click();
    await expect(page.getByText('Your page has everything. Brilliant!')).toBeVisible();
});

test('every web challenge starts unsolved and its model answer passes', async ({ page, context }) => {
    test.setTimeout(240_000);
    await open(page, context, 6, 2);
    for (const [id, practice] of Object.entries(PRACTICE).filter(([, p]) => p.lang === 'web')) {
        const level = id.split('-').pop();
        await page.goto(`/learning-zone/subjects/coding-6/${id}/${id}-lesson`);
        await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
        await page.getByRole('button', { name: /now code it/i }).click();
        await page.getByRole('button', { name: 'Check my code' }).click();
        await expect(page.getByText(/Still to do/), `level ${level}`).toBeVisible();
        await page.getByRole('textbox', { name: 'HTML and CSS code' }).fill(practice.solution);
        await page.getByRole('button', { name: 'Check my code' }).click();
        await expect(page.getByText('Your page has everything. Brilliant!'), `level ${level}`).toBeVisible();
    }
});
