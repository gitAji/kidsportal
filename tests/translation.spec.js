import { test, expect } from './fixtures';
import db from '../src/app/data/db.json';
import { lessonStrings, labelStrings, nameStrings } from '../src/lib/lessonStrings';
import { LESSON_LANGUAGES } from '../src/lib/lessonLanguages';
import { cleanLabel } from '../src/app/utils/lessonText';

const grade = db.grades.find((g) => g.gradeId === 'grade-3');
const subject = (prefix) => grade.subjects.find((s) => s.subjectId.startsWith(prefix));
const science = subject('science');
const level = science.levels[0];
const lesson = level.tasks.find((t) => t.type === 'lesson');
const quiz = level.tasks.find((t) => t.type === 'quiz');
const urlOf = (s, task) => `/learning-zone/subjects/${s.subjectId}/${s.levels[0].levelId}/${task.taskId}`;
// Stands in for the translation service: every text comes back marked.
const fake = (text) => `NO ${text}`;

let asked;
let language;
test.beforeEach(async ({ context }) => {
    asked = [];
    language = 'Norwegian';
    await context.addInitScript(() => {
        localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId: 'grade-3' }));
        localStorage.setItem('cookie-consent', JSON.stringify({ version: 1, analytics: false, location: false, date: new Date().toISOString() }));
    });
    await context.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true, learningLanguage: language }, childData: { name: 'Maya', grade: 'Grade 3' } } }));
    await context.route('**/api/child-stats', (r) => r.fulfill({ json: {} }));
    await context.route('**/api/behavior-event', (r) => r.fulfill({ json: {} }));
    await context.route('**/api/lesson-translation', (r) => {
        const body = r.request().postDataJSON();
        asked.push(body);
        const s = grade.subjects.find((x) => x.subjectId === body.subjectId);
        const strings = body.labels ? labelStrings() : body.names ? nameStrings(s)
            : lessonStrings(s.levels.find((l) => l.levelId === body.levelId).tasks.find((t) => t.taskId === body.taskId));
        return r.fulfill({ json: { translations: Object.fromEntries(strings.map((t) => [t, fake(t)])) } });
    });
});

test('parents can choose Norwegian or Danish, besides English', () => {
    expect(Object.keys(LESSON_LANGUAGES)).toEqual(['Norwegian', 'Danish']);
});

test('spelling questions and word tiles are left in English', () => {
    const strings = lessonStrings({ taskName: 'Quiz', questions: [
        { type: 'identification', strict: true, questionText: 'Spell the word for a young dog.', correctAnswer: 'puppy' },
        { type: 'order', questionText: 'Build the sentence.', words: ['Birds', 'can', 'fly'], correctAnswer: 'Birds can fly' },
    ] });
    expect(strings).toEqual(['Quiz', 'Build the sentence.']);
});

test('a science lesson and its quiz are shown in the chosen language', async ({ page }) => {
    await page.goto(urlOf(science, lesson));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(fake(cleanLabel(lesson.taskName)), { timeout: 60_000 });
    await page.getByRole('button', { name: fake('Start lesson') }).click();
    await expect(page.locator('main article')).toContainText('NO ');

    await page.goto(urlOf(science, quiz));
    await page.getByRole('button', { name: fake('Start') }).click({ timeout: 60_000 });
    await expect(page.locator('main h2').first()).toContainText('NO ');
});

test('a translated choice is still marked against the English answer', async ({ page }) => {
    const question = quiz.questions.find((q) => q.type === 'multiple-choice');
    const questionOrder = [question, ...quiz.questions.filter((q) => q !== question)].map((q) => q.questionId);
    await page.addInitScript(([key, value]) => localStorage.setItem(key, value),
        [`kidsportal_progress_testchild_${quiz.taskId}`, JSON.stringify({ questionOrder })]);
    await page.goto(urlOf(science, quiz));
    await page.getByRole('button', { name: fake('Start') }).click({ timeout: 60_000 });
    await page.locator('main button:has(span.shrink-0)')
        .filter({ has: page.getByText(fake(cleanLabel(question.correctAnswer)), { exact: true }) }).click();
    await expect(page.getByText(fake('Correct!'))).toBeVisible();
});

test('the English course stays in English', async ({ page }) => {
    const english = subject('english');
    await page.goto(urlOf(english, english.levels[0].tasks.find((t) => t.type === 'quiz')));
    await page.getByRole('button', { name: 'Start' }).click({ timeout: 60_000 });
    await expect(page.locator('main h2').first()).not.toContainText('NO ');
    expect(asked).toEqual([]);
});

test('nothing is translated for a family that reads English', async ({ page }) => {
    language = 'English';
    await page.goto(urlOf(science, quiz));
    await expect(page.getByRole('button', { name: 'Start' })).toBeVisible({ timeout: 60_000 });
    expect(asked).toEqual([]);
});

test('level names follow the chosen language too', async ({ page }) => {
    await page.goto(`/learning-zone/subjects/${science.subjectId}/${level.levelId}`);
    await expect(page.locator('main')).toContainText('NO ', { timeout: 60_000 });
});
