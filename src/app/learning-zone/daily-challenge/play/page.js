"use client";

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaRedo } from 'react-icons/fa';
import { HomeArt, StarArt } from '@/app/components/ui/icons';
import { useChild } from '../../../providers/ChildProvider';
import { useLanguage } from '../../../providers/LanguageProvider';
import { getDailyChallengeQuestions, recordDailyChallengeCompletion } from '../../../utils/dailyChallenge';
import { useGrade } from '../../../utils/useGrade';
import LoadFailed from '../../../components/child/LoadFailed';
import SkeletonLoader from '../../../components/ui/SkeletonLoader';
import { LearnShell, PlayButton, Chip, Feedback, ResultScreen, getProfessor, starsFor } from '../../../components/learn/ui';
import { QuestionPrompt, Options, TypedAnswer } from '../../../components/learn/AnswerArea';
import { getSubjectTheme } from '../../../components/learn/theme';
import { getNarrationLang } from '../../../utils/narrationLang';
import { cleanLabel, isRightAnswer } from '../../../utils/lessonText';
import AutoReadToggle from '../../../components/ui/AutoReadToggle';
import { useAutoRead } from '../../../utils/autoRead';
import { playSfx } from '../../../utils/sfx';
import { celebrate } from '../../../utils/celebrate';

export default function DailyChallengePlayPage() {
  const { childUser } = useChild();
  const { t } = useLanguage();
  const router = useRouter();
  const childId = childUser?.uid || childUser?.id;
  const read = useAutoRead(childUser);

  const { grade, failed } = useGrade(childUser?.gradeId);
  const questions = useMemo(
    () => (grade ? getDailyChallengeQuestions(grade) : []),
    [grade]
  );

  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [run, setRun] = useState(0);

  if (!childUser) return null;
  if (failed) return <LoadFailed />;
  if (childUser.gradeId && grade === undefined) return <SkeletonLoader />;

  const leave = () => router.push('/learning-zone/daily-challenge');
  const question = questions[index];
  const theme = getSubjectTheme(question?.subjectId);

  if (!question) {
    return (
      <LearnShell theme={theme} onClose={leave} footer={<PlayButton tone="plain" className="w-full" onClick={leave}>Back</PlayButton>}>
        <h1 className="text-2xl font-black text-slate-800 text-center mb-2">No challenge available yet</h1>
        <p className="text-slate-500 font-bold text-center">Finish a few lessons first, then come back!</p>
      </LearnShell>
    );
  }

  if (finished) {
    return (
      <ResultScreen
        theme={theme}
        stars={starsFor(correctCount, questions.length)}
        title="Challenge complete!"
        subtitle="Come back tomorrow to keep your streak going"
        professor={getProfessor(childUser, t)}
        stats={[{ label: t('correctText'), value: `${correctCount}/${questions.length}`, className: 'text-emerald-600' }]}
        actions={
          <>
            <PlayButton tone={theme.solid} onClick={leave} className="w-full"><HomeArt /> Back</PlayButton>
            <PlayButton tone="plain" onClick={() => { setIndex(0); setAnswer(''); setShowResult(false); setCorrectCount(0); setRun(0); setFinished(false); }}>
              <FaRedo /> Play again
            </PlayButton>
          </>
        }
      />
    );
  }

  const isLast = index === questions.length - 1;
  const correct = showResult && isRightAnswer(question, answer);
  const lang = getNarrationLang(question.subjectId);

  const submit = (value) => {
    if (showResult || !String(value).trim()) return;
    setAnswer(value);
    setShowResult(true);
    const right = isRightAnswer(question, value);
    if (right) setCorrectCount((c) => c + 1);
    setRun((n) => (right ? n + 1 : 0));
    playSfx(right ? 'correct' : 'incorrect');
  };

  const next = () => {
    if (isLast) {
      recordDailyChallengeCompletion(childId, correctCount, questions.length);
      setFinished(true);
      playSfx('completed');
      celebrate();
    } else {
      setIndex((i) => i + 1);
      setAnswer('');
      setShowResult(false);
    }
  };

  let footer = null;
  if (showResult) {
    footer = (
      <Feedback
        type={correct ? 'correct' : 'wrong'}
        run={run}
        title={correct ? t('correctText') : t('incorrectText')}
        answerLabel={t('correctAnswer')}
        answer={correct ? null : cleanLabel(question.correctAnswer)}
      >
        <PlayButton tone={correct ? 'success' : 'danger'} onClick={next}>{isLast ? t('finish') : t('next')}</PlayButton>
      </Feedback>
    );
  } else if (!question.options?.length) {
    footer = <PlayButton className="w-full" disabled={!answer.trim()} onClick={() => submit(answer)}>{t('checkAnswer')}</PlayButton>;
  }

  return (
    <LearnShell
      theme={theme}
      onClose={leave}
      step={index + (showResult ? 1 : 0)}
      total={questions.length}
      footer={footer}
      footerTone={showResult ? (correct ? 'bg-emerald-50' : 'bg-rose-50') : 'bg-white'}
      chips={<><AutoReadToggle {...read} /><Chip aria-label={t('correctText')}><StarArt className="text-amber-400" /> {correctCount}</Chip></>}
    >
      <motion.div key={question.questionId} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
        <p className={`font-black uppercase tracking-widest text-xs mb-3 ${theme.text}`}>
          Daily challenge · {question.subjectName} · {index + 1} / {questions.length}
        </p>
        <QuestionPrompt theme={theme} text={cleanLabel(question.questionText)} lang={lang} imageUrl={question.imageUrl} autoPlay={read.auto} />
        {question.options?.length ? (
          <Options options={question.options} correctAnswer={question.correctAnswer} selected={answer} answered={showResult} correct={correct} reveal lang={lang} onSelect={submit} />
        ) : (
          <div className="max-w-md w-full mx-auto">
            <TypedAnswer value={answer} onChange={setAnswer} onSubmit={() => submit(answer)} disabled={showResult} tone={showResult ? (correct ? 'correct' : 'wrong') : null} />
          </div>
        )}
      </motion.div>
    </LearnShell>
  );
}
