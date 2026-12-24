import React from 'react';
import Link from 'next/link';
import { FaChartBar, FaCog, FaKey, FaPlay, FaUserCircle } from 'react-icons/fa';
import CustomAvatar from '../ui/CustomAvatar';
import { activities, weekActivity } from '@/app/utils/weekActivity';

// One colour per child, so siblings are told apart at a glance.
const TONES = [
  { band: 'from-[#123f9e] to-[#3f7fe8]', text: 'text-wp-blue', day: 'bg-wp-blue' },
  { band: 'from-[#14602d] to-[#2f9d55]', text: 'text-wp-green', day: 'bg-wp-green' },
  { band: 'from-[#a32617] to-[#e2603f]', text: 'text-wp-red', day: 'bg-wp-red' },
  { band: 'from-[#56308a] to-[#9262cc]', text: 'text-[#6b3fa0]', day: 'bg-[#6b3fa0]' },
];

export const SHELL = 'overflow-hidden rounded-[28px] bg-white ring-1 ring-wp-ink/10 shadow-[0_1px_2px_rgba(16,48,112,0.06),0_20px_44px_-22px_rgba(16,48,112,0.35)]';
const SECOND_BUTTON = 'flex items-center justify-center gap-2 min-h-12 rounded-2xl bg-slate-100 !text-wp-ink text-sm font-extrabold transition-colors hover:bg-slate-200';

function lastActiveLabel(ts) {
  if (!ts) return null;
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  const mins = Math.round((Date.now() - d.getTime()) / 60000);
  if (mins < 1) return 'Active now';
  if (mins < 60) return `Active ${mins}m ago`;
  if (mins < 1440) return `Active ${Math.round(mins / 60)}h ago`;
  const days = Math.round(mins / 1440);
  if (days < 7) return `Active ${days}d ago`;
  return `Active ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;
}

const LearnerCard = ({ child, index = 0, onStart, onManage, notice }) => {
  const tone = TONES[index % TONES.length];
  const week = weekActivity(child);
  const lastActive = lastActiveLabel(child.lastActive);

  return (
    <article className={`flex flex-col ${SHELL}`}>
      <header className={`relative flex items-center gap-4 overflow-hidden bg-gradient-to-br p-5 text-white sm:p-6 ${tone.band}`}>
        <span aria-hidden className="absolute -right-10 -top-14 h-40 w-40 rounded-full border-[22px] border-white/10" />
        <span className={`relative flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-lg ${tone.text}`}>
          <CustomAvatar child={child} size="text-3xl" className="bg-transparent" />
        </span>
        <div className="relative min-w-0">
          <h3 className="truncate font-learn text-2xl font-extrabold leading-tight">{child.name}</h3>
          <p className="text-sm font-semibold text-white/85">{[child.grade, lastActive].filter(Boolean).join(' · ')}</p>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        {notice}

        <div>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-slate-500">This week</p>
            <p className={`text-sm font-extrabold ${week.count ? tone.text : 'text-slate-500'}`}>
              {week.count ? activities(week.count) : 'Nothing yet'}
            </p>
          </div>
          <div role="img" aria-label={`Active on ${week.days.filter(Boolean).length} of 7 days this week`} className="grid grid-cols-7 gap-1.5">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((letter, day) => (
              <span key={day} className="flex flex-col items-center gap-1.5">
                <span className={`h-2.5 w-full rounded-full ${week.days[day] ? tone.day : 'bg-slate-100'}`} />
                <span className={`text-[11px] font-bold ${day === week.today ? 'text-wp-ink underline decoration-wp-sun decoration-2 underline-offset-4' : 'text-slate-400'}`}>{letter}</span>
              </span>
            ))}
          </div>
          <p className="mt-3 truncate text-sm font-semibold text-slate-600">
            {week.latest ? <>Latest: <span className="font-extrabold text-wp-ink">{week.latest.taskName}</span></> : 'Ready for the first lesson.'}
          </p>
        </div>

        {/* Words on every button: a parent who isn't comfortable with apps
            shouldn't have to guess what an icon does. */}
        <div className="mt-auto grid grid-cols-2 gap-3">
          <button type="button" onClick={onStart} className="col-span-2 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-wp-blue text-base font-extrabold text-white shadow-[0_4px_0_#103070] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#103070]">
            <FaPlay aria-hidden className="text-sm" /> Start Learning
          </button>
          <button type="button" onClick={onManage} className={SECOND_BUTTON}>
            <FaCog aria-hidden /> Manage
          </button>
          <Link href={`/analytics/${child.id}`} className={SECOND_BUTTON}>
            <FaChartBar aria-hidden /> Report
          </Link>
        </div>

        <details className="-mb-2">
          <summary className="cursor-pointer py-1.5 text-sm font-bold text-slate-500 hover:text-wp-blue">Login details</summary>
          <dl className="mt-1 flex flex-wrap gap-2 text-sm font-semibold text-slate-600">
            <div className="flex max-w-full items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5">
              <dt><FaUserCircle aria-label="Username" className="text-slate-400" /></dt>
              <dd className="truncate">{child.username}</dd>
            </div>
            {child.password && (
              <div className="flex max-w-full items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5">
                <dt><FaKey aria-label="Password" className="text-slate-400" /></dt>
                <dd className="truncate">{child.password}</dd>
              </div>
            )}
          </dl>
        </details>
      </div>
    </article>
  );
};

export default LearnerCard;
