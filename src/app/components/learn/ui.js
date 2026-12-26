"use client";
// The building blocks every lesson, quiz, exam and challenge is made of.
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { WpTimes, WpCheck, WpStar, WpFire, WpTrophy } from '@/app/components/ui/glyphs';
import { useChild } from '../../providers/ChildProvider';
import { useLanguage } from '../../providers/LanguageProvider';
import CountUpNumber from '../ui/CountUpNumber';
import AchievementIcon from '@/app/components/ui/AchievementIcon';

const BUTTON_TONES = {
  success: 'bg-emerald-600 text-white border-emerald-800',
  danger: 'bg-rose-600 text-white border-rose-800',
  warning: 'bg-amber-400 text-amber-950 border-amber-600',
  plain: 'bg-white text-slate-600 border-slate-300 border-2 border-b-[5px]',
};

// Some translated labels carry their own emoji ("Next ➡️"), which doubles up
// with the button's icon.
const plainLabel = (child) => (typeof child === 'string' ? child.replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').trim() : child);

// Chunky "pressable" button. `tone` is a named tone or a theme's solid class.
export const PlayButton = React.forwardRef(function PlayButton({ tone = 'success', className = '', children, ...props }, ref) {
  const colour = BUTTON_TONES[tone] || `${tone} text-white border-black/25`;
  return (
    <button
      ref={ref}
      type="button"
      className={`inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-6 py-3 rounded-2xl border-b-[5px] font-black text-base sm:text-lg transition-[transform,border-width,filter] duration-100 hover:brightness-105 active:translate-y-[3px] active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 disabled:cursor-not-allowed disabled:active:translate-y-0 ${colour} ${className}`}
      {...props}
    >
      {React.Children.map(children, plainLabel)}
    </button>
  );
});

const CHOICE_STATES = {
  idle: 'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50',
  selected: 'bg-sky-50 border-sky-500 text-sky-900',
  correct: 'bg-emerald-50 border-emerald-600 text-emerald-900',
  wrong: 'bg-rose-50 border-rose-500 text-rose-900',
  dimmed: 'bg-white border-slate-200 text-slate-400 opacity-60',
};

// An answer tile. `after` holds a sibling control (the listen button), which
// must not be nested inside the answer button.
export function ChoiceTile({ index, state = 'idle', onClick, disabled, children, after }) {
  return (
    <motion.div
      className="relative"
      animate={state === 'wrong' ? { x: [0, -8, 8, -5, 5, 0] } : state === 'correct' ? { scale: [1, 1.03, 1] } : {}}
      transition={{ duration: 0.4 }}
    >
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className={`w-full h-full min-h-[4rem] flex items-center gap-3 text-left p-3 sm:p-4 ${after ? 'pr-14' : ''} rounded-2xl border-2 border-b-[5px] font-bold text-base sm:text-lg leading-snug transition-[transform,border-width,background-color] duration-100 active:translate-y-[3px] active:border-b-2 disabled:active:translate-y-0 disabled:active:border-b-[5px] focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${CHOICE_STATES[state]}`}
      >
        <span className="shrink-0 w-8 h-8 rounded-xl border-2 border-current/30 flex items-center justify-center text-sm font-black opacity-70">
          {state === 'correct' ? <WpCheck /> : state === 'wrong' ? <WpTimes /> : String.fromCharCode(65 + index)}
        </span>
        <span className="break-words whitespace-pre-wrap min-w-0">{children}</span>
      </button>
      {after}
    </motion.div>
  );
}

/**
 * Full-screen focus mode: close button and progress on top, the activity in the
 * middle, and one action area at the bottom. It covers the learning-zone header
 * and tab bar so a child isn't tapped away mid-question.
 * `embedded` keeps it in the page flow (teacher preview).
 */
export function LearnShell({ theme, onClose, step, total, chips, footer, footerTone = 'bg-white', embedded = false, children }) {
  const scroller = useRef(null);
  useEffect(() => { scroller.current?.scrollTo(0, 0); }, [step]);
  const progress = total ? Math.min(100, (step / total) * 100) : 0;

  return (
    <div className={`${embedded ? 'relative min-h-[70vh]' : 'fixed inset-0 z-[600]'} flex flex-col font-learn bg-gradient-to-b from-white to-slate-100`}>
      <header className="shrink-0 pt-[env(safe-area-inset-top)]">
        <div className="max-w-3xl mx-auto w-full flex items-center gap-3 px-4 py-3">
          {onClose && (
            <button type="button" onClick={onClose} aria-label="Close" className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400">
              <WpTimes size={20} />
            </button>
          )}
          <div className="flex-1 h-4 rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={total || 0} aria-valuenow={step || 0} aria-label="Progress">
            <motion.div className={`h-full flow-root rounded-full ${theme.solid}`} initial={false} animate={{ width: `${progress}%` }} transition={{ type: 'spring', stiffness: 80, damping: 18 }}>
              <div className="h-1 mx-2 mt-1 rounded-full bg-white/35" />
            </motion.div>
          </div>
          {chips}
        </div>
      </header>

      <main ref={scroller} className="flex-1 overflow-y-auto overscroll-contain">
        <div className="min-h-full max-w-3xl mx-auto w-full flex flex-col justify-center px-4 py-4">
          {children}
        </div>
      </main>

      {footer && (
        <footer className={`shrink-0 border-t-2 border-slate-200/70 ${footerTone} pb-[env(safe-area-inset-bottom)]`}>
          <div className="max-w-3xl mx-auto w-full px-4 py-3 sm:py-4">{footer}</div>
        </footer>
      )}
    </div>
  );
}

// Placeholder for the subject and level pages: it has the shape of what's coming
// and sits on the page's own background, so nothing flashes.
export function PathSkeleton({ label }) {
  return (
    <div role="status" className="page-loading max-w-3xl mx-auto w-full px-1 pt-14 pb-24">
      <span className="sr-only">{label}</span>
      <div className="h-48 rounded-[2rem] bg-white/70 animate-pulse" />
      {[0, 1, 2].map(i => <div key={i} className="mt-4 h-24 rounded-2xl bg-white/70 animate-pulse" />)}
    </div>
  );
}

export function Chip({ children, className = 'bg-amber-50 text-amber-700 border-amber-200', ...props }) {
  return (
    <span className={`shrink-0 inline-flex items-center gap-1.5 h-9 px-3 rounded-full border-2 font-black text-sm tabular-nums ${className}`} {...props}>
      {children}
    </span>
  );
}

export function Mascot({ professor, children, size = 'w-16 h-16' }) {
  return (
    <div className="flex items-center gap-3">
      <motion.div animate={{ y: [0, -5, 0] }} whileTap={{ rotate: -14, scale: 1.12 }} transition={{ y: { repeat: Infinity, duration: 3, ease: 'easeInOut' } }} className={`shrink-0 relative ${size} rounded-full bg-white border-4 border-white shadow-lg overflow-hidden`}>
        <Image src={professor.img} alt={professor.name} fill sizes="128px" className="object-contain p-1" style={{ transform: `scale(${professor.scale || 1})` }} />
      </motion.div>
      {children && (
        <div className="relative rounded-2xl rounded-bl-sm bg-white border-2 border-slate-200 px-4 py-2.5 font-bold text-sm sm:text-base text-slate-700">
          {children}
        </div>
      )}
    </div>
  );
}

export function getProfessor(childUser, t) {
  // The panda artwork has more padding on its canvas, hence the scale.
  return childUser?.professorCharacter === 'panda'
    ? { id: 'panda', name: t('panda_name'), img: '/images/smart-panda.png', scale: 1.22, greeting: t('panda_default_msg') }
    : { id: 'owl', name: t('owl_name'), img: '/images/professor-owl.png', scale: 1, greeting: t('owl_default_msg') };
}

// Right/wrong banner that takes over the action area. The child's own professor
// cheers or shakes their head; `run` counts right answers in a row.
export function Feedback({ type, title, message, answer, answerLabel, inARow, run = 0, children }) {
  const ok = type === 'correct';
  const childUser = useChild()?.childUser;
  const { t } = useLanguage();
  const professor = childUser ? getProfessor(childUser, t) : null;
  const next = useRef(null);
  useEffect(() => { next.current?.focus({ preventScroll: true }); }, []);
  return (
    <motion.div ref={next} tabIndex={-1} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex flex-col sm:flex-row sm:items-center gap-3 focus:outline-none" role="status">
      <div className="flex items-start gap-3 flex-1 min-w-0">
        {professor ? (
          <span className="relative shrink-0">
            <motion.span
              className={`relative block w-14 h-14 rounded-full bg-white border-[3px] overflow-hidden ${ok ? 'border-emerald-600' : 'border-rose-500'}`}
              animate={ok ? { y: [0, -12, 0, -6, 0], rotate: [0, -8, 8, 0, 0] } : { rotate: [0, -12, 10, -6, 0] }}
              transition={{ duration: 0.8 }}
            >
              <Image src={professor.img} alt={professor.name} fill sizes="64px" className="object-contain" style={{ transform: `scale(${(professor.scale || 1) * 1.3})` }} />
            </motion.span>
            <span aria-hidden className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs ring-2 ring-white ${ok ? 'bg-emerald-600' : 'bg-rose-600'}`}>
              {ok ? <WpCheck /> : <WpTimes />}
            </span>
          </span>
        ) : (
          <span className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-white text-xl ${ok ? 'bg-emerald-600' : 'bg-rose-600'}`}>
            {ok ? <WpCheck /> : <WpTimes />}
          </span>
        )}
        <div className="min-w-0">
          <p className={`font-black text-lg leading-tight ${ok ? 'text-emerald-800' : 'text-rose-800'}`}>{title}</p>
          {message && <p className={`font-bold text-sm ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>{message}</p>}
          {ok && run >= 2 && (
            <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.6 }} className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-0.5 text-sm font-black text-orange-800">
              <WpFire aria-hidden className="text-orange-500" /> {(inARow || t('in_a_row')).replace('{n}', run)}
            </motion.p>
          )}
          {answer && <p className="font-bold text-sm text-rose-900">{answerLabel}: <span className="font-black">{answer}</span></p>}
        </div>
      </div>
      <div className="flex gap-2 [&>*]:flex-1 sm:[&>*]:flex-none">{children}</div>
    </motion.div>
  );
}

export const starsFor = (correct, total) => {
  const pct = total ? correct / total : 0;
  return pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct > 0 ? 1 : 0;
};

// The finish screen shared by lessons, quizzes, exams and challenges.
export function ResultScreen({ theme, stars, title, subtitle, stats = [], actions, achievements = [], children, professor, cheer, achievementsTitle = 'New achievements' }) {
  return (
    <div className="fixed inset-0 z-[600] overflow-y-auto font-learn bg-gradient-to-b from-white to-slate-100">
      <div className="max-w-xl mx-auto w-full px-4 py-8 flex flex-col items-center gap-5">
        <div className={`w-full rounded-[2rem] bg-gradient-to-br ${theme.hero} text-white text-center px-6 py-8 shadow-xl`}>
          <div className="flex justify-center items-end gap-3 mb-4" aria-label={`${stars} of 3 stars`}>
            {[0, 1, 2].map(i => (
              <motion.span key={i} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.25 + i * 0.2, stiffness: 260, damping: 14 }} className={i === 1 ? '-translate-y-3' : ''}>
                <WpStar className={`${i === 1 ? 'text-7xl' : 'text-5xl'} drop-shadow ${i < stars ? 'text-yellow-300' : 'text-white/30'}`} />
              </motion.span>
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black leading-tight">{title}</h1>
          {subtitle && <p className="font-bold text-white/85 mt-1">{subtitle}</p>}
        </div>

        {stats.length > 0 && (
          <dl className="grid gap-3 w-full" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
            {stats.map(s => (
              <div key={s.label} className="rounded-2xl bg-white border-2 border-slate-200 border-b-[5px] px-2 py-3 text-center">
                <dt className="text-[11px] font-black uppercase tracking-wider text-slate-400">{s.label}</dt>
                <dd className={`text-2xl font-black tabular-nums ${s.className || 'text-slate-800'}`}>
                  {typeof s.value === 'number' ? <CountUpNumber value={s.value} /> : s.value}{s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {professor && <Mascot professor={professor}>{cheer || (stars >= 2 ? 'Brilliant work! 🎉' : 'Good try — practice makes it easier! 💪')}</Mascot>}

        <div className="w-full flex flex-col gap-3">{actions}</div>

        {achievements.length > 0 && (
          <section className="w-full">
            <h2 className="text-xl font-black text-slate-800 mb-3"><WpTrophy className="mr-2 inline-block align-[-0.125em] text-amber-500" />{achievementsTitle}</h2>
            <div className="grid grid-cols-2 gap-3">
              {achievements.map(a => (
                <motion.div key={a.id} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.6 }} className={`bg-gradient-to-br ${a.color} rounded-2xl p-4 text-center border-2 ${a.border} shadow-md`}>
                  <div className="mb-1 flex justify-center text-4xl text-white drop-shadow"><AchievementIcon achievement={a} /></div>
                  <p className="font-black text-white text-sm leading-tight drop-shadow">{a.name}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}
        {children}
      </div>
    </div>
  );
}
