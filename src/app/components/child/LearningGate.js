"use client";
import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useChild } from '../../providers/ChildProvider';
import { fetchChildStats } from '../../utils/childData';
import { getScheduleStatus, getTimeStatus } from '../../utils/timeLimits';
import TimeLimitBlockedScreen from './TimeLimitBlockedScreen';
import TimeTracker from './TimeTracker';
import SkeletonLoader from '../ui/SkeletonLoader';

// Progress and preference pages stay open — only learning and games are gated.
const ALWAYS_OPEN = ['/learning-zone/dashboard', '/learning-zone/rewards', '/learning-zone/settings', '/learning-zone/messages'];
const RECHECK_WHILE_BLOCKED_MS = 30000;

// The one place parental learning hours and screen-time limits are enforced.
// Checked when a page is opened, never on a timer while a child is working,
// so a quiz in progress is not cut off.
export default function LearningGate({ children }) {
  const { childUser } = useChild();
  const pathname = usePathname();
  const [result, setResult] = useState(null);
  const [recheck, setRecheck] = useState(0);
  const exempt = ALWAYS_OPEN.some((path) => pathname.startsWith(path));
  const { id, parentUid, timeLimits, learningSchedule } = childUser;
  const requestStatus = childUser.timeExtensionRequest?.status;

  // Opening hours need no network, so most pages can be decided on the spot.
  // Only a screen-time limit has to wait for today's usage. Worked out when a
  // page opens (same triggers as the check below), not on every render.
  const instant = useMemo(() => {
    if (exempt) return null;
    const block = getScheduleStatus(learningSchedule);
    if (block.isBlocked) return { pathname, block };
    return timeLimits?.enabled ? null : { pathname, block: null };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exempt, pathname, id, parentUid, timeLimits, learningSchedule, requestStatus, recheck]);

  useEffect(() => {
    if (exempt || instant) return;
    let cancelled = false;
    const check = async () => {
      let block = getScheduleStatus(learningSchedule);
      if (!block.isBlocked && timeLimits?.enabled) {
        const stats = await fetchChildStats({ id, parentUid }).catch(() => ({}));
        block = getTimeStatus({ timeLimits, timeUsage: stats.timeUsage, timeBonus: stats.timeBonus });
      }
      if (!cancelled) setResult({ pathname, block: block.isBlocked ? block : null });
    };
    check();
    return () => { cancelled = true; };
  }, [exempt, instant, pathname, id, parentUid, timeLimits, learningSchedule, requestStatus, recheck]);

  const current = instant || (result?.pathname === pathname ? result : null);
  const blocked = !exempt && !!current?.block;

  useEffect(() => {
    if (!blocked) return;
    const timer = setInterval(() => setRecheck((n) => n + 1), RECHECK_WHILE_BLOCKED_MS);
    return () => clearInterval(timer);
  }, [blocked]);

  if (!exempt && !current) return <SkeletonLoader variant="page" />;
  if (blocked) return <TimeLimitBlockedScreen status={current.block} onUnlocked={() => setRecheck((n) => n + 1)} />;

  return (
    <>
      <TimeTracker />
      {children}
    </>
  );
}
