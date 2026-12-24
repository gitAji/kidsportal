// What each class contains, without the lessons themselves: enough for the
// public curriculum browser, and small enough to send with the page.
export function catalogue(grades) {
  return grades.map(({ gradeId, gradeName, subjects = [] }) => ({
    gradeId,
    gradeName,
    subjects: subjects.map(({ subjectId, subjectName, levels = [] }) => ({
      subjectId,
      subjectName,
      levels: levels.map(({ levelId, levelName, tasks = [] }) => ({ levelId, levelName, taskCount: tasks.length })),
    })),
  }));
}
