"use client";
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { loadGrade, findSubject } from '../../../utils/curriculum';
import LoadFailed from '../../../components/child/LoadFailed';
import { PlayButton, PathSkeleton } from '../../../components/learn/ui';
import { getSubjectTheme } from '../../../components/learn/theme';
import { mergeLevels } from '../../../utils/levels';
import { WpLock, WpStar, WpCheck, WpPlay, WpRedo, WpTrophy, WpRandom, WpArrowRight } from '@/app/components/ui/glyphs';
import { useChild } from '../../../providers/ChildProvider';
import { useSubjectWords } from '../../../utils/subjectWords';
import { useLessonTranslation } from '../../../utils/useLessonTranslation';
import { useEnglishChoice } from '../../../utils/tamilInEnglish';
import TamilEnglishToggle from '../../../components/learn/TamilEnglishToggle';
import MinimalBackButton from '../../../components/child/MinimalBackButton';
import GrownUpUnlock from '../../../components/child/GrownUpUnlock';
import { loadStats, saveStats } from '../../../utils/achievements';
import { assessmentsFor } from '../../../utils/assessments';
import { motion, AnimatePresence } from "framer-motion";

// Friendly display names for subjectId prefixes (e.g. "math-3" -> "Math"),
// so kids never see a raw internal ID like "MATH-3" in the UI.
const subjectDisplayNames = {
  english: 'English',
  math: 'Math',
  science: 'Science',
  tamil: 'Tamil',
  computerscience: 'Computer Science',
  coding: 'Coding',
  lifeskills: 'Life Skills',
};

function getSubjectDisplayName(subjectId) {
  const prefix = (subjectId || '').replace(/-\d+$/, '').toLowerCase();
  return subjectDisplayNames[prefix] || prefix.charAt(0).toUpperCase() + prefix.slice(1);
}

// One Build Lab per subject, gated by subjectId prefix (grades share a lab).
const BUILD_LABS = [
  ['coding', '/learning-zone/coding-lab', 'Snap blocks together to guide a robot, match patterns, or draw with code.'],
  ['math', '/learning-zone/math-lab', 'Tap tiles to build equations that hit the target number.'],
  ['science', '/learning-zone/science-lab', 'Sort creatures into the habitats where they really live.'],
  ['english', '/learning-zone/english-lab', 'Tap words in the right order to build sentences from a clue.'],
  ['tamil', '/learning-zone/tamil-lab', 'Tap Tamil words in the right order to build sentences from an English clue.'],
];

function getBuildLab(subjectId) {
  const id = (subjectId || '').toLowerCase();
  const lab = BUILD_LABS.find(([prefix]) => id.startsWith(prefix));
  return lab ? { path: lab[1], desc: lab[2] } : null;
}

// A level is the same three steps everywhere (see the level page).
const STEP_NAMES = { lesson: 'Learn', quiz: 'Practise', exam: 'Exam' };

function levelNames(level, index, words) {
  const name = words.levelName(level) || 'Untitled topic';
  const at = name.indexOf(':');
  return at === -1 ? [words.say('Level {n}', { n: index + 1 }), name] : [name.slice(0, at), name.slice(at + 1).trim()];
}

// Fisher-Yates — used only to reorder the Replay Round view, never the
// underlying data, so completion/XP/lock state can't be affected by it.
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { fetchChildStats } from '@/app/utils/childData';
import { aiHeaders } from '../../../utils/apiClient';

export default function SubjectLevelsPage() {
  const { childUser, setChildUser } = useChild();
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [grade, setGrade] = useState(null); // the built-in lessons for this child's class
  const [loadFailed, setLoadFailed] = useState(false);
  const [alertMessage, setAlertMessage] = useState(null);
  const [lockedLevel, setLockedLevel] = useState(null); // one a grown-up's PIN can open
  const [unlocking, setUnlocking] = useState(null);
  const alertTimer = useRef(null);
  const [shakeId, setShakeId] = useState(null);
  const [childStats, setChildStats] = useState({});
  const [generatingMore, setGeneratingMore] = useState(false);
  const [generateError, setGenerateError] = useState(null);
  const router = useRouter();
  const params = useParams();
  const { subjectId } = params;
  const isTamil = /tamil/i.test(String(subjectId || ''));
  const [wantsEnglish, setWantsEnglish] = useEnglishChoice(childUser?.uid || childUser?.id);
  // Titles in the parent's chosen language.
  const chosen = useLessonTranslation({ childUser, subjectId });
  const words = useSubjectWords(isTamil, wantsEnglish, chosen.words, /^english/i.test(String(subjectId)));
  const { say } = words;

  // ── Stats: refresh on mount, on focus, and on visibility change ───────────
  // Separated from the Firestore fetch so stats always update when the student
  // navigates back after completing a task (Next.js may cache the page).
  const refreshStats = useCallback(async () => {
    const childId = childUser?.uid || childUser?.id;
    if (!childId) return;
    const local = loadStats(childId);
    setChildStats(local);

    // Reconcile completed-levels state with Firestore — this is how a
    // parent's "reset this level" action (which only writes to Firestore)
    // becomes visible here: Firestore is authoritative for which tasks
    // count as completed, so a task the parent un-completed drops out of
    // the merged list even though it's still in this browser's local copy.
    try {
      const fsStats = await fetchChildStats(childUser);
      if (fsStats && Array.isArray(fsStats.completedTasks_list)) {
        const reconciled = {
          ...local,
          completedTasks_list: fsStats.completedTasks_list,
          levelsCompleted: fsStats.levelsCompleted || [],
        };
        saveStats(childId, reconciled);
        setChildStats(reconciled);
      }
    } catch {
      // Firestore unreachable — keep showing local state, no reset visible
      // this time, but nothing breaks.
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

  // ── Firestore levels: only fetched once per subject ────────────────────────
  // Guarded against stale responses: if a child taps from Subject A to
  // Subject B before A's fetch resolves, A's slower response must not land
  // after B's and overwrite the screen with Subject A's levels (checkmarks
  // included) under Subject B's URL/header.
  useEffect(() => {
    let cancelled = false;
    const fetchFirestoreLevels = async () => {
      if (!childUser || !childUser.gradeId) {
        if (!childUser && !sessionStorage.getItem("childUser")) {
          router.push("/child-login");
        }
        return;
      }

      setLoading(true);
      setLevels([]);
      const cleanSubjectId = decodeURIComponent(subjectId)?.toLowerCase().replace(/ /g, '-');
      let gradeData;
      try {
        gradeData = await loadGrade(childUser.gradeId);
      } catch (err) {
        console.error("Error loading lessons:", err);
        if (!cancelled) { setLoadFailed(true); setLoading(false); }
        return;
      }
      if (cancelled) return;
      setGrade(gradeData);
      const builtIn = gradeData?.subjects?.find(s =>
        s.subjectId?.toLowerCase() === cleanSubjectId ||
        s.subjectName?.toLowerCase() === cleanSubjectId
      )?.levels || [];
      try {
        const snap = await getDocs(query(collection(db, 'levels'), where('subjectId', '==', subjectId)));
        if (cancelled) return;
        const saved = snap.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .filter(doc => doc.gradeId === childUser.gradeId);
        setLevels(mergeLevels(builtIn, saved));
      } catch (err) {
        console.error("Error fetching levels:", err);
        if (!cancelled) setLevels(builtIn);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchFirestoreLevels();
    return () => { cancelled = true; };
  }, [childUser, subjectId, router]);

  const processedLevels = useMemo(() => {
    let previousCompleted = true; // Level 1 is always unlocked
    const isSubscribed = !!childUser?.isSubscriptionActive;

    return levels.map((level, index) => {
      // Keep all tasks as requested by the user
      const levelTasks = level.tasks || [];
      const totalTasks = levelTasks.length;
      const completedTaskIds = childStats?.completedTasks_list || [];
      const completedCount = levelTasks.filter(t => completedTaskIds.includes(t.taskId)).length;
      const isCompleted = totalTasks > 0 && completedCount === totalTasks;

      // The real progression gate: has the previous level actually been finished?
      const isSequential = childUser?.sequentialProgression !== false; // Default to true if not set
      const sequentialLocked = isSequential && !previousCompleted
        && !childUser?.unlockedLevels?.includes(`${subjectId}/${level.levelId}`);

      // Free accounts can always try level 1 of every subject, but every
      // level after that requires an active subscription — subscribing
      // removes this cap entirely (every level opens immediately) as well
      // as the sequential-progression requirement below.
      const requiresSubscription = !isSubscribed && index !== 0;

      // Subscription (which levels a family can reach at all) and sequential
      // progression (whether a reachable level still needs the previous one
      // finished first) are independent gates — being subscribed removes the
      // paywall, not the parent's "Finish to Unlock" setting.
      let dynamicIsLocked;
      let lockMessage = level.lockMessage;
      if (requiresSubscription) {
        dynamicIsLocked = true;
        lockMessage = "Subscribe to unlock this level! 🔓";
      } else {
        dynamicIsLocked = sequentialLocked;
        lockMessage = sequentialLocked ? "Finish the previous level to unlock this one! 🚀" : level.lockMessage;
      }

      // Mark the first unlocked, non-completed level as "next up"
      const isNextUp = previousCompleted && !isCompleted && !dynamicIsLocked;

      // Update for the next level in the array
      previousCompleted = isCompleted;

      const steps = levelTasks.map(task => ({
        id: task.taskId,
        name: STEP_NAMES[task.type?.toLowerCase()] || 'Activity',
        done: completedTaskIds.includes(task.taskId),
      }));

      return {
        ...level,
        overrideIsLocked: dynamicIsLocked,
        isLocked: dynamicIsLocked,
        requiresPreviousLevel: !requiresSubscription && sequentialLocked,
        requiresSubscription,
        lockMessage,
        completedCount,
        totalTasks,
        isCompleted,
        isNextUp,
        steps,
      };
    });
  }, [levels, childStats, subjectId, childUser?.isSubscriptionActive, childUser?.sequentialProgression, childUser?.unlockedLevels]);

  // The mid-term and final open once the levels they cover are finished.
  const tests = useMemo(() => {
    const done = new Set(childStats?.completedTasks_list || []);
    const free = childUser?.sequentialProgression === false;
    // Built-in levels only, the same ones the paper is made from: a bonus level
    // added later must not lock a final that was already open.
    const builtIn = findSubject(grade, subjectId);
    return assessmentsFor(builtIn).map((test) => {
      const covered = new Set(test.levels.map(l => l.levelId));
      const mine = processedLevels.filter(l => covered.has(l.levelId));
      const left = mine.filter(l => !l.isCompleted).length;
      return {
        ...test,
        left,
        isDone: done.has(test.taskId),
        isLocked: (!childUser?.isSubscriptionActive) || (!free && left > 0),
        // The mid-term sits under the module where its half of the subject ends.
        after: test.levels[test.levels.length - 1]?.moduleName || 'Standard Lessons',
      };
    });
  }, [processedLevels, childStats, subjectId, childUser, grade]);

  const testCard = (test) => (
    <button
      key={test.kind}
      type="button"
      data-testid={`test-${test.kind}`}
      disabled={test.isLocked}
      onClick={() => router.push(`/learning-zone/subjects/${subjectId}/${test.levelId}/${test.taskId}`)}
      className={`mt-4 flex w-full items-center gap-4 rounded-3xl border-2 border-b-[6px] p-4 text-left transition-[border-width] ${test.isLocked ? 'cursor-not-allowed border-slate-200 bg-slate-50' : 'border-amber-300 bg-amber-50 active:border-b-2'}`}
    >
      <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${test.isLocked ? 'bg-slate-200 text-slate-400' : 'bg-amber-400 text-amber-950'}`}>
        {test.isLocked ? <WpLock aria-label="Locked" /> : test.isDone ? <WpCheck aria-label="Completed" /> : <WpTrophy aria-hidden="true" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-black leading-snug text-slate-800">{say(test.name)}</span>
        <span className="block text-sm font-bold text-slate-600">
          {test.isLocked
            ? (test.left > 0 ? say(test.left === 1 ? 'Finish 1 more level to open it' : 'Finish {n} more levels to open it', { n: test.left }) : say('Subscribe to unlock'))
            : say(test.isDone ? 'Done. You can take it again.' : test.kind === 'mid' ? 'Questions from the first half' : 'Questions from the whole subject')}
        </span>
      </span>
    </button>
  );

  // Once every level in the subject is finished, offer a shuffled "Replay
  // Round" for review practice. This only reorders what's displayed —
  // completion, XP and lock state are untouched, and turning it off goes
  // straight back to the normal Level 1 -> 10 order.
  const isSubjectFullyCompleted = processedLevels.length > 0 && processedLevels.every(l => l.isCompleted);
  const [replayMode, setReplayMode] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  const groupedModules = useMemo(() => {
    const grouped = processedLevels.reduce((acc, level) => {
      const module = level.moduleName || 'Standard Lessons';
      if (!acc[module]) acc[module] = [];
      acc[module].push(level);
      return acc;
    }, {});

    let entries = Object.entries(grouped);
    if (replayMode && isSubjectFullyCompleted) {
      entries = shuffleArray(entries).map(([title, lvls]) => [title, shuffleArray(lvls)]);
    }
    return entries;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processedLevels, replayMode, replaySeed, isSubjectFullyCompleted]);

  // Once every existing level is done, generate a brand-new one on demand
  // (via Gemini, persisted to Firestore) so there's always real new
  // curriculum to reach for instead of just a shuffle of old content.
  // Defined here (ahead of the loading/time-limit early returns below) so
  // the auto-trigger effect right after it can call it unconditionally.
  const handleGenerateMore = async () => {
    if (generatingMore || !childUser?.gradeId) return;
    setGeneratingMore(true);
    setGenerateError(null);
    try {
      const res = await fetch('/api/generate-level', {
        method: 'POST',
        headers: await aiHeaders(),
        body: JSON.stringify({ gradeId: childUser.gradeId, subjectId }),
      });
      if (!res.ok) throw new Error('Generation failed');
      const newLevel = await res.json();
      setLevels(prev => [...prev, newLevel]);
      setReplayMode(false);
    } catch (err) {
      console.error('Failed to generate more curriculum', err);
      setGenerateError("Couldn't create a new level right now — try again in a bit!");
      setTimeout(() => setGenerateError(null), 4000);
    } finally {
      setGeneratingMore(false);
    }
  };

  // Auto-fire that same generation the first time a subject is ever fully
  // completed, so bonus content just shows up instead of waiting for a tap
  // on "Get More Levels!". A plain "did this just flip true" ref can't
  // drive this safely: this component remounts on every page visit, so a
  // child re-opening an already-finished subject days later would look
  // identical to "just now finished it" and silently fire a fresh Gemini
  // call (and a new level) on every single revisit. A one-time flag
  // persisted per child+subject avoids that — it only fires the first
  // time this subject is seen fully completed, ever; the "Get More
  // Levels!" button below stays as the (manual, intentional) way to grab
  // further rounds after that, including a retry if this one fails.
  const autoGenFiredRef = useRef(false);
  useEffect(() => {
    if (!isSubjectFullyCompleted || generatingMore || autoGenFiredRef.current) return;
    const childId = childUser?.uid || childUser?.id;
    if (!childId || typeof window === 'undefined') return;
    const flagKey = `kidsportal_autogen_level_${childId}_${subjectId}`;
    if (window.localStorage.getItem(flagKey)) return;
    autoGenFiredRef.current = true;
    window.localStorage.setItem(flagKey, '1');
    handleGenerateMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSubjectFullyCompleted, childUser, subjectId]);

  if (loading) return <PathSkeleton label="Getting your levels ready…" />;
  if (loadFailed) return <LoadFailed />;

  const handleLevelClick = (level) => {
    if (level.isLocked) {
      setAlertMessage(level.lockMessage || t('locked'));
      setLockedLevel(level.requiresPreviousLevel ? level : null);
      setShakeId(level.levelId);
      setTimeout(() => setShakeId(null), 500);
      clearTimeout(alertTimer.current);
      alertTimer.current = setTimeout(() => setAlertMessage(null), 6000);
    } else {
      router.push(`/learning-zone/subjects/${subjectId}/${level.levelId}`);
    }
  };

  // Straight into the level: the grown-up asked for it to be opened.
  const handleUnlocked = ({ level }) => {
    setChildUser((prev) => ({ ...prev, unlockedLevels: [...(prev.unlockedLevels || []), level] }));
    router.push(`/learning-zone/subjects/${subjectId}/${unlocking.levelId}`);
  };

  const theme = getSubjectTheme(subjectId);
  const lab = getBuildLab(subjectId);
  const completedLevels = processedLevels.filter(l => l.isCompleted).length;

  return (
    <div className="max-w-3xl mx-auto w-full px-1 pt-14 pb-24 font-learn">
      <MinimalBackButton />

      <AnimatePresence>
        {alertMessage && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-28 inset-x-3 z-[350] max-w-md mx-auto flex items-center gap-3 rounded-2xl bg-slate-900 text-white p-4 shadow-2xl"
          >
            <WpLock className="shrink-0 text-xl text-amber-300" />
            <p className="font-black leading-snug">{say(alertMessage)}</p>
            {lockedLevel && (
              <button type="button" onClick={() => { setUnlocking(lockedLevel); setAlertMessage(null); }} className="ml-auto min-h-11 shrink-0 rounded-xl bg-white/15 px-3 text-xs font-black hover:bg-white/25">
                {say('Grown-up?')}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {unlocking && (
        <div role="dialog" aria-modal="true" aria-label="Unlock this level" className="fixed inset-0 z-[400] flex items-center justify-center bg-slate-900/60 p-4"
          onKeyDown={(e) => { if (e.key === 'Escape') setUnlocking(null); }}>
          <div className="w-full max-w-sm rounded-[2rem] bg-white p-6 text-center shadow-2xl">
            <h2 className="mb-1 text-xl font-black text-slate-800">Unlock this level</h2>
            <p className="mb-4 text-sm font-bold text-slate-500">{words.levelName(unlocking)}</p>
            <GrownUpUnlock startOpen childUser={childUser} action="level" onDone={handleUnlocked}
              choices={[{ label: 'Unlock', extra: { level: `${subjectId}/${unlocking.levelId}` } }]} />
            <button type="button" onClick={() => setUnlocking(null)} className="mt-2 min-h-11 px-4 text-sm font-bold text-slate-500 underline">Cancel</button>
          </div>
        </div>
      )}

      <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className={`rounded-[2rem] bg-gradient-to-br ${theme.hero} text-white text-center px-6 py-7 shadow-xl`}>
        <theme.icon className="mx-auto text-6xl mb-2" />
        <p className="font-black uppercase tracking-widest text-xs text-white/80">{[words.tamil ? childUser?.grade?.replace(/^Grade\s*/, 'வகுப்பு ').replace('Preschool', 'முன்பள்ளி') : childUser?.grade, theme.label].filter(Boolean).join(' · ')}</p>
        <h1 className="text-3xl font-black leading-tight mt-1">{words.t('select_level')}</h1>
        {processedLevels.length > 0 && (
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-3 rounded-full bg-black/20 overflow-hidden" role="progressbar" aria-label="Levels completed" aria-valuemin={0} aria-valuemax={processedLevels.length} aria-valuenow={completedLevels}>
              <motion.div className="h-full rounded-full bg-yellow-300" initial={false} animate={{ width: `${(completedLevels / processedLevels.length) * 100}%` }} />
            </div>
            <span className="font-black text-sm tabular-nums">{completedLevels}/{processedLevels.length}</span>
          </div>
        )}
        {isTamil && (
          <div className="mt-4">
            <TamilEnglishToggle english={wantsEnglish} onChange={setWantsEnglish} translation={{}} />
          </div>
        )}
      </motion.header>

      {isSubjectFullyCompleted && (
        <section className="mt-4 rounded-[2rem] bg-emerald-50 border-2 border-emerald-500 p-5 text-center">
          <WpTrophy className="mx-auto text-4xl text-amber-500 mb-2" />
          <h2 className="text-2xl font-black text-emerald-900">{say('You finished every level!')}</h2>
          <p className="font-bold text-emerald-700 mb-4">
            {say(replayMode ? 'Replay round: levels are shuffled for fun practice.' : 'Get a brand new level, or practise these again.')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <PlayButton onClick={handleGenerateMore} disabled={generatingMore}>
              {say(generatingMore ? 'Creating your next level…' : 'Get a new level')}
            </PlayButton>
            <PlayButton tone="plain" onClick={() => setReplayMode(prev => !prev)}>
              <WpRandom /> {say(replayMode ? 'Normal order' : 'Replay round')}
            </PlayButton>
            {replayMode && (
              <PlayButton tone="plain" onClick={() => setReplaySeed(n => n + 1)}><WpRandom /> {say('Shuffle')}</PlayButton>
            )}
          </div>
          {generateError && <p role="alert" className="mt-3 text-sm font-bold text-rose-700">{generateError}</p>}
        </section>
      )}

      {lab && (
        <button type="button" onClick={() => router.push(lab.path)} className="mt-4 w-full text-left rounded-2xl bg-white border-2 border-slate-200 border-b-[6px] p-4 flex items-center gap-3 hover:bg-slate-50 active:border-b-2 transition-[border-width,background-color]">
          <span className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${theme.soft} ${theme.text}`}><theme.icon /></span>
          <span className="flex-1 min-w-0">
            <span className={`block font-black uppercase tracking-widest text-[11px] ${theme.text}`}>{say('Build Lab')}</span>
            <span className="block font-bold text-sm text-slate-600 leading-snug">{say(lab.desc)}</span>
          </span>
          <WpArrowRight className={`shrink-0 ${theme.text}`} />
        </button>
      )}

      {groupedModules.map(([moduleTitle, moduleLevels]) => {
        const [moduleNumber, ...rest] = (words.moduleName(moduleLevels[0]) || moduleTitle).split(':');
        const moduleName = rest.join(':').trim();
        const done = moduleLevels.filter(l => l.isCompleted).length;
        return (
          <section key={moduleTitle} aria-label={moduleTitle} className="mt-8">
            <div className="flex items-end justify-between gap-3 px-1">
              <div className="min-w-0">
                {moduleName && <p className={`font-black uppercase tracking-widest text-[11px] ${theme.text}`}>{moduleNumber}</p>}
                <h2 className="text-xl font-black text-slate-800 leading-tight">{moduleName || moduleNumber}</h2>
              </div>
              <span className="shrink-0 font-black text-sm text-slate-600 tabular-nums">
                {done === moduleLevels.length ? <WpCheck className="inline mr-1 text-emerald-600" /> : null}{done}/{moduleLevels.length}
              </span>
            </div>
            {/* One segment per level, so progress is countable at a glance. */}
            <div className="mt-2 flex gap-1.5" role="progressbar" aria-label={`${moduleTitle} progress`} aria-valuemin={0} aria-valuemax={moduleLevels.length} aria-valuenow={done}>
              {moduleLevels.map(l => (
                <span key={l.levelId} className={`h-3 flex-1 rounded-full ${l.isCompleted ? 'bg-emerald-500' : l.completedCount > 0 ? 'bg-amber-400' : 'bg-white'}`} />
              ))}
            </div>

            <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
              {moduleLevels.map((level, index) => (
                <LevelCard key={level.levelId} level={level} index={index} theme={theme} words={words} shake={shakeId === level.levelId} onClick={() => handleLevelClick(level)} />
              ))}
            </ul>
            {tests.filter(t => t.kind === 'mid' && t.after === moduleTitle).map(testCard)}
          </section>
        );
      })}

      {tests.some(t => t.kind === 'final') && (
        <section aria-label="Final exam" className="mt-8">{tests.filter(t => t.kind === 'final').map(testCard)}</section>
      )}

      {levels.length === 0 && (
        <div className="mt-6 rounded-[2rem] bg-white border-2 border-slate-200 p-8 text-center">
          <theme.icon className={`mx-auto text-5xl mb-3 ${theme.text}`} />
          <h2 className="text-2xl font-black text-slate-800">{say('Levels are on the way')}</h2>
          <p className="font-bold text-slate-500 mb-5">{say('Your teacher is preparing them for you.')}</p>
          <PlayButton tone={theme.solid} onClick={() => router.push('/learning-zone')}>{say('Back home')}</PlayButton>
        </div>
      )}
    </div>
  );
}

function LevelCard({ level, index, theme, words, shake, onClick }) {
  const { say } = words;
  const { isLocked, isCompleted, isNextUp, totalTasks, completedCount, steps } = level;
  const [label, title] = levelNames(level, index, words);
  const badge = isCompleted ? 'bg-emerald-600 text-white border-emerald-800'
    : isLocked ? 'bg-slate-200 text-slate-400 border-slate-300'
    : `${theme.solid} text-white border-black/25`;

  return (
    <motion.li animate={shake ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }} transition={{ duration: 0.4 }}>
      <button
        type="button"
        onClick={onClick}
        aria-disabled={isLocked}
        data-guide={isNextUp ? `level-${level.levelId}` : undefined}
        className={`w-full h-full text-left rounded-2xl border-2 border-b-[6px] p-3 flex items-center gap-3 transition-[border-width,background-color] ${isLocked ? 'bg-slate-50 border-slate-200 cursor-not-allowed' : `bg-white hover:bg-slate-50 active:border-b-2 ${isNextUp ? `${theme.border} ring-4 ring-amber-300` : 'border-slate-200'}`}`}
      >
        <span className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-2xl border-b-[5px] ${badge}`}>
          {isLocked ? <WpLock aria-label="Locked" /> : isCompleted ? <WpCheck aria-label="Completed" /> : (level.badgeEmoji || <theme.icon aria-hidden="true" />)}
        </span>

        <span className="flex-1 min-w-0">
          <span className={`block font-black uppercase tracking-widest text-[11px] ${isLocked ? 'text-slate-400' : theme.text}`}>
            {label}{isNextUp ? ` · ${say('Start here')}` : ''}
          </span>
          <span className={`block font-black text-base leading-snug break-words ${isLocked ? 'text-slate-500' : 'text-slate-800'}`}>{title}</span>

          {isLocked ? (
            <span className="block text-xs font-bold text-slate-400 mt-0.5">
              {say(level.requiresSubscription ? 'Subscribe to unlock' : level.requiresPreviousLevel ? 'Finish the level before this' : 'Locked')}
            </span>
          ) : totalTasks > 0 && (
            <>
              <span className="mt-2 flex gap-1" aria-label={`${completedCount} of ${totalTasks} steps done`}>
                {steps.map(step => (
                  <span key={step.id} className="flex-1 min-w-0">
                    <span className={`block h-2.5 rounded-full ${step.done ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                    <span className={`block mt-0.5 text-[10px] font-black text-center truncate ${step.done ? 'text-emerald-700' : 'text-slate-400'}`}>{say(step.name)}</span>
                  </span>
                ))}
              </span>
              {!isCompleted && (
                <span className="inline-flex items-center gap-1 text-xs font-black text-amber-700">
                  <WpStar className="text-amber-400" /> {level.xpReward || 50} XP
                </span>
              )}
            </>
          )}
        </span>

        {!isLocked && (
          <span className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${isNextUp ? `${theme.solid} text-white` : `${theme.soft} ${theme.text}`}`}>
            {isCompleted ? <WpRedo /> : <WpPlay />}
          </span>
        )}
      </button>
    </motion.li>
  );
}
