"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { FaUserCircle, FaCheck } from 'react-icons/fa';
import { useChild } from '@/app/providers/ChildProvider';
import { loadStats, computeStreak, getWeekActivity } from '@/app/utils/achievements';
import { fetchChildHistory } from '@/app/utils/childData';
import { getSubjectsByGrade, DEFAULT_LEARNING_SUBJECTS } from '@/app/utils/learningData';
import { SUBJECT_STYLE_MAP, SUBJECT_ICON_MAP } from '@/app/utils/subjectStyles';
import { ageBand, buddyFor } from '@/app/utils/kidProfile';
import { AVATAR_ICONS } from '@/app/utils/avatarIcons';

const WORDS = {
  little: { hello: 'Hi', line: 'Let’s play and learn!', play: 'Play', games: 'Games', challenge: 'Surprise', subjects: 'Pick one' },
  explorer: { hello: 'Hi', line: 'Ready for today’s adventure?', play: 'Keep going', games: 'Games', challenge: 'Daily challenge', subjects: 'My subjects' },
  champion: { hello: 'Welcome back', line: 'Keep your streak going.', play: 'Continue', games: 'Games', challenge: 'Daily challenge', subjects: 'Subjects' },
};

// Younger children get bigger pictures and fewer columns.
const SIZES = {
  little: { buddy: 'text-7xl', title: 'text-3xl sm:text-4xl', action: 'text-5xl py-7', label: 'text-lg', grid: 'grid-cols-2', icon: 'text-4xl', tile: 'py-6' },
  explorer: { buddy: 'text-6xl', title: 'text-2xl sm:text-3xl', action: 'text-4xl py-5', label: 'text-sm', grid: 'grid-cols-2 sm:grid-cols-3', icon: 'text-3xl', tile: 'py-5' },
  champion: { buddy: 'text-4xl', title: 'text-2xl', action: 'text-2xl py-4', label: 'text-sm', grid: 'grid-cols-3 sm:grid-cols-4', icon: 'text-2xl', tile: 'py-4' },
};

const card = 'bg-white rounded-3xl shadow-md border border-slate-100 p-5';
const heading = 'text-lg font-black text-slate-700 mb-3';

function Week({ days }) {
  return (
    <ol className="flex justify-between gap-1" aria-label="Days you learned this week">
      {days.map((day) => (
        <li key={day.label} className="flex flex-col items-center gap-1">
          <span className={`w-9 h-9 rounded-full flex items-center justify-center ${day.active ? 'child-accent text-white' : 'bg-slate-100 text-slate-300'} ${day.isToday ? 'ring-4 ring-amber-300' : ''}`}>
            {day.active ? <FaCheck aria-label="learned" /> : null}
          </span>
          <span className="text-[11px] font-bold text-slate-500">{day.label}</span>
        </li>
      ))}
    </ol>
  );
}

// The Overview tab of the Dashboard. Its size, wording and buddy follow the
// child's age and gender (see utils/kidProfile).
export default function OverviewTabContent() {
  const { childUser } = useChild();
  const reduceMotion = useReducedMotion();
  const [stats, setStats] = useState({ stars: 0, level: 1, points: 0, streak: 0, week: [] });
  const [subjects, setSubjects] = useState([]);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const childId = childUser?.uid || childUser?.id;
    if (!childId) return;
    const saved = loadStats(childId);
    setStats({
      stars: saved.totalStars || 0,
      level: saved.currentLevel || 1,
      points: saved.totalScore || 0,
      streak: computeStreak(saved.uniqueDays_list),
      week: getWeekActivity(saved.uniqueDays_list),
    });
  }, [childUser]);

  useEffect(() => {
    if (!childUser) return;
    let cancelled = false;
    const own = childUser.learningSubjects || DEFAULT_LEARNING_SUBJECTS;
    const show = (chosen) => getSubjectsByGrade(childUser.gradeId, chosen)
      .then((list) => { if (!cancelled) setSubjects(list); })
      .catch((err) => console.error('Error loading lessons:', err));
    show(own);
    // The parent's subject choice and the last task, when they arrive.
    if (childUser.parentUid) {
      getDoc(doc(db, 'users', childUser.parentUid))
        .then((parent) => {
          const chosen = parent.data()?.learningSubjects;
          if (!cancelled && chosen) show(chosen);
        })
        .catch(() => {});
    }
    fetchChildHistory(childUser, 1)
      .then(([last]) => {
        if (!cancelled && last?.taskId && last?.subjectId && last?.levelId) setResume(last);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [childUser]);

  if (!childUser) return null;

  const band = ageBand(childUser);
  const words = WORDS[band];
  const size = SIZES[band];
  const xp = stats.points % 100;
  const Avatar = AVATAR_ICONS[childUser.avatar] || FaUserCircle;
  const actions = [
    {
      label: words.play,
      face: '▶️',
      href: resume ? `/learning-zone/subjects/${resume.subjectId}/${resume.levelId}/${resume.taskId}` : '/learning-zone/subjects',
      colour: 'bg-sky-100 border-sky-300',
    },
    { label: words.challenge, face: '🎯', href: '/learning-zone/daily-challenge', colour: 'bg-amber-100 border-amber-300' },
    { label: words.games, face: '🎮', href: '/learning-zone/games', colour: 'bg-violet-100 border-violet-300' },
  ];

  return (
    <div className="space-y-5" data-band={band}>
      {/* Greeting */}
      <motion.section initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="child-accent rounded-[2rem] p-5 sm:p-6 text-white shadow-xl flex items-center gap-4">
        <motion.span aria-hidden className={`${size.buddy} leading-none shrink-0 bg-white/25 rounded-full p-4`}
          animate={reduceMotion ? undefined : { y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
          {buddyFor(childUser)}
        </motion.span>
        <div className="min-w-0 flex-1">
          <h2 className={`${size.title} font-black leading-tight break-words`}>{words.hello}, {childUser.name}!</h2>
          <p className="font-bold text-white mt-1">{words.line}</p>
          <p className="inline-flex items-center gap-2 mt-2 bg-white/25 rounded-full px-3 py-1 text-sm font-black">
            {childUser.photoURL
              ? <Image src={childUser.photoURL} alt="" width={20} height={20} className="w-5 h-5 rounded-full object-cover" />
              : <Avatar aria-hidden />}
            {childUser.grade}
          </p>
        </div>
      </motion.section>

      {/* What to do now */}
      <nav aria-label="Start" className="grid grid-cols-3 gap-3">
        {actions.map((a) => (
          <Link key={a.href} href={a.href}
            className={`${a.colour} border-b-[6px] border-2 rounded-3xl flex flex-col items-center justify-center gap-2 px-2 ${size.action} shadow-sm transition-transform hover:-translate-y-1 active:translate-y-0`}>
            <span aria-hidden className="leading-none">{a.face}</span>
            <span className={`${size.label} font-black text-slate-800 text-center leading-tight`}>{a.label}</span>
          </Link>
        ))}
      </nav>

      {/* Subjects, in the same colours as everywhere else */}
      {subjects.length > 0 && (
        <section aria-labelledby="dashboard-subjects">
          <h3 id="dashboard-subjects" className={heading}>{words.subjects}</h3>
          <ul className={`grid ${size.grid} gap-3`}>
            {subjects.map((s) => {
              const style = SUBJECT_STYLE_MAP[s.subjectName] || SUBJECT_STYLE_MAP.default;
              const Icon = SUBJECT_ICON_MAP[s.subjectName] || SUBJECT_ICON_MAP.default;
              return (
                <li key={s.subjectId}>
                  <Link href={`/learning-zone/subjects/${s.subjectId}`}
                    className={`${style.bg} ${style.border} border-b-[6px] border-2 rounded-3xl h-full flex flex-col items-center justify-center gap-2 px-2 ${size.tile} shadow-sm transition-transform hover:-translate-y-1 active:translate-y-0`}>
                    <Icon aria-hidden className={`${size.icon} text-slate-900`} />
                    <span className={`${size.label} font-black text-slate-900 text-center leading-tight`}>{s.subjectName}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Progress */}
      {band === 'little' ? (
        <section className={`${card} text-center`}>
          <h3 className={heading}>My stars</h3>
          <p className="text-5xl font-black text-amber-600">{stats.stars}</p>
          <p aria-hidden className="text-3xl mt-2 min-h-[2.25rem]">{'⭐'.repeat(Math.min(stats.stars, 10))}</p>
          {stats.stars === 0 && <p className="font-bold text-slate-500">Finish a lesson to get your first star!</p>}
        </section>
      ) : (
        <section className={card}>
          <div className="grid grid-cols-3 gap-3 text-center mb-4">
            {[['🏆', stats.level, 'Level'], ['⭐', stats.stars, 'Stars'], ['🔥', stats.streak, 'Day streak']].map(([face, value, name]) => (
              <div key={name} className="bg-slate-50 rounded-2xl py-3">
                <p className="text-2xl font-black text-slate-800"><span aria-hidden>{face}</span> {value}</p>
                <p className="text-xs font-bold text-slate-500">{name}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs font-black text-slate-500 mb-1">
            <span>To level {stats.level + 1}</span>
            <span>{xp}/100 XP</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden mb-4">
            <motion.div className="child-accent h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${xp}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
          </div>
          <Week days={stats.week} />
        </section>
      )}
    </div>
  );
}
