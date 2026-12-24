"use client";
// The pieces the children's home screen and "My Dashboard" share.
import React from 'react';
import { motion } from 'framer-motion';

export const TILE = 'rounded-2xl border border-slate-200 bg-white shadow-sm';
// A whole tile that can be pressed.
export const PRESSABLE = `${TILE} transition hover:border-slate-300 hover:shadow-md active:scale-[0.98] focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400`;

/** Level, stars and streak, the way to the next level, and this week's days. */
export function LearnerProgress({ stats, week }) {
  const xp = stats.points % 100;
  const numbers = [['Level', stats.level], ['Stars', stats.stars], ['Day streak', stats.streak]];
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-3 divide-x divide-slate-100 text-center">
        {numbers.map(([name, value]) => (
          <div key={name} className="flex flex-col-reverse">
            <dt className="text-xs font-semibold text-slate-500">{name}</dt>
            <dd className="text-2xl font-bold tabular-nums text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-500">
          <span>To level {stats.level + 1}</span>
          <span>{xp}/100 XP</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <motion.div className="child-solid h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${xp}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} />
        </div>
      </div>

      {week.length > 0 && (
        <ol className="grid grid-cols-7 gap-1.5" aria-label="Days you learned this week">
          {week.map((day) => (
            <li key={day.label} className="flex flex-col items-center gap-1.5">
              <span className={`h-2 w-full rounded-full ${day.active ? 'child-solid' : 'bg-slate-100'}`} />
              <span className={`text-xs ${day.isToday ? 'font-bold text-slate-900' : 'text-slate-500'}`}>{day.label}</span>
              {day.active && <span className="sr-only">learned</span>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
