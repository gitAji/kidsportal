// One colour and icon per subject, shared by every learning screen.
import { FaCalculator, FaFlask, FaLaptopCode, FaCode, FaFeatherAlt, FaBookOpen, FaSeedling, FaShapes, FaGlobeAmericas } from 'react-icons/fa';

const theme = (label, icon, solid, hero, soft, text, border) => ({ label, icon, solid, hero, soft, text, border });

// Class names are written out in full so Tailwind can find them.
const THEMES = [
  [/computer.?science/i, theme('Computer Science', FaLaptopCode, 'bg-sky-600', 'from-sky-500 to-blue-700', 'bg-sky-50', 'text-sky-700', 'border-sky-200')],
  [/coding/i, theme('Coding', FaCode, 'bg-violet-600', 'from-violet-500 to-purple-700', 'bg-violet-50', 'text-violet-700', 'border-violet-200')],
  [/math/i, theme('Maths', FaCalculator, 'bg-blue-600', 'from-blue-500 to-indigo-700', 'bg-blue-50', 'text-blue-700', 'border-blue-200')],
  [/science/i, theme('Science', FaFlask, 'bg-emerald-600', 'from-emerald-500 to-teal-700', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-200')],
  [/tamil/i, theme('தமிழ்', FaFeatherAlt, 'bg-orange-600', 'from-orange-500 to-rose-600', 'bg-orange-50', 'text-orange-700', 'border-orange-200')],
  [/english/i, theme('English', FaBookOpen, 'bg-cyan-700', 'from-cyan-600 to-blue-700', 'bg-cyan-50', 'text-cyan-800', 'border-cyan-200')],
  [/life.?skills/i, theme('Life Skills', FaSeedling, 'bg-teal-600', 'from-teal-500 to-emerald-700', 'bg-teal-50', 'text-teal-700', 'border-teal-200')],
  [/earlylearning|early.?learning/i, theme('Early Learning', FaShapes, 'bg-pink-600', 'from-pink-500 to-rose-600', 'bg-pink-50', 'text-pink-700', 'border-pink-200')],
];
const DEFAULT = theme('Learning', FaGlobeAmericas, 'bg-indigo-600', 'from-indigo-500 to-blue-700', 'bg-indigo-50', 'text-indigo-700', 'border-indigo-200');

// Pass subjectId and/or taskId (task ids carry the subject as a prefix).
export function getSubjectTheme(...keys) {
  const key = keys.filter(Boolean).join(' ');
  return THEMES.find(([match]) => match.test(key))?.[1] || DEFAULT;
}
