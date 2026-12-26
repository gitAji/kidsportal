"use client";
import React from 'react';
import { CARD } from "../pages/PageKit";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import { LockIcon, MedalIcon } from '@/app/components/ui/Drawings';

// Mirrors the mastery levels from the curriculum framework: a child earns
// each outcome's badge by showing mastery three ways — practice, a check,
// and a task that applies the skill.
const levels = [
  {
    name: msg("Locked"),
    icon: <LockIcon />,
    color: "bg-slate-100 text-slate-400",
    ring: "ring-slate-200",
    desc: msg("Not started yet."),
  },
  {
    name: msg("Bronze"),
    icon: <MedalIcon />,
    color: "bg-amber-100 text-amber-600",
    ring: "ring-amber-200",
    desc: msg("Completed the lesson and practice games."),
  },
  {
    name: msg("Silver"),
    icon: <MedalIcon />,
    color: "bg-slate-200 text-slate-500",
    ring: "ring-slate-300",
    desc: msg("80%+ on an auto-marked check, on two separate days."),
  },
  {
    name: msg("Gold"),
    icon: <MedalIcon />,
    color: "bg-yellow-100 text-yellow-600",
    ring: "ring-yellow-300",
    desc: msg("Passed an applied task — reviewed by a parent or teacher."),
  },
];

export default function MasterySystemSection() {
  const tr = useT();
  return (
    <ol className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {levels.map((level) => (
        <li key={level.name} className={`${CARD} p-6 text-center`}>
          <span aria-hidden="true" className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full text-[2.5rem] ring-8 ${level.color} ${level.ring}`}>
            {level.icon}
          </span>
          <h3 className="font-learn text-xl font-extrabold text-wp-ink">{tr(level.name)}</h3>
          <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-600">{tr(level.desc)}</p>
        </li>
      ))}
    </ol>
  );
}
