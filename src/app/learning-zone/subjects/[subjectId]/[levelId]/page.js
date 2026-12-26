"use client";
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { loadGrade, findSubject } from '../../../../utils/curriculum';
import LoadFailed from '../../../../components/child/LoadFailed';
import { WpBookOpen, WpQuestionCircle, WpAward, WpStar, WpCheck, WpTrophy, WpLock, WpPlay, WpRedo, WpBrain } from '@/app/components/ui/glyphs';
import { PlayButton, PathSkeleton } from '../../../../components/learn/ui';
import { getSubjectTheme } from '../../../../components/learn/theme';
import { cleanLabel } from '../../../../utils/lessonText';
import { useSubjectWords } from '../../../../utils/subjectWords';
import { useLessonTranslation } from '../../../../utils/useLessonTranslation';
import { useEnglishChoice } from '../../../../utils/tamilInEnglish';
import TamilEnglishToggle from '../../../../components/learn/TamilEnglishToggle';
import { isBonusLevel, isOldSeedLevel } from '../../../../utils/levels';
import { useChild } from '../../../../providers/ChildProvider';
import { loadStats } from '../../../../utils/achievements';
import MinimalBackButton from '../../../../components/child/MinimalBackButton';
import AiPracticeModal from '../../../../components/child/AiPracticeModal';
import { motion } from "framer-motion";

// Every level is the same three-step path: learn it, practise it, prove it.
const STEPS = {
  lesson: { icon: WpBookOpen, label: 'Learn', done: 'Mastered' },
  quiz: { icon: WpQuestionCircle, label: 'Practise', done: 'Quiz whiz' },
  exam: { icon: WpAward, label: 'Exam', done: 'Champion' },
};
const DEFAULT_STEP = { icon: WpStar, label: 'Activity', done: 'Done' };

import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';

export default function LevelTasksPage() {
  const { childUser } = useChild();
  const [levelData, setLevelData] = useState(null);
  const [childStats, setChildStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const router = useRouter();
  const params = useParams();
  const { subjectId, levelId } = params;
  const [shakeTaskId, setShakeTaskId] = useState(null);
  const [showAiPractice, setShowAiPractice] = useState(false);
  const isTamil = /tamil/i.test(String(subjectId || ''));
  const [wantsEnglish, setWantsEnglish] = useEnglishChoice(childUser?.uid || childUser?.id);
  // Titles in the parent's chosen language.
  const chosen = useLessonTranslation({ childUser, subjectId });
  const words = useSubjectWords(isTamil, wantsEnglish, chosen.words, /^english/i.test(String(subjectId)));
  const { say } = words;

  // ── Stats: refresh on mount, on focus, and on visibility change ───────────
  const refreshStats = useCallback(() => {
    const childId = childUser?.uid || childUser?.id;
    if (childId) {
      setChildStats(loadStats(childId));
    }
  }, [childUser]);

  useEffect(() => {
    refreshStats();
    const onVisible = () => { if (document.visibilityState === 'visible') refreshStats(); };
    window.addEventListener('focus', refreshStats);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('focus', refreshStats);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refreshStats]);

  // ── Firestore level data: fetched once per level ──────────────────────────
  useEffect(() => {
    const fetchLevelData = async () => {
      if (!childUser || !childUser.gradeId) {
        if (!childUser && !sessionStorage.getItem("childUser")) {
          router.push("/child-login");
        }
        return;
      }

      setLoading(true);
      let gradeData;
      try {
        gradeData = await loadGrade(childUser.gradeId);
      } catch (err) {
        console.error("Error loading lessons:", err);
        setLoadFailed(true);
        setLoading(false);
        return;
      }
      try {
        const docRef = doc(db, 'levels', `${childUser.gradeId}_${subjectId}_${levelId}`);
        const docSnap = await getDoc(docRef);

        // An AI bonus or old seed level never replaces a built-in one with the same id.
        const builtIn = findSubject(gradeData, subjectId)?.levels?.some(l => l.levelId === levelId);
        if (docSnap.exists() && !(builtIn && (isBonusLevel(docSnap.data()) || isOldSeedLevel(docSnap.data())))) {
          setLevelData(docSnap.data());
        } else {
          console.log("No such level document in Firestore! Falling back to local data...");
          const cleanSubjectId = subjectId?.toLowerCase().replace(/ /g, '-');
          const cleanLevelId = levelId?.toLowerCase().replace(/ /g, '-');

          const subject = gradeData?.subjects?.find(s =>
            s.subjectId?.toLowerCase() === cleanSubjectId ||
            s.subjectName?.toLowerCase() === cleanSubjectId
          );
          const level = subject?.levels?.find(l => l.levelId?.toLowerCase() === cleanLevelId);
          if (level) {
            setLevelData(level);
          } else {
            console.log("Level not found in local data either. Searched for level", levelId, "in subject", subjectId);
          }
        }
      } catch (err) {
        console.error("Error fetching level details:", err);
        // Fallback to local on error
        const cleanSubjectId = subjectId?.toLowerCase().replace(/ /g, '-');
        const cleanLevelId = levelId?.toLowerCase().replace(/ /g, '-');

        const subject = gradeData?.subjects?.find(s =>
          s.subjectId?.toLowerCase() === cleanSubjectId ||
          s.subjectName?.toLowerCase() === cleanSubjectId
        );
        const level = subject?.levels?.find(l => l.levelId?.toLowerCase() === cleanLevelId);
        if (level) setLevelData(level);
      } finally {
        setLoading(false);
      }
    };

    fetchLevelData();
  }, [childUser, subjectId, levelId, router]);

  // ── Compute whether the entire level is complete ──────────────────────────
  const allTasksDone = useMemo(() => {
    if (!levelData?.tasks || levelData.tasks.length === 0) return false;
    const completedIds = childStats?.completedTasks_list || [];
    return levelData.tasks.every(t => completedIds.includes(t.taskId));
  }, [levelData, childStats]);

  // ── Quiz/Exam stay locked until the level's Lesson is completed ───────────
  // (a task finished before this gate existed stays unlocked, so no one
  // loses access to something they already did).
  const lessonTask = useMemo(
    () => levelData?.tasks?.find(t => t.type?.toLowerCase() === 'lesson'),
    [levelData]
  );
  const isLessonDone = !lessonTask || !!childStats?.completedTasks_list?.includes(lessonTask.taskId);

  // ── Journey progress: how many of this level's steps are done, and
  // which one is the very next thing to do (first task that's neither
  // already done nor still locked) — drives the progress bar and the
  // "Start Here!" badge below. ─────────────────────────────────────────
  const completedTaskCount = useMemo(() => {
    if (!levelData?.tasks) return 0;
    const completedIds = childStats?.completedTasks_list || [];
    return levelData.tasks.filter(t => completedIds.includes(t.taskId)).length;
  }, [levelData, childStats]);

  const nextTaskId = useMemo(() => {
    if (!levelData?.tasks) return null;
    const completedIds = childStats?.completedTasks_list || [];
    const next = levelData.tasks.find(t => {
      const done = completedIds.includes(t.taskId);
      const locked = t.type?.toLowerCase() !== 'lesson' && !isLessonDone && !done;
      return !done && !locked;
    });
    return next?.taskId || null;
  }, [levelData, childStats, isLessonDone]);

  if (loading) return <PathSkeleton label="Getting your tasks ready…" />;
  if (loadFailed) return <LoadFailed />;
  if (!levelData) return <div className="text-center p-10 font-bold text-2xl text-gray-600">Level not found.</div>;

  const theme = getSubjectTheme(subjectId);
  const tasks = levelData.tasks || [];
  const completedIds = childStats?.completedTasks_list || [];
  const levelName = words.levelName(levelData);
  const levelTitle = levelName?.includes(':') ? levelName.split(':')[1].trim() : levelName;

  const openTask = (task, locked) => {
    if (locked) {
      setShakeTaskId(task.taskId);
      setTimeout(() => setShakeTaskId(null), 500);
      return;
    }
    router.push(`/learning-zone/subjects/${subjectId}/${levelId}/${task.taskId}`);
  };

  return (
    <div className="max-w-xl mx-auto w-full px-1 pt-14 pb-24 font-learn">
      <MinimalBackButton />

      <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className={`rounded-[2rem] bg-gradient-to-br ${theme.hero} text-white text-center px-6 py-7 shadow-xl`}>
        <theme.icon className="mx-auto text-6xl mb-2" />
        <p className="font-black uppercase tracking-widest text-xs text-white/80">{[theme.label, levelName?.includes(':') && levelName.split(':')[0]].filter(Boolean).join(' · ')}</p>
        <h1 className="text-3xl font-black leading-tight mt-1">{levelTitle}</h1>
        {levelData.xpReward > 0 && !allTasksDone && (
          <p className="inline-flex items-center gap-2 mt-3 rounded-full bg-white/20 px-4 py-1 font-black text-sm">
            <WpStar className="text-yellow-300" /> {say('Finish to earn {n} XP', { n: levelData.xpReward })}
          </p>
        )}
        {tasks.length > 0 && (
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-3 rounded-full bg-black/20 overflow-hidden" role="progressbar" aria-label="Level progress" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={completedTaskCount}>
              <motion.div className="h-full rounded-full bg-yellow-300" initial={false} animate={{ width: `${(completedTaskCount / tasks.length) * 100}%` }} />
            </div>
            <span className="font-black text-sm tabular-nums">{completedTaskCount}/{tasks.length}</span>
          </div>
        )}
      </motion.header>

      {isTamil && (
        <div className="mt-3 flex justify-end">
          <TamilEnglishToggle english={wantsEnglish} onChange={setWantsEnglish} translation={{}} />
        </div>
      )}

      {allTasksDone && (
        <motion.section initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 rounded-[2rem] bg-emerald-50 border-2 border-emerald-500 p-5 text-center">
          <WpTrophy className="mx-auto text-4xl text-amber-500 mb-2" />
          <h2 className="text-2xl font-black text-emerald-900">{say('Level complete!')}</h2>
          <p className="font-bold text-emerald-700 mb-4">{say('The next level is now unlocked.')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <PlayButton onClick={() => router.push(`/learning-zone/subjects/${subjectId}`)}>{say('Next level')}</PlayButton>
            <PlayButton tone="plain" onClick={() => setShowAiPractice(true)}><WpBrain /> {say('AI practice round')}</PlayButton>
          </div>
        </motion.section>
      )}

      {showAiPractice && (
        <AiPracticeModal
          gradeId={childUser?.gradeId}
          subjectId={subjectId}
          levelId={levelId}
          childId={childUser?.uid || childUser?.id}
          onClose={() => setShowAiPractice(false)}
        />
      )}

      {tasks.length === 0 && <p className="mt-6 text-center font-bold text-slate-500">No tasks found for this level yet.</p>}

      <ol className="mt-6">
        {tasks.map((task, index) => {
          const step = STEPS[task.type?.toLowerCase()] || DEFAULT_STEP;
          const isDone = completedIds.includes(task.taskId);
          const isLocked = task.type?.toLowerCase() !== 'lesson' && !isLessonDone && !isDone;
          const isNext = task.taskId === nextTaskId;
          const Icon = isLocked ? WpLock : isDone ? WpCheck : step.icon;

          return (
            <motion.li key={task.taskId} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-xl border-b-[5px] ${isDone ? 'bg-emerald-600 text-white border-emerald-800' : isLocked ? 'bg-slate-200 text-slate-400 border-slate-300' : `${theme.solid} text-white border-black/25`} ${isNext ? 'ring-4 ring-amber-300' : ''}`}>
                  <Icon aria-hidden="true" />
                </span>
                {index < tasks.length - 1 && <span className={`w-1.5 flex-1 my-1 rounded-full ${isDone ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
              </div>

              <motion.button
                type="button"
                onClick={() => openTask(task, isLocked)}
                data-guide={isNext ? `task-${task.taskId}` : undefined}
                aria-disabled={isLocked}
                animate={shakeTaskId === task.taskId ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }}
                className={`flex-1 min-w-0 mb-4 text-left rounded-2xl border-2 border-b-[6px] p-4 flex items-center gap-3 transition-[border-width,background-color] focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${isLocked ? 'bg-slate-50 border-slate-200 cursor-not-allowed' : `bg-white active:border-b-2 ${isNext ? theme.border : 'border-slate-200'} hover:bg-slate-50`}`}
              >
                <span className="flex-1 min-w-0">
                  <span className={`block font-black uppercase tracking-widest text-[11px] ${isLocked ? 'text-slate-400' : theme.text}`}>
                    {say('Step {n}', { n: index + 1 })} · {say(step.label)}{isDone ? ` · ${say(step.done)}!` : ''}
                  </span>
                  <span className={`block font-black text-lg leading-snug break-words ${isLocked ? 'text-slate-400' : 'text-slate-800'}`}>
                    {cleanLabel(words.taskName(task)) || task.taskName}
                  </span>
                  {isLocked && <span className="block text-sm font-bold text-slate-400">{say('Finish the lesson first')}</span>}
                </span>
                {!isLocked && (
                  <span className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center ${isNext ? `${theme.solid} text-white` : `${theme.soft} ${theme.text}`}`}>
                    {isDone ? <WpRedo /> : <WpPlay />}
                  </span>
                )}
              </motion.button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
