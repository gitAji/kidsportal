'use client';
// Tamil course material is shown in Tamil. A child can switch it to English,
// with the Tamil being learned kept in Tamil; the choice is remembered.
import { useCallback, useEffect, useState } from 'react';
import { aiHeaders } from './apiClient';

const keyFor = (childId) => `kp_tamil_english_${childId || ''}`;

export function useEnglishChoice(childId) {
  const [english, setEnglish] = useState(false);
  useEffect(() => { setEnglish(localStorage.getItem(keyFor(childId)) === 'on'); }, [childId]);
  const choose = useCallback((on) => {
    localStorage.setItem(keyFor(childId), on ? 'on' : 'off');
    setEnglish(on);
  }, [childId]);
  return [english, choose];
}

const cache = new Map();

async function request(body) {
  const res = await fetch('/api/translate', { method: 'POST', headers: await aiHeaders(), body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !(data.translatedText || data.questions)) throw new Error(data.error || 'no translation');
  return data;
}

/** Translates { text } or { questions }; pass null while English is off. */
export function useTranslation(payload) {
  const body = payload ? JSON.stringify(payload) : null;
  const [state, setState] = useState({ body: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!body) return;
    let cancelled = false;
    setState({ body: null });
    if (!cache.has(body)) cache.set(body, request(body));
    cache.get(body)
      .then((data) => { if (!cancelled) setState({ body, data }); })
      .catch(() => { cache.delete(body); if (!cancelled) setState({ body, failed: true }); });
    return () => { cancelled = true; };
  }, [body, attempt]);

  const done = !!body && state.body === body;
  return {
    data: done ? state.data || null : null,
    failed: done && !!state.failed,
    loading: !!body && !done,
    retry: () => setAttempt((n) => n + 1),
  };
}
