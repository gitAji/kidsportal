// Shared by the quick set-up screen and the full child profile form.

// Must match db.json's grade names exactly ("Preschool", "Grade 1".."Grade 10") — some
// downstream lookups (e.g. dbData.grades.find(g => g.gradeName === grade))
// require an exact match, so this used to be a free-text field a typo could
// silently break (a child assigned "2nd" or "Grade2" saw an empty subject list).
export const GRADE_OPTIONS = ['Preschool', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)];

// UK school-year convention: a child turning 6 starts Year 1 ("Grade 1"
// here), age 7 -> Grade 2, etc. — age minus 5, up to Grade 10. Anyone
// younger is Preschool.
export const gradeForAge = (ageValue) => {
  const ageNum = parseInt(ageValue, 10);
  if (isNaN(ageNum)) return '';
  if (ageNum <= 5) return 'Preschool';
  return `Grade ${Math.min(10, ageNum - 5)}`;
};

export const generatePassword = () => {
  const adjectives = ['Happy', 'Sunny', 'Brave', 'Clever', 'Fast'];
  const nouns = ['Fox', 'Lion', 'Bear', 'Tiger', 'Panda'];
  const number = Math.floor(Math.random() * 100);
  return `${adjectives[Math.floor(Math.random() * adjectives.length)]}${nouns[Math.floor(Math.random() * nouns.length)]}${number}`;
};

/** A login name built from the child's name, e.g. "Leo" + "42" -> "leo42". */
export const suggestUsername = (name, suffix) => {
  const base = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14);
  return `${base || 'star'}${suffix}`;
};

export const randomSuffix = () => String(Math.floor(Math.random() * 900) + 100);
