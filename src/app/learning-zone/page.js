"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useChild } from '../providers/ChildProvider';
import { useLanguage } from '../providers/LanguageProvider';
import { getSubjectsByGrade, DEFAULT_LEARNING_SUBJECTS } from '../utils/learningData';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import LoadFailed from '../components/child/LoadFailed';
import { FaPlay, FaGamepad, FaFire, FaChevronRight } from 'react-icons/fa';
import { LearnerProgress, TILE, PRESSABLE } from '../components/child/kit';
import { fetchChildHistory } from '@/app/utils/childData';
import ReviewReminderCard from '../components/child/ReviewReminderCard';
import { getProfessor } from '../components/learn/ui';
import { SUBJECT_STYLE_MAP as subjectStyleMap, SUBJECT_ICON_MAP as subjectIconMap } from '../utils/subjectStyles';
import { loadStats, computeStreak, getWeekActivity } from '../utils/achievements';

function timeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function LearningZonePage() {
  const { childUser } = useChild();
  const { t } = useLanguage();
  const [subjects, setSubjects] = useState([]);
  const [subjectsLoading, setSubjectsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [stats, setStats] = useState({ level: 1, points: 0, stars: 0, streak: 0, levelsCompleted: [] });
  const [weekActivity, setWeekActivity] = useState([]);
  const [greeting, setGreeting] = useState(timeGreeting());
  const [continueTask, setContinueTask] = useState(null);
  // First-time tour: 0 = not yet decided, 1 = pointing at Subjects,
  // 2 = pointing at Games/Daily Challenge, 3 = finished/inactive.
  const [tourStep, setTourStep] = useState(0);

  useEffect(() => {
    const childId = childUser?.uid || childUser?.id;
    if (!childId) return;
    const localStats = loadStats(childId);
    setStats({
      level: localStats.currentLevel || 1,
      points: localStats.totalScore || 0,
      stars: localStats.totalStars || 0,
      streak: computeStreak(localStats.uniqueDays_list),
      levelsCompleted: localStats.levelsCompleted || [],
    });
    setWeekActivity(getWeekActivity(localStats.uniqueDays_list));
    // Re-evaluate the greeting on mount too, in case this page was left
    // open across a time-of-day boundary (e.g. a tablet left on overnight).
    setGreeting(timeGreeting());
  }, [childUser]);

  // "Continue where you left off" — jump straight back into the most
  // recently played task instead of making the child re-navigate
  // Home -> Subject -> Level -> Task every time. Re-opening a task that
  // was already finished is harmless (the task page just shows results/
  // retry), so this doesn't need to know whether it was completed.
  useEffect(() => {
    const childId = childUser?.uid || childUser?.id;
    if (!childId) return;
    let cancelled = false;
    (async () => {
      try {
        const [mostRecent] = await fetchChildHistory(childUser, 1);
        if (!cancelled && mostRecent?.taskId && mostRecent?.subjectId && mostRecent?.levelId) {
          setContinueTask(mostRecent);
        }
      } catch {
        // No history yet, or Firestore unreachable — just skip the card.
      }
    })();
    return () => { cancelled = true; };
  }, [childUser]);

  useEffect(() => {
    const loadSubjects = async () => {
      if (!childUser) return;
      setSubjectsLoading(true);
      let learningSubjects = childUser.learningSubjects || DEFAULT_LEARNING_SUBJECTS;
      try {
        if (childUser.parentUid) {
          const parentSnap = await getDoc(doc(db, 'users', childUser.parentUid));
          if (parentSnap.exists()) {
            learningSubjects = parentSnap.data().learningSubjects || learningSubjects;
          }
        }
      } catch (err) {}
      
      try {
        setSubjects(await getSubjectsByGrade(childUser.gradeId, learningSubjects));
      } catch (err) {
        console.error("Error loading lessons:", err);
        setLoadFailed(true);
      }
      setTimeout(() => setSubjectsLoading(false), 500);
    };
    loadSubjects();
  }, [childUser]);

  // Arm the first-time tour once we actually know this is a first-time
  // child (zero levels ever completed, nothing to "continue") and they
  // haven't already seen it — not a grade-1/2 guess, so it reaches a
  // first-time learner at any grade. The "seen" flag is written the
  // moment the tour is armed, not only on an explicit dismiss, so it
  // can only ever show once per child no matter how they leave the page
  // (tapping a subject card immediately included).
  useEffect(() => {
    if (subjectsLoading || tourStep !== 0) return;
    const childId = childUser?.uid || childUser?.id;
    if (!childId || typeof window === 'undefined') return;
    const isFirstTimer = stats.levelsCompleted.length === 0 && !continueTask;
    if (!isFirstTimer) { setTourStep(3); return; }
    const flagKey = `kidsportal_tour_seen_${childId}`;
    if (window.localStorage.getItem(flagKey)) { setTourStep(3); return; }
    window.localStorage.setItem(flagKey, '1');
    setTourStep(1);
  }, [subjectsLoading, tourStep, childUser, stats.levelsCompleted, continueTask]);

  if (!childUser) return null;

  const professor = getProfessor(childUser, t);
  const dismissTour = () => setTourStep(3);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 pt-2 font-sans">
      <ReviewReminderCard childUser={childUser} />

      {/* Their own professor says hello; the rest of the card is their progress. */}
      <section className={`p-5 sm:p-6 ${TILE}`}>
        {/* Room on the right for the profile button that floats over the page. */}
        <header className="flex items-center gap-4 pr-12 sm:pr-0">
          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white sm:h-16 sm:w-16">
            <Image src={professor.img} alt={professor.name} fill sizes="64px" className="object-contain p-1" style={{ transform: `scale(${professor.scale || 1})` }} />
          </span>
          <div className="min-w-0">
            <h1 className="break-words font-learn text-2xl font-bold leading-tight text-slate-900">{greeting}, {childUser.name}</h1>
            <p className="text-sm text-slate-500">{childUser.grade}</p>
          </div>
        </header>
        <p className="mt-3 text-sm text-slate-600">
          {stats.streak >= 2 ? `${stats.streak} days in a row! Let's make it one more.` : professor.greeting}
        </p>
        <div className="mt-4 border-t border-slate-100 pt-4">
          <LearnerProgress stats={stats} week={weekActivity} />
        </div>
      </section>

      {/* Straight back into the last task: the most useful thing to press. */}
      {continueTask && (() => {
        const subjectName = subjects.find(s => s.subjectId === continueTask.subjectId)?.subjectName;
        const style = subjectStyleMap[subjectName] || subjectStyleMap.default;
        const ContinueIcon = subjectIconMap[subjectName] || subjectIconMap.default;
        const actionLabel = continueTask.type === 'lesson' ? 'Resume Lesson'
          : continueTask.type === 'exam' ? 'Resume Exam'
            : 'Resume Quiz';

        return (
          <Link href={`/learning-zone/subjects/${continueTask.subjectId}/${continueTask.levelId}/${continueTask.taskId}`}
            className={`flex flex-wrap items-center gap-3 p-4 sm:flex-nowrap ${PRESSABLE}`}>
            <span aria-hidden className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${style.tint}`}><ContinueIcon /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-slate-500">Continue where you left off</span>
              <span className="block truncate font-learn text-lg font-bold text-slate-900">{continueTask.taskName || 'Your last task'}</span>
            </span>
            <span className="child-solid flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-white sm:w-auto">
              <FaPlay aria-hidden className="text-xs" /> {actionLabel}
            </span>
          </Link>
        );
      })()}

      <section aria-labelledby="your-subjects">
        <h2 id="your-subjects" className="mb-3 font-learn text-xl font-bold text-slate-900">Your Subjects</h2>

        {tourStep === 1 && (
          <TourTip onSkip={dismissTour} action="Next" onAction={() => setTourStep(2)}>
            Start here! Tap a subject below to begin your first lesson.
          </TourTip>
        )}

        {loadFailed ? (
          <LoadFailed />
        ) : subjectsLoading ? (
          <SkeletonLoader variant="subjects" count={6} />
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {subjects.map((subject) => {
              const Icon = subjectIconMap[subject.subjectName] || subjectIconMap.default;
              const style = subjectStyleMap[subject.subjectName] || subjectStyleMap.default;
              const displayName = t(`subjects.${subject.subjectName}`) || subject.subjectName;

              // totalLevels counts db.json's own curriculum (not AI-generated
              // bonus levels), as a subject's level list does. levelId always
              // starts "{subjectId}-level-", so subjects can't be mixed up.
              const totalLevels = subject.levels?.length || 0;
              const completedLevels = stats.levelsCompleted.filter(id => id.startsWith(`${subject.subjectId}-level-`)).length;
              const progress = totalLevels > 0 ? Math.min(100, Math.round((completedLevels / totalLevels) * 100)) : 0;

              return (
                <li key={subject.subjectId}>
                  <Link href={`/learning-zone/subjects/${subject.subjectId}`} className={`flex h-full flex-col gap-3 p-4 ${PRESSABLE}`}>
                    <span aria-hidden className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${style.tint}`}><Icon /></span>
                    <span className="break-words font-learn text-lg font-bold leading-tight text-slate-900">{displayName}</span>
                    {totalLevels > 0 && (
                      <span className="mt-auto block">
                        <span className="mb-1.5 block text-xs font-semibold text-slate-500">{completedLevels} of {totalLevels} levels</span>
                        <span aria-hidden className="block h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <span className={`block h-full rounded-full ${style.bar}`} style={{ width: `${progress}%` }} />
                        </span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Below the subjects: a bonus, not the first thing in the way. */}
      <section aria-label="Games and challenge" className="pb-4">
        {tourStep === 2 && (
          <TourTip action="Got it!" onAction={dismissTour}>
            Come back here anytime for games and your daily challenge!
          </TourTip>
        )}
        <ul className="grid gap-3 sm:grid-cols-2">
          {EXTRAS.map(({ href, title, line, icon: Icon, tint }) => (
            <li key={href}>
              <Link href={href} className={`flex h-full items-center gap-3 p-4 ${PRESSABLE}`}>
                <span aria-hidden className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${tint}`}><Icon /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-learn text-lg font-bold leading-tight text-slate-900">{title}</span>
                  <span className="block text-sm text-slate-500">{line}</span>
                </span>
                <FaChevronRight aria-hidden className="shrink-0 text-sm text-slate-400" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const EXTRAS = [
  { href: '/learning-zone/games', title: 'Play Games', line: 'Earn stars and have fun.', icon: FaGamepad, tint: 'bg-pink-50 text-pink-700' },
  { href: '/learning-zone/daily-challenge', title: 'Daily Challenge', line: 'Keep your streak going.', icon: FaFire, tint: 'bg-orange-50 text-orange-700' },
];

// First-time tour: one plain note pointing at what is below it.
function TourTip({ children, action, onAction, onSkip }) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3">
      <p className="flex-1 basis-52 text-sm font-semibold text-amber-950">{children}</p>
      {onSkip && (
        <button type="button" onClick={onSkip} className="min-h-11 px-3 text-sm font-semibold text-amber-900 underline">Skip</button>
      )}
      <button type="button" onClick={onAction} className="child-solid min-h-11 rounded-xl px-4 text-sm font-bold text-white">{action}</button>
    </div>
  );
}
