'use client';
// The words of the lesson on screen in the parent's chosen language. Anything
// without a translation stays in English.
import { useEffect, useState } from 'react';
import { aiHeaders } from './apiClient';
import { isLanguageCourse, LESSON_LANGUAGES } from '@/lib/lessonLanguages';

const cache = new Map();
const TIMEOUT = 30_000;

async function request(body) {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), TIMEOUT);
    try {
        const res = await fetch('/api/lesson-translation', { method: 'POST', headers: await aiHeaders(), body, signal: stop.signal });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.translations) throw new Error(data.error || 'no translation');
        return data.translations;
    } finally {
        clearTimeout(timer);
    }
}

function useWords(payload, attempt) {
    const body = payload ? JSON.stringify(payload) : null;
    const [state, setState] = useState({ body: null });

    useEffect(() => {
        if (!body) return;
        let cancelled = false;
        setState({ body: null });
        if (!cache.has(body)) cache.set(body, request(body));
        cache.get(body)
            .then((words) => { if (!cancelled) setState({ body, words }); })
            .catch(() => { cache.delete(body); if (!cancelled) setState({ body, failed: true }); });
        return () => { cancelled = true; };
    }, [body, attempt]);

    const done = !!body && state.body === body;
    return { words: done ? state.words : null, failed: done && !!state.failed, loading: !!body && !done };
}

// With a taskId it translates that lesson; without one, the titles in the subject.
export function useLessonTranslation({ childUser, subjectId, levelId, taskId }) {
    const chosen = LESSON_LANGUAGES[childUser?.learningLanguage];
    // The English and Tamil courses are learnt in their own language.
    const language = chosen && !isLanguageCourse(subjectId) && !/tamil/i.test(String(taskId || '')) ? chosen : null;
    const [attempt, setAttempt] = useState(0);
    const labels = useWords(language ? { language: language.code, labels: true } : null, attempt);
    const lesson = useWords(language && childUser?.gradeId ? {
        language: language.code,
        gradeId: childUser.gradeId,
        subjectId: decodeURIComponent(subjectId),
        ...(taskId ? { levelId: decodeURIComponent(levelId), taskId: decodeURIComponent(taskId) } : { names: true }),
    } : null, attempt);

    return {
        language,
        // Screen words, and the translated lesson or titles, keyed by the English.
        words: labels.words || lesson.words ? { ...labels.words, ...lesson.words } : undefined,
        // The translation of the lesson's own text, or undefined.
        look: (text) => (text ? lesson.words?.[text] : undefined),
        translated: !!lesson.words,
        loading: labels.loading || lesson.loading,
        failed: labels.failed || lesson.failed,
        retry: () => setAttempt((n) => n + 1),
    };
}
