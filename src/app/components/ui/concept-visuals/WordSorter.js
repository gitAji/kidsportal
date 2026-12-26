"use client";
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaArrowRight, FaVolumeUp } from 'react-icons/fa';
import { BulbArt } from '@/app/components/ui/icons';
import { speakUtterance } from '@/app/utils/narrator';
import { gameWords } from '@/app/utils/tamilGameWords';

function speak(text, lang) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang || 'en-GB';
  utterance.rate = 0.95;
  utterance.pitch = 1.1;
  speakUtterance(utterance);
}

// A tap-to-sort word-category activity — the text-based sibling of
// SortingBins (which assumes an emoji per item, which doesn't work for
// abstract grammar words like "quickly" or "happy"). Tap a word, then
// tap the category it belongs in: nouns vs. verbs, synonyms vs.
// antonyms, prefixes vs. suffixes — whatever two or three labeled bins
// the lesson needs. The actual skill a "classify these words" lesson
// is after, done by sorting real words instead of reading a paragraph
// that names the categories.
export default function WordSorter({ rounds, lang, english, onComplete }) {
  const { say, show } = gameWords(lang, english);
  const ROUNDS = useMemo(() => (rounds && rounds.length > 0 ? rounds : [
    { prompt: 'Sort each word into its group', bins: [
      { label: 'Noun' }, { label: 'Verb' },
    ], items: [
      { text: 'dog', binIndex: 0 },
      { text: 'run', binIndex: 1 },
    ] },
  ]), [rounds]);

  const [index, setIndex] = useState(0);
  const [placed, setPlaced] = useState({});
  const [picked, setPicked] = useState(null);
  const [wrongBin, setWrongBin] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [glowBin, setGlowBin] = useState(null);
  const round = ROUNDS[index];
  const isLast = index === ROUNDS.length - 1;
  const complete = Object.keys(placed).length === round.items.length;

  useEffect(() => { setShowHint(false); setGlowBin(null); }, [index, picked]);

  const tapItem = useCallback((i) => {
    if (placed[i] !== undefined) return;
    setPicked(i);
    speak(show(round.items[i].text), lang);
  }, [placed, round, lang]);

  // "Gentle Hint" is scoped to whichever word the child has already picked
  // up (or the first unplaced word if none is picked yet) — a nudge toward
  // the next step they're actually taking, not a free answer for the whole
  // round. Glowing the correct bin still requires them to tap it themselves.
  const firstUnplaced = round.items.findIndex((_, i) => placed[i] === undefined);
  const hintTargetIdx = picked !== null ? picked : firstUnplaced;
  const toggleHint = () => {
    if (hintTargetIdx === -1) return;
    setShowHint((v) => !v);
    if (!showHint) {
      const bin = round.items[hintTargetIdx].binIndex;
      setGlowBin(bin);
      speak(round.hint ? show(round.hint) : say('Think about "{word}" — which group does it belong in?', { word: show(round.items[hintTargetIdx].text) }), lang);
    } else {
      setGlowBin(null);
    }
  };

  const tapBin = useCallback((binIdx) => {
    if (picked === null) return;
    const item = round.items[picked];
    if (item.binIndex === binIdx) {
      const pickedIdx = picked;
      setPlaced((p) => ({ ...p, [pickedIdx]: binIdx }));
      speak(say('Yes! {word} is a {group}.', { word: show(item.text), group: show(round.bins[binIdx].label) }), lang);
      setPicked(null);
    } else {
      setWrongBin(binIdx);
      speak(say('Not quite — try a different group!'), lang);
      setTimeout(() => setWrongBin(null), 600);
    }
  }, [picked, round, lang]);

  const next = () => { setIndex((i) => i + 1); setPlaced({}); setPicked(null); };
  const replay = () => speak(round.items.map((it) => say('{word} is a {group}', { word: show(it.text), group: show(round.bins[it.binIndex].label) })).join('. '), lang);

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-8 flex flex-col items-center">
      <div className="flex items-center gap-2 mb-4">
        {ROUNDS.map((_, i) => (
          <span key={i} className={`w-2.5 h-2.5 rounded-full ${i < index ? 'bg-emerald-400' : i === index ? 'bg-indigo-500' : 'bg-slate-200'}`} />
        ))}
      </div>

      <p className="text-sm font-bold text-slate-400 mb-3 text-center">{show(round.prompt)}</p>

      {!complete && (
        <button
          type="button"
          onClick={toggleHint}
          disabled={hintTargetIdx === -1}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 transition-all active:scale-95 mb-4 disabled:opacity-40 ${showHint ? 'bg-amber-100 border-amber-300 text-amber-700' : 'bg-white border-amber-200 text-amber-500 hover:bg-amber-50'}`}
        >
          <BulbArt className="text-[10px]" /> {say('Gentle Hint')}
        </button>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6 min-h-[3.5rem]">
        {round.items.map((item, i) => placed[i] === undefined && (
          <motion.button
            key={i}
            onClick={() => tapItem(i)}
            data-guide-start={index === 0 && i === 0 && picked === null && !Object.keys(placed).length ? 'sort-item' : undefined}
            animate={{ scale: picked === i ? 1.15 : 1 }}
            className={`px-4 py-2.5 rounded-2xl border-2 font-black text-sm transition-colors ${picked === i ? 'bg-indigo-50 border-indigo-400 text-indigo-700' : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'}`}
          >
            {show(item.text)}
          </motion.button>
        ))}
        {complete && (
          <p className="text-sm font-bold text-emerald-600">{say('All sorted!')}</p>
        )}
      </div>

      <div className="flex items-center gap-4 flex-wrap justify-center">
        {round.bins.map((bin, bi) => (
          <motion.button
            key={bi}
            onClick={() => tapBin(bi)}
            data-guide-start={index === 0 && picked === 0 && !Object.keys(placed).length && bi === round.items[0].binIndex ? 'sort-bin' : undefined}
            animate={wrongBin === bi ? { x: [0, -6, 6, -6, 0] } : glowBin === bi ? { scale: [1, 1.05, 1] } : { x: 0 }}
            transition={glowBin === bi ? { repeat: Infinity, duration: 1 } : undefined}
            className={`flex flex-col items-center gap-2 w-32 sm:w-36 p-4 rounded-2xl border-2 transition-colors ${glowBin === bi ? 'border-amber-400 bg-amber-50' : 'border-dashed border-slate-300 bg-slate-50 hover:border-indigo-300'}`}
          >
            <span className="text-xs font-black text-slate-600 uppercase tracking-wide text-center">{show(bin.label)}</span>
            <div className="flex flex-wrap gap-1.5 justify-center min-h-[1.75rem]">
              {round.items.map((item, i) => placed[i] === bi && (
                <span key={i} className="px-2 py-0.5 rounded-lg bg-white text-xs font-bold text-slate-600 border border-slate-200">{show(item.text)}</span>
              ))}
            </div>
          </motion.button>
        ))}
      </div>

      {complete && (
        <button onClick={replay} aria-label="Listen" className="mt-4 p-2 rounded-full bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors">
          <FaVolumeUp className="text-sm" />
        </button>
      )}

      <div className="mt-6 h-14 flex items-center">
        {complete && (
          <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            onClick={isLast ? onComplete : next}
            data-guide={`sorted-${index}`}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black shadow-lg">
            <FaCheckCircle /> {say(isLast ? 'Done!' : 'Next Round')} <FaArrowRight className="text-xs" />
          </motion.button>
        )}
      </div>
    </div>
  );
}
