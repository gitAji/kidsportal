// The mid-term test and the final exam of a subject. Both are put together from
// the questions of the levels they cover, so they only ask what was taught.

export const assessmentLevelId = (subjectId) => `${subjectId}-assessment`;
export const isAssessmentLevel = (levelId) => String(levelId).endsWith('-assessment');

const SIZES = {
    // questions in the mid-term and in the final, by how old the class is
    preschool: { mid: 6, final: 10 },
    junior: { mid: 12, final: 20 },
    senior: { mid: 20, final: 30 },
};
const sizesFor = (gradeId) => {
    const grade = Number(String(gradeId).replace(/\D/g, ''));
    return grade === 0 ? SIZES.preschool : grade <= 2 ? SIZES.junior : SIZES.senior;
};

// Only choices are used: they can be marked without anyone's help.
const questionsOf = (level) => ['exam', 'quiz'].flatMap((type) =>
    (level.tasks.find((t) => t.type === type)?.questions || []).filter((q) => q.type === 'multiple-choice'));

// Takes from every level in turn, so no level is left out while another gives two.
function spread(levels, count) {
    const pools = levels.map(questionsOf);
    const picked = [];
    for (let round = 0; picked.length < count && pools.some((pool) => pool[round]); round++) {
        for (const pool of pools) {
            if (pool[round] && picked.length < count) picked.push(pool[round]);
        }
    }
    return picked;
}

/** The levels each test covers. A very short subject has no mid-term. */
export function assessmentsFor(subject) {
    const levels = subject?.levels || [];
    if (!levels.length) return [];
    const list = [];
    if (levels.length >= 4) list.push({ kind: 'mid', name: 'Mid-Term Test', levels: levels.slice(0, Math.ceil(levels.length / 2)) });
    list.push({ kind: 'final', name: 'Final Exam', levels });
    return list.map((a) => ({ ...a, levelId: assessmentLevelId(subject.subjectId), taskId: `${assessmentLevelId(subject.subjectId)}-${a.kind}` }));
}

/** The test itself, in the shape of any other exam, or null. */
export function assessmentTask(subject, gradeId, taskId) {
    const found = assessmentsFor(subject).find((a) => a.taskId === taskId);
    if (!found) return null;
    const questions = spread(found.levels, sizesFor(gradeId)[found.kind]);
    const tamil = /^tamil/.test(subject.subjectId);
    const name = tamil ? (found.kind === 'mid' ? 'இடைத்தவணைத் தேர்வு' : 'இறுதித் தேர்வு') : found.name;
    return {
        taskId,
        taskName: name,
        type: 'exam',
        timeLimit: questions.length * 60,
        content: tamil ? 'நீங்கள் கற்றதைக் காட்டுங்கள்!' : 'Time to show what you know!',
        ...(tamil && { en: { taskName: found.name, content: 'Time to show what you know!' } }),
        questions,
    };
}
