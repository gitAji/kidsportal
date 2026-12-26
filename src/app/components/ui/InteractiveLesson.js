"use client";
// The lesson player. Every subject and grade follows the same path:
//   Start → Listen & learn (one idea per card) → Play (if the lesson has an
//   interactive visual) → Your turn (hands-on maths, Grades 1–3) → Quick check
//   → Results (shown by the caller).
// Coding in Grades 6–10 reads as one page of notes instead of cards, then
// opens the code editor (Code it) before the quick check.
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WpRobot, WpSmileWink, WpBrain, WpStar, WpVolumeUp, WpSpinner, WpArrowLeft, WpArrowRight, WpPlay, WpLock, WpTimes, WpHeadphones, WpGamepad, WpCheckDouble, WpHandPointer, WpCode } from '@/app/components/ui/glyphs';
import { useSubjectWords } from '@/app/utils/subjectWords';
import AudioPlayer from './AudioPlayer';
import { lessonPicture } from '@/app/utils/lessonPicture';
import { trackEvent } from '@/app/utils/trackEvent';
import { getConceptVisual } from '@/app/utils/conceptVisuals';
import { splitSentences, quickChecksFor, cleanLabel, isCode } from '@/app/utils/lessonText';
import { unlockAudio } from '@/app/utils/narrator';
import { LearnShell, PlayButton, ChoiceTile, Chip, Mascot, Feedback, getProfessor } from '../learn/ui';
import { getSubjectTheme } from '../learn/theme';
import { aiHeaders } from '../../utils/apiClient';
import ReadAlong from './ReadAlong';
import AutoReadToggle from './AutoReadToggle';
import { useAutoRead } from '@/app/utils/autoRead';
import { useEnglishChoice, useTranslation } from '@/app/utils/tamilInEnglish';
import TamilEnglishToggle from '@/app/components/learn/TamilEnglishToggle';
import { playSfx } from '@/app/utils/sfx';
import HandsOnStep from '../learn/HandsOn';
import { handsOnFor } from '@/lib/handsOn';
import { practiceFor } from '@/lib/codePractice';
import CodeStudio from '../codeStudio/CodeStudio';
import LessonNotes from '../codeStudio/LessonNotes';

const SWIPE_THRESHOLD = 80;
const LISTEN_BUTTON = 'absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50';

// `speech`, `chosen` and `originalContent` are set when the lesson is shown in the
// parent's chosen language.
export default function InteractiveLesson({ taskData, childUser, onComplete, onClose, speech, chosen, notice, originalContent }) {
    const [pos, setPos] = useState(-1); // -1 is the start screen
    const [stars, setStars] = useState(0);
    const [run, setRun] = useState(0); // right answers in a row
    const read = useAutoRead(childUser);
    const [tried, setTried] = useState([]);
    const [solved, setSolved] = useState(false);
    const [showTutor, setShowTutor] = useState(false);
    const [aiResponse, setAiResponse] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const finished = useRef(false);
    const seen = useRef(new Set());

    // Task ids carry the subject as a prefix ("tamil-1-level-3-lesson"); the
    // task objects themselves have no subjectId.
    const theme = getSubjectTheme(taskData?.subjectId, taskData?.taskId);
    const isTamil = /tamil/i.test(`${taskData?.subjectId || ''} ${taskData?.taskId || ''}`);
    const childId = childUser?.uid || childUser?.id;
    const gradeNum = parseInt(String(childUser?.gradeId || taskData?.gradeId || '').replace(/\D/g, ''), 10);
    const isYoung = gradeNum <= 3;
    const [wantsEnglish, setWantsEnglish] = useEnglishChoice(childId);
    const { t, say } = useSubjectWords(isTamil, wantsEnglish, chosen?.words, /^english/i.test(String(taskData?.subjectId)));
    const professor = getProfessor(childUser, t);
    const conceptVisual = getConceptVisual(taskData?.taskId);

    // A lesson that carries its own English shows it as written; others are translated.
    const ownEnglish = taskData?.en?.content;
    const translation = useTranslation(isTamil && wantsEnglish && !ownEnglish && taskData?.content ? { text: taskData.content } : null);
    const englishText = isTamil && wantsEnglish ? ownEnglish || translation.data?.translatedText : '';
    const showEnglish = !!englishText;
    const content = englishText || taskData?.content || '';
    const title = cleanLabel((showEnglish && taskData?.en?.taskName) || taskData?.taskName) || 'Lesson';
    const sentences = useMemo(() => splitSentences(content), [content]);
    const handsOn = useMemo(() => handsOnFor(taskData?.taskId) || [], [taskData?.taskId]);
    // Older coding lessons read as notes and then move to the code editor.
    const practice = practiceFor(taskData?.taskId);
    const [coded, setCoded] = useState(false);
    // Preschoolers can't read gap sentences yet, so they stop after the cards.
    const checks = useMemo(() => (gradeNum === 0 ? [] : quickChecksFor(taskData, sentences)), [taskData, sentences, gradeNum]);
    const plan = useMemo(() => [
        ...(practice ? [{ kind: 'notes' }] : sentences.map((sentence, i) => ({ kind: 'card', sentence, i }))),
        ...(conceptVisual ? [{ kind: 'visual' }] : []),
        ...handsOn.map((task, i) => ({ kind: 'hands', task, i })),
        ...(practice ? [{ kind: 'code' }] : []),
        ...checks.map(check => ({ kind: 'check', check })),
    ], [practice, sentences, conceptVisual, handsOn, checks]);

    const step = plan[Math.min(pos, plan.length - 1)];
    const lang = isTamil && !showEnglish ? 'ta-IN' : speech || 'en-GB';

    useEffect(() => {
        setPos(-1);
        setStars(0);
        finished.current = false;
        seen.current = new Set();
        setCoded(false);
    }, [taskData?.taskId]);

    useEffect(() => {
        setTried([]);
        setSolved(false);
        setShowTutor(false);
        setAiResponse('');
    }, [pos]);

    useEffect(() => {
        if (pos < 0 || step?.kind !== 'card' || seen.current.has(step.i)) return;
        seen.current.add(step.i);
        setStars(s => s + 1);
        trackEvent(childId, 'lesson_card_viewed', {
            taskId: taskData?.taskId, subjectId: taskData?.subjectId,
            cardIndex: step.i + 1, totalCards: sentences.length, mode: 'sentence',
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps -- once per card
    }, [pos]);

    const finish = () => {
        if (finished.current) return;
        finished.current = true;
        trackEvent(childId, 'lesson_completed', { taskId: taskData?.taskId, subjectId: taskData?.subjectId, totalCards: sentences.length });
        onComplete();
    };
    const next = () => (pos >= plan.length - 1 ? finish() : setPos(p => p + 1));
    const back = () => setPos(p => Math.max(-1, p - 1));

    const chooseEnglish = (on) => {
        setWantsEnglish(on);
        if (on) trackEvent(childId, 'lesson_translated', { taskId: taskData?.taskId, subjectId: taskData?.subjectId, toLanguage: 'en' });
    };

    const askTutor = async (actionType) => {
        setAiLoading(true);
        setAiResponse('');
        trackEvent(childId, 'ai_tutor_used', { taskId: taskData?.taskId, actionType });
        try {
            const res = await fetch('/api/tutor', {
                method: 'POST',
                headers: await aiHeaders(),
                body: JSON.stringify({ language: chosen?.language?.code, content: taskData.content, actionType, gradeId: childUser?.gradeId || 'elementary school', aiContext: taskData.aiContext }),
            });
            const data = await res.json();
            setAiResponse(data.response || 'Oops! The AI tutor is taking a nap. Try again later!');
        } catch {
            setAiResponse('Uh oh! The robot lost connection. Try again!');
        }
        setAiLoading(false);
    };

    const choose = (option) => {
        if (solved) return;
        if (option === step.check.answer) {
            setRun(n => n + 1);
            setSolved(true);
            if (tried.length === 0) setStars(s => s + 1);
            playSfx('correct');
        } else {
            setRun(0);
            setTried(list => [...list, option]);
            playSfx('incorrect');
        }
    };

    const shell = {
        theme,
        onClose,
        embedded: !childUser,
        step: pos < 0 ? 0 : pos + (solved ? 1 : 0),
        total: plan.length,
        chips: (
            <>
                <AutoReadToggle {...read} />
                <Chip aria-label="Stars collected"><WpStar className="text-amber-400" /> {stars}</Chip>
            </>
        ),
    };

    if (pos < 0) {
        const journey = [
            { icon: WpHeadphones, label: say(practice ? 'Read the notes' : 'Listen & learn') },
            ...(conceptVisual ? [{ icon: WpGamepad, label: say('Play') }] : []),
            ...(handsOn.length ? [{ icon: WpHandPointer, label: say('Your turn') }] : []),
            ...(practice ? [{ icon: WpCode, label: say('Code it') }] : []),
            ...(checks.length ? [{ icon: WpCheckDouble, label: say('Quick check') }] : []),
        ];
        return (
            <LearnShell {...shell} footer={
                <PlayButton data-guide="lesson-start" tone={theme.solid} className="w-full" onClick={() => { if (!plan.length) return finish(); unlockAudio(); setPos(0); }}>
                    {/* A video-only lesson has no cards, so this button completes it. */}
                    <WpPlay /> {say(plan.length ? 'Start lesson' : 'I have finished')}
                </PlayButton>
            }>
                <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-[2rem] bg-gradient-to-br ${theme.hero} text-white text-center px-6 py-10 shadow-xl`}>
                    <theme.icon className="mx-auto text-7xl mb-3" />
                    <p className="font-black uppercase tracking-widest text-sm text-white/80">{theme.label} · {say('Lesson')}</p>
                    <h1 className="text-3xl sm:text-4xl font-black mt-1 leading-tight">{title}</h1>
                </motion.div>
                <ol className={`grid gap-3 mt-4 ${journey.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : journey.length === 3 ? 'grid-cols-3' : journey.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {journey.map((j, i) => (
                        <li key={j.label} className="rounded-2xl bg-white border-2 border-slate-200 border-b-[5px] p-3 text-center">
                            <j.icon className={`mx-auto mb-1 text-2xl ${theme.text}`} />
                            <p className="text-sm font-black text-slate-700 leading-tight">{i + 1}. {j.label}</p>
                        </li>
                    ))}
                </ol>
                {taskData.videoUrl && <iframe src={taskData.videoUrl} title="Lesson video" className="mt-4 w-full aspect-video rounded-2xl" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
                <div className="mt-5"><Mascot professor={professor}>{say("Hi! I'm {name}. Let's learn together!", { name: professor.name })}</Mascot></div>
            </LearnShell>
        );
    }

    if (step?.kind === 'notes' || step?.kind === 'code') {
        const writing = step.kind === 'code';
        const last = pos === plan.length - 1;
        return (
            <LearnShell {...shell} footer={
                <div className="flex justify-between gap-2">
                    <PlayButton tone="plain" onClick={back}><WpArrowLeft /> {say('Back')}</PlayButton>
                    <PlayButton tone={writing && !coded ? 'plain' : theme.solid} onClick={next} className="flex-1">
                        {writing ? (coded ? (last ? t('finish') : t('next')) : t('skip')) : say('Now code it')} <WpArrowRight />
                    </PlayButton>
                </div>
            }>
                <p className={`font-black uppercase tracking-widest text-xs mb-3 ${theme.text}`}>{title} · {say(writing ? 'Code it' : 'Notes')}</p>
                {/* Both stay on the page, so going back to the notes keeps the code. */}
                <div hidden={writing}>{notice}<LessonNotes content={content} lang={lang} say={say} /></div>
                <div hidden={!writing}><CodeStudio practice={practice} onSolved={() => { if (!coded) setStars(s => s + 1); setCoded(true); }} /></div>
            </LearnShell>
        );
    }

    if (step?.kind === 'visual') {
        return (
            <LearnShell {...shell} footer={
                <div className="flex justify-between">
                    <PlayButton tone="plain" onClick={back}><WpArrowLeft /> {say('Back')}</PlayButton>
                    <PlayButton tone="plain" onClick={next}>{t('skip')}</PlayButton>
                </div>
            }>
                {!conceptVisual.compact && <p className={`font-black uppercase tracking-widest text-xs mb-3 text-center ${theme.text}`}>{say('Play and explore')}</p>}
                <div className="rounded-[2rem] bg-white border-2 border-slate-200 border-b-[6px] overflow-hidden">
                    <conceptVisual.Component {...conceptVisual.props} english={isTamil && wantsEnglish} onComplete={next} />
                </div>
            </LearnShell>
        );
    }

    if (step?.kind === 'hands') {
        return (
            <HandsOnStep
                key={`${taskData?.taskId}-${step.i}`}
                shell={shell}
                theme={theme}
                task={step.task}
                index={step.i}
                count={handsOn.length}
                run={run}
                read={read}
                words={{ t, say }}
                onRight={(firstTry) => { setRun(n => n + 1); if (firstTry) setStars(s => s + 1); }}
                onWrong={() => setRun(0)}
                onNext={next}
                onBack={back}
            />
        );
    }

    if (step?.kind === 'check') {
        const { check } = step;
        const last = pos >= plan.length - 1;
        return (
            <LearnShell
                {...shell}
                footerTone={solved ? 'bg-emerald-50' : 'bg-white'}
                footer={solved ? (
                    <Feedback type="correct" run={run} title={t('correctText')} message={say(tried.length ? 'You got there!' : 'First try — brilliant!')} inARow={t('in_a_row')}>
                        <PlayButton data-guide={`check-${pos}`} onClick={next}>{last ? t('finish') : t('next')}</PlayButton>
                    </Feedback>
                ) : (
                    <div className="flex justify-between">
                        <PlayButton tone="plain" onClick={back}><WpArrowLeft /> {say('Back')}</PlayButton>
                        <PlayButton tone="plain" onClick={() => { setRun(0); next(); }}>{t('skip')}</PlayButton>
                    </div>
                )}
            >
                <motion.div key={pos} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
                    <p className={`font-black uppercase tracking-widest text-xs mb-3 ${theme.text}`}>{say('Quick check · fill the gap')}</p>
                    <div className="flex items-start gap-3 mb-5">
                        <AudioPlayer
                            text={solved ? check.sentence : check.prompt.replace('_____', lang === 'ta-IN' ? '…' : 'blank')}
                            lang={lang}
                            customClassName={`shrink-0 w-14 h-14 rounded-2xl ${theme.solid} text-white flex items-center justify-center border-b-[5px] border-black/25`}
                        />
                        <h2 className={`flex-1 min-w-0 font-black text-slate-800 leading-snug break-words ${check.prompt.length > 120 ? 'text-base sm:text-2xl' : 'text-xl sm:text-3xl'}`}>
                            <ReadAlong text={solved ? check.sentence : check.prompt} as={solved ? undefined : check.prompt.replace('_____', lang === 'ta-IN' ? '…' : 'blank')} />
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {check.options.map((option, i) => (
                            <ChoiceTile
                                key={option}
                                index={i}
                                state={solved && option === check.answer ? 'correct' : tried.includes(option) ? 'wrong' : solved ? 'dimmed' : 'idle'}
                                disabled={solved || tried.includes(option)}
                                onClick={() => choose(option)}
                                after={<AudioPlayer text={option} lang={lang} customClassName={LISTEN_BUTTON} icon={<WpVolumeUp />} />}
                            >
                                <ReadAlong text={option} />
                            </ChoiceTile>
                        ))}
                    </div>
                    {tried.length > 0 && !solved && <p role="status" className="mt-4 text-center font-black text-rose-600">{say('Not that one — try again!')}</p>}
                </motion.div>
            </LearnShell>
        );
    }

    if (!step) return null;

    const last = pos >= plan.length - 1;
    const tutorAllowed = !!childUser?.isAiTutorPackActive;
    // Pictures are chosen by English words, so look them up in the original.
    const originals = originalContent && originalContent !== content ? splitSentences(originalContent) : null;
    const picture = originals
        ? (originals.length === sentences.length ? lessonPicture(originals[step.i], originalContent) : null)
        : lessonPicture(step.sentence, content);

    return (
        <>
            <LearnShell
                {...shell}
                footer={
                    <div className="flex gap-3">
                        <PlayButton tone="plain" onClick={back} aria-label="Back"><WpArrowLeft /> <span className="hidden sm:inline">{say('Back')}</span></PlayButton>
                        <PlayButton data-guide={`card-${pos}`} data-guide-delay="2500" tone={last ? 'success' : theme.solid} onClick={next} className="flex-1">
                            {last ? t('finish') : t('next')} <WpArrowRight />
                        </PlayButton>
                    </div>
                }
            >
                <div className="flex items-center justify-between gap-2 mb-3">
                    <p className={`font-black uppercase tracking-widest text-xs ${theme.text}`}>{title} · {step.i + 1} / {sentences.length}</p>
                    {isTamil && <TamilEnglishToggle english={wantsEnglish} onChange={chooseEnglish} translation={translation} />}
                </div>
                {translation.failed && <p role="alert" className="text-sm font-bold text-rose-600 mb-2">Couldn&apos;t translate right now — try again in a moment.</p>}
                {notice}

                <AnimatePresence mode="wait">
                    <motion.article
                        key={`${pos}-${showEnglish}`}
                        initial={{ opacity: 0, x: 40, rotate: 1 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        exit={{ opacity: 0, x: -40, rotate: -1 }}
                        transition={{ duration: 0.22 }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        onDragEnd={(_, info) => {
                            if (info.offset.x <= -SWIPE_THRESHOLD && !last) next();
                            else if (info.offset.x >= SWIPE_THRESHOLD) back();
                        }}
                        className="touch-pan-y rounded-[2rem] bg-white border-2 border-slate-200 border-b-[6px] overflow-hidden"
                    >
                        {/* Listen sits with the picture, so it is never below the fold on a small phone. */}
                        <div className={`bg-gradient-to-br ${theme.hero} py-3 ${picture ? 'sm:py-8' : 'sm:py-4'} px-3 flex sm:flex-col items-center justify-center gap-4`}>
                            {picture && (
                                <motion.span aria-hidden="true" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }} className="w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-white shadow-xl flex items-center justify-center">
                                    {/* eslint-disable-next-line @next/next/no-img-element -- small local SVG, nothing to optimise */}
                                    <img src={`/images/lesson/${picture}.svg`} alt="" className="w-14 h-14 sm:w-24 sm:h-24" />
                                </motion.span>
                            )}
                            <AudioPlayer
                                text={step.sentence}
                                lang={lang}
                                label={say('Listen')}
                                loadingLabel={say('Loading…')}
                                stopLabel={say('Stop')}
                                autoPlay={read.auto}
                                onPlay={() => trackEvent(childId, 'audio_listen_used', { taskId: taskData?.taskId, cardIndex: step.i + 1 })}
                                customClassName={`inline-flex items-center gap-2 min-h-12 px-6 rounded-full bg-white ${theme.text} border-2 ${theme.border} border-b-[5px] font-black text-lg active:translate-y-[3px] active:border-b-2`}
                            />
                        </div>
                        <div className="p-4 sm:p-8 text-center">
                            <p className={isCode(step.sentence)
                                ? 'whitespace-pre-wrap break-words rounded-2xl bg-slate-800 p-4 text-left font-mono text-sm sm:text-base font-semibold leading-relaxed text-slate-50'
                                : `font-black text-slate-800 leading-snug break-words whitespace-pre-line ${step.sentence.length > 140 ? 'text-lg sm:text-2xl' : isYoung && step.sentence.length <= 80 ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-3xl'}`}>
                                <ReadAlong text={step.sentence} />
                            </p>
                        </div>
                    </motion.article>
                </AnimatePresence>

                <div className="mt-4 flex items-center justify-between gap-3">
                    <Mascot professor={professor} size="w-12 h-12" />
                    {childUser && (tutorAllowed ? (
                        <button type="button" onClick={() => setShowTutor(true)} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-violet-600 text-white font-black text-sm border-b-4 border-violet-800 active:translate-y-0.5 active:border-b-2">
                            <WpRobot /> {say('Ask the tutor')}
                        </button>
                    ) : (
                        <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-400"><WpLock /> {say('AI Teacher: Off')}</span>
                    ))}
                </div>
            </LearnShell>

            {showTutor && (
                <div className="fixed inset-0 z-[700] bg-slate-900/50 flex items-end sm:items-center justify-center font-learn" onClick={() => setShowTutor(false)}>
                    <motion.div role="dialog" aria-modal="true" aria-label="AI tutor" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-black text-slate-800 flex items-center gap-2"><WpRobot className="text-violet-600" /> AI Tutor</h3>
                            <button type="button" onClick={() => setShowTutor(false)} aria-label="Close tutor" className="w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100"><WpTimes /></button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {[['simplify', WpSmileWink, 'Explain simpler'], ['example', WpStar, 'Give example'], ['practice', WpBrain, 'Challenge me']].map(([type, Icon, label]) => (
                                <button key={type} type="button" onClick={() => askTutor(type)} disabled={aiLoading} className="rounded-2xl border-2 border-violet-200 border-b-[5px] bg-violet-50 text-violet-800 font-black text-sm p-3 flex flex-col items-center gap-2 disabled:opacity-50">
                                    <Icon className="text-2xl" /> {label}
                                </button>
                            ))}
                        </div>
                        {aiLoading && <p role="status" className="mt-4 text-center font-bold text-violet-700"><WpSpinner className="inline animate-spin mr-2" />Thinking…</p>}
                        {aiResponse && (
                            <div className="mt-4 rounded-2xl bg-violet-50 border border-violet-200 p-4">
                                <p className="font-bold text-slate-700 leading-relaxed break-words"><ReadAlong text={aiResponse} /></p>
                                <div className="mt-3 flex justify-end">
                                    <AudioPlayer text={aiResponse} label="Listen" customClassName="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-white border border-violet-200 text-violet-700 font-black text-sm" icon={<WpVolumeUp />} />
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </>
    );
}
