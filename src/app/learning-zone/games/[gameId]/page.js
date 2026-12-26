"use client";

import { useMemo, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useChild } from '../../../providers/ChildProvider';
import { useGrade } from '../../../utils/useGrade';
import LoadFailed from '../../../components/child/LoadFailed';
import SkeletonLoader from '../../../components/ui/SkeletonLoader';
import { loadStats } from '../../../utils/achievements';
import { hasCompletedLessonInSubject, recordGamePlay } from '../../../utils/gameStats';
import { getGameById } from '../../../components/games/gamesContent';
import TapMatchGame from '../../../components/games/TapMatchGame';
import MemoryPairsGame from '../../../components/games/MemoryPairsGame';
import TimedReflexGame from '../../../components/games/TimedReflexGame';
import LabelDropGame from '../../../components/games/LabelDropGame';
import SequenceOrderGame from '../../../components/games/SequenceOrderGame';
import PatternContinueGame from '../../../components/games/PatternContinueGame';
import MinimalBackButton from '../../../components/child/MinimalBackButton';
import { LockIcon } from '@/app/components/ui/Drawings';

const ENGINES = {
  'tap-match': TapMatchGame,
  'memory-pairs': MemoryPairsGame,
  'timed-reflex': TimedReflexGame,
  'label-diagram': LabelDropGame,
  'sequence-order': SequenceOrderGame,
  'pattern-continue': PatternContinueGame,
};

export default function GamePlayerPage() {
  const { childUser } = useChild();
  const router = useRouter();
  const { gameId } = useParams();

  const game = useMemo(() => getGameById(childUser?.gradeId, gameId), [childUser?.gradeId, gameId]);

  const { grade, failed } = useGrade(childUser?.gradeId);

  const childId = childUser?.uid || childUser?.id;
  const unlocked = useMemo(() => {
    if (!game || !childId || !grade) return false;
    const completedTasksList = loadStats(childId).completedTasks_list || [];
    return hasCompletedLessonInSubject(completedTasksList, { grades: [grade] }, childUser.gradeId, game.subjectId);
  }, [game, childId, childUser?.gradeId, grade]);

  const handleFinish = useCallback((stars) => {
    if (childId && game) recordGamePlay(childId, game.id, stars);
    router.push('/learning-zone/games');
  }, [childId, game, router]);

  if (!childUser) return null;
  if (failed) return <LoadFailed />;
  if (childUser.gradeId && grade === undefined) return <SkeletonLoader />;

  if (!game) {
    return (
      <>
        <MinimalBackButton />
        <div className="text-center p-10 font-bold text-2xl text-gray-600">Game not found.</div>
      </>
    );
  }

  if (!unlocked) {
    return (
      <>
        <MinimalBackButton />
        <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center gap-4">
          <LockIcon className="text-7xl text-wp-blue" />
          <h1 className="text-2xl font-black text-slate-700">Finish a {game.subjectLabel} lesson first!</h1>
          <p className="text-slate-500 font-medium max-w-sm">This game unlocks once you've completed a lesson in {game.subjectLabel}.</p>
          <button
            onClick={() => router.push('/learning-zone/games')}
            className="mt-2 bg-blue-600 text-white font-bold px-6 py-3 rounded-full hover:bg-blue-700 transition-colors"
          >
            Back to Games
          </button>
        </div>
      </>
    );
  }

  const Engine = ENGINES[game.engine];
  if (!Engine) {
    return (
      <>
        <MinimalBackButton />
        <div className="text-center p-10 font-bold text-2xl text-gray-600">This game type isn't supported yet.</div>
      </>
    );
  }

  return (
    <>
      <MinimalBackButton />
      <Engine game={game} onFinish={handleFinish} gradeId={childUser?.gradeId} />
    </>
  );
}
