"use client";
import { childHeaders } from '@/app/utils/apiClient';
import { mergeProgress } from '@/app/utils/progress';
import React, { useState, useEffect } from 'react';
import { useChild } from '@/app/providers/ChildProvider';
import { ACHIEVEMENTS, loadUnlockedAchievements, loadStats } from '@/app/utils/achievements';
import { motion, AnimatePresence } from 'framer-motion';
import { WpTrophy, WpLock, WpMedal, WpCrown, WpCheckCircle, WpFire, WpQuestionCircle, WpCheck, WpBullseye } from '@/app/components/ui/glyphs';
import Link from 'next/link';
import SkeletonLoader from '@/app/components/ui/SkeletonLoader';
import AchievementIcon from '@/app/components/ui/AchievementIcon';

// The Rewards tab of the Dashboard — formerly its own page at
// /learning-zone/rewards (now a redirect here, so old deep links keep
// working).
export default function RewardsTabContent() {
  const { childUser } = useChild();
  const [unlockedIds, setUnlockedIds] = useState(new Set());
  const [stats, setStats] = useState({});
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!childUser) return;

    const loadData = async () => {
      const childId = childUser.uid || childUser.id;
      const localUnlocked = loadUnlockedAchievements(childId);
      const localStats = loadStats(childId);
      setUnlockedIds(new Set(localUnlocked));
      setStats(localStats);
      setLoading(false);

      try {
        const res = await fetch(`/api/child-stats?childId=${childId}&parentUid=${childUser.parentUid}`, { headers: await childHeaders(childId) });
        if (res.ok) {
          const { stats: fsStats, achievements: fsAchs } = await res.json();
          if (fsAchs) setUnlockedIds(new Set([...localUnlocked, ...fsAchs.map(a => a.achievementId)]));
          if (fsStats && Object.keys(fsStats).length > 0) setStats(mergeProgress(fsStats, localStats));
        }
      } catch (e) { /* use local fallback */ }
    };

    loadData();
  }, [childUser]);

  const unlockedCount = ACHIEVEMENTS.filter(a => unlockedIds.has(a.id)).length;
  const total = ACHIEVEMENTS.length;

  const filters = [
    { key: 'all', icon: WpMedal, label: 'All' },
    { key: 'unlocked', icon: WpCheckCircle, label: 'Earned' },
    { key: 'locked', icon: WpLock, label: 'Locked' },
  ];

  const displayed = ACHIEVEMENTS.filter(a => {
    if (activeFilter === 'unlocked') return unlockedIds.has(a.id);
    if (activeFilter === 'locked') return !unlockedIds.has(a.id);
    return true;
  });

  return (
    <div className="relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-4 left-[4%] text-cyan-200 opacity-40 text-6xl rotate-[-8deg]"><WpMedal /></div>
        <div className="absolute top-0 right-[6%] text-indigo-200 opacity-40 text-7xl rotate-12"><WpCrown /></div>
      </div>

      <div className="relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-3xl p-6 text-white mb-8 shadow-xl shadow-cyan-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-cyan-200 text-sm font-semibold uppercase tracking-widest mb-1">Achievements</p>
            <p className="text-6xl font-black">{unlockedCount}<span className="text-cyan-300 text-3xl">/{total}</span></p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 text-center mt-6 sm:mt-0">
            <div className="bg-white/20 rounded-2xl p-3">
              <div className="text-2xl font-black">{stats.totalScore || 0}</div>
              <div className="text-xs text-cyan-200 font-semibold">Points</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-3">
              <div className="text-2xl font-black">{stats.totalTasksCompleted || 0}</div>
              <div className="text-xs text-cyan-200 font-semibold">Tasks</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-3">
              <div className="text-2xl font-black">{stats.uniqueDays || 0}</div>
              <div className="text-xs text-cyan-200 font-semibold"><WpFire className="mr-1 inline-block align-[-0.125em]" />Days</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-3 border border-yellow-300">
              <div className="text-2xl font-black text-yellow-300">{stats.goldMedals || 0}</div>
              <div className="text-xs text-yellow-100 font-semibold"><WpTrophy className="mr-1 inline-block align-[-0.125em]" />Gold</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-3 border border-slate-300">
              <div className="text-2xl font-black text-slate-300">{stats.silverMedals || 0}</div>
              <div className="text-xs text-slate-100 font-semibold"><WpMedal className="mr-1 inline-block align-[-0.125em]" />Silver</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-3 border border-orange-300">
              <div className="text-2xl font-black text-orange-300">{stats.bronzeMedals || 0}</div>
              <div className="text-xs text-orange-100 font-semibold"><WpMedal className="mr-1 inline-block align-[-0.125em]" />Bronze</div>
            </div>
          </div>
        </motion.div>

        <div className="mb-8">
          <div className="flex justify-between text-sm font-bold text-cyan-700 mb-2">
            <span>Collection Progress</span>
            <span>{Math.round((unlockedCount / total) * 100)}%</span>
          </div>
          <div className="h-4 bg-cyan-100 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${(unlockedCount / total) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full" />
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {filters.map(f => (
            <button key={f.key} onClick={() => setActiveFilter(f.key)}
              className={`px-5 py-2 rounded-full font-bold text-sm transition-all ${activeFilter === f.key ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-200' : 'bg-white text-cyan-600 border border-cyan-200 hover:bg-cyan-50'}`}>
              <f.icon className="mr-1.5 inline-block align-[-0.125em]" />{f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <SkeletonLoader variant="subjects" message="Unlocking your rewards..." />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {displayed.map((ach, i) => {
                const isUnlocked = unlockedIds.has(ach.id);
                return (
                  <motion.div key={ach.id} layout
                    initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: i * 0.03 }}
                    className={`relative rounded-3xl p-5 text-center transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl border-b-[6px] border-x-[3px] border-t-2 ${isUnlocked
                      ? `bg-gradient-to-br ${ach.color} border-white/50`
                      : 'bg-white border-slate-200 opacity-60'
                      }`}>
                    {!isUnlocked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-100/80 backdrop-blur-[2px] rounded-3xl">
                        <WpLock className="text-gray-400 text-3xl" />
                      </div>
                    )}
                    <div className={`mb-3 flex justify-center text-5xl ${isUnlocked ? 'text-white drop-shadow' : 'text-gray-400'}`}>
                      {isUnlocked ? <AchievementIcon achievement={ach} /> : <WpQuestionCircle />}
                    </div>
                    <p className={`font-extrabold text-sm leading-tight ${isUnlocked ? 'text-white drop-shadow' : 'text-gray-400'}`}>
                      {isUnlocked ? ach.name : 'Locked'}
                    </p>
                    {isUnlocked && <p className="text-white/80 text-xs mt-1 leading-snug">{ach.description}</p>}
                    {isUnlocked && (
                      <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 rounded-full w-7 h-7 flex items-center justify-center shadow-md text-sm font-black border-2 border-white"><WpCheck /></div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {displayed.length === 0 && !loading && (
          <div className="text-center py-16">
            <WpBullseye className="mx-auto mb-4 text-6xl text-cyan-500" />
            <p className="text-xl font-bold text-cyan-600">No achievements yet!</p>
            <p className="text-gray-500 mt-2">Complete tasks to earn rewards.</p>
            <Link href="/learning-zone" className="mt-6 inline-block bg-cyan-600 text-white font-bold px-8 py-3 rounded-full hover:bg-cyan-700 transition-colors shadow-lg shadow-cyan-200">
              Start Learning →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
