'use client';
// Shows text and highlights the word being read aloud, wherever the reading was
// started from. `as` is what the voice says when it differs from what is shown.
import { useSyncExternalStore } from 'react';
import { speechText, subscribeSpoken, getSpoken } from '../../utils/narrator';

const nothing = () => null;

export default function ReadAlong({ text, as }) {
  const spoken = useSyncExternalStore(subscribeSpoken, getSpoken, nothing);
  const shown = String(text ?? '');
  if (!spoken || spoken.text !== speechText(as ?? shown)) return shown;

  // Count words rather than characters: the voice skips emoji and symbols.
  const wanted = spoken.text.slice(0, spoken.index).split(' ').length - 1;
  let word = -1;
  // A gap is only a word when the voice was given one to say.
  const gapSpoken = spoken.text.includes('blank');
  return shown.split(/(\s+)/).map((part, i) => {
    if (speechText(gapSpoken ? part.replace(/_{3,}/g, 'blank') : part) && ++word === wanted) {
      return <mark key={i} className="rounded-md bg-amber-200 text-inherit -mx-0.5 px-0.5">{part}</mark>;
    }
    return part;
  });
}
