import React from 'react';
import Link from 'next/link';
import { FaChartBar, FaCog, FaPlay, FaUserCircle } from 'react-icons/fa';
import CustomAvatar from '../ui/CustomAvatar';
import ChildPassword from './ChildPassword';
import { activities, weekActivity } from '@/app/utils/weekActivity';

// One colour per child, so siblings are told apart at a glance.
const TONES = [
  { avatar: 'bg-wp-blue/10 text-wp-blue', day: 'bg-wp-blue' },
  { avatar: 'bg-wp-green/10 text-wp-green', day: 'bg-wp-green' },
  { avatar: 'bg-wp-red/10 text-wp-red', day: 'bg-wp-red' },
  { avatar: 'bg-[#6b3fa0]/10 text-[#6b3fa0]', day: 'bg-[#6b3fa0]' },
];

// The look every card on the parent dashboard shares.
export const SHELL = 'overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm';
const SECOND_BUTTON = 'flex items-center justify-center gap-2 min-h-11 rounded-lg border border-slate-200 bg-white !text-slate-700 text-sm font-bold transition-colors hover:border-slate-300 hover:bg-slate-50';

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
      <header className="flex items-center gap-3 border-b border-slate-100 p-5">
        <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full [&_img]:h-12 [&_img]:w-12 ${tone.avatar}`}>
          <CustomAvatar child={child} size="text-2xl" className="bg-transparent" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold leading-tight text-slate-900">{child.name}</h3>
          <p className="text-sm text-slate-500">{[child.grade, lastActive].filter(Boolean).join(' · ')}</p>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-5">
        {notice}

        <div>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <p className="text-sm font-bold text-slate-800">This week</p>
            <p className="text-sm text-slate-500">{week.count ? activities(week.count) : 'Nothing yet'}</p>
          </div>
          <div role="img" aria-label={`Active on ${week.days.filter(Boolean).length} of 7 days this week`} className="grid grid-cols-7 gap-1.5">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((letter, day) => (
              <span key={day} className="flex flex-col items-center gap-1.5">
                <span className={`h-1.5 w-full rounded-full ${week.days[day] ? tone.day : 'bg-slate-100'}`} />
                <span className={`text-xs ${day === week.today ? 'font-bold text-slate-900' : 'text-slate-400'}`}>{letter}</span>
              </span>
            ))}
          </div>
          <p className="mt-3 truncate text-sm text-slate-600">
            {week.latest ? <>Latest: <span className="font-bold text-slate-800">{week.latest.taskName}</span></> : 'Ready for the first lesson.'}
          </p>
        </div>

        {/* Words on every button: a parent who isn't comfortable with apps
            shouldn't have to guess what an icon does. */}
        <div className="grid grid-cols-2 gap-2.5">
          <button type="button" onClick={onStart} className="col-span-2 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-wp-blue text-sm font-bold text-white transition-colors hover:bg-wp-ink">
            <FaPlay aria-hidden className="text-xs" /> Start Learning
          </button>
          <button type="button" onClick={onManage} className={SECOND_BUTTON}>
            <FaCog aria-hidden /> Manage
          </button>
          <Link href={`/analytics/${child.id}`} className={SECOND_BUTTON}>
            <FaChartBar aria-hidden /> Report
          </Link>
        </div>

        <details className="-mb-2 border-t border-slate-100 pt-2">
          <summary className="cursor-pointer py-1.5 text-sm font-bold text-slate-500 hover:text-slate-800">Login details</summary>
          <div className="mt-1 space-y-2">
            <p className="flex w-fit max-w-full items-center gap-2 rounded-md bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-600">
              <FaUserCircle aria-hidden className="flex-shrink-0 text-slate-400" />
              <span className="sr-only">Username: </span>
              <span className="truncate">{child.username}</span>
            </p>
            <ChildPassword childId={child.id} name={child.name} />
          </div>
        </details>
      </div>
    </article>
  );
};

export default LearnerCard;
