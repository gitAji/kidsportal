// Levels saved in Firestore, layered on the built-in curriculum (db.json).
//
// A teacher save (or a newer seed) writes a whole subject, so that list is complete
// and wins outright, removals included. AI "bonus" levels are written one at a
// time, so on their own they only ever add to the built-in levels.
const position = (l) => l.order ?? ((parseInt(l.levelId?.split('-').pop(), 10) || 0) - 1);

export const isBonusLevel = (l) => !!l?.isAiGenerated && l.order === undefined;

// Old seed scripts saved a few short Maths, Science and Tamil levels per grade,
// with task ids ending "-1" and no module. They must never hide the built-in
// levels. A teacher save adds `order`, so a teacher's own list is left alone.
export const isOldSeedLevel = (l) => l?.order === undefined
  && !!l?.tasks?.some((t) => t.taskId === `${l.levelId}-lesson-1`);

export function mergeLevels(builtIn = [], savedDocs = []) {
  const saved = builtIn.length ? savedDocs.filter(l => !isOldSeedLevel(l)) : savedDocs;
  const ids = new Set(builtIn.map(l => l.levelId));
  const complete = saved.some(l => !isBonusLevel(l));
  const levels = complete ? [...saved] : [...builtIn, ...saved.filter(l => !ids.has(l.levelId))];
  return levels.sort((a, b) => position(a) - position(b));
}

export const nextLevelNumber = (levels) =>
  Math.max(0, ...levels.map(l => parseInt(l.levelId?.split('-').pop(), 10) || 0)) + 1;
