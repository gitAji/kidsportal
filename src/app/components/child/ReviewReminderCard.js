"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaArrowLeft, FaArrowRight, FaCheckCircle, FaRedo, FaVolumeUp } from 'react-icons/fa';
import { BrainArt } from '@/app/components/ui/icons';
import AudioPlayer from '../ui/AudioPlayer';
import { PlayButton } from '../learn/ui';
import { getSubjectTheme } from '../learn/theme';
import { getWeakSpots } from '@/app/utils/reviewQueue';
import { getNarrationLang } from '@/app/utils/narrationLang';
import ReadAlong from '../ui/ReadAlong';

const subjectDisplayNames = {
    english: 'English', math: 'Math', science: 'Science', tamil: 'Tamil',
    computerscience: 'Computer Science', coding: 'Coding', lifeskills: 'Life Skills',
};

function subjectLabel(subjectId) {
    const prefix = (subjectId || '').replace(/-\d+$/, '').toLowerCase();
    return subjectDisplayNames[prefix] || (prefix.charAt(0).toUpperCase() + prefix.slice(1));
}

const REVIEW_PROMPT_PREFIX = 'kidsportal_review_prompt_';

// A once-a-day popup on the Learning Zone home screen that re-surfaces a
// few questions the child is still getting wrong (per getWeakSpots), as
// tap-to-reveal cards, with a shortcut back into that level for real practice.
// "Once a day" is the spaced-repetition interval: frequent enough to help,
// not so frequent it nags.
export default function ReviewReminderCard({ childUser }) {
    const router = useRouter();
    const childId = childUser?.uid || childUser?.id;
    const [weakSpots, setWeakSpots] = useState([]);
    const [visible, setVisible] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        if (!childId) return;
        const todayKey = new Date().toDateString();
        const lastShown = typeof window !== 'undefined' ? localStorage.getItem(`${REVIEW_PROMPT_PREFIX}${childId}`) : todayKey;
        if (lastShown === todayKey) return;

        let cancelled = false;
        (async () => {
            const spots = await getWeakSpots(childUser, { maxItems: 3 });
            if (cancelled || spots.length === 0) return;
            setWeakSpots(spots);
            // A short delay so this doesn't compete with the welcome banner
            // for attention the instant the page mounts.
            setTimeout(() => { if (!cancelled) setVisible(true); }, 2500);
        })();
        return () => { cancelled = true; };
    }, [childId, childUser]);

    const markShownToday = () => {
        if (!childId || typeof window === 'undefined') return;
        localStorage.setItem(`${REVIEW_PROMPT_PREFIX}${childId}`, new Date().toDateString());
    };

    const dismiss = () => {
        setVisible(false);
        markShownToday();
    };

    const goTo = (idx) => {
        setRevealed(false);
        setActiveIndex(idx);
    };

    const current = weakSpots[activeIndex];
    const isLast = activeIndex === weakSpots.length - 1;

    const practiceAgain = () => {
        markShownToday();
        setVisible(false);
        router.push(`/learning-zone/subjects/${current.subjectId}/${current.levelId}/${current.taskId}`);
    };

    if (!visible || !current) return null;

    const theme = getSubjectTheme(current.subjectId);

    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[500] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 font-learn">
                <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', bounce: 0.35 }} role="dialog" aria-modal="true" aria-label="Quick review" className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto relative">
                    <button type="button" onClick={dismiss} aria-label="Maybe later" className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-white/90 text-slate-500 hover:text-slate-800 flex items-center justify-center">
                        <FaTimes />
                    </button>

                    <div className={`bg-gradient-to-br ${theme.hero} px-6 pt-7 pb-6 text-white text-center`}>
                        <BrainArt className="mx-auto text-4xl mb-2" />
                        <h2 className="text-2xl font-black">Quick review time!</h2>
                        <p className="text-white/85 font-bold text-sm">Let&apos;s practise a few tricky ones together.</p>
                    </div>

                    <div className="p-5">
                        <p className={`font-black uppercase tracking-widest text-xs mb-3 ${theme.text}`}>
                            {subjectLabel(current.subjectId)} · {activeIndex + 1} / {weakSpots.length}
                        </p>
                        <div className="flex items-start gap-3 mb-4">
                            <AudioPlayer
                                text={revealed ? `${current.question} ${current.correctAnswer}` : current.question}
                                lang={getNarrationLang(current.subjectId)}
                                icon={<FaVolumeUp />}
                                customClassName={`shrink-0 w-12 h-12 rounded-2xl ${theme.solid} text-white flex items-center justify-center border-b-[5px] border-black/25`}
                            />
                            <p className="flex-1 min-w-0 font-black text-lg text-slate-800 leading-snug break-words"><ReadAlong text={current.question} as={revealed ? `${current.question} ${current.correctAnswer}` : undefined} /></p>
                        </div>

                        {revealed ? (
                            <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }} className="flex items-center gap-3 rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 font-black text-lg text-emerald-900 break-words">
                                <FaCheckCircle className="shrink-0 text-emerald-600" /> {current.correctAnswer}
                            </motion.p>
                        ) : (
                            <PlayButton tone="plain" className="w-full" onClick={() => setRevealed(true)}>Show the answer</PlayButton>
                        )}

                        <div className="flex gap-3 mt-4">
                            <PlayButton tone="plain" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous"><FaArrowLeft /></PlayButton>
                            {isLast ? (
                                <PlayButton tone={theme.solid} className="flex-1" onClick={practiceAgain}><FaRedo /> Practise this level</PlayButton>
                            ) : (
                                <PlayButton tone={theme.solid} className="flex-1" onClick={() => goTo(activeIndex + 1)}>Next <FaArrowRight /></PlayButton>
                            )}
                        </div>
                        {!isLast && (
                            <button type="button" onClick={practiceAgain} className="w-full mt-2 min-h-11 font-black text-sm text-slate-600 hover:text-slate-900">Practise this level</button>
                        )}
                        <button type="button" onClick={dismiss} className="w-full min-h-11 text-slate-400 font-bold text-sm hover:text-slate-600">Maybe later</button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
