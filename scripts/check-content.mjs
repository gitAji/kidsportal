// Checks the built-in lessons, quizzes and exams for mistakes a child would meet.
//   node scripts/check-content.mjs          exit 1 if anything is broken
//   node scripts/check-content.mjs --list   also name what is still to be improved
// It cannot judge whether a fact is right or a level fits its grade.
import fs from 'node:fs';

const db = JSON.parse(fs.readFileSync(new URL('../src/app/data/db.json', import.meta.url), 'utf8'));
const errors = [];
const toImprove = [];
const text = (value) => String(value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');

for (const grade of db.grades) {
    const early = /^grade-[0-3]$/.test(grade.gradeId);
    for (const subject of grade.subjects) {
        const names = new Map();
        const asked = new Map();
        for (const level of subject.levels) {
            const name = text(level.levelName);
            if (names.has(name)) errors.push(`${level.levelId}: same level name as ${names.get(name)}`);
            names.set(name, level.levelId);

            for (const type of ['lesson', 'quiz', 'exam']) {
                const task = level.tasks.find((t) => t.type === type);
                if (!task) errors.push(`${level.levelId}: no ${type}`);
                else if (type === 'lesson' ? !text(task.content) : !task.questions?.length) errors.push(`${task.taskId}: empty`);
            }

            for (const q of level.tasks.flatMap((t) => t.questions || [])) {
                const id = q.questionId;
                const answer = String(q.correctAnswer ?? '');
                if (!text(q.questionText) || !answer.trim()) errors.push(`${id}: no question or no answer`);

                const key = [q.passage, q.questionText, q.correctAnswer].map(text).join('|');
                if (asked.has(key)) errors.push(`${id}: same question as ${asked.get(key)}`);
                asked.set(key, id);

                if (q.type !== 'multiple-choice') continue;
                const options = q.options || [];
                if (!options.includes(q.correctAnswer)) errors.push(`${id}: the answer is not one of the choices`);
                if (new Set(options.map(String)).size !== options.length) errors.push(`${id}: a choice appears twice`);
                const longestWrong = Math.max(0, ...options.filter((o) => o !== q.correctAnswer).map((o) => String(o).length));
                if (options.length >= 3 && answer.length >= 30 && answer.length >= 1.8 * longestWrong) {
                    (early ? errors : toImprove).push(`${id}: the right answer is much longer than the others`);
                }
            }
        }
    }
}

console.log(`${errors.length} broken, ${toImprove.length} still to improve (long right answers in grades 4 and up)`);
for (const line of [...errors, ...(process.argv.includes('--list') ? toImprove : [])]) console.log(`  ${line}`);
process.exitCode = errors.length ? 1 : 0;
