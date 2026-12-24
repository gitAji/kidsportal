import React from 'react';
import Link from 'next/link';
import { FaChartBar, FaCheckCircle } from 'react-icons/fa';
import Certificate from './Certificate';

// What a parent wants at a glance; the full report has the detail.
const ProgressTracker = ({ child }) => {
  // Every attempt is recorded, so a repeated activity counts once, at its latest.
  const latest = new Map();
  for (const task of child.assignedTasks || []) {
    if (task.status !== 'completed') continue;
    latest.delete(task.taskId);
    latest.set(task.taskId, task);
  }
  const finished = [...latest.values()];

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-black text-slate-800 mb-4">
          {finished.length
            ? `${child.name} has finished ${finished.length} ${finished.length === 1 ? 'activity' : 'activities'}`
            : `${child.name} has not finished an activity yet`}
        </h3>
        {finished.length > 0 && (
          <ul className="space-y-2 mb-4">
            {finished.slice(-5).reverse().map((task) => (
              <li key={task.taskId} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl">
                <FaCheckCircle aria-hidden className="flex-shrink-0 text-emerald-500" />
                <span className="flex-1 font-bold text-slate-700 text-sm">{task.taskName}</span>
                {(task.type === 'quiz' || task.type === 'exam') && task.score !== undefined && (
                  <span className="font-black text-slate-600 text-sm">{task.score}%</span>
                )}
              </li>
            ))}
          </ul>
        )}
        <Link href={`/analytics/${child.id}`} className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700">
          <FaChartBar aria-hidden /> See full report
        </Link>
      </div>

      {finished.length > 0 && <Certificate childData={child} completedCount={finished.length} />}
    </div>
  );
};

export default ProgressTracker;
