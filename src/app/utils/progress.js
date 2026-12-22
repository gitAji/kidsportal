// A child's progress lives on the device and in childStats. These rules combine
// the two so that neither copy can wipe what the other has earned.
const TOTALS = [
    'totalTasksCompleted', 'totalScore', 'totalTimeTaken', 'goldMedals', 'silverMedals', 'bronzeMedals',
    'lessonsCompleted', 'quizzesCompleted', 'examsCompleted', 'retries', 'totalRetakes',
];
const union = (a, b) => [...new Set([...(a || []), ...(b || [])])];
const highest = (a = {}, b = {}) => Object.fromEntries(
    union(Object.keys(a), Object.keys(b)).map((key) => [key, Math.max(a[key] || 0, b[key] || 0)]),
);

export function mergeProgress(saved = {}, incoming = {}) {
    const merged = { ...saved, ...incoming };
    for (const key of TOTALS) {
        if (key in saved || key in incoming) merged[key] = Math.max(saved[key] || 0, incoming[key] || 0);
    }
    const times = [saved.fastestQuizTime, incoming.fastestQuizTime].filter((t) => t > 0);
    if (times.length) merged.fastestQuizTime = Math.min(...times);

    merged.attemptCounts = highest(saved.attemptCounts, incoming.attemptCounts);
    merged.subjectLevelCounts = highest(saved.subjectLevelCounts, incoming.subjectLevelCounts);
    merged.uniqueDays_list = union(saved.uniqueDays_list, incoming.uniqueDays_list);
    merged.uniqueDays = merged.uniqueDays_list.length;
    merged.subjectsExplored_list = union(saved.subjectsExplored_list, incoming.subjectsExplored_list);
    merged.subjectsExplored = merged.subjectsExplored_list.length;

    // The saved record of what is completed wins: a parent's "reset level"
    // removes entries there, and an old device must not put them back.
    merged.completedTasks_list = saved.completedTasks_list ?? incoming.completedTasks_list ?? [];
    merged.levelsCompleted = saved.levelsCompleted ?? incoming.levelsCompleted ?? [];
    merged.uniqueLevelsCompleted = merged.levelsCompleted.length;

    merged.totalStars = merged.goldMedals || 0;
    merged.currentLevel = Math.floor((merged.totalScore || 0) / 100) + 1;
    return merged;
}
