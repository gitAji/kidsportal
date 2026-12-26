"use client";
// Hands-on answers: match the pairs, and build a sentence from word tiles.
// Each reports its answer as text once every piece is placed, and '' until then,
// so quizzes mark it like any other answer.
import React, { useState } from 'react';
import { WpCheck, WpTimes } from '@/app/components/ui/glyphs';
import { shuffled } from '../../utils/lessonText';
import { narrate } from '../../utils/narrator';

const TILE = 'min-h-[3.5rem] rounded-2xl border-2 border-b-[5px] px-3 py-2 font-bold text-base sm:text-lg leading-snug break-words transition-[transform,border-width,background-color] duration-100 active:translate-y-[3px] active:border-b-2 disabled:active:translate-y-0 disabled:active:border-b-[5px] focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400';
const IDLE = 'bg-white border-slate-200 text-slate-800 hover:border-sky-400';
const PICKED = 'bg-sky-100 border-sky-600 text-sky-900';
// Pairs are told apart by number as well as colour.
const PAIRS = [
  'bg-sky-50 border-sky-500 text-sky-900',
  'bg-amber-50 border-amber-500 text-amber-900',
  'bg-violet-50 border-violet-500 text-violet-900',
  'bg-teal-50 border-teal-500 text-teal-900',
];
const RIGHT = 'bg-emerald-50 border-emerald-600 text-emerald-900';
const WRONG = 'bg-rose-50 border-rose-500 text-rose-900';

// A mixed order that isn't the answer itself.
const mixed = (list) => {
  let next = shuffled(list);
  for (let i = 0; i < 10 && next.every((item, n) => item === list[n]); i++) next = shuffled(list);
  return next;
};

// `labels` shows a tile in another language; the answer keeps the original text.
export function MatchPairs({ pairs, labels, onChange, answered, lang, hint = 'Tap one on the left, then its partner on the right.' }) {
  const [rights] = useState(() => mixed(pairs.map(p => p.right)));
  const [links, setLinks] = useState({}); // left position -> right text
  const [picked, setPicked] = useState(null); // { side: 'left' | 'right', key }

  const update = (next) => {
    setLinks(next);
    const complete = pairs.every((_, i) => next[i] !== undefined);
    onChange(complete ? pairs.map((p, i) => `${p.left} → ${next[i]}`).join(', ') : '');
  };

  const leftOf = (right) => Object.keys(links).find(i => links[i] === right);

  const tap = (side, key, text) => {
    narrate({ text, lang });
    const linked = side === 'left' ? (links[key] !== undefined ? String(key) : undefined) : leftOf(key);
    if (linked !== undefined) {
      // Tapping a paired tile takes that pair apart.
      const next = { ...links };
      delete next[linked];
      setPicked(null);
      update(next);
    } else if (picked && picked.side !== side) {
      setPicked(null);
      update(side === 'left' ? { ...links, [key]: picked.key } : { ...links, [picked.key]: key });
    } else {
      setPicked(picked?.key === key ? null : { side, key });
    }
  };

  const tile = (side, key, text) => {
    const label = labels?.[text] || text;
    const at = side === 'left' ? (links[key] !== undefined ? Number(key) : undefined) : leftOf(key);
    const pair = at === undefined ? null : Number(at);
    const right = answered && pair !== null && links[pair] === pairs[pair].right;
    const isPicked = picked?.side === side && picked.key === key;
    let style = isPicked ? PICKED : IDLE;
    if (pair !== null) style = PAIRS[pair % PAIRS.length];
    if (answered && pair !== null) style = right ? RIGHT : WRONG;
    return (
      <button
        key={`${side}-${key}`}
        type="button"
        data-side={side}
        data-text={text}
        aria-pressed={isPicked}
        disabled={answered}
        onClick={() => tap(side, key, label)}
        className={`${TILE} ${style} flex items-center gap-2 text-left`}
      >
        {pair !== null && (
          <span className="shrink-0 w-7 h-7 rounded-full border-2 border-current/40 flex items-center justify-center text-xs font-black">
            {pair + 1}
          </span>
        )}
        <span className="flex-1 min-w-0">{label}</span>
        {answered && pair !== null && (right ? <WpCheck className="shrink-0" aria-label="correct" /> : <WpTimes className="shrink-0" aria-label="not correct" />)}
      </button>
    );
  };

  return (
    <div>
      <p className="mb-3 font-bold text-slate-500">{hint}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-3 [&>*]:flex-1">{pairs.map((p, i) => tile('left', i, p.left))}</div>
        <div className="flex flex-col gap-3 [&>*]:flex-1">{rights.map(r => tile('right', r, r))}</div>
      </div>
    </div>
  );
}

export function WordOrder({ words, onChange, answered, correct, lang, hint = 'Tap the words in order. Tap a word again to take it back.' }) {
  const [bank] = useState(() => mixed(words));
  const [placed, setPlaced] = useState([]); // positions in the bank, in sentence order

  const update = (next) => {
    setPlaced(next);
    onChange(next.length === bank.length ? next.map(i => bank[i]).join(' ') : '');
  };

  let line = 'border-dashed border-slate-300 bg-white';
  if (answered) line = correct ? 'border-emerald-600 bg-emerald-50' : 'border-rose-500 bg-rose-50';

  return (
    <div>
      <p className="mb-3 font-bold text-slate-500">{hint}</p>
      <div aria-label="Your sentence" role="group" className={`flex flex-wrap content-start gap-2 min-h-[8.5rem] rounded-3xl border-2 p-3 ${line}`}>
        {placed.map(i => (
          <button key={i} type="button" disabled={answered} onClick={() => update(placed.filter(n => n !== i))} className={`${TILE} ${PICKED}`}>
            {bank[i]}
          </button>
        ))}
      </div>
      <div aria-label="Words to use" role="group" className="mt-4 flex flex-wrap justify-center gap-2">
        {bank.map((word, i) => {
          const used = placed.includes(i);
          return (
            <button
              key={i}
              type="button"
              disabled={answered || used}
              onClick={() => { narrate({ text: word, lang }); update([...placed, i]); }}
              className={`${TILE} ${used ? 'border-slate-100 bg-slate-100 text-transparent' : IDLE}`}
            >
              {word}
            </button>
          );
        })}
      </div>
    </div>
  );
}
