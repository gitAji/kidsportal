'use client';
// The Tamil subject's screens are in Tamil until the child asks for English.
// Every other subject follows the site's language as before.
import { translations, useLanguage } from '../providers/LanguageProvider';
import TAMIL from '@/lib/learningZoneTamil';
import { cleanLabel } from './lessonText';

const fill = (text, values) => Object.entries(values || {}).reduce((out, [key, value]) => out.replace(`{${key}}`, value), text);

// `labels` are machine translations for the parent's chosen language, used where
// there is no hand-written wording. `keepEnglish` is for the English course.
export function useSubjectWords(isTamil, english, labels, keepEnglish = false) {
  const { t, language } = useLanguage();
  const tamil = !!isTamil && !english;
  const own = isTamil ? translations[english ? 'en' : 'ta'] : keepEnglish ? translations.en : null;
  const chosen = !own && language !== 'en' ? translations[language] : null;
  return {
    tamil,
    t: (key) => own?.[key] ?? chosen?.[key] ?? labels?.[translations.en[key]] ?? t(key),
    say: (text, values) => fill((tamil && TAMIL[text]) || labels?.[text] || text, values),
    // A level or module in the language on screen (see scripts/curriculum/tamil_names.py).
    levelName: (level) => (tamil && level?.levelNameTa) || labels?.[level?.levelName] || level?.levelName,
    moduleName: (level) => (tamil && level?.moduleNameTa) || labels?.[level?.moduleName] || level?.moduleName,
    // A task's title: Tamil, the English it carries, or the chosen language.
    taskName: (task) => (isTamil && english && task?.en?.taskName) || labels?.[cleanLabel(task?.taskName)] || task?.taskName,
  };
}
