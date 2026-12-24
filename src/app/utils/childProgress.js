// Shared helpers for turning a child's raw completed-task list into real
// curriculum progress (levels/modules completed), so every parent-facing
// view (dashboard cards, analytics summary, full report) computes the same
// numbers from the same source of truth instead of duplicating the logic.
export function deriveGradeId(child) {
  if (!child?.grade) return child?.gradeId || null;
  const gradeNum = parseInt(String(child.grade).replace('Grade ', ''), 10);
  return !isNaN(gradeNum) ? `grade-${gradeNum}` : String(child.grade).toLowerCase().replace(' ', '-');
}

// Share of `total` that is done. Started never shows as 0, unfinished never as 100.
export function percent(done, total) {
  if (!done || !total) return 0;
  if (done >= total) return 100;
  return Math.min(99, Math.max(1, Math.round((done / total) * 100)));
}

// % of questions answered correctly across task-history entries, or null if none were marked.
export function accuracyFor(entries) {
  let correct = 0, total = 0;
  entries.forEach((e) => {
    if (Array.isArray(e.history) && e.history.length > 0) {
      correct += e.history.filter((h) => h.isCorrect).length;
      total += e.history.length;
    }
  });
  return total > 0 ? Math.round((correct / total) * 100) : null;
}

/**
 * Computes real level/module completion for a child from db.json's curriculum
 * structure, cross-referenced against the task IDs the child has actually
 * completed (stats.completedTasks_list, synced from Firestore on every task
 * completion).
 *
 * @param {object} child - child doc data (needs `grade`)
 * @param {object[]} subjects - the child's subjects, from getSubjectsByGrade
 * @param {Set<string>} completedTaskIds - set of completed taskIds for this child
 */
export function computeLevelProgress(subjects, completedTaskIds) {
  const subjectReports = subjects.map((subject) => {
    const levels = (subject.levels || []).map((level) => {
      const tasks = level.tasks || [];
      const totalTasks = tasks.length;
      const completedCount = tasks.filter((t) => completedTaskIds.has(t.taskId)).length;
      const isCompleted = totalTasks > 0 && completedCount === totalTasks;
      return {
        levelId: level.levelId,
        levelName: level.levelName,
        moduleName: level.moduleName || 'Levels',
        totalTasks,
        completedCount,
        isCompleted,
      };
    });

    const totalTasks = levels.reduce((n, l) => n + l.totalTasks, 0);
    const completedTasks = levels.reduce((n, l) => n + l.completedCount, 0);

    return {
      subjectId: subject.subjectId,
      subjectName: subject.subjectName,
      totalLevels: levels.length,
      completedLevels: levels.filter((l) => l.isCompleted).length,
      totalTasks,
      completedTasks,
      pct: percent(completedTasks, totalTasks),
      levels,
    };
  });

  const sum = (key) => subjectReports.reduce((n, s) => n + s[key], 0);
  const totals = {
    totalLevels: sum('totalLevels'), completedLevels: sum('completedLevels'),
    totalTasks: sum('totalTasks'), completedTasks: sum('completedTasks'),
  };

  return { subjectReports, ...totals, pct: percent(totals.completedTasks, totals.totalTasks) };
}
