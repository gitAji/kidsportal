import React from 'react';
import { SHELL } from './LearnerCard';

// The page's heading. Kept plain: the mascots and colour belong to the
// children's side, not the parent's.
const DashboardHero = ({ eyebrow, title, text, children }) => (
  <section className={`p-5 sm:p-7 ${SHELL}`}>
    <p className="text-sm font-semibold text-slate-500">{eyebrow}</p>
    <h1 className="mt-1 break-words text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">{title}</h1>
    {text && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{text}</p>}
    {children}
  </section>
);

export default DashboardHero;
