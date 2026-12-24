/**
 * Daily/weekly screen-time limit helpers.
 *
 * Parent-configured limits (`timeLimits`) live on the child's profile doc
 * (users/{parentUid}/children/{childId}). Actual usage (`timeUsage`) and
 * approved bonus minutes (`timeBonus`) live on the child's stats doc
 * (childStats/{childId}), keyed by local date ("YYYY-MM-DD").
 *
 * No Firebase imports here — pure date math and status computation, safe to
 * use from any client component.
 */

export function getDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Monday-start week containing `date`, as 7 date keys (Mon..Sun).
export function getWeekDateKeys(date = new Date()) {
  const day = date.getDay(); // 0 = Sunday
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(date);
  monday.setDate(date.getDate() + mondayOffset);

  const keys = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    keys.push(getDateKey(d));
  }
  return keys;
}

/**
 * Combines configured limits with usage-to-date into one status object.
 * A limit of 0 (or missing) means "no cap" for that dimension.
 */
export function getTimeStatus({ timeLimits, timeUsage = {}, timeBonus = {} } = {}, now = new Date()) {
  const enabled = !!timeLimits?.enabled;
  const todayKey = getDateKey(now);
  const weekKeys = getWeekDateKeys(now);

  const dailyUsedMinutes = timeUsage[todayKey] || 0;
  const dailyBaseLimit = timeLimits?.dailyMinutes || 0;
  const dailyBonus = timeBonus[todayKey] || 0;
  const dailyLimitMinutes = dailyBaseLimit > 0 ? dailyBaseLimit + dailyBonus : 0;

  const weeklyUsedMinutes = weekKeys.reduce((sum, k) => sum + (timeUsage[k] || 0), 0);
  // Minutes a parent approved this week count toward the weekly cap too,
  // otherwise approving a request leaves a weekly block in place.
  const weeklyBaseLimit = timeLimits?.weeklyMinutes || 0;
  const weeklyBonus = weekKeys.reduce((sum, k) => sum + (timeBonus[k] || 0), 0);
  const weeklyLimitMinutes = weeklyBaseLimit > 0 ? weeklyBaseLimit + weeklyBonus : 0;

  const dailyExceeded = enabled && dailyLimitMinutes > 0 && dailyUsedMinutes >= dailyLimitMinutes;
  const weeklyExceeded = enabled && weeklyLimitMinutes > 0 && weeklyUsedMinutes >= weeklyLimitMinutes;

  const minutesRemainingToday = !enabled
    ? Infinity
    : Math.max(
      0,
      Math.min(
        dailyLimitMinutes > 0 ? dailyLimitMinutes - dailyUsedMinutes : Infinity,
        weeklyLimitMinutes > 0 ? weeklyLimitMinutes - weeklyUsedMinutes : Infinity
      )
    );

  return {
    enabled,
    dailyUsedMinutes,
    dailyLimitMinutes,
    weeklyUsedMinutes,
    weeklyLimitMinutes,
    isBlocked: dailyExceeded || weeklyExceeded,
    limitType: dailyExceeded ? 'daily' : weeklyExceeded ? 'weekly' : null,
    minutesRemainingToday,
  };
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const toMinutes = (hhmm) => {
  const [h, m] = String(hhmm || '').split(':').map(Number);
  return h * 60 + m;
};

/**
 * Parent-configured learning hours (`learningSchedule` on the child's profile
 * doc): { enabled, days: [0=Sun..6=Sat], startTime: "HH:MM", endTime: "HH:MM" },
 * judged by the clock on the child's own device. `openUntil` (a time in ms) is
 * set when a grown-up opens the learning zone outside those hours with the PIN.
 */
export function getScheduleStatus(schedule, now = new Date()) {
  const start = toMinutes(schedule?.startTime);
  const end = toMinutes(schedule?.endTime);
  const days = schedule?.days || [];
  if (!schedule?.enabled || !days.length || !(end > start)) return { isBlocked: false };
  if (now.getTime() < (schedule.openUntil || 0)) return { isBlocked: false };

  const minutes = now.getHours() * 60 + now.getMinutes();
  const today = now.getDay();
  if (days.includes(today) && minutes >= start && minutes < end) return { isBlocked: false };

  const opening = new Date(now);
  opening.setHours(Math.floor(start / 60), start % 60, 0, 0);
  const time = opening.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  let offset = days.includes(today) && minutes < start ? 0 : 1;
  while (!days.includes((today + offset) % 7)) offset += 1;
  const day = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : `on ${DAY_NAMES[(today + offset) % 7]}`;

  return { isBlocked: true, limitType: 'schedule', opensAt: `${day} at ${time}` };
}
