// Levels saved in Firestore, layered on the built-in curriculum (db.json).
//
// A teacher save (or a seed) writes a whole subject, so that list is complete
// and wins outright, removals included. AI "bonus" levels are written one at a
// time, so on their own they only ever add to the built-in levels.
const position = (l) => l.order ?? ((parseInt(l.levelId?.split('-').pop(), 10) || 0) - 1);

export const isBonusLevel = (l) => !!l?.isAiGenerated && l.order === undefined;

// An old seed script saved ten filler maths levels per grade, all with the same
// name. Nobody wrote them as lessons, so they must never hide the real ones.
export const isPlaceholderLevel = (l) => l?.order === undefined
  && /^Level \d+: (Foundational Math|Advanced Operators)$/.test(l?.levelName);

export function mergeLevels(builtIn = [], savedDocs = []) {
  const saved = savedDocs.filter(l => !isPlaceholderLevel(l));
  const ids = new Set(builtIn.map(l => l.levelId));
  const complete = saved.some(l => !isBonusLevel(l));
  const levels = complete ? [...saved] : [...builtIn, ...saved.filter(l => !ids.has(l.levelId))];
  return levels.sort((a, b) => position(a) - position(b));
}

export const nextLevelNumber = (levels) =>
  Math.max(0, ...levels.map(l => parseInt(l.levelId?.split('-').pop(), 10) || 0)) + 1;
