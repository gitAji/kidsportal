import { test, expect } from './fixtures';
import db from '../src/app/data/db.json';
import { LESSONS, ROUNDS, handsOnFor, initialState, isCorrect, solution } from '../src/lib/handsOn';

const mathsOf = (grade) => db.grades.find((g) => g.gradeId === `grade-${grade}`).subjects.find((s) => s.subjectId === `math-${grade}`);

const lessonId = (level) => level.tasks.find((t) => t.type === 'lesson').taskId;

test('each Grade 1 to 3 maths lesson gets the practice for its own topic', () => {
    // LESSONS is written in the order of the levels, so a level that moves or a
    // wrong id shows up here.
    const inOrder = [1, 2, 3].flatMap((grade) => mathsOf(grade).levels.map(lessonId));
    expect(Object.keys(LESSONS)).toEqual(inOrder);
    const prompts = (grade, name) => handsOnFor(lessonId(mathsOf(grade).levels.find((l) => l.levelName === name))).map((t) => t.prompt).join(' ');
    expect(prompts(1, 'Matching Sets One-to-One')).toMatch(/rabbit/);
    expect(prompts(1, 'Telling Time – Hour & Half Hour')).toMatch(/clock/);
    expect(prompts(2, 'Perimeter')).toMatch(/perimeter/);
    expect(prompts(3, 'Introducing Roman Numerals')).toMatch(/Roman/);
    expect(prompts(3, 'Three-Step Word Problems')).toMatch(/Sam|club/);
});

test('every hands-on task can be solved and does not start solved', () => {
    // The same numbers every run.
    let seed = 1;
    const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
    // One assertion at the end: one per task would be a hundred thousand.
    const broken = new Set();
    for (let run = 0; run < 200; run++) {
        for (const taskId of Object.keys(LESSONS)) {
            const tasks = handsOnFor(taskId, rnd);
            if (tasks.length !== ROUNDS) broken.add(`${taskId}: ${tasks.length} tasks`);
            for (const task of tasks) {
                if (!isCorrect(task, solution(task))) broken.add(`${taskId}: no solution to ${task.prompt}`);
                if (isCorrect(task, initialState(task))) broken.add(`${taskId}: solved before starting, ${task.prompt}`);
            }
        }
    }
    expect([...broken]).toEqual([]);
});

// Opens a lesson as a child and goes on to its first hands-on task.
async function open(page, context, grade, number) {
    await context.addInitScript((gradeId) => {
        localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId }));
    }, `grade-${grade}`);
    await context.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: `Grade ${grade}` } } }));
    await context.route('**/api/child-stats', (r) => r.fulfill({ json: {} }));
    await context.route('**/api/behavior-event', (r) => r.fulfill({ json: {} }));
    const level = mathsOf(grade).levels[number - 1];
    const lesson = level.tasks.find((t) => t.type === 'lesson');
    await page.goto(`/learning-zone/subjects/math-${grade}/${level.levelId}/${lesson.taskId}`);
    await page.getByRole('button', { name: 'Start lesson' }).click({ timeout: 60_000 });
    const board = page.getByTestId('hands-on');
    while (!(await board.isVisible())) {
        await page.locator('footer button').last().click();
        await page.waitForTimeout(400);
    }
    return board;
}

const check = (page) => page.getByRole('button', { name: 'Check' });
const nextButton = (page) => page.locator('footer').getByRole('button', { name: 'Next' });

test('a child fills the basket to make a number bond', async ({ page, context }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    const board = await open(page, context, 1, 1);
    const asked = await board.getByRole('heading').textContent();
    const has = Number(asked.match(/There are (\d+)/)[1]);
    const empty = board.locator('button[data-slot="empty"]');

    // One too few is not yet right.
    for (let n = has; n < 9; n++) await empty.first().click();
    if (has < 9) {
        await check(page).click();
        await expect(page.getByText(/Not yet/)).toBeVisible();
    }
    await empty.first().click();
    await expect(check(page)).toBeInViewport({ ratio: 1 });
    await check(page).click();
    await expect(nextButton(page)).toBeVisible();
    await nextButton(page).click();
    await expect(page.getByText(`Your turn · 2 / ${ROUNDS}`)).toBeVisible();
});

test('a child builds a three-digit number from blocks', async ({ page, context }) => {
    const board = await open(page, context, 2, 1);
    const number = (await board.getByRole('heading').textContent()).match(/Build (\d+)/)[1];
    for (const [i, place] of [100, 10, 1].entries()) {
        for (let n = 0; n < Number(number[i]); n++) await board.locator(`button[data-place="${place}"]`).click();
    }
    await check(page).click();
    await expect(nextButton(page)).toBeVisible();
});

// A tap on each kind of board, which may or may not be the right answer.
async function poke(page, board, kind, turn) {
    const click = (selector, n = 0) => board.locator(selector).nth(n).click();
    const press = (name) => board.getByRole('button', { name }).click();
    switch (kind) {
        case 'basket': return click('button[data-slot="empty"]');
        case 'blocks': return click('button[data-place]');
        case 'line': return press('Move right');
        case 'order': return click('button[data-item]', turn);
        case 'plates': return click('button[data-plate]');
        case 'shade': return click('button[data-part]', turn);
        case 'clock': return press('More: short hand');
        case 'digital': return press('More: hours');
        case 'pieces': return click('button[data-value]');
        case 'array': return click(`button[data-cell="1x${turn + 1}"]`);
        case 'mirror': return click('button[data-square]:enabled[aria-pressed="false"]');
        case 'point': return click(`[data-point="${turn},0"]`);
        case 'pick': return click('button[data-option]');
        case 'bars': return click('button[data-bar^="0:"]', turn);
        case 'roman': return board.getByRole('button', { name: 'I', exact: true }).click();
        case 'balance': return press('More: blocks');
        case 'sort': {
            if (turn) await click('button[aria-label^="Take back"]');
            const bin = board.locator('button[data-bin]').first();
            while (await bin.isEnabled()) await bin.click();
            return undefined;
        }
        default: throw new Error(`No way to tap a ${kind} board`);
    }
}

// Between them these lessons use every kind of board.
const LESSONS_BY_GRADE = {
    1: [2, 3, 4, 5, 10, 14, 17, 19, 20],
    2: [13, 15, 17, 18, 22],
    3: [3, 7, 11, 16, 18],
};

for (const [grade, numbers] of Object.entries(LESSONS_BY_GRADE)) {
    for (const number of numbers) {
        test(`Grade ${grade} maths level ${number}: each task can be tried and shown`, async ({ page, context }) => {
            await page.setViewportSize({ width: 360, height: 640 });
            const board = await open(page, context, Number(grade), number);
            for (let n = 0; n < ROUNDS; n++) {
                await expect(page.getByText(`Your turn · ${n + 1} / ${ROUNDS}`)).toBeVisible();
                const kind = await board.getAttribute('data-kind');
                for (let turn = 0; turn < 2; turn++) {
                    await poke(page, board, kind, turn);
                    await check(page).click();
                    if (await nextButton(page).isVisible()) break;
                    await expect(page.getByText(/Not yet/)).toBeVisible();
                }
                if (!(await nextButton(page).isVisible())) {
                    await page.getByRole('button', { name: 'Show me' }).click();
                    await expect(page.getByText('This is one way to do it.')).toBeVisible();
                }
                // Nothing spills out sideways on a small phone.
                expect(await page.locator('main').last().evaluate((m) => m.scrollWidth - m.clientWidth)).toBeLessThanOrEqual(1);
                await nextButton(page).click();
            }
            await expect(board).toBeHidden();
        });
    }
}
