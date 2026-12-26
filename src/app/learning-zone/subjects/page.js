"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { useChild } from '../../providers/ChildProvider';
import { useLanguage } from '../../providers/LanguageProvider';
import { getSubjectsByGrade, DEFAULT_LEARNING_SUBJECTS } from '../../utils/learningData';
import { loadStats } from '../../utils/achievements';
import { SUBJECT_STYLE_MAP as subjectStyleMap, SUBJECT_ICON_MAP as subjectIconMap } from '../../utils/subjectStyles';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import LoadFailed from '../../components/child/LoadFailed';
import { WpMapMarkedAlt, WpCompass, WpTrophy, WpSearch } from '@/app/components/ui/glyphs';
import MinimalBackButton from '../../components/child/MinimalBackButton';
import { motion } from 'framer-motion';

export default function SubjectsPage() {
  const { childUser } = useChild();
  const { t } = useLanguage();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [levelsCompleted, setLevelsCompleted] = useState([]);

  useEffect(() => {
    const loadSubjects = async () => {
      if (!childUser) return;
      setLoading(true);
      let learningSubjects = childUser.learningSubjects || DEFAULT_LEARNING_SUBJECTS;
      try {
        if (childUser.parentUid) {
          const parentSnap = await getDoc(doc(db, 'users', childUser.parentUid));
          if (parentSnap.exists()) {
            learningSubjects = parentSnap.data().learningSubjects || learningSubjects;
          }
        }
      } catch {
        // Keep the already-resolved default/child-level list.
      }

      try {
        setSubjects(await getSubjectsByGrade(childUser.gradeId, learningSubjects));
      } catch (err) {
        console.error("Error loading lessons:", err);
        setLoadFailed(true);
      }

      const childId = childUser.uid || childUser.id;
      if (childId) {
        setLevelsCompleted(loadStats(childId).levelsCompleted || []);
      }
      setLoading(false);
    };
    loadSubjects();
  }, [childUser]);

  if (!childUser) return null;
  if (loadFailed) return <LoadFailed />;

  return (
    <div className="flex flex-col p-2 sm:p-4 relative font-sans">
      {/* "Treasure map" background motif — distinguishes the Subjects hub from
          Home's sky/basecamp feel and Games' arcade glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-16 right-[10%] text-teal-200 opacity-40 text-8xl rotate-12"><WpCompass /></div>
        <div className="absolute bottom-20 left-[8%] text-amber-200 opacity-40 text-9xl -rotate-6"><WpMapMarkedAlt /></div>
      </div>

      <MinimalBackButton />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 mt-6 relative z-10"
      >
        <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider mb-4">
          <WpCompass /> Pick Your Path
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-800 drop-shadow-sm tracking-tight mb-4">
          Choose a Subject!
        </h1>
        <p className="text-slate-500 font-medium max-w-xl mx-auto">
          What would you like to learn today? Pick a subject below to start your adventure.
        </p>
      </motion.div>

      {loading ? (
        <SkeletonLoader variant="subjects" count={6} />
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 max-w-6xl mx-auto w-full pb-10 relative z-10">
          {subjects.length > 0 ? (
            subjects.map((subject, index) => {
              const Icon = subjectIconMap[subject.subjectName] || subjectIconMap.default;
              const style = subjectStyleMap[subject.subjectName] || subjectStyleMap.default;
              const displayName = t(`subjects.${subject.subjectName}`) || subject.subjectName;
              const totalLevels = subject.levels?.length || 0;
              const completed = levelsCompleted.filter((id) => id.startsWith(`${subject.subjectId}-level-`)).length;

              return (
                <Link key={subject.subjectId} data-guide={index === 0 ? 'first-subject' : undefined} href={`/learning-zone/subjects/${subject.subjectId}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.03, y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    className={`${style.bg} ${style.border} text-white h-full rounded-[2rem] sm:rounded-[2.5rem] shadow-lg hover:shadow-xl p-3 pt-10 sm:p-8 text-center cursor-pointer flex flex-col items-center justify-center min-h-[170px] sm:min-h-[280px] relative overflow-hidden group border-b-[8px] border-x-[4px] border-t-4 border-white/50`}
                  >
                    {totalLevels > 0 && (
                      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <WpTrophy className="text-[10px] text-amber-400" />
                        <span className={`text-[11px] font-black ${style.icon}`}>{completed}/{totalLevels}</span>
                      </div>
                    )}
                    <div className="w-16 h-16 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center shadow-inner mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-4xl sm:text-6xl" />
                    </div>
                    <h2 className="text-lg sm:text-3xl leading-tight font-black drop-shadow-md">{displayName}</h2>
                  </motion.div>
                </Link>
              );
            })
          ) : (
            <div className="col-span-full text-center py-20 bg-white/60 backdrop-blur-sm rounded-[3rem] border-4 border-white shadow-xl">
              <WpSearch className="mx-auto mb-4 text-6xl text-wp-blue" />
              <p className="text-2xl font-black text-slate-700">No subjects found for your grade yet!</p>
              <p className="text-slate-500 font-medium mt-2">Check back later or ask your parent.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
