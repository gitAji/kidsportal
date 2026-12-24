import { test, expect } from './fixtures';
import db from '../src/app/data/db.json';

const preschool = db.grades.find((g) => g.gradeId === 'grade-0').subjects[0];
const level = preschool.levels[0];
const lesson = level.tasks.find((t) => t.type === 'lesson');
const url = `/learning-zone/subjects/${preschool.subjectId}/${level.levelId}/${lesson.taskId}`;

const signIn = async (context, grade, stats) => {
    await context.addInitScript(([gradeId, saved]) => {
        localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId }));
        if (saved) localStorage.setItem('kidsportal_stats_testchild', JSON.stringify(saved));
    }, [grade, stats]);
    await context.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: grade === 'grade-0' ? 'Preschool' : 'Grade 1' } } }));
    await context.route('**/api/child-stats', (r) => r.fulfill({ json: {} }));
    await context.route('**/api/behavior-event', (r) => r.fulfill({ json: {} }));
};

// Draws along every dot of the letter on screen, one stroke at a time.
async function trace(page) {
    const board = page.getByTestId('trace');
    await expect(board).not.toHaveAttribute('data-dots', '[]');
    const strokes = JSON.parse(await board.getAttribute('data-dots'));
    await board.scrollIntoViewIfNeeded();
    const box = await board.boundingBox();
    const screen = ([x, y]) => [box.x + (x / 100) * box.width, box.y + (y / 100) * box.height];
    for (const stroke of strokes) {
        await page.mouse.move(...screen(stroke[0]));
        await page.mouse.down();
        for (const dot of stroke.slice(1)) await page.mouse.move(...screen(dot), { steps: 2 });
        await page.mouse.up();
    }
}

test('a pre-school child is shown where to tap, traces letters and matches pictures', async ({ page, context }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await signIn(context, 'grade-0');
    await page.goto(url);
    const hand = page.getByTestId('guide-hand');
    await expect(hand).toBeVisible({ timeout: 60_000 });
    await page.getByRole('button', { name: 'Start lesson' }).click();
    const next = page.getByRole('button', { name: 'Next', exact: true });
    const board = page.getByTestId('trace');
    while (!(await board.isVisible())) {
        await next.click();
        await page.waitForTimeout(400);
    }

    for (const letter of ['A', 'B', 'C']) {
        await expect(board).toHaveAttribute('aria-label', `Trace the letter ${letter}`);
        // Nothing is left behind the bottom bar of a small phone.
        await expect(page.getByRole('button', { name: 'Clear' })).toBeInViewport({ ratio: 1 });
        expect(await page.locator('main').last().evaluate((m) => m.scrollHeight - m.clientHeight)).toBeLessThanOrEqual(1);
        await trace(page);
        await expect(page.getByText('Well done!')).toBeVisible();
        await next.click();
    }

    for (const word of ['Apple', 'Ball', 'Cat']) {
        await page.locator(`button[data-side="picture"][data-word="${word}"]`).click();
        await page.locator(`button[data-side="word"][data-word="${word}"]`).click();
    }
    await next.click();
    await expect(page.getByRole('button', { name: /back to/i })).toBeVisible();
});

// Pre-school science: find the thing asked for, then sort things into two baskets.
test('a pre-school child finds a stone and sorts things into hard and soft', async ({ page, context }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await signIn(context, 'grade-0', { lessonsCompleted: 5 });
    const science = db.grades.find((g) => g.gradeId === 'grade-0').subjects.find((s) => s.subjectId === 'science-0');
    const stones = science.levels[1];
    await page.goto(`/learning-zone/subjects/science-0/${stones.levelId}/${stones.tasks[0].taskId}`);
    await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
    const next = page.getByRole('button', { name: 'Next', exact: true });
    const ask = page.getByRole('heading', { name: 'Tap the stone.' });
    while (!(await ask.isVisible())) {
        await next.click();
        await page.waitForTimeout(400);
    }

    await page.locator('button[data-word="the leaf"]').click();
    await expect(page.getByText('That is the leaf.')).toBeVisible();
    await page.locator('button[data-word="the stone"]').click();
    await next.click();
    await page.locator('button[data-word="the leaf"]').click();
    await next.click();

    const thing = page.getByTestId('sort-thing');
    for (let n = 0; n < 6; n++) {
        const bin = await thing.getAttribute('data-bin');
        await page.locator(`button[data-bin="${bin}"]:not([data-testid])`).click();
        await page.waitForTimeout(300);
    }
    await expect(page.getByText('Well done!')).toBeVisible();
    await next.click();
    await expect(page.getByRole('button', { name: /back to/i })).toBeVisible();
});

test('the hand points a new child to the thing to find', async ({ page, context }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await signIn(context, 'grade-0');
    const science = db.grades.find((g) => g.gradeId === 'grade-0').subjects.find((s) => s.subjectId === 'science-0');
    const stones = science.levels[1];
    await page.goto(`/learning-zone/subjects/science-0/${stones.levelId}/${stones.tasks[0].taskId}`);
    await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
    const ask = page.getByRole('heading', { name: 'Tap the stone.' });
    while (!(await ask.isVisible())) {
        await page.getByRole('button', { name: 'Next', exact: true }).click();
        await page.waitForTimeout(400);
    }

    const stone = page.locator('button[data-word="the stone"]');
    await expect(stone).toHaveAttribute('data-guide', 'find-the stone');
    const hand = page.getByTestId('guide-hand');
    await expect(hand).toBeVisible({ timeout: 10_000 });
    const [at, target] = [await hand.boundingBox(), await stone.boundingBox()];
    expect(Math.abs(at.x + at.width / 2 - (target.x + target.width / 2))).toBeLessThan(target.width / 2);
});

test('a single line does not count as tracing a letter', async ({ page, context }) => {
    await signIn(context, 'grade-0');
    await page.goto(url);
    await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
    const board = page.getByTestId('trace');
    while (!(await board.isVisible())) {
        await page.getByRole('button', { name: 'Next', exact: true }).click();
        await page.waitForTimeout(400);
    }
    await expect(board).not.toHaveAttribute('data-dots', '[]');
    const box = await board.boundingBox();
    await page.mouse.move(box.x + box.width * 0.1, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.9, box.y + box.height / 2, { steps: 20 });
    await page.mouse.up();
    await expect(page.getByText('Well done!')).toBeHidden();
});

test('the hand is gone once a child has finished two lessons', async ({ page, context }) => {
    await signIn(context, 'grade-0', { lessonsCompleted: 2 });
    await page.goto(url);
    await expect(page.getByRole('button', { name: 'Start lesson' })).toBeVisible({ timeout: 60_000 });
    await page.waitForTimeout(1500);
    await expect(page.getByTestId('guide-hand')).toBeHidden();
});

test('the bottom bar leaves the end of a page reachable on a tablet', async ({ page, context }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await signIn(context, 'grade-1');
    await page.goto('/learning-zone/english-lab');
    const check = page.getByRole('button', { name: 'Check' });
    await expect(check).toBeVisible({ timeout: 60_000 });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    const bar = await page.getByRole('navigation', { name: 'Learning zone navigation' }).boundingBox();
    const button = await check.boundingBox();
    expect(button.y + button.height).toBeLessThanOrEqual(bar.y);
});

test('counting pictures and their answers fit above the bottom bar of a small phone', async ({ page, context }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await signIn(context, 'grade-1');
    const maths = db.grades.find((g) => g.gradeId === 'grade-1').subjects.find((s) => s.subjectId.startsWith('math'));
    const quiz = maths.levels[0].tasks.find((t) => t.type === 'quiz');
    await page.goto(`/learning-zone/subjects/${maths.subjectId}/${maths.levels[0].levelId}/${quiz.taskId}`);
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    for (let n = 0; n < quiz.questions.length; n++) {
        await expect(page.getByText(`${n + 1} / ${quiz.questions.length}`)).toBeVisible();
        await expect.poll(() => page.locator('main').last().evaluate((m) => m.scrollHeight - m.clientHeight)).toBeLessThanOrEqual(1);
        await page.getByRole('button', { name: 'Skip' }).click();
    }
});

test('the Listen button of every lesson card is above the bottom bar of a small phone', async ({ page, context }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await signIn(context, 'grade-1');
    const english = db.grades.find((g) => g.gradeId === 'grade-1').subjects.find((s) => s.subjectId.startsWith('english'));
    const first = english.levels[0].tasks.find((t) => t.type === 'lesson');
    await page.goto(`/learning-zone/subjects/${english.subjectId}/${english.levels[0].levelId}/${first.taskId}`);
    await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
    const listen = page.locator('main button', { hasText: 'Listen' });
    for (let n = 1; n <= 3; n++) {
        await expect(page.getByText(new RegExp(`\\b${n} / \\d+`))).toBeVisible();
        await expect(listen).toHaveCount(1);
        await expect(listen).toBeInViewport({ ratio: 1 });
        await page.locator('footer button').last().click();
    }
});

// Flip cards, ordering and sorting can come long after a child's first lessons.
test('the hand shows the first move of a new game to an experienced young child', async ({ page, context }) => {
    await signIn(context, 'grade-1', { lessonsCompleted: 9 });
    const coding = db.grades.find((g) => g.gradeId === 'grade-1').subjects.find((s) => s.subjectId.startsWith('coding'));
    const ordering = coding.levels[0];
    const first = ordering.tasks.find((t) => t.type === 'lesson');
    await page.goto(`/learning-zone/subjects/${coding.subjectId}/${ordering.levelId}/${first.taskId}`);
    await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
    const step = page.locator('[data-guide-start="order-first"]');
    while (!(await step.count())) {
        await page.locator('footer button').last().click();
        await page.waitForTimeout(400);
    }
    const hand = page.getByTestId('guide-hand');
    await expect(hand).toBeVisible();
    await step.click();
    await expect(hand).toBeHidden();
});
