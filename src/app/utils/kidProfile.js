// How a child's screens look, from their age and, if a parent chose to say,
// their gender. Only the look and wording change: every child gets the same
// lessons, and a colour the child picks in Settings always wins.

import { msg } from '@/app/i18n/msg';

export const GENDER_OPTIONS = [
  { value: '', label: msg('Prefer not to say') },
  { value: 'girl', label: msg('Girl') },
  { value: 'boy', label: msg('Boy') },
];

/** 'little' (6 and under), 'explorer' (7 to 10) or 'champion' (11 and over). */
export function ageBand(child) {
  let age = parseInt(child?.age, 10);
  if (!age) {
    // Older profiles may have only a grade. Grade 1 is age 6.
    const grade = String(child?.grade || '').toLowerCase();
    age = grade === 'preschool' ? 5 : (parseInt(grade.replace(/\D/g, ''), 10) || 3) + 5;
  }
  if (age <= 6) return 'little';
  if (age <= 10) return 'explorer';
  return 'champion';
}

const BUDDIES = {
  little: { girl: '🐰', boy: '🐻', any: '🐥' },
  explorer: { girl: '🦄', boy: '🦖', any: '🦊' },
  champion: { girl: '🦋', boy: '🚀', any: '🦉' },
};

export const buddyFor = (child) => BUDDIES[ageBand(child)][child?.gender] || BUDDIES[ageBand(child)].any;

export const themeIdFor = (child) => child?.theme || (child?.gender === 'girl' ? 'pink' : 'default');
