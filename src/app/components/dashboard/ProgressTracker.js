import React from 'react';
import { FaCheckCircle, FaChevronDown, FaChartBar } from 'react-icons/fa';
import Certificate from './Certificate';
import { computeLevelProgress, accuracyFor } from '@/app/utils/childProgress';
import { SUBJECT_STYLE_MAP, SUBJECT_ICON_MAP } from '@/app/utils/subjectStyles';
import { useT } from '@/app/i18n';

const Bar = ({ pct, label, fill, size = 'h-3' }) => (
  <div role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className={`${size} overflow-hidden rounded-full bg-slate-100`}>
    <div className={`h-full rounded-full transition-[width] duration-700 ${fill}`} style={{ width: `${pct}%` }} />
  </div>
);

const Tile = ({ label, value }) => (
  <div className="rounded-xl bg-slate-50 p-3">
    <dt className="text-xs font-bold text-slate-500">{label}</dt>
    <dd className="text-xl font-black text-slate-800 tabular-nums">{value}</dd>
  </div>
);

function SubjectRow({ subject, accuracy }) {
  const tr = useT();
  const style = SUBJECT_STYLE_MAP[subject.subjectName] || SUBJECT_STYLE_MAP.default;
  const Icon = SUBJECT_ICON_MAP[subject.subjectName] || SUBJECT_ICON_MAP.default;
  const modules = [...new Set(subject.levels.map((l) => l.moduleName))];

  return (
    <details className="group rounded-xl border border-slate-200">
      <summary className="cursor-pointer list-none rounded-xl p-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 [&::-webkit-details-marker]:hidden">
        <div className="mb-2 flex items-center gap-3">
          <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${style.bg}`}><Icon /></span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-black text-slate-800">{tr(subject.subjectName)}</span>
            <span className="block text-xs font-medium text-slate-500">
              {subject.completedTasks}{' '}{tr("of")}{' '}{subject.totalTasks}{' '}{tr("activities ·")}{' '}{subject.completedLevels}{' '}{tr("of")}{' '}{subject.totalLevels}{' '}{tr("levels")}
              {accuracy !== null && ` · ${tr('{percent}% correct', { percent: accuracy })}`}
            </span>
          </span>
          <span className="text-lg font-black text-slate-800 tabular-nums">{subject.pct}%</span>
          <FaChevronDown aria-hidden className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
        </div>
        <Bar pct={subject.pct} label={tr('{subject} progress', { subject: tr(subject.subjectName) })} fill={style.bg} />
      </summary>
      <div className="space-y-4 border-t border-slate-100 p-4">
        {modules.map((name) => (
          <div key={name}>
            <h4 className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">{name.replace(/^Module \d+:\s*/, '')}</h4>
            <ul className="space-y-2">
              {subject.levels.filter((l) => l.moduleName === name).map((level) => (
                <li key={level.levelId} className="flex items-center gap-3">
                  <span className="min-w-0 flex-1 text-sm font-medium text-slate-700">{level.levelName}</span>
                  <span className="w-16 shrink-0 sm:w-28">
                    <Bar pct={level.totalTasks ? Math.round((level.completedCount / level.totalTasks) * 100) : 0} label={level.levelName} fill={style.bg} size="h-2" />
                  </span>
                  <span className="flex w-10 shrink-0 justify-end text-xs font-bold text-slate-500 tabular-nums">
                    {level.isCompleted
                      ? <FaCheckCircle role="img" aria-label={tr("Completed")} className="text-base text-emerald-500" />
                      : `${level.completedCount}/${level.totalTasks}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

const ProgressTracker = ({ child, data, onOpenReport }) => {
  const tr = useT();
  const { stats, history, subjects } = data;
  const progress = computeLevelProgress(subjects, new Set(stats.completedTasks_list || []));
  const accuracy = accuracyFor(history.filter((h) => h.type === 'quiz' || h.type === 'exam'));

  // Every attempt is recorded, so a repeated activity counts once, at its latest.
  const latest = new Map();
  for (const task of child.assignedTasks || []) {
    if (task.status !== 'completed') continue;
    latest.delete(task.taskId);
    latest.set(task.taskId, task);
  }
  const recent = [...latest.values()].slice(-5).reverse();

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-3 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-slate-800">{child.name}{tr("'s progress")}</h3>
            <p className="text-sm font-medium text-slate-500">{progress.completedTasks}{' '}{tr("of")}{' '}{progress.totalTasks} {child.grade}{' '}{tr("activities finished")}</p>
          </div>
          <p className="text-4xl font-black text-blue-600 tabular-nums">{progress.pct}%</p>
        </div>
        <Bar pct={progress.pct} label={tr("Overall progress")} fill="bg-blue-600" size="h-4" />
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile label={tr("Levels complete")} value={`${progress.completedLevels} / ${progress.totalLevels}`} />
          <Tile label={tr("Correct answers")} value={accuracy === null ? '—' : `${accuracy}%`} />
          <Tile label={tr("Learning minutes")} value={Math.round((stats.totalTimeTaken || 0) / 60)} />
          <Tile label={tr("Days learning")} value={stats.uniqueDays || 0} />
        </dl>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:col-span-2">
          <h3 className="text-base font-black text-slate-800">{tr("By subject")}</h3>
          <p className="mb-4 text-xs font-medium text-slate-500">{tr("Open a subject to see each level.")}</p>
          {progress.subjectReports.length ? (
            <div className="space-y-3">
              {progress.subjectReports.map((subject) => (
                <SubjectRow
                  key={subject.subjectId}
                  subject={subject}
                  accuracy={accuracyFor(history.filter((h) => h.subjectId === subject.subjectId && (h.type === 'quiz' || h.type === 'exam')))}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm font-medium text-slate-500">{tr("No subjects are set up for this grade yet.")}</p>
          )}
        </section>

        <div className="space-y-6">
          <Certificate childData={child} subjectReports={progress.subjectReports} />

          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-base font-black text-slate-800">{tr("Recent activity")}</h3>
            {recent.length ? (
              <ul className="space-y-2">
                {recent.map((task) => (
                  <li key={task.taskId} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                    <FaCheckCircle aria-hidden className="shrink-0 text-emerald-500" />
                    <span className="flex-1 text-sm font-bold text-slate-700">{task.taskName}</span>
                    {(task.type === 'quiz' || task.type === 'exam') && task.score !== undefined && (
                      <span className="text-sm font-black text-slate-600">{task.score}%</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm font-medium text-slate-500">{child.name}{' '}{tr("has not finished an activity yet.")}</p>
            )}
            <button type="button" onClick={onOpenReport} className="mt-3 flex w-full min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700">
              <FaChartBar aria-hidden />{' '}{tr("Open full report")}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
