"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { FaUserCircle, FaPlay, FaFire, FaGamepad, FaStar } from 'react-icons/fa';
import { LearnerProgress, TILE, PRESSABLE } from '../kit';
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

const heading = 'mb-3 font-learn text-xl font-bold text-slate-900';

// The Overview tab of the Dashboard. Its size, wording and buddy follow the
// child's age and gender (see utils/kidProfile).
export default function OverviewTabContent() {
  const { childUser } = useChild();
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
  const Avatar = AVATAR_ICONS[childUser.avatar] || FaUserCircle;
  const actions = [
    {
      label: words.play,
      icon: FaPlay,
      href: resume ? `/learning-zone/subjects/${resume.subjectId}/${resume.levelId}/${resume.taskId}` : '/learning-zone/subjects',
      tint: 'bg-sky-50 text-sky-700',
    },
    { label: words.challenge, icon: FaFire, href: '/learning-zone/daily-challenge', tint: 'bg-orange-50 text-orange-700' },
    { label: words.games, icon: FaGamepad, href: '/learning-zone/games', tint: 'bg-pink-50 text-pink-700' },
  ];

  return (
    <div className="space-y-5" data-band={band}>
      {/* Greeting */}
      <section className={`flex items-center gap-4 p-5 sm:p-6 ${TILE}`}>
        <span aria-hidden className={`${size.buddy} shrink-0 rounded-full bg-slate-100 p-3 leading-none`}>
          {buddyFor(childUser)}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className={`${size.title} break-words font-learn font-bold leading-tight text-slate-900`}>{words.hello}, {childUser.name}!</h2>
          <p className="mt-1 text-slate-600">{words.line}</p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-700">
            {childUser.photoURL
              ? <Image src={childUser.photoURL} alt="" width={20} height={20} className="h-5 w-5 rounded-full object-cover" />
              : <Avatar aria-hidden />}
            {childUser.grade}
          </p>
        </div>
      </section>

      {/* What to do now */}
      <nav aria-label="Start" className="grid grid-cols-3 gap-3">
        {actions.map(({ label, icon: Icon, href, tint }) => (
          <Link key={href} href={href} className={`flex flex-col items-center justify-center gap-2 px-2 ${size.action} ${PRESSABLE}`}>
            <span aria-hidden className={`flex items-center justify-center rounded-xl p-3 leading-none ${tint}`}><Icon className="h-[0.7em] w-[0.7em]" /></span>
            <span className={`${size.label} text-center font-learn font-bold leading-tight text-slate-900`}>{label}</span>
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
                  <Link href={`/learning-zone/subjects/${s.subjectId}`} className={`flex h-full flex-col items-center justify-center gap-2 px-2 ${size.tile} ${PRESSABLE}`}>
                    <span aria-hidden className={`rounded-xl p-3 leading-none ${style.tint}`}><Icon className={size.icon} /></span>
                    <span className={`${size.label} break-words text-center font-learn font-bold leading-tight text-slate-900`}>{s.subjectName}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Progress */}
      {band === 'little' ? (
        <section className={`p-5 text-center ${TILE}`}>
          <h3 className={heading}>My stars</h3>
          <p className="text-5xl font-bold text-amber-700">{stats.stars}</p>
          {stats.stars === 0 ? (
            <p className="mt-2 font-semibold text-slate-500">Finish a lesson to get your first star!</p>
          ) : (
            <p aria-hidden className="mt-2 flex flex-wrap justify-center gap-1 text-2xl text-amber-400">
              {Array.from({ length: Math.min(stats.stars, 10) }, (_, i) => <FaStar key={i} />)}
            </p>
          )}
        </section>
      ) : (
        <section aria-label="My progress" className={`p-5 ${TILE}`}>
          <LearnerProgress stats={stats} week={stats.week} />
        </section>
      )}
    </div>
  );
}
