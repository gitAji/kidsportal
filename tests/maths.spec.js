import { test, expect } from './fixtures';
import { LEVELS, OPERATIONS, ROUND, isRight, makeRound } from '../src/lib/mathPractice';

// A fixed stream, so a failure here can be repeated.
const stream = (seed) => () => {
    seed = (seed * 48271) % 2147483647;
    return (seed - 1) / 2147483646;
};
const worth = (text) => {
    const [n, d = 1] = String(text).split('/').map(Number);
    return n / d;
};
const bare = (text) => Number(String(text).replace(/[()]/g, '').replace('−', '-'));

test('every level offers the four operations', () => {
    expect(LEVELS).toHaveLength(11);
    for (const level of LEVELS) {
        expect(level.topics.slice(0, 4).map((t) => t.id)).toEqual(OPERATIONS.map((o) => o.id));
    }
});

test('every question has one right answer', () => {
    const wrong = [];
    for (const level of LEVELS) {
        for (const topic of level.topics) {
            const rnd = stream(7);
            for (let i = 0; i < 400; i += 1) {
                const q = topic.make(rnd);
                const where = `${level.id} ${topic.id}: ${q.text} => ${q.answer} ${q.choices || ''}`;
                if (/NaN|undefined|Infinity|null/.test(where) || !q.hint || !q.say) wrong.push(where);
                if (q.choices) {
                    if (!q.choices.includes(q.answer) || new Set(q.choices).size !== q.choices.length) wrong.push(where);
                    if (topic.id !== 'shapes' && topic.id !== 'more' && q.choices.length !== 4) wrong.push(where);
                    // "2/4" beside "1/2" would make two right answers.
                    if (/^\d+\/\d+$/.test(q.answer) && q.choices.filter((c) => Math.abs(worth(c) - worth(q.answer)) < 1e-9).length > 1) wrong.push(where);
                } else if (!Number.isFinite(Number(q.answer)) || String(q.answer).length > 9) wrong.push(where);

                const sum = /^(\S+) ([+−×÷]) (\S+) = \?$/.exec(q.text);
                if (sum && !q.answer.includes('/')) {
                    const [a, b] = [bare(sum[1]), bare(sum[3])];
                    const real = { '+': a + b, '−': a - b, '×': a * b, '÷': a / b }[sum[2]];
                    if (Math.abs(real - Number(q.answer)) > 1e-9) wrong.push(where);
                }
            }
        }
    }
    expect(wrong.slice(0, 10)).toEqual([]);
});

test('a round has ten questions, and typed numbers count however they are written', () => {
    for (const level of LEVELS) {
        for (const topic of [...level.topics, { id: 'mixed' }]) expect(makeRound(level.id, topic.id, stream(3))).toHaveLength(ROUND);
    }
    expect(isRight({ answer: '2.5' }, '2.50')).toBe(true);
    expect(isRight({ answer: '-3' }, '−3')).toBe(true);
    expect(isRight({ answer: '0' }, '')).toBe(false);
});

// The sum on screen, worked out the way a child would.
const solve = (text) => {
    const [, a, sign, b] = /^(\S+) ([+−×÷]) (\S+) = \?$/.exec(text);
    const [x, y] = [bare(a), bare(b)];
    return String({ '+': x + y, '−': x - y, '×': x * y, '÷': x / y }[sign]);
};

test('a visitor with no account can finish a round', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/maths-practice');
    await page.getByRole('button', { name: 'Reject all' }).click();
    await page.getByRole('button', { name: 'Grade 3', exact: true }).click();
    await page.getByRole('button', { name: 'Multiplication' }).click();
    const question = page.getByTestId('maths-question');

    // One wrong try gives a hint; the second chance does not score.
    await page.getByLabel('Your answer').fill('1');
    await page.getByRole('button', { name: 'Check' }).click();
    await expect(page.getByText('Try once more')).toBeVisible();

    for (let i = 0; i < ROUND; i += 1) {
        await expect(page.getByText(`Question ${i + 1} of ${ROUND}`)).toBeVisible();
        for (const digit of solve(await question.innerText())) await page.getByRole('button', { name: digit, exact: true }).click();
        await page.getByRole('button', { name: 'Check' }).click();
        await expect(page.getByText('Well done!')).toBeVisible();
        await page.getByRole('button', { name: i + 1 < ROUND ? 'Next question' : 'See my score' }).click();
    }
    await expect(page.getByText(`You got ${ROUND - 1} out of ${ROUND}`)).toBeVisible();
    expect(page.url()).toContain('/maths-practice');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('pre-school sums show pictures and big choices', async ({ page }) => {
    await page.goto('/maths-practice');
    await page.getByRole('button', { name: 'Reject all' }).click();
    await page.getByRole('button', { name: 'Subtraction' }).click();
    await expect(page.getByAltText('Taken away').first()).toBeVisible();
    const answer = solve(await page.getByTestId('maths-question').innerText());
    await page.getByRole('button', { name: answer, exact: true }).click();
    await expect(page.getByText('Well done!')).toBeVisible();
});
