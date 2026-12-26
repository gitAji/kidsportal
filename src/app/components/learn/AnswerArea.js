"use client";
// The question card used by quizzes, exams and the daily challenge.
import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaVolumeUp } from 'react-icons/fa';
import { KeyboardArt, PaintbrushArt } from '@/app/components/ui/icons';
import AudioPlayer from '../ui/AudioPlayer';
import { ChoiceTile } from './ui';
import { cleanLabel, isCode } from '../../utils/lessonText';
import ReadAlong from '../ui/ReadAlong';

export function QuestionPrompt({ theme, text, lang, imageUrl, hint, onListen, autoPlay }) {
  // Code questions are stored as the question, a new line, then the program.
  const [first, ...rest] = String(text || '').split('\n');
  const code = rest.join('\n').replace(/^\n+|\s+$/g, '');
  const showCode = isCode(code);
  return (
    <div className="mb-4 sm:mb-6">
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- curriculum images come from arbitrary hosts
        <img src={imageUrl} alt="" className="mx-auto mb-4 max-h-52 max-w-full rounded-3xl border-4 border-white shadow-lg object-contain bg-white" />
      )}
      <div className="flex items-start gap-3">
        <AudioPlayer
          text={text}
          lang={lang}
          autoPlay={autoPlay}
          onPlay={onListen}
          icon={<FaVolumeUp className="text-xl" />}
          customClassName={`shrink-0 w-14 h-14 rounded-2xl ${theme.solid} text-white flex items-center justify-center border-b-[5px] border-black/25 active:translate-y-[3px] active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400`}
        />
        <h2 className="flex-1 min-w-0 text-xl sm:text-3xl font-black text-slate-800 leading-snug break-words whitespace-pre-line self-center">{showCode ? first : <ReadAlong text={text} />}</h2>
      </div>
      {showCode && <pre className="mt-3 overflow-x-auto rounded-2xl bg-slate-800 p-4 text-left font-mono text-sm sm:text-base font-semibold leading-relaxed text-slate-50">{code}</pre>}
      {hint && <p className="mt-2 font-bold text-slate-500">{hint}</p>}
    </div>
  );
}

// The text a reading question is about.
export function Passage({ text, lang }) {
  return (
    <div className="mb-4 flex items-start gap-3 rounded-2xl border-2 border-sky-200 bg-sky-50 p-4">
      <p className="flex-1 min-w-0 whitespace-pre-line text-lg font-semibold leading-relaxed text-slate-800"><ReadAlong text={text} /></p>
      <AudioPlayer
        text={text}
        lang={lang}
        icon={<FaVolumeUp />}
        customClassName="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-white text-sky-700 hover:bg-sky-100"
      />
    </div>
  );
}

// Multiple-choice tiles. `reveal` shows the right answer once no retry is left.
// `labels` shows an option in another language; the option itself is still what's chosen.
export function Options({ options, labels, correctAnswer, selected, answered, correct, reveal, lang, onSelect }) {
  const items = (options || []).filter(o => o !== null && o !== undefined && String(o).trim() !== '');
  // Numbers and single words sit two to a row on phones too, so that all the
  // answers stay above the bottom bar.
  // Tamil letters are much wider, and a word must not break in half.
  const short = items.every(o => {
    const label = labels?.[o] || cleanLabel(o) || String(o);
    return label.length <= (/[\u0B80-\u0BFF]/.test(label) ? 2 : 6);
  });
  return (
    <div className={`grid gap-3 ${short ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
      {items.map((option, index) => {
        const label = labels?.[option] || cleanLabel(option) || String(option);
        const isSelected = selected === option;
        let state = isSelected ? 'selected' : 'idle';
        if (answered) {
          if (reveal && option === correctAnswer) state = 'correct';
          else if (isSelected && !correct) state = 'wrong';
          else state = 'dimmed';
        }
        return (
          <ChoiceTile
            key={`${option}-${index}`}
            index={index}
            state={state}
            disabled={answered}
            onClick={() => onSelect(option)}
            after={
              <AudioPlayer
                text={label}
                lang={lang}
                icon={<FaVolumeUp />}
                customClassName="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50"
              />
            }
          >
            <ReadAlong text={label} />
          </ChoiceTile>
        );
      })}
    </div>
  );
}

// Tap each object to count it, then pick the number.
export function CountingObjects({ imageUrl, count, clicked, onToggle }) {
  return (
    <div className="mb-3 sm:mb-5 flex justify-center gap-3 sm:gap-4 flex-wrap">
      {Array.from({ length: count }).map((_, i) => {
        const on = clicked.includes(i);
        return (
          <motion.button key={i} type="button" aria-label={`Item ${i + 1}`} aria-pressed={on} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08, type: 'spring' }} whileTap={{ scale: 0.9 }} onClick={() => onToggle(i)} data-guide={i === 0 && !clicked.length ? `count-${imageUrl}-${count}` : undefined} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="" draggable={false} className={`${count > 8 ? 'h-11 w-11' : 'h-16 w-16'} sm:h-32 sm:w-32 object-contain transition ${on ? 'opacity-50 saturate-50' : 'drop-shadow-lg'}`} />
            {on && (
              <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-emerald-600 text-white border-2 border-white flex items-center justify-center font-black">
                {clicked.indexOf(i) + 1 || <FaCheck />}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

export function TypedAnswer({ value, onChange, onSubmit, disabled, busy, tone, placeholder = 'Type your answer…', onKeyboard, onDraw, long }) {
  const Field = long ? 'textarea' : 'input';
  const border = tone === 'correct' ? 'border-emerald-500 bg-emerald-50' : tone === 'wrong' ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-white focus-within:border-sky-500';
  const tool = 'shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-slate-100 text-slate-600 hover:bg-sky-100 hover:text-sky-700 disabled:opacity-40';
  return (
    <div className={`flex items-center gap-2 rounded-2xl border-2 border-b-[5px] p-2 ${border}`}>
      {onKeyboard && <button type="button" onClick={onKeyboard} disabled={disabled} aria-label="On-screen keyboard" className={tool}><KeyboardArt /></button>}
      <Field
        {...(long ? { rows: 3 } : { type: 'text' })}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return; e.preventDefault(); if (value.trim() && !disabled) onSubmit(); }}
        disabled={disabled || busy}
        aria-label="Your answer"
        placeholder={placeholder}
        autoComplete="off"
        className={`flex-1 min-w-0 bg-transparent py-2 font-black text-slate-800 placeholder:text-slate-300 focus:outline-none ${long ? 'resize-none text-left text-lg' : 'text-center text-xl sm:text-2xl'}`}
      />
      {onDraw && <button type="button" onClick={onDraw} disabled={disabled} aria-label="Write on screen" className={tool}><PaintbrushArt /></button>}
    </div>
  );
}
