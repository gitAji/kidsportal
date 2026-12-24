// One colour and icon per subject, shared by every learning screen.
import { FaCalculator, FaFlask, FaLaptopCode, FaCode, FaFeatherAlt, FaBookOpen, FaSeedling, FaShapes, FaGlobeAmericas } from 'react-icons/fa';

const theme = (label, icon, solid, hero, soft, text, border) => ({ label, icon, solid, hero, soft, text, border });

// Each colour follows the subject's card (utils/subjectStyles.js), in a darker
// shade so white text stays readable. Change the two together.
// Class names are written out in full so Tailwind can find them.
const THEMES = [
  [/computer.?science/i, theme('Computer Science', FaLaptopCode, 'bg-cyan-700', 'from-cyan-600 to-cyan-800', 'bg-cyan-50', 'text-cyan-800', 'border-cyan-200')],
  [/coding/i, theme('Coding', FaCode, 'bg-violet-600', 'from-violet-500 to-purple-700', 'bg-violet-50', 'text-violet-700', 'border-violet-200')],
  [/math/i, theme('Maths', FaCalculator, 'bg-sky-700', 'from-sky-600 to-sky-800', 'bg-sky-50', 'text-sky-700', 'border-sky-200')],
  [/science/i, theme('Science', FaFlask, 'bg-amber-700', 'from-amber-600 to-amber-700', 'bg-amber-50', 'text-amber-800', 'border-amber-200')],
  [/tamil/i, theme('தமிழ்', FaFeatherAlt, 'bg-emerald-700', 'from-emerald-600 to-green-700', 'bg-emerald-50', 'text-emerald-800', 'border-emerald-200')],
  [/english/i, theme('English', FaBookOpen, 'bg-red-600', 'from-red-500 to-red-700', 'bg-red-50', 'text-red-700', 'border-red-200')],
  [/life.?skills/i, theme('Life Skills', FaSeedling, 'bg-teal-700', 'from-teal-600 to-teal-800', 'bg-teal-50', 'text-teal-700', 'border-teal-200')],
  [/earlylearning|early.?learning/i, theme('Early Learning', FaShapes, 'bg-pink-600', 'from-pink-500 to-pink-700', 'bg-pink-50', 'text-pink-700', 'border-pink-200')],
];
const DEFAULT = theme('Learning', FaGlobeAmericas, 'bg-indigo-600', 'from-indigo-500 to-blue-700', 'bg-indigo-50', 'text-indigo-700', 'border-indigo-200');

// Pass subjectId and/or taskId (task ids carry the subject as a prefix).
export function getSubjectTheme(...keys) {
  const key = keys.filter(Boolean).join(' ');
  return THEMES.find(([match]) => match.test(key))?.[1] || DEFAULT;
}
