"use client";
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dbData from '../../../data/db.json';
import SkeletonLoader from '../../../components/ui/SkeletonLoader';
import { FaLock, FaStar, FaCheckCircle, FaUnlockAlt, FaLanguage, FaRandom, FaCode, FaArrowRight, FaCalculator, FaLeaf, FaBook } from 'react-icons/fa';
import { useChild } from '../../../providers/ChildProvider';
import { useLanguage } from '../../../providers/LanguageProvider';
import MinimalBackButton from '../../../components/child/MinimalBackButton';
import { loadStats, saveStats } from '../../../utils/achievements';
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SUBJECT_STYLE_MAP, SUBJECT_ICON_MAP, getLevelShade } from '../../../utils/subjectStyles';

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

// Build Lab banners: one per subject, gated by subjectId prefix (some
// subjects share a lab across grades, e.g. "math-3" and "math-7" both get
// the Math lab banner).
const buildLabConfig = [
  {
    match: (id) => id.startsWith('coding'),
    path: '/learning-zone/coding-lab',
    icon: FaCode,
    gradient: 'from-violet-600 to-purple-700',
    title: 'Try the Build Lab!',
    desc: 'Snap blocks together to guide a robot, match patterns, or draw with code.',
  },
  {
    match: (id) => id.startsWith('math'),
    path: '/learning-zone/math-lab',
    icon: FaCalculator,
    gradient: 'from-blue-600 to-cyan-600',
    title: 'Try the Build Lab!',
    desc: 'Tap tiles to build equations that hit the target number.',
  },
  {
    match: (id) => id.startsWith('science'),
    path: '/learning-zone/science-lab',
    icon: FaLeaf,
    gradient: 'from-emerald-600 to-teal-600',
    title: 'Try the Build Lab!',
    desc: 'Sort creatures into the habitats where they really live.',
  },
  {
    match: (id) => id.startsWith('english'),
    path: '/learning-zone/english-lab',
    icon: FaBook,
    gradient: 'from-amber-600 to-orange-600',
    title: 'Try the Build Lab!',
    desc: 'Tap words in the right order to build sentences from a clue.',
  },
  {
    match: (id) => id.startsWith('tamil'),
    path: '/learning-zone/tamil-lab',
    icon: FaLanguage,
    gradient: 'from-fuchsia-600 to-pink-600',
    title: 'Try the Build Lab!',
    desc: 'Tap Tamil words in the right order to build sentences from an English clue.',
  },
];

function getBuildLabConfig(subjectId) {
  const id = (subjectId || '').toLowerCase();
  return buildLabConfig.find((cfg) => cfg.match(id)) || null;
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
import { getChildStats } from '@/app/utils/firestoreService';
import { getTimeStatus } from '@/app/utils/timeLimits';
import TimeLimitBlockedScreen from '../../../components/child/TimeLimitBlockedScreen';

export default function SubjectLevelsPage() {
  const { childUser } = useChild();
  const { t, language, toggleLanguage, languageLoaded } = useLanguage();
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alertMessage, setAlertMessage] = useState(null);
  const [childStats, setChildStats] = useState({});
  const [generatingMore, setGeneratingMore] = useState(false);
  const [generateError, setGenerateError] = useState(null);
  const router = useRouter();
  const params = useParams();
  const { subjectId } = params;
  const [greeting, setGreeting] = useState(null);
  const [timeStatus, setTimeStatus] = useState(null);

  // Same color/icon identity this subject has on the Learning Zone hub,
  // so its levels here don't cycle through every subject's color at
  // random — every level card in this subject stays that one color.
  const subjectDisplayName = getSubjectDisplayName(subjectId);
  const subjectStyle = SUBJECT_STYLE_MAP[subjectDisplayName] || SUBJECT_STYLE_MAP.default;
  const SubjectIcon = SUBJECT_ICON_MAP[subjectDisplayName] || SUBJECT_ICON_MAP.default;

  // Screen-time limits: checked here (before a new level can be started),
  // never inside the task page itself, so a limit hit mid-lesson doesn't
  // interrupt work already in progress.
  useEffect(() => {
    const checkTimeStatus = async () => {
      if (!childUser?.id) return;
      try {
        const stats = await getChildStats(childUser.id);
        setTimeStatus(getTimeStatus({
          timeLimits: childUser.timeLimits,
          timeUsage: stats.timeUsage,
          timeBonus: stats.timeBonus,
        }));
      } catch (err) {
        console.error('Failed to check time status', err);
        setTimeStatus(getTimeStatus({ timeLimits: childUser.timeLimits }));
      }
    };
    checkTimeStatus();
  }, [childUser?.id, childUser?.timeLimits]);

  useEffect(() => {
    if (childUser && levels.length > 0 && !loading) {
      const timer = setTimeout(() => {
        setGreeting(`Level up your ${subjectId} skills! Choose a level to continue. 🦉`);
      }, 1500);
      const clearTimer = setTimeout(() => setGreeting(null), 8500);
      return () => { clearTimeout(timer); clearTimeout(clearTimer); };
    }
  }, [childUser, levels, loading, subjectId]);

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
      const fsStats = await getChildStats(childId);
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
      try {
        const q = query(
          collection(db, 'levels'),
          where('subjectId', '==', subjectId)
        );

        const snap = await getDocs(q);
        if (cancelled) return;
        const data = snap.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .filter(doc => doc.gradeId === childUser.gradeId);

        if (data.length === 0) {
          // Fallback to local db.json
          const cleanSubjectId = decodeURIComponent(subjectId)?.toLowerCase().replace(/ /g, '-');
          const gradeData = dbData.grades.find(g => g.gradeId?.toLowerCase().replace(/-/g, '') === childUser.gradeId?.toLowerCase().replace(/-/g, ''));
          const subject = gradeData?.subjects?.find(s =>
            s.subjectId?.toLowerCase() === cleanSubjectId ||
            s.subjectName?.toLowerCase() === cleanSubjectId
          );
          if (subject && subject.levels) {
            setLevels(subject.levels);
            return;
          }
        }

        // Numeric sort by level ID pattern math-1-level-X
        const sortedData = data.sort((a, b) => {
          const aId = parseInt(a.levelId.split('-').pop());
          const bId = parseInt(b.levelId.split('-').pop());
          return aId - bId;
        });

        setLevels(sortedData);
      } catch (err) {
        console.error("Error fetching levels:", err);
        if (cancelled) return;
        // Fallback to local on error too
        const cleanSubjectId = decodeURIComponent(subjectId)?.toLowerCase().replace(/ /g, '-');
        const gradeData = dbData.grades.find(g => g.gradeId?.toLowerCase().replace(/-/g, '') === childUser.gradeId?.toLowerCase().replace(/-/g, ''));
        const subject = gradeData?.subjects?.find(s =>
          s.subjectId?.toLowerCase() === cleanSubjectId ||
          s.subjectName?.toLowerCase() === cleanSubjectId
        );
        if (subject && subject.levels) {
          setLevels(subject.levels);
        }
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
      const sequentialLocked = isSequential && !previousCompleted;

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

      // A lighter shade of the subject's own color at Level 1, stepping
      // darker toward the last level — so the level grid itself hints at
      // progression, on top of the "Level X" label and progress bar.
      const shade = getLevelShade(subjectStyle.hex, subjectStyle.borderHex, index, levels.length);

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
        isSequential,
        shade,
      };
    });
  }, [levels, childStats, subjectId, childUser?.isSubscriptionActive, childUser?.sequentialProgression, subjectStyle]);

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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gradeId: childUser.gradeId, subjectId }),
      });
      if (!res.ok) throw new Error('Generation failed');
      const newLevel = await res.json();
      setLevels(prev => [...prev, newLevel]);
      setReplayMode(false);
      setGreeting(`Hoot hoot! 🦉 A brand new level just landed: "${newLevel.levelName}"!`);
      setTimeout(() => setGreeting(null), 8500);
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

  if (loading) return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <SkeletonLoader variant="page" message="Getting your levels ready..." />
    </div>
  );

  if (timeStatus?.isBlocked) {
    return <TimeLimitBlockedScreen status={timeStatus} />;
  }

  const handleLevelClick = (level) => {
    if (level.overrideIsLocked || level.isLocked || level.requiresPreviousLevel) {
      const msg = level.lockMessage || t('locked');
      setAlertMessage(msg);

      // Also make Professor Owl say it!
      setGreeting(`Hoot hoot! 🦉 ${msg}`);

      setTimeout(() => setAlertMessage(null), 3500);
      setTimeout(() => setGreeting(null), 8500);
    } else {
      router.push(`/learning-zone/subjects/${subjectId}/${level.levelId}`);
    }
  };

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 12 } },
    hover: { scale: 1.05, y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } },
    tap: { scale: 0.95 }
  };

  return (
    <div className="flex flex-col p-2 sm:p-4 relative font-sans">
      <MinimalBackButton />

      <AnimatePresence>
        {alertMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20, x: "-50%" }}
            animate={{ opacity: 1, scale: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, scale: 0.8, y: -20, x: "-50%" }}
            className="fixed top-24 left-1/2 z-50 pointer-events-none"
          >
            <div className="bg-white/95 backdrop-blur-xl border-4 border-red-400 px-8 py-5 rounded-[2.5rem] shadow-[0_20px_60px_rgba(239,68,68,0.2)] flex items-center gap-5 max-w-md border-b-[10px] ring-8 ring-white/50">
              <div className="w-14 h-14 rounded-[1.25rem] bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-white shadow-lg shrink-0 transform -rotate-3">
                <FaLock size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-red-600 font-black text-xs uppercase tracking-[0.2em] mb-1">Locked Level</span>
                <p className="font-extrabold text-slate-800 text-lg leading-tight">
                  {alertMessage}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 relative mb-12"
      >
        <span className="inline-block bg-white px-6 py-2 rounded-full text-sm font-bold text-cyan-600 mb-4 shadow-sm uppercase tracking-wider">
          {childUser?.grade} • {getSubjectDisplayName(subjectId)}
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-slate-800 drop-shadow-sm tracking-tight">
          {t('select_level')}
        </h1>

        {subjectId?.toLowerCase().includes('tamil') && languageLoaded && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-white text-slate-800 font-extrabold text-sm shadow-md hover:bg-slate-50 transition-all hover:scale-[1.02] active:scale-[0.98] border-b-4 border-slate-200 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <FaLanguage className="text-purple-600 group-hover:rotate-12 transition-transform" size={20} />
              <span>{language === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>
          </div>
        )}
      </motion.div>

      {(() => {
        const labCfg = getBuildLabConfig(subjectId);
        if (!labCfg) return null;
        const LabIcon = labCfg.icon;
        return (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-3xl mx-auto z-10 relative mb-10 px-4"
          >
            <div
              onClick={() => router.push(labCfg.path)}
              className={`bg-gradient-to-r ${labCfg.gradient} rounded-[2rem] shadow-xl shadow-purple-200/50 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer hover:scale-[1.01] transition-transform`}
            >
              <div className="flex items-center gap-3 text-center sm:text-left text-white">
                <div className="bg-white/20 backdrop-blur-sm w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <LabIcon size={26} />
                </div>
                <div>
                  <p className="font-black text-lg leading-tight">{labCfg.title}</p>
                  <p className="text-sm font-medium text-white/80">{labCfg.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 bg-white/20 text-white font-black text-sm px-5 py-2.5 rounded-2xl">
                Play Now <FaArrowRight />
              </div>
            </div>
          </motion.div>
        );
      })()}

      {isSubjectFullyCompleted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-3xl mx-auto z-10 relative mb-10 px-4"
        >
          <div className="bg-white rounded-[2rem] shadow-lg border-2 border-amber-200 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="text-4xl">🏆</div>
              <div>
                <p className="font-black text-slate-800 text-lg leading-tight">You finished every level!</p>
                <p className="text-sm font-medium text-slate-500">
                  {replayMode ? 'Replay Round: levels are shuffled for fun practice.' : 'Get a brand new level, or play a Replay Round to practice these again.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 flex-wrap justify-center">
              <button
                onClick={handleGenerateMore}
                disabled={generatingMore}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-emerald-400 to-teal-500 text-white disabled:opacity-60 disabled:hover:scale-100"
              >
                {generatingMore ? (
                  <>
                    <FaStar className="animate-spin" /> Creating your next level...
                  </>
                ) : (
                  <>✨ Get More Levels!</>
                )}
              </button>
              {replayMode && (
                <button
                  onClick={() => setReplaySeed(s => s + 1)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-600 font-bold text-sm hover:bg-slate-200 transition-colors"
                >
                  <FaRandom /> Shuffle Again
                </button>
              )}
              <button
                onClick={() => setReplayMode(prev => !prev)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] ${replayMode
                  ? 'bg-slate-800 text-white'
                  : 'bg-white border-2 border-amber-300 text-amber-600'
                  }`}
              >
                <FaRandom /> {replayMode ? 'Back to Normal Order' : 'Start Replay Round'}
              </button>
            </div>
            {generateError && (
              <p className="w-full text-center text-sm font-bold text-red-500 mt-2">{generateError}</p>
            )}
          </div>
        </motion.div>
      )}

      <div className="w-full max-w-6xl mx-auto z-10 relative pb-20 space-y-12">
        {groupedModules.map(([moduleTitle, moduleLevels]) => (
          <div key={moduleTitle} className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-0.5 flex-grow bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
              <h2 className="text-sm text-center md:text-2xl font-black text-slate-600 uppercase tracking-wider bg-white/50 px-4 md:px-6 py-2 rounded-full backdrop-blur-sm shadow-sm">{moduleTitle}</h2>
              <div className="h-0.5 flex-grow bg-gradient-to-r from-transparent via-cyan-200 to-transparent"></div>
            </div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              {moduleLevels.map((level, index) => {
                // If it's locked by previous progression OR hard-locked in DB
                const isLocked = level.overrideIsLocked || level.isLocked;
                // Every level in this subject shares the subject's own hue
                // (matching its tile on the Learning Zone hub) instead of
                // cycling through every subject's color, but steps from a
                // lighter shade at Level 1 to a darker one at the last
                // level (level.shade, computed in processedLevels) — Tailwind
                // can't turn a runtime hex into a class, so unlocked cards
                // get their color via inline style instead of a bg-[...] class.
                const cardBgClass = isLocked ? "bg-slate-500 border-slate-600" : "";
                const cardStyle = isLocked ? undefined : { backgroundColor: level.shade.bg, borderColor: level.shade.border };

                const totalTasks = level.totalTasks;
                const completedCount = level.completedCount;

                return (
                  <motion.div
                    key={level.levelId}
                    onClick={() => handleLevelClick(level)}
                    style={cardStyle}
                    className={`${cardBgClass} text-white rounded-[2.5rem] shadow-lg hover:shadow-xl p-5 sm:p-8 text-center cursor-pointer flex flex-col items-center justify-center sm:min-h-[260px] relative overflow-hidden group border-b-[8px] border-x-[4px] border-t-4 ${level.isNextUp ? 'ring-4 ring-green-400 ring-offset-4 ring-offset-transparent' : ''}`}
                    variants={cardVariants}
                    whileHover={!isLocked ? "hover" : { scale: 1.02 }}
                    whileTap="tap"
                  >
                    {/* Same corner blur-ball decoration as this subject's tile on the hub */}
                    {!isLocked && (
                      <>
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl pointer-events-none" />
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/5 rounded-full blur-xl pointer-events-none" />
                      </>
                    )}

                    {!isLocked && !level.isCompleted && (
                      <div className="absolute -top-10 -right-10 text-white opacity-20 transform rotate-45 group-hover:rotate-90 transition-transform duration-700 ease-in-out">
                        <FaStar size={120} />
                      </div>
                    )}

                    {/* Small checkmark badge when level is completed */}
                    {level.isCompleted && (
                      <div className="absolute top-4 right-4 z-40">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg border-2 border-white"
                        >
                          <FaCheckCircle size={20} className="text-white" />
                        </motion.div>
                      </div>
                    )}

                    {/* "Next up" unlocked badge — only meaningful when the parent has
                        level-locking (sequential progression) turned on; with Free
                        Access, nothing was ever locked, so there's nothing to show as "unlocked" */}
                    {level.isNextUp && !level.isCompleted && level.isSequential && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", bounce: 0.5, delay: 0.3 }}
                        className="absolute -top-1 -right-1 z-30"
                      >
                        <div className="bg-green-500 text-white text-xs font-black uppercase tracking-widest px-4 py-2 rounded-bl-2xl rounded-tr-[2.5rem] shadow-lg flex items-center gap-1.5 animate-pulse">
                          <FaUnlockAlt size={12} /> Unlocked!
                        </div>
                      </motion.div>
                    )}

                    {/* White circle + subject-colored icon, tinted to this
                        level's own shade so it matches its card */}
                    <div
                      style={isLocked ? undefined : { color: level.shade.border }}
                      className={`w-14 h-14 sm:w-20 sm:h-20 rounded-full mb-3 sm:mb-6 shadow-inner flex items-center justify-center text-2xl sm:text-4xl relative z-10 ${isLocked ? 'bg-slate-400 text-slate-200' : 'bg-white group-hover:rotate-12 transition-transform duration-300'}`}
                    >
                      {isLocked ? <FaLock /> : (level.badgeEmoji || <SubjectIcon />)}
                    </div>

                    <div>
                      <p className="text-sm font-bold opacity-90 z-10 leading-relaxed mb-1">
                        {level.levelName?.includes(':') ? level.levelName.split(':')[0] : `Level ${index + 1}`}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-black drop-shadow-md tracking-tight z-10 line-clamp-2">
                        {level.levelName?.includes(':') ? level.levelName.split(':')[1].trim() : level.levelName || 'Untitled Topic'}
                      </h3>
                      {level.description && (
                        <p className="text-sm font-medium opacity-80 z-10 mt-1">{level.description}</p>
                      )}
                    </div>

                    {/* Progress bar + stats — shown on unlocked, non-completed levels */}
                    {!isLocked && !level.isCompleted && totalTasks > 0 && (() => {
                      const pct = Math.round((completedCount / totalTasks) * 100);
                      return (
                        <div className="mt-6 w-full z-10">
                          <div className="flex justify-between items-end mb-2 px-1">
                            <span className="text-sm font-black uppercase tracking-wider opacity-90">
                              {completedCount}/{totalTasks} tasks
                            </span>
                            <span className="text-sm font-black opacity-90">
                              {pct}%
                            </span>
                          </div>
                          <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                            <motion.div
                              className={`h-full rounded-full ${pct >= 100 ? 'bg-green-400' : pct >= 50 ? 'bg-emerald-300' : 'bg-white/80'}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ type: "spring", stiffness: 50, damping: 15 }}
                            />
                          </div>
                          <div className="flex items-center justify-center gap-2 mt-3">
                            <span className="bg-yellow-400/20 text-yellow-100 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-sm">
                              {level.xpReward || 50} XP
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Minimal info for completed levels (behind the overlay) */}
                    {!isLocked && level.isCompleted && (
                      <div className="mt-6 flex items-center gap-2">
                        <span className="bg-black/10 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-sm">
                          {totalTasks} Tasks
                        </span>
                        <span className="bg-yellow-400/20 text-yellow-100 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-sm">
                          {level.xpReward || 50} XP
                        </span>
                      </div>
                    )}

                    {/* Locked badge */}
                    {isLocked && (
                      <div className="mt-6 w-full z-10">
                        <div className="flex items-center gap-2 justify-center mb-2">
                          <span className="bg-black/10 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-sm">
                            {totalTasks} Tasks
                          </span>
                        </div>
                        <div className="bg-slate-800/40 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-md border border-white/10 text-center">
                          {level.requiresSubscription ? 'Subscribe to Unlock 🔓' : (level.overrideIsLocked ? 'LOCKED' : t('locked'))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        ))}

        {levels.length === 0 && (
          <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-16 text-center border-4 border-white shadow-2xl">
            <div className="text-7xl mb-6">🚀</div>
            <h2 className="text-3xl font-black text-slate-800 mb-2">Ready to Start?</h2>
            <p className="text-slate-500 font-bold mb-8">Your teacher is preparing some awesome levels for you!</p>
            <button onClick={() => router.push('/learning-zone')} className="bg-blue-500 text-white font-black px-10 py-4 rounded-full text-xl hover:bg-blue-600 transition-all shadow-lg hover:scale-105 active:scale-95">Go Back Home</button>
          </div>
        )}
      </div>

    </div>
  );
}
