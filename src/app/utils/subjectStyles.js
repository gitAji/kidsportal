// Single source of truth for each subject's color identity and icon,
// used by the Learning Zone hub and every page that should carry a
// subject's color through (e.g. its modules/levels page). Keeping this in
// one place avoids the two copies drifting apart, which is what happened
// before this file existed — the modules page hard-coded its own copy of
// these exact colors, but cycled through all of them per-level instead of
// using the one that actually matches the subject you're in.
import { EnglishIcon, MathIcon, TamilIcon, ScienceIcon, CodingIcon, ComputerScienceIcon, LifeSkillsIcon, EarlyLearningIcon, DefaultSubjectIcon } from '../components/ui/SubjectIcon';

export const SUBJECT_STYLE_MAP = {
  "English": { bg: "bg-[#FF9B9B]", border: "border-[#FF7272]", icon: "text-[#FF7272]", tint: "bg-rose-50 text-rose-700", bar: "bg-rose-500" },
  "Math": { bg: "bg-[#72C6FF]", border: "border-[#40A5E5]", icon: "text-[#40A5E5]", tint: "bg-sky-50 text-sky-700", bar: "bg-sky-500" },
  "Tamil": { bg: "bg-[#72E5A8]", border: "border-[#4CC287]", icon: "text-[#4CC287]", tint: "bg-emerald-50 text-emerald-700", bar: "bg-emerald-500" },
  "Science": { bg: "bg-[#FFC972]", border: "border-[#E5A840]", icon: "text-[#E5A840]", tint: "bg-amber-50 text-amber-700", bar: "bg-amber-500" },
  "Coding": { bg: "bg-[#C48CFF]", border: "border-[#A05CFF]", icon: "text-[#A05CFF]", tint: "bg-violet-50 text-violet-700", bar: "bg-violet-500" },
  "Computer Science": { bg: "bg-[#8CEFFF]", border: "border-[#5CCEE5]", icon: "text-[#5CCEE5]", tint: "bg-cyan-50 text-cyan-700", bar: "bg-cyan-500" },
  "Life Skills": { bg: "bg-[#5CD9B8]", border: "border-[#2EBE9B]", icon: "text-[#2EBE9B]", tint: "bg-teal-50 text-teal-700", bar: "bg-teal-500" },
  "Early Learning": { bg: "bg-[#FFA8D8]", border: "border-[#E57BB6]", icon: "text-[#E57BB6]", tint: "bg-pink-50 text-pink-700", bar: "bg-pink-500" },
  "default": { bg: "bg-[#D1D5DB]", border: "border-[#9CA3AF]", icon: "text-[#9CA3AF]", tint: "bg-slate-50 text-slate-700", bar: "bg-slate-500" },
};

export const SUBJECT_ICON_MAP = {
  "English": EnglishIcon,
  "Math": MathIcon,
  "Tamil": TamilIcon,
  "Science": ScienceIcon,
  "Coding": CodingIcon,
  "Computer Science": ComputerScienceIcon,
  "Life Skills": LifeSkillsIcon,
  "Early Learning": EarlyLearningIcon,
  "default": DefaultSubjectIcon,
};
