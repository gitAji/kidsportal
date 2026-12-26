"use client";
// First activities for pre-school and Grade 1: trace dotted letters and numbers,
// match pictures to words, find a named thing, or sort things into baskets.
// Steps are { trace: ['A', 'B'] }, { match: [{ picture: '🐱', word: 'cat' }] },
// { find: [{ ask, answer, things: [{ picture, word }] }] } or
// { sort: { ask, bins: [{ picture, word }], things: [{ picture, word, bin }] } }.
// A picture is an emoji or the path of an image.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WpCheck, WpHandPointUp, WpVolumeUp } from '@/app/components/ui/glyphs';
import { narrate } from '@/app/utils/narrator';
import { autoReadNow } from '@/app/utils/autoRead';
import { playSfx } from '@/app/utils/sfx';
import { shuffled } from '@/app/utils/lessonText';
import { dotsFor } from '@/app/utils/letterDots';

const WORDS = {
  en: {
    letter: 'Trace the letter', number: 'Trace the number', how: 'Follow the dots with your finger.',
    match: 'Tap a picture, then tap its word.', not: 'That is', good: 'Well done!', stay: 'Try again. Stay on the dots.',
    next: 'Next', clear: 'Clear', skip: 'Skip', again: 'Try again.',
  },
  ta: {
    letter: 'எழுத்தை வரையுங்கள்', number: 'எண்ணை வரையுங்கள்', how: 'விரலால் புள்ளிகள் மேல் வரையுங்கள்.',
    match: 'படத்தைத் தொட்டு, அதன் சொல்லைத் தொடுங்கள்.', not: 'அது', good: 'மிகவும் நன்று!', stay: 'மீண்டும் செய்யுங்கள். புள்ளிகள் மேலேயே வரையுங்கள்.',
    next: 'அடுத்தது', clear: 'அழி', skip: 'தவிர்', again: 'மீண்டும் செய்யுங்கள்.',
  },
};

const BIG = 'inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-8 rounded-2xl bg-emerald-600 text-white font-black text-lg border-b-[5px] border-emerald-800 active:translate-y-[3px] active:border-b-2';
const SMALL = 'min-h-11 px-4 rounded-full bg-white border-2 border-slate-200 text-slate-600 font-black text-sm';

const NEAR = 8; // how close, in a 100-wide box, counts as on a dot

// Kept short, so that a whole activity fits above the bottom bar of a small phone.
function Heading({ text, how, lang, count }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <button type="button" onClick={() => narrate({ text: how ? `${text}. ${how}` : text, lang })} aria-label="Listen" className="shrink-0 w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center border-b-4 border-sky-800">
        <WpVolumeUp />
      </button>
      <h2 className="flex-1 min-w-0 text-lg sm:text-2xl font-black text-slate-800 leading-snug">{text}</h2>
      {count && <span className="shrink-0 text-xs font-black text-slate-400 tabular-nums">{count}</span>}
    </div>
  );
}

function Picture({ src, className = 'w-12 h-12 sm:w-16 sm:h-16' }) {
  if (!src.startsWith('/')) return <span aria-hidden="true">{src}</span>;
  // eslint-disable-next-line @next/next/no-img-element -- small local SVG, nothing to optimise
  return <img src={src} alt="" draggable="false" className={`mx-auto object-contain pointer-events-none ${className}`} />;
}

// Read out on arrival, for children who can't read it yet, unless reading aloud
// is switched off.
function useSpoken(text, lang) {
  useEffect(() => { if (autoReadNow()) narrate({ text, lang }); }, [text, lang]);
}

function Done({ say, onNext }) {
  return (
    <>
      <span className="font-black text-lg text-emerald-700 flex items-center gap-2"><WpCheck /> {say.good}</span>
      <button type="button" data-guide="matched" onClick={onNext} className={BIG}>{say.next}</button>
    </>
  );
}

function Find({ ask, answer, things, say, lang, count, onNext, onSkip }) {
  const order = useMemo(() => shuffled(things), [things]);
  const [wrong, setWrong] = useState(null);
  const [done, setDone] = useState(false);
  useSpoken(ask, lang);

  const tap = (thing) => {
    if (done) return;
    if (thing.word === answer) {
      setDone(true);
      setWrong(null);
      playSfx('correct');
      narrate({ text: thing.word, lang });
    } else {
      setWrong(thing.word);
      playSfx('incorrect');
      narrate({ text: `${say.not} ${thing.word}. ${ask}`, lang });
    }
  };

  return (
    <div>
      <Heading text={ask} lang={lang} count={count} />
      <div className="grid grid-cols-2 gap-3">
        {order.map(thing => (
          <motion.button
            key={thing.word}
            type="button"
            data-word={thing.word}
            // In a child's first lessons the hand helps, after they have had a look.
            data-guide={!done && thing.word === answer ? `find-${thing.word}` : undefined}
            data-guide-delay="3000"
            aria-label={`Picture: ${thing.word}`}
            disabled={done}
            onClick={() => tap(thing)}
            animate={wrong === thing.word ? { x: [0, -8, 8, -5, 5, 0] } : done && thing.word === answer ? { scale: [1, 1.08, 1] } : { x: 0 }}
            className={`h-28 sm:h-36 rounded-3xl border-2 border-b-[6px] text-5xl sm:text-6xl ${done && thing.word === answer ? 'bg-emerald-50 border-emerald-500' : wrong === thing.word ? 'bg-rose-50 border-rose-400' : done ? 'bg-white border-slate-200 opacity-50' : 'bg-white border-slate-200'}`}
          >
            <Picture src={thing.picture} className="w-16 h-16 sm:w-24 sm:h-24" />
          </motion.button>
        ))}
      </div>
      {wrong && <p className="mt-3 text-center font-black text-rose-700">{say.not} {wrong}.</p>}
      <div className="mt-3 flex items-center justify-center gap-3 min-h-[3.25rem]" role="status">
        {done ? <Done say={say} onNext={onNext} /> : <button type="button" onClick={onSkip} className={SMALL}>{say.skip}</button>}
      </div>
    </div>
  );
}

// One thing at a time, so a small child has a single decision to make.
function Sort({ ask, bins, things, say, lang, count, onNext, onSkip }) {
  const order = useMemo(() => shuffled(things), [things]);
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState(null);
  const thing = order[placed];
  useSpoken(ask, lang);

  const choose = (bin) => {
    if (!thing) return;
    narrate({ text: bin === thing.bin ? `${thing.word}. ${bins[bin].word}` : `${say.again} ${thing.word}. ${ask}`, lang });
    if (bin === thing.bin) {
      setWrong(null);
      setPlaced(n => n + 1);
      playSfx('correct');
    } else {
      setWrong(bin);
      playSfx('incorrect');
    }
  };

  return (
    <div>
      <Heading text={ask} lang={lang} count={count} />
      <div className="flex justify-center min-h-28">
        {thing && (
          <motion.div key={thing.word} data-testid="sort-thing" data-bin={thing.bin} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-36 rounded-3xl border-2 border-dashed border-sky-400 bg-sky-50 p-2 text-center text-5xl">
            <Picture src={thing.picture} className="w-16 h-16" />
            <p className="text-lg font-black text-slate-800 leading-tight">{thing.word}</p>
          </motion.div>
        )}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {bins.map((bin, i) => (
          <motion.button
            key={bin.word}
            type="button"
            data-bin={i}
            data-guide={placed === 0 && thing?.bin === i ? `sort-bin-${thing.word}` : undefined}
            data-guide-delay="3000"
            disabled={!thing}
            onClick={() => choose(i)}
            animate={wrong === i ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            className={`min-h-28 rounded-3xl border-2 border-b-[6px] p-2 text-4xl ${wrong === i ? 'bg-rose-50 border-rose-400' : 'bg-white border-slate-200'}`}
          >
            <Picture src={bin.picture} className="w-12 h-12" />
            <span className="block text-base font-black text-slate-800 leading-tight">{bin.word}</span>
            <span className="mt-1 flex flex-wrap justify-center gap-1 text-lg">
              {order.slice(0, placed).filter(t => t.bin === i).map(t => <Picture key={t.word} src={t.picture} className="w-6 h-6" />)}
            </span>
          </motion.button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-3 min-h-[3.25rem]" role="status">
        {!thing ? <Done say={say} onNext={onNext} /> : <button type="button" onClick={onSkip} className={SMALL}>{say.skip}</button>}
      </div>
    </div>
  );
}

function Trace({ letter, say, lang, count, onNext, onSkip }) {
  const [{ strokes, written }, setDots] = useState({ strokes: [], written: false });
  const [ink, setInk] = useState([]);
  const [hit, setHit] = useState(() => new Set());
  const [done, setDone] = useState(false);
  const [strayed, setStrayed] = useState(false);
  const svg = useRef(null);
  const drawing = useRef(false);
  const last = useRef(null);
  const tally = useRef({ hit: new Set(), on: 0, off: 0 });

  const title = `${/^\d$/.test(letter) ? say.number : say.letter} ${letter}`;
  useSpoken(`${title}. ${say.how}`, lang);

  useEffect(() => {
    let live = true;
    dotsFor(letter).then(found => { if (live) setDots(found); });
    return () => { live = false; };
  }, [letter]);

  const at = (e) => {
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
    return [point.x, point.y];
  };

  const reset = () => {
    tally.current = { hit: new Set(), on: 0, off: 0 };
    drawing.current = false;
    setInk([]);
    setHit(new Set());
  };

  // Marks the dots passed between two points, so a quick finger misses none.
  const mark = (from, to) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 2));
    for (let i = 1; i <= steps; i++) {
      const x = from[0] + ((to[0] - from[0]) * i) / steps;
      const y = from[1] + ((to[1] - from[1]) * i) / steps;
      let near = false;
      strokes.forEach((stroke, s) => stroke.forEach(([dx, dy], d) => {
        if (Math.hypot(dx - x, dy - y) <= NEAR) { near = true; tally.current.hit.add(`${s}-${d}`); }
      }));
      tally.current[near ? 'on' : 'off'] += 1;
    }
    setHit(new Set(tally.current.hit));

    // Every stroke has to be followed, so the bar of an A can't be left out.
    const total = strokes.reduce((n, stroke) => n + stroke.length, 0);
    const followed = strokes.every((stroke, s) => stroke.filter((_, d) => tally.current.hit.has(`${s}-${d}`)).length >= stroke.length * 0.75);
    if (!followed || tally.current.hit.size < total * 0.85) return;
    // Scribbling over everything reaches the dots too.
    if (tally.current.off > tally.current.on) { reset(); setStrayed(true); playSfx('incorrect'); return; }
    drawing.current = false;
    setDone(true);
    playSfx('correct');
    narrate({ text: letter, lang });
  };

  const start = (e) => {
    if (done || !strokes.length) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    setStrayed(false);
    last.current = at(e);
    setInk(lines => [...lines, [last.current]]);
    mark(last.current, last.current);
  };
  const move = (e) => {
    if (!drawing.current) return;
    const point = at(e);
    setInk(lines => (lines.length ? [...lines.slice(0, -1), [...lines[lines.length - 1], point]] : lines));
    mark(last.current, point);
    last.current = point;
  };
  const stop = () => { drawing.current = false; };

  // Until the child starts, a hand draws the first stroke for them, or, where the
  // order of writing isn't known, just points at the letter.
  const waiting = !ink.length && !done && strokes.length > 0;
  const demo = waiting && written && strokes[0];

  return (
    <div className="flex flex-col items-center">
      <div className="self-stretch"><Heading text={title} how={say.how} lang={lang} count={count} /></div>
      <svg
        ref={svg}
        viewBox="0 0 100 100"
        role="img"
        aria-label={title}
        data-testid="trace"
        data-dots={JSON.stringify(strokes.map(s => s.map(p => p.map(n => Math.round(n * 10) / 10))))}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        className={`w-full max-w-[min(20rem,calc(100dvh-22rem))] min-w-[14rem] aspect-square rounded-3xl border-2 select-none touch-none ${done ? 'bg-emerald-50 border-emerald-500' : 'bg-slate-50 border-slate-200'}`}
      >
        {strokes.flatMap((stroke, s) => stroke.map(([x, y], d) => <circle key={`road-${s}-${d}`} cx={x} cy={y} r="7" fill="#e2e8f0" />))}
        {ink.map((line, i) => (
          <polyline key={i} points={line.map(p => p.join(',')).join(' ')} fill="none" stroke="#0ea5e9" strokeOpacity="0.75" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {strokes.flatMap((stroke, s) => stroke.map(([x, y], d) => {
          const passed = done || hit.has(`${s}-${d}`);
          return <circle key={`dot-${s}-${d}`} cx={x} cy={y} r={passed ? 2.4 : 1.7} fill={passed ? '#059669' : '#475569'} />;
        }))}
        {!done && written && strokes.map((stroke, s) => (
          <g key={`from-${s}`}>
            <circle cx={stroke[0][0]} cy={stroke[0][1]} r="4" fill="#f59e0b" />
            {strokes.length > 1 && <text x={stroke[0][0]} y={stroke[0][1] + 1.8} textAnchor="middle" fontSize="5" fontWeight="900" fill="#fff">{s + 1}</text>}
          </g>
        ))}
        {waiting && !written && (
          <motion.g aria-hidden="true" animate={{ y: [6, 0, 6] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            <WpHandPointUp x="43" y="82" width="14" height="16" color="#fcd34d" stroke="#78350f" strokeWidth="1.6" style={{ '--soft': 1 }} />
          </motion.g>
        )}
        {demo && (
          <motion.g
            key={letter}
            aria-hidden="true"
            animate={{ x: demo.map(p => p[0]), y: demo.map(p => p[1]) }}
            transition={{ repeat: Infinity, repeatDelay: 0.6, duration: Math.max(1.5, demo.length * 0.18), ease: 'linear' }}
          >
            <WpHandPointUp x="-6.3" y="-2.6" width="14" height="16" color="#fcd34d" stroke="#78350f" strokeWidth="1.6" style={{ '--soft': 1 }} />
          </motion.g>
        )}
      </svg>

      <div className="mt-2 flex items-center justify-center gap-3 min-h-[3.25rem]" role="status">
        {done ? (
          <>
            <span className="font-black text-lg text-emerald-700 flex items-center gap-2"><WpCheck /> {say.good}</span>
            <button type="button" data-guide={`traced-${letter}`} onClick={onNext} className={BIG}>{say.next}</button>
          </>
        ) : (
          <>
            {strayed && <span className="font-black text-sm text-rose-600">{say.stay}</span>}
            <button type="button" onClick={() => { reset(); setStrayed(false); }} className={SMALL}>{say.clear}</button>
            <button type="button" onClick={onSkip} className={SMALL}>{say.skip}</button>
          </>
        )}
      </div>
    </div>
  );
}

function Match({ pairs, say, lang, count, onNext, onSkip }) {
  const words = useMemo(() => {
    let next = shuffled(pairs);
    // A list in the same order as the pictures needs no thought.
    for (let i = 0; i < 10 && next.every((p, n) => p === pairs[n]); i++) next = shuffled(pairs);
    return next;
  }, [pairs]);
  const [picked, setPicked] = useState(null); // { side, word }
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(null);
  const done = matched.length === pairs.length;
  useSpoken(say.match, lang);

  const tap = (side, pair) => {
    if (matched.includes(pair.word)) return;
    narrate({ text: pair.word, lang });
    setWrong(null);
    if (!picked || picked.side === side) return setPicked({ side, word: pair.word });
    if (picked.word === pair.word) {
      setMatched(list => [...list, pair.word]);
      playSfx('correct');
    } else {
      setWrong(`${side}-${pair.word}`);
      playSfx('incorrect');
    }
    setPicked(null);
  };

  // The hand shows how it's done with the first pair; the rest are the child's.
  const guide = (side, word) => {
    if (matched.length || word !== (picked?.word || pairs[0].word)) return undefined;
    const wanted = picked ? (picked.side === 'picture' ? 'word' : 'picture') : 'picture';
    return side === wanted ? `match-${side}-${word}` : undefined;
  };

  const tile = (side, pair) => {
    const isDone = matched.includes(pair.word);
    const isPicked = picked?.side === side && picked.word === pair.word;
    const isWrong = wrong === `${side}-${pair.word}`;
    return (
      <motion.button
        key={`${side}-${pair.word}`}
        type="button"
        data-side={side}
        data-word={pair.word}
        data-guide={guide(side, pair.word)}
        aria-label={side === 'picture' ? `Picture: ${pair.word}` : pair.word}
        aria-pressed={isPicked}
        disabled={isDone}
        onClick={() => tap(side, pair)}
        animate={isWrong ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
        className={`relative h-[4.75rem] rounded-2xl border-2 border-b-[5px] px-2 font-black break-words leading-tight ${side === 'word' ? 'text-xl sm:text-2xl' : [...pair.picture].length > 2 ? 'text-2xl sm:text-4xl' : 'text-4xl sm:text-5xl'} ${isDone ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : isPicked ? 'bg-sky-100 border-sky-600 text-sky-900' : isWrong ? 'bg-rose-50 border-rose-500 text-rose-800' : 'bg-white border-slate-200 text-slate-800'}`}
      >
        {side === 'picture' ? <Picture src={pair.picture} className="w-12 h-12" /> : pair.word}
        {isDone && <WpCheck aria-hidden="true" className="absolute top-1.5 right-1.5 text-sm text-emerald-600" />}
      </motion.button>
    );
  };

  return (
    <div>
      <Heading text={say.match} lang={lang} count={count} />
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-3">{pairs.map(p => tile('picture', p))}</div>
        <div className="flex flex-col gap-3">{words.map(p => tile('word', p))}</div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-3 min-h-[3.25rem]" role="status">
        {done ? (
          <>
            <span className="font-black text-lg text-emerald-700 flex items-center gap-2"><WpCheck /> {say.good}</span>
            <button type="button" data-guide="matched" onClick={onNext} className={BIG}>{say.next}</button>
          </>
        ) : (
          <button type="button" onClick={onSkip} className={SMALL}>{say.skip}</button>
        )}
      </div>
    </div>
  );
}

export default function StarterActivities({ steps, lang = 'en-GB', english = false, onComplete }) {
  // One screen per letter and per thing to find, one per set of pairs or baskets.
  const screens = useMemo(() => steps.flatMap(step => {
    if (step.trace) return step.trace.map(letter => ({ letter }));
    if (step.find) return step.find.map(find => ({ find }));
    return [step.sort ? { sort: step.sort } : { pairs: step.match }];
  }), [steps]);
  const [at, setAt] = useState(0);
  const screen = screens[at];
  const tamil = lang.startsWith('ta');
  const say = WORDS[tamil && !english ? 'ta' : 'en'];
  const voice = tamil && !english ? 'ta-IN' : 'en-GB';
  const count = screens.length > 1 ? `${at + 1} / ${screens.length}` : null;
  const next = () => (at >= screens.length - 1 ? onComplete?.() : setAt(n => n + 1));

  return (
    <div className="p-3 sm:p-6">
      {screen.letter && <Trace key={at} count={count} letter={screen.letter} say={say} lang={screen.letter.charCodeAt(0) > 127 ? 'ta-IN' : voice} onNext={next} onSkip={next} />}
      {screen.find && <Find key={at} count={count} {...screen.find} say={say} lang={tamil ? 'ta-IN' : 'en-GB'} onNext={next} onSkip={next} />}
      {screen.sort && <Sort key={at} count={count} {...screen.sort} say={say} lang={tamil ? 'ta-IN' : 'en-GB'} onNext={next} onSkip={next} />}
      {screen.pairs && <Match key={at} count={count} pairs={screen.pairs} say={say} lang={tamil ? 'ta-IN' : 'en-GB'} onNext={next} onSkip={next} />}
    </div>
  );
}
