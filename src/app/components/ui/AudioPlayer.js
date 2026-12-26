"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { WpVolumeUp, WpStop, WpSpinner } from '@/app/components/ui/glyphs';
import { narrate, stopNarration, canNarrate, resolveLang, UNAVAILABLE_EVENT } from '@/app/utils/narrator';

export default function AudioPlayer({ text, lang = 'en-GB', label, loadingLabel = 'Loading…', stopLabel = 'Stop', customClassName, icon, autoPlay = false, onPlay, onWordBoundary }) {
  const [status, setStatus] = useState('idle'); // idle | loading | playing
  const isLoading = status === 'loading';
  const isPlaying = status === 'playing';
  const voiceLang = resolveLang(text, lang);
  const isEnglish = voiceLang.startsWith('en');
  const [checked, setChecked] = useState({ lang: null, ok: false });
  const voiceAvailable = isEnglish || (checked.lang === voiceLang && checked.ok);
  const handle = useRef(null);

  // Tamil is only offered when a Tamil voice really exists (natural or on the device).
  useEffect(() => {
    if (isEnglish) return;
    let cancelled = false;
    const check = () => canNarrate(voiceLang).then(ok => { if (!cancelled) setChecked({ lang: voiceLang, ok }); });
    check();
    window.speechSynthesis?.addEventListener?.('voiceschanged', check);
    window.addEventListener(UNAVAILABLE_EVENT, check);
    return () => {
      cancelled = true;
      window.speechSynthesis?.removeEventListener?.('voiceschanged', check);
      window.removeEventListener(UNAVAILABLE_EVENT, check);
    };
  }, [voiceLang, isEnglish]);

  // Stop when the text changes (next card) or the button leaves the screen.
  useEffect(() => () => handle.current?.stop(), [text]);

  const speak = useCallback(() => {
    if (!voiceAvailable) return;
    onPlay?.();
    // Ends whatever was playing first, so that its ending can't undo "loading".
    stopNarration();
    setStatus('loading');
    handle.current = narrate({
      text,
      lang: voiceLang,
      onStart: () => setStatus('playing'),
      onEnd: () => setStatus('idle'),
      onWord: onWordBoundary,
    });
  }, [voiceAvailable, text, voiceLang, onPlay, onWordBoundary]);

  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (isPlaying) handle.current?.stop();
    // An impatient second tap must not cancel audio that is on its way.
    else if (!isLoading) speak();
  };

  // Lesson cards narrate themselves; a short delay lets the card animate in.
  useEffect(() => {
    if (!autoPlay || !text || !voiceAvailable) return;
    const id = setTimeout(speak, 300);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per new card
  }, [text, autoPlay, voiceAvailable]);

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!voiceAvailable}
      aria-busy={isLoading}
      title={voiceAvailable ? undefined : "Audio isn't available in this language on this device yet"}
      className={`${customClassName || `p-3 rounded-full ${isPlaying ? 'bg-rose-100 text-rose-600' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'} transition-all shadow-md active:scale-90`}${voiceAvailable ? '' : ' opacity-30 grayscale cursor-not-allowed pointer-events-none'}`}
      aria-label={!voiceAvailable ? "Audio unavailable" : isLoading ? "Loading audio" : isPlaying ? "Stop audio" : "Play sound"}
    >
      {isLoading ? <WpSpinner className="text-xl animate-spin" />
        : isPlaying ? <WpStop className="text-xl" /> : (icon || <WpVolumeUp className="text-xl" />)}
      {label && <span>{isLoading ? loadingLabel : isPlaying ? stopLabel : label}</span>}
    </button>
  );
}
