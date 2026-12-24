import { test, expect } from './fixtures';
import db from '../src/app/data/db.json';
import { assessmentsFor, assessmentTask } from '../src/app/utils/assessments';

test('every subject in every grade has a final made of what it taught', () => {
    const problems = [];
    for (const grade of db.grades) {
        for (const subject of grade.subjects) {
            const tests = assessmentsFor(subject);
            if (!tests.some((t) => t.kind === 'final')) problems.push(`${subject.subjectId}: no final`);
            if (subject.levels.length >= 4 && !tests.some((t) => t.kind === 'mid')) problems.push(`${subject.subjectId}: no mid-term`);
            for (const found of tests) {
                const paper = assessmentTask(subject, grade.gradeId, found.taskId);
                const taught = new Set(found.levels.flatMap((l) => l.tasks.flatMap((t) => t.questions || [])));
                const least = Math.min(taught.size, grade.gradeId === 'grade-0' ? 6 : 12);
                if (paper.questions.length < least) problems.push(`${found.taskId}: only ${paper.questions.length} questions`);
                if (paper.questions.some((q) => !taught.has(q))) problems.push(`${found.taskId}: asks what was not taught`);
                if (new Set(paper.questions).size !== paper.questions.length) problems.push(`${found.taskId}: repeats a question`);
            }
        }
    }
    expect(problems).toEqual([]);
});

const science = db.grades.find((g) => g.gradeId === 'grade-0').subjects.find((s) => s.subjectId === 'science-0');

test('a mid-term opens after half the levels, and can be finished', async ({ page, context }) => {
    const [mid] = assessmentsFor(science);
    const done = mid.levels.flatMap((l) => l.tasks.map((t) => t.taskId));
    const saved = [];
    await context.addInitScript((tasks) => {
        localStorage.setItem('childUser', JSON.stringify({ id: 'testchild', parentUid: 'testparent', name: 'Maya', gradeId: 'grade-0' }));
        localStorage.setItem('cookie-consent', JSON.stringify({ version: 1, analytics: false, location: false, date: new Date().toISOString() }));
        localStorage.setItem('kidsportal_stats_testchild', JSON.stringify({ completedTasks_list: tasks }));
    }, done);
    await context.route('**/api/child-profile', (r) => r.fulfill({ json: { parentData: { pilotAccess: true }, childData: { name: 'Maya', grade: 'Preschool' } } }));
    await context.route('**/api/child-stats', (r) => { saved.push(r.request().postDataJSON()); return r.fulfill({ json: {} }); });
    await context.route('**/api/behavior-event', (r) => r.fulfill({ json: {} }));

    await page.goto(`/learning-zone/subjects/${science.subjectId}`);
    await expect(page.getByTestId('test-final')).toBeDisabled({ timeout: 60_000 });
    await page.getByTestId('test-mid').click();
    await page.waitForURL(`**/${mid.taskId}`, { timeout: 60_000 });
    await page.getByRole('button', { name: 'Start', exact: true }).click({ timeout: 60_000 });
    // The paper is shuffled, so each answer is looked up by its question.
    const paper = assessmentTask(science, 'grade-0', mid.taskId).questions;
    for (let n = 0; n < paper.length; n++) {
        await expect(page.getByText(`${n + 1} / ${paper.length}`)).toBeVisible();
        const asked = await page.locator('main h2').first().innerText();
        const question = paper.find((q) => q.questionText === asked.trim());
        await page.locator('main button:has(span.shrink-0)')
            .filter({ has: page.getByText(question.correctAnswer, { exact: true }) }).click();
        // A right answer moves on by itself; wait for that before reading again.
        if (n < paper.length - 1) await expect(page.getByText(`${n + 2} / ${paper.length}`)).toBeVisible({ timeout: 10_000 });
    }
    await expect.poll(() => saved.length).toBeGreaterThan(0);
    expect(JSON.stringify(saved[0])).toContain(mid.taskId);
});
