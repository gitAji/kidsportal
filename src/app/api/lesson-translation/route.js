// Lessons in the parent's chosen language, translated the first time someone
// opens them and saved for everyone after that.
//
// The request only names a lesson. The text is looked up here, so nothing a
// caller sends can end up in the shared copy.
import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { GoogleGenAI, Type } from '@google/genai';
import db from '../../data/db.json';
import { adminDb } from '@/lib/firebaseAdmin';
import { guardAi } from '@/lib/aiGuard';
import { missingGeminiKeyResponse } from '@/lib/geminiAuth';
import { safeErrorResponse } from '@/lib/apiError';
import { isLanguageCourse, lessonLanguage } from '@/lib/lessonLanguages';
import { labelStrings, lessonStrings, nameStrings } from '@/lib/lessonStrings';
import { assessmentTask, isAssessmentLevel } from '@/app/utils/assessments';
import { isBonusLevel, isOldSeedLevel } from '@/app/utils/levels';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MODEL = process.env.LESSON_TRANSLATION_MODEL || 'gemini-3.5-flash-lite';
const BATCH_CHARS = 6000;
const BATCH_ITEMS = 60;
// How often a text the model skipped is asked for again.
const MAX_TRIES = 3;
const memory = new Map();

const fail = (error, status) => NextResponse.json({ error }, { status });
const findSubject = (gradeId, subjectId) => db.grades.find((g) => g.gradeId === gradeId)?.subjects?.find((s) => s.subjectId === subjectId);
const isId = (value) => typeof value === 'string' && /^[^/]{1,120}$/.test(value);

// The same lesson the page shows: a saved level first, then the built-in one.
async function findTask({ gradeId, subjectId, levelId, taskId }) {
    const subject = findSubject(gradeId, subjectId);
    if (isAssessmentLevel(levelId)) return assessmentTask(subject, gradeId, taskId);
    const level = subject?.levels?.find((l) => l.levelId === levelId);
    if (adminDb) {
        const saved = (await adminDb.doc(`levels/${gradeId}_${subjectId}_${levelId}`).get()).data();
        if (saved && !(level && (isBonusLevel(saved) || isOldSeedLevel(saved)))) {
            const task = saved.tasks?.find((t) => t.taskId === taskId);
            if (task) return task;
        }
    }
    return level?.tasks?.find((t) => t.taskId === taskId) || null;
}

function batches(strings) {
    const list = [[]];
    let size = 0;
    strings.forEach((text, id) => {
        const current = list[list.length - 1];
        if (current.length && (current.length >= BATCH_ITEMS || size + text.length > BATCH_CHARS)) {
            list.push([]);
            size = 0;
        }
        list[list.length - 1].push({ id, text });
        size += text.length;
    });
    return list;
}

const holes = (text) => (text.match(/\{\w+\}|_{3,}/g) || []).sort().join();

async function translateAll(strings, language) {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const out = new Array(strings.length).fill(null);
    const results = await Promise.allSettled(batches(strings).map(async (items) => {
        const prompt = `Translate these texts from a children's school lesson from English into ${language}.
Use simple, natural words a child understands.
Keep numbers, mathematics, program code, names, emoji, line breaks, {placeholders} and blanks like _____ exactly as they are.
Keep the same number of sentences. Do not add explanations or hints.
Where a text asks about an English word or letter, keep that word or letter in English.
Return every item with its id.

${JSON.stringify(items)}`;
        const response = await ai.models.generateContent({
            model: MODEL,
            contents: prompt,
            // No temperature or thinking settings: models differ on which they
            // accept, and one they refuse fails every translation.
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.OBJECT, properties: { id: { type: Type.INTEGER }, text: { type: Type.STRING } }, required: ['id', 'text'] },
                },
            },
        });
        const wanted = new Set(items.map((item) => item.id));
        for (const { id, text } of JSON.parse(response.text)) {
            if (wanted.has(id) && text?.trim() && holes(text) === holes(strings[id])) out[id] = text;
        }
    }));
    // One failed batch doesn't throw away the others, which are already paid for.
    if (results.every((r) => r.status === 'rejected')) throw results[0].reason;
    return out;
}

export async function POST(request) {
    try {
        const body = await request.json().catch(() => ({}));
        const language = lessonLanguage(body.language);
        if (!language) return fail('That language is not offered.', 400);

        let strings;
        if (body.labels) {
            strings = labelStrings();
        } else if (body.names) {
            if (isLanguageCourse(body.subjectId)) return fail('Language courses stay in their own language.', 400);
            const subject = findSubject(body.gradeId, body.subjectId);
            if (!subject) return fail('Subject not found.', 404);
            strings = nameStrings(subject);
        } else {
            const { gradeId, subjectId, levelId, taskId } = body;
            if (![gradeId, subjectId, levelId, taskId].every(isId) || !/^grade-\d+$/.test(gradeId)) return fail('Which lesson?', 400);
            if (isLanguageCourse(subjectId)) return fail('Language courses stay in their own language.', 400);
            const task = await findTask(body);
            if (!task) return fail('Lesson not found.', 404);
            strings = lessonStrings(task);
        }

        // Keyed by the text itself, so an edited lesson is translated again.
        const key = createHash('sha256').update(JSON.stringify([MODEL, language.code, strings])).digest('hex');
        const saved = adminDb?.doc(`lessonTranslations/${key}`);
        let record = memory.get(key) || (await saved?.get())?.data();
        const complete = record?.items.every(Boolean);
        if (!record || (!complete && record.tries < MAX_TRIES)) {
            const refused = await guardAi(request, 'lesson-translation', 200);
            const missingKey = !refused && missingGeminiKeyResponse();
            // With something saved already, show that instead of an error.
            if (!record && (refused || missingKey)) return refused || missingKey;
            if (!refused && !missingKey) {
                const items = strings.map((_, i) => record?.items[i] || null);
                const missing = strings.map((_, i) => i).filter((i) => !items[i]);
                const fresh = await translateAll(missing.map((i) => strings[i]), language.name);
                missing.forEach((at, i) => { items[at] = fresh[i]; });
                record = { language: language.code, items, tries: (record?.tries || 0) + 1, createdAt: new Date() };
                await saved?.set(record).catch((e) => console.error('[lesson-translation] not saved', e.message));
                memory.set(key, record);
                if (memory.size > 200) memory.delete(memory.keys().next().value);
            }
        }
        const { items } = record;
        const translations = Object.fromEntries(strings.map((text, i) => [text, items[i]]).filter(([, found]) => found));
        return NextResponse.json({ translations });
    } catch (error) {
        return safeErrorResponse('Lesson translation:', error, 'Could not translate the lesson.');
    }
}
