"use client";
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaVolumeUp } from 'react-icons/fa';
import { BulbArt } from '@/app/components/ui/icons';
import { speakUtterance } from '@/app/utils/narrator';
import { gameWords } from '@/app/utils/tamilGameWords';

function speak(text, lang) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang || 'en-GB';
  utterance.rate = 0.9;
  speakUtterance(utterance);
}

// A tap-to-flip vocabulary grid for word-learning lessons (greetings,
// numbers, colours & shapes, family members, animals, food — in any
// language, via `lang`). Every card sits face-down with just an emoji;
// tapping flips it to reveal the word, its meaning, and hears it
// spoken in the lesson's own language — actually hearing and matching
// a new word to a picture, instead of reading a paragraph that lists
// several words in a row.
export default function VocabFlashcards({ cards, lang, english, onComplete }) {
  const { tamil, say, show } = gameWords(lang, english);
  const CARDS = cards && cards.length > 0 ? cards : [
    { emoji: '👋', word: 'Hello', meaning: 'A friendly greeting' },
  ];

  const [flipped, setFlipped] = useState(() => new Set());
  const [hinted, setHinted] = useState(() => new Set());

  const flip = useCallback((i) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      next.add(i);
      return next;
    });
    speak(show(CARDS[i].word), lang);
  }, [CARDS, lang]);

  // A guess-before-you-flip nudge: speaks (and shows) a clue for a
  // still-face-down card without flipping it, so the tap to flip remains
  // the child's own — a hint toward the guess, not the answer itself.
  const hint = useCallback((e, i) => {
    e.stopPropagation();
    setHinted((prev) => new Set(prev).add(i));
    speak(show(CARDS[i].hint) || say('What could this be? Think, then tap to find out!'), lang);
  }, [CARDS, lang]);

  const allFlipped = flipped.size === CARDS.length;

  return (
    <div className="px-4 sm:px-8 py-6 sm:py-8 flex flex-col items-center">
      <p className="text-sm font-bold text-slate-400 mb-5 text-center">{say('Tap each card to hear the word')}</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-xl" style={{ perspective: 1000 }}>
        {CARDS.map((card, i) => {
          const isFlipped = flipped.has(i);
          return (
            <div key={i} className="relative h-28 sm:h-32">
              <AnimatePresence mode="wait" initial={false}>
                {!isFlipped ? (
                  /* Face-down — tap to pop it open. A scale+fade swap
                     instead of a 3D flip, which renders inconsistently
                     across mobile browsers and reads as more "stuck"
                     than satisfying to tap. */
                  <motion.button
                    key="front"
                    onClick={() => flip(i)}
                    data-guide={i === CARDS.findIndex((_, n) => !flipped.has(n)) ? `flip-${i}` : undefined}
                    data-guide-start={i === 0 && !flipped.size ? 'flip-first' : undefined}
                    aria-label="Tap to reveal this word"
                    exit={{ scale: 0.3, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeIn' }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-500 flex flex-col items-center justify-center gap-1 text-4xl shadow-md px-2"
                  >
                    {card.emoji}
                    {hinted.has(i) && (
                      <span className="text-[9px] font-bold text-indigo-100 text-center leading-tight normal-case">
                        {show(card.hint) || say('Tap to find out!')}
                      </span>
                    )}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => hint(e, i)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hint(e, i); } }}
                      aria-label="Gentle hint"
                      className="absolute top-1.5 right-1.5 p-1.5 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors cursor-pointer"
                    >
                      <BulbArt className="text-[10px]" />
                    </span>
                  </motion.button>
                ) : (
                  <motion.div
                    key="back"
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 18 }}
                    className="absolute inset-0 w-full h-full rounded-2xl bg-white border-2 border-emerald-200 flex flex-col items-center justify-center gap-0.5 px-2 text-center shadow-sm"
                  >
                    <span className="text-lg sm:text-xl font-black text-slate-800 leading-tight">{show(card.word)}</span>
                    {card.meaning && !tamil && <span className="text-[10px] font-semibold text-slate-400 leading-tight">{card.meaning}</span>}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {allFlipped && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center mt-6">
          <button
            onClick={() => speak(CARDS.map((c) => show(c.word)).join(', '), lang)}
            aria-label="Listen to all words"
            className="p-2 rounded-full bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors mb-4"
          >
            <FaVolumeUp className="text-sm" />
          </button>
          <button
            onClick={onComplete}
            data-guide="flipped-all"
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black shadow-lg"
          >
            <FaCheckCircle /> {say('Done!')}
          </button>
        </motion.div>
      )}
    </div>
  );
}
