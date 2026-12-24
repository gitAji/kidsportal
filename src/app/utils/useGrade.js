'use client';

import { useEffect, useState } from 'react';
import { loadGrade } from './curriculum';

// The built-in lessons for a child's class. `grade` is undefined while loading.
export function useGrade(gradeId) {
  const [state, setState] = useState({});
  useEffect(() => {
    if (!gradeId) return;
    let cancelled = false;
    loadGrade(gradeId).then(
      (grade) => { if (!cancelled) setState({ gradeId, grade, failed: false }); },
      () => { if (!cancelled) setState({ gradeId, grade: null, failed: true }); },
    );
    return () => { cancelled = true; };
  }, [gradeId]);
  const current = Boolean(gradeId) && state.gradeId === gradeId;
  return { grade: current ? state.grade : undefined, failed: current && state.failed };
}
