"use client";
// The lesson player. Every subject and grade follows the same path:
//   Start → Listen & learn (one idea per card) → Play (if the lesson has an
//   interactive visual) → Quick check → Results (shown by the caller).
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaSmileWink, FaBrain, FaStar, FaVolumeUp, FaVolumeMute, FaSpinner, FaArrowLeft, FaArrowRight, FaPlay, FaLock, FaLanguage, FaTimes, FaHeadphones, FaGamepad, FaCheckDouble } from 'react-icons/fa';
import { useLanguage } from '@/app/providers/LanguageProvider';
import AudioPlayer from './AudioPlayer';
import { getConceptEmoji } from '@/app/utils/conceptEmoji';
import { trackEvent } from '@/app/utils/trackEvent';
import { getConceptVisual } from '@/app/utils/conceptVisuals';
import { splitSentences, quickChecksFor, cleanLabel, isCode } from '@/app/utils/lessonText';
import { unlockAudio } from '@/app/utils/narrator';
import { LearnShell, PlayButton, ChoiceTile, Chip, Mascot, Feedback, getProfessor } from '../learn/ui';
import { getSubjectTheme } from '../learn/theme';
import { aiHeaders } from '../../utils/apiClient';

const SWIPE_THRESHOLD = 80;
const AUTOREAD_KEY = 'kp_autoread';
const LISTEN_BUTTON = 'absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50';

const playSound = (name) => { new Audio(`/sounds/${name}.mp3`).play().catch(() => {}); };

export default function InteractiveLesson({ taskData, childUser, onComplete, onClose }) {
    const { t } = useLanguage();
    const [pos, setPos] = useState(-1); // -1 is the start screen
    const [stars, setStars] = useState(0);
    const [autoRead, setAutoRead] = useState(true);
    const [wordRange, setWordRange] = useState(null);
    const [tried, setTried] = useState([]);
    const [solved, setSolved] = useState(false);
    const [showTutor, setShowTutor] = useState(false);
    const [aiResponse, setAiResponse] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const [showEnglish, setShowEnglish] = useState(false);
    const [translated, setTranslated] = useState(null);
    const [translating, setTranslating] = useState(false);
    const [translateError, setTranslateError] = useState(false);
    const finished = useRef(false);
    const seen = useRef(new Set());

    // Task ids carry the subject as a prefix ("tamil-1-level-3-lesson"); the
    // task objects themselves have no subjectId.
    const theme = getSubjectTheme(taskData?.subjectId, taskData?.taskId);
    const isTamil = /tamil/i.test(`${taskData?.subjectId || ''} ${taskData?.taskId || ''}`);
    const childId = childUser?.uid || childUser?.id;
    const gradeNum = parseInt(String(childUser?.gradeId || taskData?.gradeId || '').replace(/\D/g, ''), 10);
    const isYoung = gradeNum <= 3;
    const professor = getProfessor(childUser, t);
    const conceptVisual = getConceptVisual(taskData?.taskId);
    const title = cleanLabel(taskData?.taskName) || 'Lesson';

    const content = showEnglish && translated ? translated : taskData?.content || '';
    const sentences = useMemo(() => splitSentences(content), [content]);
    // Preschoolers can't read gap sentences yet, so they stop after the cards.
    const checks = useMemo(() => (gradeNum === 0 ? [] : quickChecksFor(taskData, sentences)), [taskData, sentences, gradeNum]);
    const plan = useMemo(() => [
        ...sentences.map((sentence, i) => ({ kind: 'card', sentence, i })),
        ...(conceptVisual ? [{ kind: 'visual' }] : []),
        ...checks.map(check => ({ kind: 'check', check })),
    ], [sentences, conceptVisual, checks]);

    const step = plan[Math.min(pos, plan.length - 1)];
    const lang = isTamil && !showEnglish ? 'ta-IN' : 'en-GB';

    useEffect(() => {
        setAutoRead(localStorage.getItem(AUTOREAD_KEY) !== 'off');
    }, []);

    useEffect(() => {
        setPos(-1);
        setStars(0);
        setShowEnglish(false);
        setTranslated(null);
        setTranslateError(false);
        finished.current = false;
        seen.current = new Set();
    }, [taskData?.taskId]);

    useEffect(() => {
        setTried([]);
        setSolved(false);
        setWordRange(null);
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

    const toggleAutoRead = () => {
        const on = !autoRead;
        setAutoRead(on);
        localStorage.setItem(AUTOREAD_KEY, on ? 'on' : 'off');
    };

    const toggleLanguage = async () => {
        if (showEnglish || translated) return setShowEnglish(v => !v);
        setTranslating(true);
        setTranslateError(false);
        try {
            const res = await fetch('/api/translate', {
                method: 'POST',
                headers: await aiHeaders(),
                body: JSON.stringify({ text: taskData?.content || '', targetLanguage: 'en' }),
            });
            const data = await res.json();
            if (!data.translatedText) throw new Error('no translation');
            setTranslated(data.translatedText);
            setShowEnglish(true);
            trackEvent(childId, 'lesson_translated', { taskId: taskData?.taskId, subjectId: taskData?.subjectId, toLanguage: 'en' });
        } catch {
            setTranslateError(true);
        }
        setTranslating(false);
    };

    const askTutor = async (actionType) => {
        setAiLoading(true);
        setAiResponse('');
        trackEvent(childId, 'ai_tutor_used', { taskId: taskData?.taskId, actionType });
        try {
            const res = await fetch('/api/tutor', {
                method: 'POST',
                headers: await aiHeaders(),
                body: JSON.stringify({ content: taskData.content, actionType, gradeId: childUser?.gradeId || 'elementary school', aiContext: taskData.aiContext }),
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
            setSolved(true);
            if (tried.length === 0) setStars(s => s + 1);
            playSound('correct');
        } else {
            setTried(list => [...list, option]);
            playSound('incorrect');
        }
    };

    // Highlights the word being narrated.
    const readAlong = (text) => {
        if (!wordRange || wordRange.charIndex >= text.length) return text;
        const { charIndex, charLength } = wordRange;
        const space = text.indexOf(' ', charIndex);
        const end = charLength > 0 ? charIndex + charLength : space === -1 ? text.length : space;
        return (
            <>
                {text.slice(0, charIndex)}
                <span className="rounded-md bg-amber-200 -mx-0.5 px-0.5">{text.slice(charIndex, end)}</span>
                {text.slice(end)}
            </>
        );
    };

    const shell = {
        theme,
        onClose,
        embedded: !childUser,
        step: pos < 0 ? 0 : pos + (solved ? 1 : 0),
        total: plan.length,
        chips: (
            <>
                <button type="button" onClick={toggleAutoRead} aria-pressed={autoRead} aria-label={autoRead ? 'Turn auto-read off' : 'Turn auto-read on'} className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400">
                    {autoRead ? <FaVolumeUp size={20} /> : <FaVolumeMute size={20} />}
                </button>
                <Chip aria-label="Stars collected"><FaStar className="text-amber-400" /> {stars}</Chip>
            </>
        ),
    };

    if (pos < 0) {
        const journey = [
            { icon: FaHeadphones, label: 'Listen & learn' },
            ...(conceptVisual ? [{ icon: FaGamepad, label: 'Play' }] : []),
            ...(checks.length ? [{ icon: FaCheckDouble, label: 'Quick check' }] : []),
        ];
        return (
            <LearnShell {...shell} footer={
                <PlayButton tone={theme.solid} className="w-full" onClick={() => { if (!plan.length) return finish(); unlockAudio(); setPos(0); }}>
                    {/* A video-only lesson has no cards, so this button completes it. */}
                    <FaPlay /> {plan.length ? 'Start lesson' : 'I have finished'}
                </PlayButton>
            }>
                <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-[2rem] bg-gradient-to-br ${theme.hero} text-white text-center px-6 py-10 shadow-xl`}>
                    <theme.icon className="mx-auto text-5xl mb-3 opacity-90" />
                    <p className="font-black uppercase tracking-widest text-sm text-white/80">{theme.label} · Lesson</p>
                    <h1 className="text-3xl sm:text-4xl font-black mt-1 leading-tight">{title}</h1>
                </motion.div>
                <ol className="grid gap-3 mt-4" style={{ gridTemplateColumns: `repeat(${journey.length}, minmax(0, 1fr))` }}>
                    {journey.map((j, i) => (
                        <li key={j.label} className="rounded-2xl bg-white border-2 border-slate-200 border-b-[5px] p-3 text-center">
                            <j.icon className={`mx-auto mb-1 text-2xl ${theme.text}`} />
                            <p className="text-sm font-black text-slate-700 leading-tight">{i + 1}. {j.label}</p>
                        </li>
                    ))}
                </ol>
                {taskData.videoUrl && <iframe src={taskData.videoUrl} title="Lesson video" className="mt-4 w-full aspect-video rounded-2xl" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
                <div className="mt-5"><Mascot professor={professor}>Hi! I&apos;m {professor.name}. Let&apos;s learn together!</Mascot></div>
            </LearnShell>
        );
    }

    if (step?.kind === 'visual') {
        return (
            <LearnShell {...shell} footer={<PlayButton tone="plain" onClick={back}><FaArrowLeft /> Back</PlayButton>}>
                <p className={`font-black uppercase tracking-widest text-xs mb-3 text-center ${theme.text}`}>Play and explore</p>
                <div className="rounded-[2rem] bg-white border-2 border-slate-200 border-b-[6px] overflow-hidden">
                    <conceptVisual.Component {...conceptVisual.props} onComplete={next} />
                </div>
            </LearnShell>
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
                    <Feedback type="correct" title={t('correctText')} message={tried.length ? 'You got there!' : 'First try — brilliant!'}>
                        <PlayButton onClick={next}>{last ? t('finish') : t('next')}</PlayButton>
                    </Feedback>
                ) : (
                    <div className="flex justify-between">
                        <PlayButton tone="plain" onClick={back}><FaArrowLeft /> Back</PlayButton>
                        <PlayButton tone="plain" onClick={next}>{t('skip')}</PlayButton>
                    </div>
                )}
            >
                <motion.div key={pos} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
                    <p className={`font-black uppercase tracking-widest text-xs mb-3 ${theme.text}`}>Quick check · fill the gap</p>
                    <div className="flex items-start gap-3 mb-5">
                        <AudioPlayer
                            text={solved ? check.sentence : check.prompt.replace('_____', lang === 'ta-IN' ? '…' : 'blank')}
                            lang={lang}
                            customClassName={`shrink-0 w-14 h-14 rounded-2xl ${theme.solid} text-white flex items-center justify-center border-b-[5px] border-black/25`}
                        />
                        <h2 className="flex-1 min-w-0 text-xl sm:text-3xl font-black text-slate-800 leading-snug break-words">
                            {solved ? check.sentence : check.prompt}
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
                                after={<AudioPlayer text={option} lang={lang} customClassName={LISTEN_BUTTON} icon={<FaVolumeUp />} />}
                            >
                                {option}
                            </ChoiceTile>
                        ))}
                    </div>
                    {tried.length > 0 && !solved && <p role="status" className="mt-4 text-center font-black text-rose-600">Not that one — try again!</p>}
                </motion.div>
            </LearnShell>
        );
    }

    if (!step) return null;

    const last = pos >= plan.length - 1;
    const tutorAllowed = !!childUser?.isAiTutorPackActive;

    return (
        <>
            <LearnShell
                {...shell}
                footer={
                    <div className="flex gap-3">
                        <PlayButton tone="plain" onClick={back} aria-label="Back"><FaArrowLeft /> <span className="hidden sm:inline">Back</span></PlayButton>
                        <PlayButton tone={last ? 'success' : theme.solid} onClick={next} className="flex-1">
                            {last ? t('finish') : t('next')} <FaArrowRight />
                        </PlayButton>
                    </div>
                }
            >
                <div className="flex items-center justify-between gap-2 mb-3">
                    <p className={`font-black uppercase tracking-widest text-xs ${theme.text}`}>{title} · {step.i + 1} / {sentences.length}</p>
                    {isTamil && (
                        <button type="button" onClick={toggleLanguage} disabled={translating} className="shrink-0 inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-white border-2 border-orange-200 text-orange-700 font-black text-sm disabled:opacity-60">
                            {translating ? <FaSpinner className="animate-spin" /> : <FaLanguage />}
                            {translating ? 'Translating…' : showEnglish ? 'தமிழ்' : 'English'}
                        </button>
                    )}
                </div>
                {translateError && <p role="alert" className="text-sm font-bold text-rose-600 mb-2">Couldn&apos;t translate right now — try again in a moment.</p>}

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
                        <div className={`bg-gradient-to-br ${theme.hero} py-6 sm:py-8 flex justify-center`}>
                            <motion.span aria-hidden="true" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }} className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-xl flex items-center justify-center text-6xl sm:text-7xl">
                                {getConceptEmoji(step.sentence, taskData?.taskId)}
                            </motion.span>
                        </div>
                        <div className="p-5 sm:p-8 text-center">
                            <p className={isCode(step.sentence)
                                ? 'whitespace-pre-wrap break-words rounded-2xl bg-slate-800 p-4 text-left font-mono text-sm sm:text-base font-semibold leading-relaxed text-slate-50'
                                : `font-black text-slate-800 leading-snug break-words whitespace-pre-line ${isYoung ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-3xl'}`}>
                                {readAlong(step.sentence)}
                            </p>
                            <div className="mt-5 flex justify-center">
                                <AudioPlayer
                                    text={step.sentence}
                                    lang={lang}
                                    label="Listen"
                                    autoPlay={autoRead}
                                    onPlay={() => trackEvent(childId, 'audio_listen_used', { taskId: taskData?.taskId, cardIndex: step.i + 1 })}
                                    onWordBoundary={(charIndex, charLength) => setWordRange(charIndex < 0 ? null : { charIndex, charLength })}
                                    customClassName={`inline-flex items-center gap-2 min-h-12 px-6 rounded-full ${theme.soft} ${theme.text} border-2 ${theme.border} border-b-[5px] font-black text-lg active:translate-y-[3px] active:border-b-2`}
                                />
                            </div>
                        </div>
                    </motion.article>
                </AnimatePresence>

                <div className="mt-4 flex items-center justify-between gap-3">
                    <Mascot professor={professor} size="w-12 h-12" />
                    {childUser && (tutorAllowed ? (
                        <button type="button" onClick={() => setShowTutor(true)} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-violet-600 text-white font-black text-sm border-b-4 border-violet-800 active:translate-y-0.5 active:border-b-2">
                            <FaRobot /> Ask the tutor
                        </button>
                    ) : (
                        <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-400"><FaLock /> AI Teacher: Off</span>
                    ))}
                </div>
            </LearnShell>

            {showTutor && (
                <div className="fixed inset-0 z-[700] bg-slate-900/50 flex items-end sm:items-center justify-center font-learn" onClick={() => setShowTutor(false)}>
                    <motion.div role="dialog" aria-modal="true" aria-label="AI tutor" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-black text-slate-800 flex items-center gap-2"><FaRobot className="text-violet-600" /> AI Tutor</h3>
                            <button type="button" onClick={() => setShowTutor(false)} aria-label="Close tutor" className="w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100"><FaTimes /></button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {[['simplify', FaSmileWink, 'Explain simpler'], ['example', FaStar, 'Give example'], ['practice', FaBrain, 'Challenge me']].map(([type, Icon, label]) => (
                                <button key={type} type="button" onClick={() => askTutor(type)} disabled={aiLoading} className="rounded-2xl border-2 border-violet-200 border-b-[5px] bg-violet-50 text-violet-800 font-black text-sm p-3 flex flex-col items-center gap-2 disabled:opacity-50">
                                    <Icon className="text-2xl" /> {label}
                                </button>
                            ))}
                        </div>
                        {aiLoading && <p role="status" className="mt-4 text-center font-bold text-violet-700"><FaSpinner className="inline animate-spin mr-2" />Thinking…</p>}
                        {aiResponse && (
                            <div className="mt-4 rounded-2xl bg-violet-50 border border-violet-200 p-4">
                                <p className="font-bold text-slate-700 leading-relaxed break-words">{aiResponse}</p>
                                <div className="mt-3 flex justify-end">
                                    <AudioPlayer text={aiResponse} label="Listen" customClassName="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-white border border-violet-200 text-violet-700 font-black text-sm" icon={<FaVolumeUp />} />
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </>
    );
}
