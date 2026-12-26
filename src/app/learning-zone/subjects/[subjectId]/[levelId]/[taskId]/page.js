"use client";
import { aiHeaders, childHeaders } from '@/app/utils/apiClient';
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import SkeletonLoader from '../../../../../components/ui/SkeletonLoader';
import { WpTimesCircle, WpCheckCircle, WpRedo, WpHome, WpStar, WpGift, WpPaintBrush, WpClock, WpQuestionCircle, WpPlay } from '@/app/components/ui/glyphs';
import { useChild } from '../../../../../providers/ChildProvider';
import DrawingCanvas from '../../../../../components/ui/DrawingCanvas';
import VirtualKeyboard from '../../../../../components/ui/VirtualKeyboard';
import InteractiveLesson from '../../../../../components/ui/InteractiveLesson';
import { LearnShell, PlayButton, Chip, Mascot, Feedback, ResultScreen, getProfessor, starsFor } from '../../../../../components/learn/ui';
import { QuestionPrompt, Options, CountingObjects, TypedAnswer, Passage } from '../../../../../components/learn/AnswerArea';
import { MatchPairs, WordOrder } from '../../../../../components/learn/ActivityAnswers';
import { getSubjectTheme } from '../../../../../components/learn/theme';
import { motion } from "framer-motion";
import { useSubjectWords } from '../../../../../utils/subjectWords';
import { useLessonTranslation } from '../../../../../utils/useLessonTranslation';
import confetti from 'canvas-confetti';
import { recordTaskCompletion, checkAchievements } from '../../../../../utils/achievements';
import { shuffleQuestions, applySavedQuestionOrder } from '../../../../../utils/shuffle';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import MinimalBackButton from '../../../../../components/child/MinimalBackButton';
import { trackEvent } from '../../../../../utils/trackEvent';
import { getNarrationLang } from '../../../../../utils/narrationLang';
import { useEnglishChoice, useTranslation } from '../../../../../utils/tamilInEnglish';
import TamilEnglishToggle from '../../../../../components/learn/TamilEnglishToggle';
import { cleanLabel, isOpenAnswer, isRightAnswer } from '../../../../../utils/lessonText';
import { isBonusLevel, isOldSeedLevel } from '../../../../../utils/levels';
import { unlockAudio, stopNarration } from '../../../../../utils/narrator';
import AutoReadToggle from '../../../../../components/ui/AutoReadToggle';
import { useAutoRead } from '../../../../../utils/autoRead';
import { playSfx } from '../../../../../utils/sfx';
import { assessmentTask, isAssessmentLevel } from '../../../../../utils/assessments';
import { loadGrade, findSubject } from '../../../../../utils/curriculum';
import LoadFailed from '../../../../../components/child/LoadFailed';

// Quiz/exam questions (and multiple-choice options) get shuffled so
// retaking the same lesson doesn't show an identical, memorizable order.
// A page refresh mid-attempt reuses whatever order was already saved,
// so the student's in-progress currentQuestionIndex still lines up.
function prepareTaskData(task, childId) {
  if (!task || (task.type !== 'quiz' && task.type !== 'exam') || !task.questions?.length) {
    return task;
  }
  try {
    const progressKey = `kidsportal_progress_${childId}_${task.taskId}`;
    const saved = JSON.parse(localStorage.getItem(progressKey) || 'null');
    if (saved?.questionOrder) {
      const reordered = applySavedQuestionOrder(task, saved.questionOrder);
      if (reordered !== task) return reordered;
    }
  } catch (e) { /* fall through to a fresh shuffle */ }
  return { ...task, questions: shuffleQuestions(task.questions) };
}

export default function TaskContentPage() {
  const { childUser } = useChild();
  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const router = useRouter();
  const params = useParams();
  const { subjectId, levelId, taskId } = params;
  const isTamilSubject = subjectId?.toLowerCase().includes('tamil') || taskId?.toLowerCase().includes('tamil');
  const [wantsEnglish, setWantsEnglish] = useEnglishChoice(childUser?.uid || childUser?.id);
  // Lessons in the parent's chosen language.
  const chosen = useLessonTranslation({ childUser, subjectId, levelId, taskId });
  const words = useSubjectWords(isTamilSubject, wantsEnglish, chosen.words, /^english/i.test(String(subjectId)));
  const { t, say } = words;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [traceFeedback, setTraceFeedback] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const [score, setScore] = useState(0);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [wrongAnswersCount, setWrongAnswersCount] = useState(0);
  const [run, setRun] = useState(0);
  const [showReviewOption, setShowReviewOption] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [attemptNumber, setAttemptNumber] = useState(1);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timeAlert, setTimeAlert] = useState(null);
  const [timeTaken, setTimeTaken] = useState(0);
  const [showDrawingTool, setShowDrawingTool] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [isRecognizingHandwriting, setIsRecognizingHandwriting] = useState(false);
  const [handwritingError, setHandwritingError] = useState(null);
  const [retriedThisTask, setRetriedThisTask] = useState(false);
  const [newAchievements, setNewAchievements] = useState([]);
  const [sessionHistory, setSessionHistory] = useState([]);
  const [isCheckingAnswer, setIsCheckingAnswer] = useState(false);
  const [clickedCountingItems, setClickedCountingItems] = useState([]);
  // Bumped on "Try again" so matching and sentence building start afresh.
  const [tryRound, setTryRound] = useState(0);
  // The clock starts when the child presses Start, not while the page loads.
  const [started, setStarted] = useState(false);
  // The language answers are written in: Tamil for the Tamil course, even while
  // its questions are being shown in English.
  const contentLanguage = isTamilSubject ? 'ta' : 'en';

  const read = useAutoRead(childUser);

  // Questions that carry their own English show it as written. The rest are
  // translated in one go, sorted by id so that reshuffling them doesn't ask for
  // the same translation again.
  const source = isTamilSubject && wantsEnglish && taskData?.questions?.length
    ? taskData.questions.filter(q => !q.en).sort((a, b) => String(a.questionId).localeCompare(String(b.questionId)))
    : null;
  const translation = useTranslation(source?.length ? {
    questions: source.map(q => ({
      questionText: cleanLabel(q.questionText),
      passage: q.passage || undefined,
      options: q.options?.length ? [...q.options].map(String).sort() : undefined,
    })),
  } : null);
  // What a question says in the other language on offer (English for the Tamil
  // course, otherwise the parent's choice), or null to show it as written.
  const inOtherLanguage = (question) => {
    if (chosen.translated && question) {
      const shown = (text) => chosen.look(cleanLabel(text)) || cleanLabel(text);
      const originals = [...(question.options || [])].map(String);
      const labels = originals.map(shown);
      // Two choices that translate alike couldn't be told apart.
      const usable = new Set(labels).size === labels.length;
      return {
        questionText: shown(question.questionText),
        passage: chosen.look(question.passage) || question.passage,
        options: usable ? Object.fromEntries(originals.map((o, i) => [o, labels[i]])) : {},
      };
    }
    if (isTamilSubject && wantsEnglish && question?.en) {
      return { ...question.en, questionText: question.en.questionText || cleanLabel(question.questionText), options: question.en.options || {} };
    }
    const at = source?.indexOf(question) ?? -1;
    const found = translation.data?.questions[at];
    if (!found) return null;
    const originals = [...(question.options || [])].map(String).sort();
    const usable = found.options?.length === originals.length && new Set(found.options).size === originals.length;
    return { ...found, options: usable ? Object.fromEntries(originals.map((o, i) => [o, found.options[i]])) : {} };
  };

  useEffect(() => {
    if (!childUser) { router.push("/child-login"); return; }
    const fetchTask = async () => {
      setLoading(true);
      let gradeData;
      try {
        gradeData = await loadGrade(childUser.gradeId);
      } catch (err) {
        console.error("Error loading lessons:", err);
        setLoadFailed(true);
        setLoading(false);
        return;
      }
      // A mid-term or final is put together from the subject's own questions.
      if (isAssessmentLevel(levelId)) {
        const subject = findSubject(gradeData, subjectId);
        const test = assessmentTask(subject, childUser.gradeId, taskId);
        setTaskData(test ? prepareTaskData(test, childUser.uid || childUser.id) : null);
        if (test) setTimeLeft(test.timeLimit);
        setLoading(false);
        return;
      }
      try {
        // Try Firestore first
        const docRef = doc(db, 'levels', `${childUser.gradeId}_${subjectId}_${levelId}`);
        const snap = await getDoc(docRef);
        // An AI bonus or old seed level never replaces a built-in one with the same id.
        const builtIn = findSubject(gradeData, subjectId)?.levels?.some(l => l.levelId === levelId);
        if (snap.exists() && !(builtIn && (isBonusLevel(snap.data()) || isOldSeedLevel(snap.data())))) {
          const levelData = snap.data();
          const found = levelData.tasks?.find(t => t.taskId === taskId);
          if (found) {
            const prepared = prepareTaskData(found, childUser.uid || childUser.id);
            setTaskData(prepared);
            if ((found.type === 'quiz' || found.type === 'exam') && found.timeLimit) {
              setTimeLeft(found.timeLimit);
            }
            setLoading(false);
            return;
          }
        }
      } catch (e) { /* fall through to local */ }

      // Fallback: the built-in lessons
      const cleanSubjectId = decodeURIComponent(subjectId)?.toLowerCase().replace(/ /g, '-');
      const cleanLevelId = decodeURIComponent(levelId)?.toLowerCase().replace(/ /g, '-');
      const cleanTaskId = decodeURIComponent(taskId)?.toLowerCase().replace(/ /g, '-');
      const subject = gradeData?.subjects?.find(s =>
        s.subjectId?.toLowerCase() === cleanSubjectId ||
        s.subjectName?.toLowerCase() === cleanSubjectId
      );
      const level = subject?.levels?.find(l => l.levelId?.toLowerCase() === cleanLevelId);
      let task = level?.tasks?.find(t => t.taskId?.toLowerCase() === cleanTaskId);

      // Vertex AI Generation Fallback: If task doesn't exist, customize a new one automatically based on user level
      if (!task) {
        try {
          const aiRes = await fetch('/api/generate-task', {
            method: 'POST',
            headers: await aiHeaders(),
            body: JSON.stringify({
              parentUid: childUser.parentUid,
              gradeId: childUser.gradeId,
              subjectId,
              levelId,
              taskId,
              childId: childUser.uid || childUser.id
            })
          });
          const aiData = await aiRes.json();
          if (aiData && aiData.questions) {
            task = aiData;
          }
        } catch (e) {
          console.error("Failed to generate AI task:", e);
        }
      }

      setTaskData(task ? prepareTaskData(task, childUser.uid || childUser.id) : null);
      if (task && (task.type === 'quiz' || task.type === 'exam') && task.timeLimit) {
        setTimeLeft(task.timeLimit);
      }
      setLoading(false);
    };
    fetchTask();
  }, [childUser, subjectId, levelId, taskId, router]);

  // Logged once per task load, independent of the final completion sync
  // below — so an abandoned quiz/exam still shows up as "started" instead
  // of leaving no trace at all.
  useEffect(() => {
    if (!taskData || !(childUser?.uid || childUser?.id)) return;
    trackEvent(childUser.uid || childUser.id, 'task_started', {
      taskId: taskData.taskId, subjectId, levelId, type: taskData.type,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once per distinct task load
  }, [taskData?.taskId]);

  const professor = useMemo(() => getProfessor(childUser, t), [childUser, t]);

  // Load progress from localStorage
  useEffect(() => {
    if (taskData && childUser) {
      const childId = childUser.uid || childUser.id;
      const progressKey = `kidsportal_progress_${childId}_${taskData.taskId}`;
      const saved = localStorage.getItem(progressKey);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setCurrentQuestionIndex(parsed.currentQuestionIndex || 0);
          setScore(parsed.score || 0);
          setCorrectAnswersCount(parsed.correctAnswersCount || 0);
          setWrongAnswersCount(parsed.wrongAnswersCount || 0);
          setTimeTaken(parsed.timeTaken || 0);
          setSessionHistory(parsed.sessionHistory || []);
          if (parsed.timeLeft !== undefined) {
            setTimeLeft(parsed.timeLeft);
          }
        } catch (e) {
          console.error("Could not parse saved progress.", e);
        }
      }
    }
  }, [taskData, childUser]);

  // Save progress to localStorage
  useEffect(() => {
    if (taskData && childUser && !quizCompleted) {
      const childId = childUser.uid || childUser.id;
      const progressKey = `kidsportal_progress_${childId}_${taskData.taskId}`;
      localStorage.setItem(progressKey, JSON.stringify({
        currentQuestionIndex,
        score,
        correctAnswersCount,
        wrongAnswersCount,
        timeTaken,
        sessionHistory,
        timeLeft,
        questionOrder: taskData.questions?.map(q => q.questionId)
      }));
    }
  }, [currentQuestionIndex, score, correctAnswersCount, wrongAnswersCount, timeTaken, sessionHistory, timeLeft, taskData, childUser, quizCompleted]);

  useEffect(() => {
    if (!timerActive || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(p => {
        const next = p - 1;
        // Time alerts logic — a separate, non-blocking toast. This used to
        // reuse feedbackMessage, which every answer input/submit button
        // treats as "an answer was just checked, lock the UI" — so the
        // 1-minute warning was silently locking the student out of
        // answering for the rest of the question.
        if (childUser?.timeAlertsEnabled) {
          if (next === 60) setTimeAlert(t('one_min_left'));
          if (next === 30) setTimeAlert(t('thirty_sec_left'));
          if (next === 10) setTimeAlert(t('ten_sec_left'));
        }
        return next;
      });
      setTimeTaken(p => p + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timerActive, timeLeft, childUser]);

  useEffect(() => {
    if (!timeAlert) return;
    const dismiss = setTimeout(() => setTimeAlert(null), 3000);
    return () => clearTimeout(dismiss);
  }, [timeAlert]);

  const currentQuestion = taskData?.questions?.[currentQuestionIndex];

  const handleSubmitAnswer = async (overrideAnswer) => {
    if (!currentQuestion) return;

    // We optionally accept overrideAnswer to allow answering options immediately without waiting for state
    const answerToCheck = typeof overrideAnswer !== 'undefined' ? overrideAnswer : userAnswer;
    if (answerToCheck === undefined || answerToCheck === null || answerToCheck === '') return;

    // Exact for tapped choices, forgiving for typed answers (and used outright
    // if the AI grader below doesn't run or fails).
    // A typed answer in the chosen language counts too.
    const translatedAnswer = currentQuestion.type === 'identification' && !currentQuestion.strict
      ? chosen.look(cleanLabel(currentQuestion.correctAnswer)) : undefined;
    let isCorrect = isRightAnswer(translatedAnswer
      ? { ...currentQuestion, accept: [...(currentQuestion.accept || []), translatedAnswer] }
      : currentQuestion, answerToCheck);
    let message = isCorrect ? t('feedbackGood') : t('feedbackBad');

    if (currentQuestion.type === 'writing') {
      isCorrect = true; // For tracing, completion is success
      message = "Fantastic! You've traced it perfectly! 🎨🦉";
    }

    // If it's a typed answer, have the AI tutor interactively grade it and give custom feedback
    // Spelling and punctuation answers are strict: the AI grader forgives them.
    if (currentQuestion.type === 'identification' && !currentQuestion.strict && !isCorrect && answerToCheck.length > 0) {
      setIsCheckingAnswer(true);
      let graded = false;
      try {
        const aiRes = await fetch('/api/evaluate-answer', {
          method: 'POST',
          headers: await aiHeaders(),
          body: JSON.stringify({
            questionText: currentQuestion.questionText,
            correctAnswer: [currentQuestion.correctAnswer, ...(currentQuestion.accept || [])].join(' | also accept: '),
            studentAnswer: answerToCheck,
            answerLanguage: chosen.translated ? chosen.language.code : undefined
          })
        });
        const aiEvaluation = await aiRes.json();

        if (aiEvaluation && typeof aiEvaluation.isCorrect !== 'undefined') {
          graded = true;
          isCorrect = aiEvaluation.isCorrect;
          message = aiEvaluation.feedback || (isCorrect ? 'Awesome! 🌟 +10 pts' : 'Oops! Try again 💪');
        }
      } catch (err) {
        console.error("AI Evaluation failed, falling back to basic check", err);
      }
      setIsCheckingAnswer(false);
      // Without the grader, a sentence in the child's own words would always be
      // marked wrong, so the child compares it with the model answer instead.
      if (!graded && isOpenAnswer(currentQuestion)) {
        setFeedbackMessage({ type: 'self', answer: answerToCheck });
        setTimerActive(false);
        return;
      }
    }

    recordAnswer(isCorrect, message, answerToCheck);
  };

  const recordAnswer = (isCorrect, message, answerToCheck) => {
    // Track how many times this question has been attempted (first try = 1),
    // and only offer one retry: a wrong second attempt moves on for good.
    const attemptNumber = attemptCount + 1;
    setAttemptCount(attemptNumber);
    // No second try once the child has seen the model answer.
    const canRetry = (taskData.type === 'quiz' || taskData.type === 'exam') && attemptNumber < 2 && feedbackMessage?.type !== 'self';

    if (isCorrect) {
      setFeedbackMessage({ type: 'correct', message });
      const pointsToAdd = currentQuestion.points || 10;
      setScore(s => s + pointsToAdd);
      setCorrectAnswersCount(c => c + 1);
      setRun(n => n + 1);
      setShowReviewOption(false);
      playSfx('correct');
      confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
    } else {
      setFeedbackMessage({ type: 'wrong', message });
      setWrongAnswersCount(c => c + 1);
      setRun(0);
      setShowReviewOption(canRetry);
      playSfx('incorrect');
    }
    const historyItem = {
      question: currentQuestion.questionText,
      userAnswer: answerToCheck,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect,
      index: currentQuestionIndex + 1,
      type: currentQuestion.type,
      attempts: attemptNumber,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    // Logged immediately (not batched until the final completion sync) so an
    // abandoned quiz still leaves per-question data behind.
    if (childUser?.uid || childUser?.id) {
      trackEvent(childUser.uid || childUser.id, 'quiz_answer_submitted', {
        taskId: taskData.taskId, subjectId, levelId, type: currentQuestion.type,
        questionIndex: currentQuestionIndex + 1, totalQuestions: taskData.questions.length,
        isCorrect, attempt: attemptNumber,
      });
    }
    setSessionHistory(prev => [historyItem, ...prev]);
    setTimerActive(false);

    // Auto-advance logic: If the student gets it right, move to the next question
    // automatically after seeing the confetti for 1.5 seconds to save them clicks.
    if (isCorrect) {
      setTimeout(() => {
        // We use click() on the button element to seamlessly trigger the next question
        // avoiding state-closure issues. If the user already clicked it manually, 
        // the button will be gone from the DOM and this will safely do nothing.
        document.getElementById('next-btn')?.click();
      }, 1500);
    }
  };

  const triggerConfetti = (success) => {
    const end = Date.now() + 2000;
    const colors = success ? ['#FFD700', '#FFA500', '#00FF00'] : ['#a8a8a8', '#808080'];
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  };

  const finishAttempt = () => {
    stopNarration();
    setFeedbackMessage(null);
    // correctAnswersCount already includes the last answer.
    const finalCorrect = Math.min(correctAnswersCount, taskData.questions.length);
    const total = taskData.questions.length;
    setQuizCompleted(true);
    setTimerActive(false);

    // Clear saved progress on completion
    if (childUser) {
      const childId = childUser.uid || childUser.id;
      localStorage.removeItem(`kidsportal_progress_${childId}_${taskData.taskId}`);
    }

    const isSuccess = (finalCorrect / total) >= 0.5;
    if (isSuccess) playSfx('completed');
    triggerConfetti(isSuccess);
    if (childUser?.uid || childUser?.id) {
      const childId = childUser.uid || childUser.id;
      // If task has a flat xpReward, use that as the base score for 100% completion
      // Otherwise use the calculated cumulative score
      const finalScore = taskData.xpReward ? Math.floor((finalCorrect / total) * taskData.xpReward) : score;

      const updatedStats = recordTaskCompletion(childId, {
        type: taskData.type, score: finalScore, totalQuestions: total,
        correct: finalCorrect, timeTaken, levelId, subjectId, retried: retriedThisTask,
        taskId: taskData.taskId
      });
      setAttemptNumber(updatedStats._attemptNumber || 1);

      // Only check achievements on FIRST completion — retakes don't earn new stickers
      let unlocked = [];
      if (!updatedStats._isRepeat) {
        unlocked = checkAchievements(childId, updatedStats);
        if (unlocked.length > 0) {
          setNewAchievements(unlocked);
        }
      }

      // Always sync this attempt (first play or retake) so parents see a full log
      childHeaders(childUser.id).then((headers) => fetch('/api/child-stats', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          childId,
          parentUid: childUser.parentUid,
          stats: updatedStats,
          newAchievements: unlocked,
          sessionHistory,
          taskId: taskData.taskId,
          taskName: taskData.taskName,
          subjectId,
          levelId,
          score: finalScore,
          type: taskData.type,
          attemptNumber: updatedStats._attemptNumber || 1,
          isRetake: !!updatedStats._isRepeat,
        }),
      })).catch(console.error);
    }
  };

  useEffect(() => {
    if (timeLeft <= 0 && timerActive) finishAttempt();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs when the clock does
  }, [timeLeft, timerActive]);

  const handleNextQuestion = () => {
    setUserAnswer('');
    setFeedbackMessage(null);
    setShowReviewOption(false);
    setAttemptCount(0);
    setClickedCountingItems([]);
    setShowKeyboard(false);
    if (currentQuestionIndex < taskData.questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
      setTimerActive(!!taskData.timeLimit);
    } else {
      finishAttempt();
    }
  };

  const handleSkip = () => { setWrongAnswersCount(c => c + 1); setRun(0); handleNextQuestion(); };
  const handleReview = () => { setTryRound(n => n + 1); setUserAnswer(''); setFeedbackMessage(null); setShowReviewOption(false); setRetriedThisTask(true); setTimerActive(!!taskData.timeLimit); setClickedCountingItems([]); };
  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // Retake the exam / practice the quiz or lesson again — every attempt is logged for parents.
  const handleRetake = () => {
    // Fresh shuffle each retake, so practising the same lesson again doesn't
    // show the identical question (and option) order every time.
    setTaskData(prev => (prev?.questions?.length ? { ...prev, questions: shuffleQuestions(prev.questions) } : prev));
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setFeedbackMessage(null);
    setScore(0);
    setCorrectAnswersCount(0);
    setWrongAnswersCount(0);
    setRun(0);
    setShowReviewOption(false);
    setAttemptCount(0);
    setQuizCompleted(false);
    setTimeTaken(0);
    setRetriedThisTask(false);
    setNewAchievements([]);
    setSessionHistory([]);
    setClickedCountingItems([]);
    setStarted(true);
    if (taskData?.timeLimit) {
      setTimeLeft(taskData.timeLimit);
      setTimerActive(true);
    }
  };

  const handleLessonComplete = async () => {
    playSfx('completed');
    triggerConfetti(true);
    const childId = childUser?.uid || childUser?.id;
    if (!childId) {
      router.back();
      return;
    }

    // Clear saved progress
    localStorage.removeItem(`kidsportal_progress_${childId}_${taskData.taskId}`);

    // 10 pts for completing a lesson
    // Use custom xpReward for lesson completion, or default to 10
    const finalScore = taskData.xpReward || 10;

    const updatedStats = recordTaskCompletion(childId, {
      type: taskData.type, score: finalScore, totalQuestions: 1,
      correct: 1, timeTaken: 0, levelId, subjectId, retried: false,
      taskId: taskData.taskId
    });
    setAttemptNumber(updatedStats._attemptNumber || 1);

    // Only check achievements on FIRST completion — retakes don't earn new stickers
    let unlocked = [];
    if (!updatedStats._isRepeat) {
      unlocked = checkAchievements(childId, updatedStats);
    }

    // Always sync this attempt (first play or practice replay) so parents see a full log
    childHeaders(childUser.id).then((headers) => fetch('/api/child-stats', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        childId,
        parentUid: childUser.parentUid,
        stats: updatedStats,
        newAchievements: unlocked,
        sessionHistory,
        taskId: taskData.taskId,
        taskName: taskData.taskName,
        subjectId,
        levelId,
        score: finalScore,
        type: taskData.type,
        attemptNumber: updatedStats._attemptNumber || 1,
        isRetake: !!updatedStats._isRepeat,
      }),
    })).catch(console.error);

    setNewAchievements(unlocked);
    setScore(finalScore);
    setQuizCompleted(true);
  };
  const handleKeyPress = (key) => {
    if (key === 'Backspace') setUserAnswer(a => a.slice(0, -1));
    else setUserAnswer(a => a + key);
  };

  // The "write on screen" paint tool hands back a raw canvas drawing —
  // read the handwritten character(s) with AI and drop the recognized
  // text straight into the answer input (editable, like typing), instead
  // of submitting the drawing itself as the answer.
  const handleDrawingFinish = async (imageData) => {
    setShowDrawingTool(false);
    setShowKeyboard(false);
    setHandwritingError(null);
    setIsRecognizingHandwriting(true);
    try {
      const res = await fetch('/api/recognize-handwriting', {
        method: 'POST',
        headers: await aiHeaders(),
        body: JSON.stringify({ imageData, language: contentLanguage }),
      });
      const data = await res.json();
      if (data.recognized) {
        setUserAnswer(data.recognized);
        trackEvent(childUser?.uid || childUser?.id, 'handwriting_tool_used', { taskId: taskData?.taskId, success: true });
      } else {
        setHandwritingError(data.error || "Couldn't read that — try writing a bit bigger!");
        setTimeout(() => setHandwritingError(null), 4000);
        trackEvent(childUser?.uid || childUser?.id, 'handwriting_tool_used', { taskId: taskData?.taskId, success: false });
      }
    } catch (err) {
      setHandwritingError("Couldn't read that — try again!");
      setTimeout(() => setHandwritingError(null), 4000);
      trackEvent(childUser?.uid || childUser?.id, 'handwriting_tool_used', { taskId: taskData?.taskId, success: false });
    } finally {
      setIsRecognizingHandwriting(false);
    }
  };

  if (loading || (chosen.loading && taskData)) return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center bg-gradient-to-b from-white to-slate-100">
      <SkeletonLoader variant="page" message="Getting ready…" />
    </div>
  );
  if (!childUser) return null;
  if (loadFailed) return <LoadFailed />;
  if (!taskData) return <><MinimalBackButton /><div className="text-center p-10 pt-24 font-bold">Task not found.</div></>;

  const theme = getSubjectTheme(subjectId, taskData.taskId);
  const leave = () => router.back();
  const title = chosen.look(cleanLabel(taskData.taskName)) || cleanLabel(words.taskName(taskData)) || taskData.taskName;
  const notTranslated = chosen.failed && (
    <p role="alert" className="text-sm font-bold text-rose-600 mb-2">
      Couldn&apos;t translate this into {chosen.language.name}, so it is in English. <button type="button" onClick={chosen.retry} className="underline">Try again</button>
    </p>
  );
  const isExam = taskData.type === 'exam';

  const backButtons = (again, againLabel) => (
    <>
      <PlayButton data-guide={`finished-${taskData.taskId}`} tone={theme.solid} onClick={leave} className="w-full"><WpHome /> {t('backToMap')}</PlayButton>
      <div className={`grid gap-3 ${again ? 'grid-cols-2' : ''}`}>
        {again && <PlayButton tone="plain" onClick={again}><WpRedo /> {againLabel}</PlayButton>}
        <PlayButton tone="plain" onClick={() => router.push('/learning-zone/rewards')}><WpGift /> {t('myRewards')}</PlayButton>
      </div>
    </>
  );

  if (!taskData.questions || taskData.questions.length === 0) {
    if (quizCompleted) {
      return (
        <ResultScreen
          theme={theme}
          stars={3}
          title={t('lessonComplete')}
          cheer={say('Brilliant work! 🎉')}
          achievementsTitle={say('New achievements')}
          subtitle={title}
          professor={professor}
          stats={[{ label: t('scoreLabel'), value: score, suffix: ' XP', className: 'text-emerald-600' }]}
          achievements={newAchievements.map((a) => ({ ...a, name: say(a.name) }))}
          actions={backButtons()}
        />
      );
    }
    // Teacher-made tasks don't store their subject, so pass it from the address.
    const content = chosen.look(taskData.content);
    return (
      <InteractiveLesson
        taskData={{ subjectId, ...taskData, taskName: title, content: content || taskData.content }}
        originalContent={taskData.content}
        speech={content ? chosen.language.speech : undefined}
        chosen={chosen}
        notice={notTranslated}
        childUser={childUser}
        onComplete={handleLessonComplete}
        onClose={leave}
      />
    );
  }

  const totalQuestions = taskData.questions.length;

  if (quizCompleted) {
    const pct = (correctAnswersCount / totalQuestions) * 100;
    const medal = pct === 100 ? t('perfect_medal') : pct >= 75 ? t('great_medal') : pct >= 50 ? t('good_medal') : t('keep_practicing');
    return (
      <ResultScreen
        theme={theme}
        stars={starsFor(correctAnswersCount, totalQuestions)}
        title={medal}
        cheer={say(starsFor(correctAnswersCount, totalQuestions) >= 2 ? 'Brilliant work! 🎉' : 'Good try — practice makes it easier! 💪')}
        achievementsTitle={say('New achievements')}
        subtitle={[
          attemptNumber > 1 ? `${t('attemptLabel')} #${attemptNumber}` : title,
          wrongAnswersCount > 0 ? `${wrongAnswersCount} ${say(wrongAnswersCount === 1 ? 'retry' : 'retries')}` : null,
        ].filter(Boolean).join(' · ')}
        professor={professor}
        stats={[
          { label: t('correctText'), value: `${Math.min(correctAnswersCount, totalQuestions)}/${totalQuestions}`, className: 'text-emerald-600' },
          { label: t('scoreLabel'), value: score, className: 'text-amber-600' },
          { label: say('Time'), value: formatTime(timeTaken) },
        ]}
        achievements={newAchievements.map((a) => ({ ...a, name: say(a.name) }))}
        actions={backButtons(handleRetake, isExam ? t('retakeExam') : t('practiceAgain'))}
      >
        {taskData.yourTurn && (
          <section className="w-full rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-4">
            <h2 className="text-lg font-black text-amber-900">✏️ {say('Your turn')}</h2>
            <p className="font-bold text-amber-900">{chosen.look(taskData.yourTurn) || taskData.yourTurn}</p>
          </section>
        )}
        {sessionHistory.length > 0 && (
          <section className="w-full">
            <h2 className="text-xl font-black text-slate-800 mb-3">{t('detailedRecap')}</h2>
            <ol className="space-y-3">
              {sessionHistory.slice().reverse().map((item, i) => {
                const other = inOtherLanguage(taskData.questions.find(q => q.questionText === item.question));
                const show = (answer) => other?.options[answer] || chosen.look(cleanLabel(answer)) || cleanLabel(answer);
                return (
                <li key={i} className={`p-4 rounded-2xl border-2 ${item.isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
                  <p className="flex items-start gap-2 font-bold text-slate-800">
                    <span className={`mt-1 shrink-0 ${item.isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {item.isCorrect ? <WpCheckCircle aria-label={t('correctText')} /> : <WpTimesCircle aria-label={t('incorrectText')} />}
                    </span>
                    <span className="whitespace-pre-wrap">{other?.questionText || cleanLabel(item.question)}</span>
                  </p>
                  {!item.isCorrect && (
                    <p className="text-sm font-bold text-slate-600 mt-1 pl-6">
                      {t('yourAnswer')}: {show(item.userAnswer) || t('skipped')} · {t('correctAnswer')}: <span className="text-emerald-700">{show(item.correctAnswer)}</span>
                    </p>
                  )}
                </li>
                );
              })}
            </ol>
          </section>
        )}
      </ResultScreen>
    );
  }

  if (!started) {
    const facts = [
      { icon: WpQuestionCircle, value: totalQuestions, label: say('questions') },
      taskData.timeLimit ? { icon: WpClock, value: formatTime(timeLeft || taskData.timeLimit), label: t('time_left') } : null,
      { icon: WpRedo, value: 2, label: say('tries each') },
    ].filter(Boolean);
    return (
      <LearnShell
        theme={theme}
        onClose={leave}
        step={currentQuestionIndex}
        total={totalQuestions}
        footer={
          <PlayButton data-guide="quiz-start" tone={theme.solid} className="w-full" onClick={() => { unlockAudio(); setStarted(true); setTimerActive(!!taskData.timeLimit); }}>
            <WpPlay /> {say(currentQuestionIndex > 0 ? 'Continue' : 'Start')}
          </PlayButton>
        }
      >
        <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-[2rem] bg-gradient-to-br ${theme.hero} text-white text-center px-6 py-10 shadow-xl`}>
          <theme.icon className="mx-auto text-7xl mb-3" />
          <p className="font-black uppercase tracking-widest text-sm text-white/80">{theme.label} · {say(isExam ? 'Exam' : 'Practice quiz')}</p>
          <h1 className="text-3xl sm:text-4xl font-black mt-1 leading-tight">{title}</h1>
        </motion.div>
        <ul className="grid gap-3 mt-4" style={{ gridTemplateColumns: `repeat(${facts.length}, minmax(0, 1fr))` }}>
          {facts.map(f => (
            <li key={f.label} className="rounded-2xl bg-white border-2 border-slate-200 border-b-[5px] p-3 text-center">
              <f.icon className={`mx-auto mb-1 text-xl ${theme.text}`} />
              <p className="text-2xl font-black text-slate-800 leading-none tabular-nums">{f.value}</p>
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 mt-1">{f.label}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Mascot professor={professor}>{t('hi')} {childUser?.name || t('explorer')}! {professor.greeting}</Mascot>
        </div>
      </LearnShell>
    );
  }

  const answered = ['correct', 'wrong', 'self'].includes(feedbackMessage?.type);
  const other = inOtherLanguage(currentQuestion);
  const lang = other ? (chosen.translated ? chosen.language.speech : 'en-GB') : getNarrationLang(subjectId);
  const questionText = other?.questionText || cleanLabel(currentQuestion.questionText);
  const answerLabelFor = (answer) => other?.options[answer] || chosen.look(cleanLabel(answer)) || cleanLabel(answer);
  const pairLabels = chosen.translated && Object.fromEntries((currentQuestion.pairs || []).flatMap((pair) => [pair.left, pair.right]).map((text) => [text, chosen.look(text) || text]));
  const canDrawOrType = !answered && !isCheckingAnswer && !isRecognizingHandwriting;
  // Typed and tracing questions have no tiles, even if empty choices were saved with them.
  const choices = !['identification', 'writing', 'match', 'order'].includes(currentQuestion.type) && currentQuestion.options?.length
    ? currentQuestion.options : null;

  let footer = null;
  if (feedbackMessage?.type === 'self') {
    const mine = feedbackMessage.answer;
    footer = (
      <div role="status" className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1 min-w-0 max-h-40 overflow-y-auto">
          <p className="font-black text-lg leading-tight text-slate-800">{t('selfCheckTitle')}</p>
          <p className="font-bold text-sm text-slate-700">{t('modelAnswer')}: <span className="font-black text-emerald-700">{answerLabelFor(currentQuestion.correctAnswer)}</span></p>
          <p className="font-bold text-sm text-slate-500">{t('selfCheckAsk')}</p>
        </div>
        <div className="flex gap-2 [&>*]:flex-1 sm:[&>*]:flex-none">
          <PlayButton tone="plain" onClick={() => recordAnswer(false, t('selfCheckKeepGoing'), mine)}>{t('notYet')}</PlayButton>
          <PlayButton tone="success" onClick={() => recordAnswer(true, t('feedbackGood'), mine)}>{t('gotIt')}</PlayButton>
        </div>
      </div>
    );
  } else if (answered) {
    const correct = feedbackMessage.type === 'correct';
    footer = (
      <Feedback
        type={feedbackMessage.type}
        title={correct ? t('correctText') : t('incorrectText')}
        message={feedbackMessage.message}
        run={run}
        answerLabel={t('correctAnswer')}
        inARow={t('in_a_row')}
        answer={!correct && !showReviewOption ? answerLabelFor(currentQuestion.correctAnswer) : null}
      >
        {showReviewOption && <PlayButton tone="warning" onClick={handleReview}><WpRedo /> {t('tryAgain')}</PlayButton>}
        <PlayButton id="next-btn" data-guide={`next-${currentQuestionIndex}`} tone={correct ? 'success' : 'danger'} onClick={handleNextQuestion}>
          {currentQuestionIndex < totalQuestions - 1 ? t('next') : t('finish')}
        </PlayButton>
      </Feedback>
    );
  } else {
    const needsCheck = !choices && currentQuestion.type !== 'writing';
    if (needsCheck || !isExam) {
      footer = (
        <div className="flex gap-3 justify-between">
          {!isExam ? <PlayButton tone="plain" onClick={handleSkip}>{t('skip')}</PlayButton> : <span />}
          {needsCheck && (
            <PlayButton onClick={() => handleSubmitAnswer()} disabled={!userAnswer || isCheckingAnswer} className="flex-1 sm:flex-none sm:min-w-[14rem]">
              {isCheckingAnswer ? t('thinking') : t('checkAnswer')}
            </PlayButton>
          )}
        </div>
      );
    }
  }

  return (
    <>
      <LearnShell
        theme={theme}
        onClose={leave}
        step={currentQuestionIndex + (answered ? 1 : 0)}
        total={totalQuestions}
        footer={footer}
        footerTone={feedbackMessage?.type === 'correct' ? 'bg-emerald-50' : feedbackMessage?.type === 'wrong' ? 'bg-rose-50' : 'bg-white'}
        chips={
          <>
            {taskData.timeLimit ? (
              <div className="relative">
                <Chip className={timeLeft <= 10 ? 'bg-rose-600 text-white border-rose-700 animate-pulse' : 'bg-white text-slate-600 border-slate-200'} aria-label={t('time_left')}>
                  <WpClock /> {formatTime(timeLeft)}
                </Chip>
                {timeAlert && (
                  <p role="alert" className="absolute right-0 top-full mt-2 whitespace-nowrap rounded-full bg-amber-100 border-2 border-amber-300 px-3 py-1 text-xs font-black text-amber-800 shadow-lg z-20">{timeAlert}</p>
                )}
              </div>
            ) : null}
            <AutoReadToggle {...read} />
            <Chip aria-label={t('scoreLabel')}><WpStar className="text-amber-400" /> {score}</Chip>
          </>
        }
      >
        <motion.div key={currentQuestion.questionId || currentQuestionIndex} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className={`font-black uppercase tracking-widest text-xs ${theme.text}`}>
              {say(isExam ? 'Exam' : 'Practice quiz')} · {t('question')} {currentQuestionIndex + 1} / {totalQuestions}
            </p>
            {isTamilSubject && <TamilEnglishToggle english={wantsEnglish} onChange={setWantsEnglish} translation={translation} />}
          </div>
          {translation.failed && <p role="alert" className="text-sm font-bold text-rose-600 mb-2">Couldn&apos;t translate right now — try again in a moment.</p>}
          {notTranslated}

          {(taskData.videoUrl || taskData.audioUrl) && (
            <div className="mb-4 grid gap-3">
              {taskData.videoUrl && <iframe src={taskData.videoUrl} className="w-full aspect-video rounded-2xl" title="Task media" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
              {taskData.audioUrl && <audio controls className="w-full" src={taskData.audioUrl} />}
            </div>
          )}

          {currentQuestion.type === 'counting' && currentQuestion.imageUrl && (
            <CountingObjects
              imageUrl={currentQuestion.imageUrl}
              count={parseInt(currentQuestion.correctAnswer, 10) || parseInt(currentQuestion.count, 10) || 1}
              clicked={clickedCountingItems}
              onToggle={(idx) => {
                if (!clickedCountingItems.includes(idx)) playSfx('pop');
                setClickedCountingItems(prev => (prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]));
              }}
            />
          )}

          {currentQuestion.passage && <Passage text={other?.passage || currentQuestion.passage} lang={lang} />}

          <QuestionPrompt
            theme={theme}
            text={questionText}
            lang={lang}
            autoPlay={read.auto && !translation.loading}
            imageUrl={currentQuestion.type !== 'counting' ? currentQuestion.imageUrl : null}
            hint={currentQuestion.type === 'counting' ? t('counting_instruction') : null}
            onListen={() => trackEvent(childUser?.uid || childUser?.id, 'audio_listen_used', { taskId: taskData?.taskId, questionIndex: currentQuestionIndex + 1 })}
          />

          {choices && (
            <Options
              options={choices}
              labels={other?.options}
              correctAnswer={currentQuestion.correctAnswer}
              selected={userAnswer}
              answered={answered}
              correct={feedbackMessage?.type === 'correct'}
              // Don't give the answer away while a second try is on offer.
              reveal={feedbackMessage?.type === 'correct' || !showReviewOption}
              lang={lang}
              onSelect={(option) => {
                if (feedbackMessage) return;
                setUserAnswer(option);
                handleSubmitAnswer(option);
              }}
            />
          )}

          {currentQuestion.type === 'match' && (
            <MatchPairs
              hint={say('Tap one on the left, then its partner on the right.')}
              key={`${currentQuestion.questionId}-${tryRound}`}
              pairs={currentQuestion.pairs || []}
              labels={pairLabels || undefined}
              onChange={setUserAnswer}
              answered={answered}
              lang={lang}
            />
          )}

          {currentQuestion.type === 'order' && (
            <WordOrder
              hint={say('Tap the words in order. Tap a word again to take it back.')}
              key={`${currentQuestion.questionId}-${tryRound}`}
              words={currentQuestion.words || []}
              onChange={setUserAnswer}
              answered={answered}
              correct={feedbackMessage?.type === 'correct'}
              lang={lang}
            />
          )}

          {currentQuestion.type === 'identification' && (
            <div className="max-w-md w-full mx-auto">
              <TypedAnswer
                value={isRecognizingHandwriting ? '' : userAnswer}
                onChange={setUserAnswer}
                onSubmit={() => handleSubmitAnswer()}
                disabled={answered}
                busy={isCheckingAnswer || isRecognizingHandwriting}
                tone={feedbackMessage?.type}
                long={isOpenAnswer(currentQuestion)}
                placeholder={say(isRecognizingHandwriting ? 'Reading your handwriting…' : isOpenAnswer(currentQuestion) ? 'Answer in your own words…' : 'Type your answer…')}
                onKeyboard={canDrawOrType ? () => setShowKeyboard(v => !v) : undefined}
                onDraw={canDrawOrType ? () => { setShowDrawingTool(true); trackEvent(childUser?.uid || childUser?.id, 'drawing_tool_opened', { taskId: taskData?.taskId }); } : undefined}
              />
              {handwritingError && <p role="alert" className="text-center text-sm font-bold text-rose-600 mt-2">{handwritingError}</p>}
              {showKeyboard && !answered && <div className="mt-4"><VirtualKeyboard onKeyPress={handleKeyPress} defaultLanguage={chosen.translated && chosen.language.code === 'ta' ? 'ta' : contentLanguage} /></div>}
            </div>
          )}

          {currentQuestion.type === 'writing' && (
            <div className="w-full flex flex-col items-center">
              <p className="mb-4 rounded-2xl bg-indigo-50 border-2 border-dashed border-indigo-200 p-4 font-bold text-indigo-700 text-center">
                {say('Trace the letter')} <span className="text-3xl font-black mx-1">{currentQuestion.correctAnswer}</span>
              </p>
              <DrawingCanvas
                template={currentQuestion.correctAnswer}
                onFinish={(data, match) => {
                  // A client-side shape check, no AI call — see utils/traceMatch.js.
                  if (match && !match.passed) {
                    setTraceFeedback(say('Try to trace a little more of the letter! ✏️'));
                    setTimeout(() => setTraceFeedback(null), 3000);
                    return;
                  }
                  setUserAnswer('done');
                  handleSubmitAnswer('done');
                }}
              />
              {traceFeedback && <p className="mt-3 rounded-full bg-amber-50 border-2 border-amber-200 px-5 py-2 text-sm font-bold text-amber-700">{traceFeedback}</p>}
            </div>
          )}

          {isCheckingAnswer && <div className="mt-4"><Mascot professor={professor}>{t('thinking_msg')}</Mascot></div>}
        </motion.div>
      </LearnShell>

      {showDrawingTool && (
        <div className="fixed inset-0 z-[700] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 font-learn">
          <div className="bg-white rounded-3xl shadow-2xl p-3 sm:p-5 relative w-full max-w-4xl max-h-[92vh] flex flex-col items-center">
            <button type="button" onClick={() => setShowDrawingTool(false)} aria-label="Close" className="absolute -top-3 -right-3 w-11 h-11 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg z-10"><WpTimesCircle size={22} /></button>
            <h3 className="font-black text-2xl text-slate-800 flex items-center gap-2 mb-3"><WpPaintBrush className={theme.text} /> {say('Write your answer')}</h3>
            <div className="w-full overflow-y-auto rounded-2xl">
              <DrawingCanvas onFinish={handleDrawingFinish} />
            </div>
            <p className="text-xs font-bold text-slate-400 mt-3 uppercase tracking-widest">{t('writing_instruction')}</p>
          </div>
        </div>
      )}
    </>
  );
}
