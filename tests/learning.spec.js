import { test, expect } from './fixtures';
import db from '../src/app/data/db.json';
import { isOpenAnswer, isRightAnswer, cleanLabel, splitSentences } from '../src/app/utils/lessonText';
import { resolveLang, splitByScript } from '../src/app/utils/narrator';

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

// Gives the right answer to whatever kind of question is showing.
async function answer(page, question) {
    if (question.type === 'match') {
        for (const { left, right } of question.pairs) {
            await page.locator(`main button[data-side="left"][data-text="${left}"]`).click();
            await page.locator(`main button[data-side="right"][data-text="${right}"]`).click();
        }
    } else if (question.type === 'order') {
        const bank = page.getByRole('group', { name: 'Words to use' });
        for (const word of question.words) {
            await bank.locator('button:enabled').getByText(word, { exact: true }).first().click();
        }
    } else {
        await page.locator('main button:has(span.shrink-0)')
            .filter({ has: page.getByText(question.correctAnswer, { exact: true }) }).click();
        return;
    }
    await page.getByRole('button', { name: /check/i }).click();
}

test('a child can finish a quiz and the score is saved', async ({ page }) => {
    await page.goto(url);
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    for (let n = 0; n < quiz.questions.length; n++) {
        await expect(page.getByText(`${n + 1} / ${quiz.questions.length}`)).toBeVisible();
        const heading = (await page.locator('main h2').first().innerText()).trim();
        await answer(page, quiz.questions.find((q) => q.questionText.trim() === heading));
    }
    await expect(page.getByRole('button', { name: /practi[cs]e again/i })).toBeVisible();
    await expect.poll(() => saved.length).toBe(1);
    expect(saved[0].sessionHistory.filter((item) => !item.isCorrect)).toEqual([]);
});

test('a wrongly built sentence can be tried again', async ({ page }) => {
    const order = quiz.questions.find((q) => q.type === 'order');
    // Put it first by resuming an attempt that was saved in that order.
    const questionOrder = [order, ...quiz.questions.filter((q) => q !== order)].map((q) => q.questionId);
    await page.addInitScript(([key, value]) => localStorage.setItem(key, value),
        [`kidsportal_progress_testchild_${quiz.taskId}`, JSON.stringify({ questionOrder })]);

    await page.goto(url);
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    const bank = page.getByRole('group', { name: 'Words to use' });
    for (const word of [...order.words].reverse()) {
        await bank.locator('button:enabled').getByText(word, { exact: true }).first().click();
    }
    await page.getByRole('button', { name: /check/i }).click();
    await page.getByRole('button', { name: /try again/i }).click();
    await expect(bank.locator('button:disabled')).toHaveCount(0);
    await answer(page, order);
    await expect(page.getByText(`2 / ${quiz.questions.length}`)).toBeVisible();

    // The filled part of the progress bar sits level with its track.
    const track = page.getByRole('progressbar', { name: 'Progress' });
    const [outer, inner] = await Promise.all([track.boundingBox(), track.locator('> div').boundingBox()]);
    expect([inner.y, inner.height]).toEqual([outer.y, outer.height]);
});

test('a sentence answer is checked by the child when the grader is unavailable', async ({ page, context }) => {
    const grade = db.grades.find((g) => g.gradeId === 'grade-4');
    const found = grade.subjects.flatMap((s) => s.levels.map((l) => ({ s, l, t: l.tasks.find((t) => t.type === 'quiz') })))
        .find(({ t }) => t?.questions.some(isOpenAnswer));
    const open = found.t.questions.find(isOpenAnswer);
    const questionOrder = [open, ...found.t.questions.filter((q) => q !== open)].map((q) => q.questionId);
    await context.addInitScript(([key, value]) => {
        localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId: 'grade-4' }));
        localStorage.setItem(key, value);
    }, [`kidsportal_progress_testchild_${found.t.taskId}`, JSON.stringify({ questionOrder })]);
    await context.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: 'Grade 4' } } }));
    await context.route('**/api/evaluate-answer', (r) => r.fulfill({ status: 503, json: { error: 'unavailable' } }));

    await page.goto(`/learning-zone/subjects/${found.s.subjectId}/${found.l.levelId}/${found.t.taskId}`);
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    await page.getByRole('textbox', { name: 'Your answer' }).fill('my own way of saying it');
    await page.getByRole('button', { name: /check answer/i }).click();
    await expect(page.getByText(open.correctAnswer, { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Yes, I got it' }).click();
    await expect(page.getByText(`2 / ${found.t.questions.length}`)).toBeVisible();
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

test('the voice follows the language most of a line is written in', () => {
    expect(resolveLang('அம்மா', 'en-GB')).toBe('ta-IN');
    expect(resolveLang('The first letter is அ.', 'ta-IN')).toBe('en-GB');
    expect(resolveLang('12', 'ta-IN')).toBe('ta-IN');
    expect(splitByScript('The letters are அ and ஆ.', 'en-GB').map((run) => [run.lang, run.text, run.start])).toEqual([
        ['en-GB', 'The letters are', 0], ['ta-IN', 'அ', 16], ['en-GB', 'and', 18], ['ta-IN', 'ஆ.', 22],
    ]);
});

// Every built-in Tamil class has its own English, so these tests serve one class
// with the English taken out, and the translator has to be asked.
const untranslated = structuredClone(db.grades.find((g) => g.gradeId === 'grade-10'));
for (const task of untranslated.subjects.filter((s) => s.subjectId.startsWith('tamil'))
    .flatMap((s) => s.levels).flatMap((l) => l.tasks)) {
    delete task.en;
    task.questions = task.questions?.filter((q) => ['multiple-choice', 'identification'].includes(q.type))
        .map(({ en, ...q }) => q);
}
const serveUntranslated = (context) => context.route(`**/api/curriculum/${untranslated.gradeId}`,
    (r) => r.fulfill({ json: untranslated }));
const gradeName = `Grade ${untranslated.gradeId.split('-')[1]}`;

test('a Tamil quiz can be shown in English and is still graded on the Tamil answer', async ({ page, context }) => {
    await serveUntranslated(context);
    const subject = untranslated.subjects.find((s) => s.subjectId.startsWith('tamil'));
    const tamil = subject.levels[0].tasks.find((t) => t.type === 'quiz');
    // A stand-in translator that marks what it was given.
    await context.route('**/api/translate', (r) => r.fulfill({ json: {
        questions: r.request().postDataJSON().questions.map((q) => ({
            questionText: `In English: ${q.questionText}`, options: q.options?.map((o) => `${o} (en)`),
        })),
    } }));
    await page.addInitScript((gradeId) => localStorage.setItem('childUser',
        JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId })), untranslated.gradeId);
    await page.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: gradeName } } }));
    await page.goto(`/learning-zone/subjects/${subject.subjectId}/${subject.levels[0].levelId}/${tamil.taskId}`);
    await page.getByRole('button', { name: 'தொடங்கு' }).click({ timeout: 60_000 });

    // Tamil until the child asks for English.
    const heading = page.locator('main h2').first();
    await expect(heading).not.toContainText('In English');
    await page.getByRole('button', { name: 'English' }).click();
    await expect(heading).toContainText('In English');
    await page.getByRole('button', { name: 'தமிழ்' }).click();
    await expect(heading).not.toContainText('In English');
    await page.getByRole('button', { name: 'English' }).click();

    for (let n = 0; n < tamil.questions.length; n++) {
        await expect(page.getByText(`${n + 1} / ${tamil.questions.length}`)).toBeVisible();
        await expect(heading).toContainText('In English');
        const shown = (await heading.innerText()).replace('In English: ', '').trim();
        const question = tamil.questions.find((q) => cleanLabel(q.questionText) === shown);
        if (question.type === 'identification') {
            await page.locator('main input, main textarea').first().fill(question.correctAnswer);
            await page.getByRole('button', { name: /check/i }).click();
        } else {
            await page.locator('main button:has(span.shrink-0)')
                .filter({ has: page.getByText(`${question.correctAnswer} (en)`, { exact: true }) }).click();
        }
    }
    await expect(page.getByRole('button', { name: /practi[cs]e again/i })).toBeVisible();
    await expect.poll(() => saved.length).toBe(1);
    expect(saved[0].sessionHistory.filter((item) => !item.isCorrect)).toEqual([]);
});

test('a Tamil quiz with its own English shows it without asking a translator', async ({ page, context }) => {
    const subject = db.grades.find((g) => g.gradeId === 'grade-3').subjects.find((s) => s.subjectId.startsWith('tamil'));
    const level = subject.levels.find((l) => l.levelId === 'tamil-3-level-1');
    const quiz = level.tasks.find((t) => t.type === 'quiz');
    let asked = 0;
    await context.route('**/api/translate', (r) => { asked++; return r.fulfill({ status: 500, json: {} }); });
    await page.addInitScript(() => localStorage.setItem('childUser',
        JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId: 'grade-3' })));
    await page.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: 'Grade 3' } } }));
    await page.goto(`/learning-zone/subjects/${subject.subjectId}/${level.levelId}/${quiz.taskId}`);
    await page.getByRole('button', { name: 'தொடங்கு' }).click({ timeout: 60_000 });

    const heading = page.locator('main h2').first();
    await expect(heading).toContainText(/[\u0B80-\u0BFF]/);
    const tamilText = (await heading.innerText()).trim();
    const question = quiz.questions.find((q) => q.questionText === tamilText);
    await page.getByRole('button', { name: 'English' }).click();
    await expect(heading).toHaveText(question.en.questionText);
    expect(asked).toBe(0);
});

test('English chosen in a Tamil lesson is remembered for its quiz', async ({ page, context }) => {
    await serveUntranslated(context);
    const subject = untranslated.subjects.find((s) => s.subjectId.startsWith('tamil'));
    const tasks = subject.levels[0].tasks;
    const open = (type) => page.goto(`/learning-zone/subjects/${subject.subjectId}/${subject.levels[0].levelId}/${tasks.find((t) => t.type === type).taskId}`);
    await context.route('**/api/translate', (r) => {
        const { questions } = r.request().postDataJSON();
        return r.fulfill({ json: questions
            ? { questions: questions.map((q) => ({ questionText: 'A question in English', options: q.options })) }
            : { translatedText: 'There are twelve vowels in Tamil. The first two are அ and ஆ.' } });
    });
    await page.addInitScript((gradeId) => localStorage.setItem('childUser',
        JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId })), untranslated.gradeId);
    await page.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: gradeName } } }));

    await open('lesson');
    await page.getByRole('button', { name: 'பாடத்தைத் தொடங்கு' }).click({ timeout: 60_000 });
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page.getByText('There are twelve vowels in Tamil.')).toBeVisible();

    await open('quiz');
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    await expect(page.locator('main h2').first()).toContainText('A question in English');
});

test('the Tamil subject is in Tamil until the child asks for English', async ({ page }) => {
    const tamil = /[\u0B80-\u0BFF]/;
    for (const s of db.grades.flatMap((g) => g.subjects).filter((s) => s.subjectId.startsWith('tamil'))) {
        for (const l of s.levels) {
            expect(l.levelNameTa || l.levelName, l.levelId).toMatch(tamil);
            expect(l.moduleNameTa, l.levelId).toMatch(tamil);
            for (const t of l.tasks) expect(t.taskName, t.taskId).toMatch(tamil);
        }
    }

    const subject = db.grades.find((g) => g.gradeId === 'grade-3').subjects.find((s) => s.subjectId.startsWith('tamil'));
    const [first] = subject.levels;
    const englishName = first.levelName.split(':').pop().trim();
    await page.goto(`/learning-zone/subjects/${subject.subjectId}`);
    await expect(page.getByText(first.levelNameTa, { exact: true })).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText(englishName, { exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page.getByText(englishName, { exact: true })).toBeVisible();

    // The choice stays with the child on the next screen, and can be undone there.
    await page.goto(`/learning-zone/subjects/${subject.subjectId}/${first.levelId}`);
    await expect(page.getByRole('heading', { name: englishName })).toBeVisible({ timeout: 60_000 });
    await page.getByRole('button', { name: 'தமிழ்' }).click();
    await expect(page.getByRole('heading', { name: first.levelNameTa })).toBeVisible();
});

test('a speaker button shows that its audio is on the way', async ({ page }) => {
    // A natural voice that answers only when the test lets it, with two seconds of silence.
    const wav = Buffer.alloc(44 + 32_000);
    wav.write('RIFF'); wav.writeUInt32LE(36 + 32_000, 4); wav.write('WAVEfmt ', 8);
    wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
    wav.writeUInt32LE(8000, 24); wav.writeUInt32LE(16_000, 28); wav.writeUInt16LE(2, 32);
    wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(32_000, 40);
    let release;
    const held = new Promise((resolve) => { release = resolve; });
    // Nothing reads itself out: some questions have no answer speakers, so the
    // one tapped may be the question's own.
    await page.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: 'Grade 3', autoRead: false } } }));
    await page.route(/\/api\/tts/, async (r) => {
        if (!r.request().url().includes('t=')) return r.fulfill({ json: { available: true } });
        await held;
        return r.fulfill({ body: wav, contentType: 'audio/wav' });
    });

    await page.goto(url);
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    const speaker = page.locator('main button[aria-busy]').last();
    await speaker.click();
    await expect(speaker).toHaveAccessibleName('Loading audio');
    await expect(speaker).toHaveAttribute('data-audio-loading', '');
    await speaker.click(); // a second, impatient tap changes nothing
    await expect(speaker).toHaveAccessibleName('Loading audio');

    release();
    await expect(speaker).toHaveAccessibleName('Stop audio');
    await expect(speaker).not.toHaveAttribute('data-audio-loading');
});

test('a child downloads only the lessons for their own class', async ({ page }) => {
    const asked = [];
    page.on('request', (r) => { if (r.url().includes('/api/curriculum/')) asked.push(new URL(r.url()).pathname); });
    await page.goto(url);
    await expect(page.getByRole('button', { name: 'Start' })).toBeVisible({ timeout: 60_000 });
    expect([...new Set(asked)]).toEqual(['/api/curriculum/grade-3']);
});

test('lessons that cannot be fetched say so instead of looking empty', async ({ page }) => {
    await page.route('**/api/curriculum/**', (r) => r.abort());
    for (const path of [url, `/learning-zone/subjects/${english.subjectId}`, '/learning-zone/subjects']) {
        await page.goto(path);
        await expect(page.getByRole('alert').filter({ hasText: 'The lessons did not load.' })).toBeVisible({ timeout: 60_000 });
    }
});

test('a pre-school child can finish a picture-counting quiz', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId: 'grade-0' })));
    await page.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: 'Preschool' } } }));
    const maths = db.grades[0].subjects.find((s) => s.subjectId === 'math-0');
    const first = maths.levels[0];
    const counting = first.tasks.find((t) => t.type === 'quiz');
    await page.goto(`/learning-zone/subjects/${maths.subjectId}/${first.levelId}/${counting.taskId}`);
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    for (let n = 0; n < counting.questions.length; n++) {
        await expect(page.getByText(`${n + 1} / ${counting.questions.length}`)).toBeVisible();
        await expect(page.locator('main h2').first()).toBeVisible();
        const heading = (await page.locator('main h2').first().innerText()).trim();
        const question = counting.questions.find((q) => q.questionText.trim() === heading);
        if (question.type === 'counting') await expect(page.locator(`main img[src*="${question.imageUrl.split('/').pop()}"]`).first()).toBeVisible();
        await answer(page, question);
    }
    await expect(page.getByRole('button', { name: /practi[cs]e again/i })).toBeVisible();
});
