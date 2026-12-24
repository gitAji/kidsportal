'use client';

import { useState, useEffect, useCallback } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { getChildStats, getChildAchievements, getChildTaskHistory } from './firestoreService';
import { loadStats, loadUnlockedAchievements, ACHIEVEMENTS } from './achievements';
import { getSubjectsByGrade, DEFAULT_LEARNING_SUBJECTS } from './learningData';
import { deriveGradeId } from './childProgress';

const EMPTY = { loading: true, error: null, child: null, stats: {}, achievements: [], history: [], subjects: [] };

// Everything a parent's progress and report views need for one child.
export function useLearnerData(parentUid, childId) {
  const [data, setData] = useState(EMPTY);

  const reload = useCallback(async () => {
    if (!parentUid || !childId) return;
    try {
      const childSnap = await getDoc(doc(db, 'users', parentUid, 'children', childId));
      if (!childSnap.exists()) {
        setData({ ...EMPTY, loading: false, error: "This learner couldn't be found." });
        return;
      }
      const child = { id: childSnap.id, ...childSnap.data() };

      // The family's chosen subjects, or the default set the Learning Zone uses.
      let learningSubjects = DEFAULT_LEARNING_SUBJECTS;
      try {
        const parentSnap = await getDoc(doc(db, 'users', parentUid));
        if (parentSnap.exists() && parentSnap.data().learningSubjects) {
          learningSubjects = parentSnap.data().learningSubjects;
        }
      } catch { /* use default */ }

      const gradeId = deriveGradeId(child);
      const [stats, achievements, history] = await Promise.all([
        getChildStats(childId).catch(() => ({})),
        getChildAchievements(childId).catch(() => []),
        getChildTaskHistory(childId, 500).catch(() => []),
      ]);

      setData({
        loading: false,
        error: null,
        child,
        stats: Object.keys(stats).length ? stats : loadStats(childId),
        achievements: achievements.length
          ? achievements
          : loadUnlockedAchievements(childId).map((id) => ACHIEVEMENTS.find((a) => a.id === id)).filter(Boolean),
        history,
        subjects: gradeId ? await getSubjectsByGrade(gradeId, learningSubjects) : [],
      });
    } catch (e) {
      console.error('Failed to load learner data:', e);
      setData({ ...EMPTY, loading: false, error: "We couldn't load this right now." });
    }
  }, [parentUid, childId]);

  useEffect(() => { reload(); }, [reload]);

  return { ...data, reload };
}
