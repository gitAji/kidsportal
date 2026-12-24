import { translate } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import { getDateKey, getWeekDateKeys } from './timeLimits';

/**
 * What a child finished this week (Monday first), from the attempts recorded on
 * their profile. A repeated activity counts once.
 */
export function weekActivity(child, now = new Date()) {
  const week = getWeekDateKeys(now);
  const days = week.map(() => false);
  const finished = new Set();
  let latest = null;

  for (const task of child.assignedTasks || []) {
    if (task.status !== 'completed') continue;
    // Old entries carry no date: they can be the latest only if nothing is dated.
    if (!latest || (task.completedAt || '') >= (latest.completedAt || '')) latest = task;
    if (!task.completedAt) continue;
    const day = week.indexOf(getDateKey(new Date(task.completedAt)));
    if (day < 0) continue;
    days[day] = true;
    finished.add(task.taskId);
  }

  return { days, today: week.indexOf(getDateKey(now)), count: finished.size, latest };
}

export const activities = (n) => translate(n === 1 ? msg('{count} activity') : msg('{count} activities'), { count: n });
