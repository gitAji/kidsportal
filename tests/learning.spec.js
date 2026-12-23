import { test, expect } from './fixtures';
import db from '../src/app/data/db.json';
import { isRightAnswer, cleanLabel, splitSentences } from '../src/app/utils/lessonText';

const english = db.grades.find((g) => g.gradeId === 'grade-3').subjects.find((s) => s.subjectId.startsWith('english'));
const level = english.levels[0];
const quiz = level.tasks.find((t) => t.type === 'quiz');
const url = `/learning-zone/subjects/${english.subjectId}/${level.levelId}/${quiz.taskId}`;

// A signed-in child whose profile and progress are answered here.
let saved;
test.beforeEach(async ({ context }) => {
    saved = [];
    await context.addInitScript(() => {
        localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId: 'grade-3' }));
        localStorage.setItem('cookie-consent', JSON.stringify({ version: 1, analytics: false, location: false, date: new Date().toISOString() }));
    });
    await context.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: 'Grade 3' } } }));
    await context.route('**/api/child-stats', (r) => { saved.push(r.request().postDataJSON()); return r.fulfill({ json: {} }); });
    await context.route('**/api/behavior-event', (r) => r.fulfill({ json: {} }));
});

test('a child can finish a quiz and the score is saved', async ({ page }) => {
    await page.goto(url);
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    for (let n = 0; n < quiz.questions.length; n++) {
        await expect(page.getByText(`${n + 1} / ${quiz.questions.length}`)).toBeVisible();
        const heading = (await page.locator('main h2').first().innerText()).trim();
        const { correctAnswer } = quiz.questions.find((q) => q.questionText.trim() === heading);
        await page.locator('main button:has(span.shrink-0)')
            .filter({ has: page.getByText(correctAnswer, { exact: true }) }).click();
    }
    await expect(page.getByRole('button', { name: /practi[cs]e again/i })).toBeVisible();
    await expect.poll(() => saved.length).toBe(1);
});

test('typed punctuation and apostrophes are not forgiven', () => {
    const marked = (correctAnswer, given) => isRightAnswer({ correctAnswer }, given);
    expect(marked(',', '.')).toBe(false);
    expect(marked('?', '?')).toBe(true);
    expect(marked("isn't", 'isnt')).toBe(false);
    expect(marked("isn't", 'Isn’t.')).toBe(true);
    expect(marked('an', 'a')).toBe(false);
});

test('code, lists and maths symbols survive the lesson and question text', () => {
  expect(cleanLabel('[10, 99, 30]')).toBe('[10, 99, 30]');
  expect(cleanLabel('[EXAM 2] What is 2 + 2?')).toBe('What is 2 + 2?');

  const program = 'def __init__(self):\n    return n ** 2  # squared';
  expect(splitSentences(`Look at this.\n\n${program}`)).toEqual(['Look at this.', program]);

  const half = { correctAnswer: '1/2', accept: ['3/6'] };
  expect(isRightAnswer(half, '3/6')).toBe(true);
  expect(isRightAnswer(half, '2/6')).toBe(false);
});
