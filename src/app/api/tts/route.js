// src/app/api/tts/route.js
// Natural narration for lessons, quizzes and exams, using Gemini speech.
//
//   GET /api/tts              -> { available }
//   GET /api/tts?l=en&t=text  -> audio (cached)
//
// Text with Tamil in it is read by the fuller speech model first, because the
// light one sounds noticeably less natural in Tamil.
//
// Only the text itself is sent to the speech model: it reads out whatever it is
// given, so directions such as "read this like a teacher" would be spoken too.
//
// Children have no login session, so cost is bounded here instead: a length
// cap, a daily character budget (TTS_DAILY_CHAR_LIMIT) and a permanent cache
// so each line is only ever generated once.
import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { adminDb } from '@/lib/firebaseAdmin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Must match MAX_NEURAL_CHARS in utils/narrator.js.
const MAX_CHARS = 900;
const DAILY_CHAR_LIMIT = Number(process.env.TTS_DAILY_CHAR_LIMIT) || 100_000;
const VOICE = process.env.GEMINI_TTS_VOICE || 'Sulafat';
// Tried in order; the next one is used if a model isn't offered to this key.
const MODELS = process.env.GEMINI_TTS_MODEL
    ? [process.env.GEMINI_TTS_MODEL]
    : ['gemini-3.8-flash-lite-tts', 'gemini-2.5-flash-preview-tts'];
const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/;
const TAMIL_VOICE = process.env.GEMINI_TTS_TAMIL_VOICE || VOICE;
const TAMIL_MODELS = [...new Set([process.env.GEMINI_TTS_TAMIL_MODEL || 'gemini-3.8-flash-tts', ...MODELS])];
// Models that have answered "not found", so they aren't asked again.
const missing = new Set();
const memoryCache = new Map();
const MEMORY_LIMIT = 100;
const memoryUsage = { day: '', chars: 0 };

function remember(key, audio) {
    memoryCache.set(key, audio);
    if (memoryCache.size > MEMORY_LIMIT) memoryCache.delete(memoryCache.keys().next().value);
}

function cacheFile(key) {
    if (!adminDb) return null;
    const bucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || `${process.env.FIREBASE_ADMIN_PROJECT_ID}.firebasestorage.app`;
    return getStorage().bucket(bucket).file(`tts/${key}.wav`);
}

async function readCache(key) {
    if (memoryCache.has(key)) return memoryCache.get(key);
    try {
        const file = cacheFile(key);
        if (!file) return null;
        const [audio] = await file.download();
        remember(key, audio);
        return audio;
    } catch {
        return null;
    }
}

async function writeCache(key, audio) {
    remember(key, audio);
    try {
        await cacheFile(key)?.save(audio, { contentType: 'audio/wav', resumable: false });
    } catch (e) {
        console.warn('[tts] could not store audio:', e.message);
    }
}

async function withinBudget(chars) {
    const day = new Date().toISOString().slice(0, 10);
    if (!adminDb) {
        if (memoryUsage.day !== day) Object.assign(memoryUsage, { day, chars: 0 });
        if (memoryUsage.chars + chars > DAILY_CHAR_LIMIT) return false;
        memoryUsage.chars += chars;
        return true;
    }
    const ref = adminDb.doc(`ttsUsage/${day}`);
    return adminDb.runTransaction(async (tx) => {
        const used = (await tx.get(ref)).data()?.chars || 0;
        if (used + chars > DAILY_CHAR_LIMIT) return false;
        tx.set(ref, { chars: FieldValue.increment(chars) }, { merge: true });
        return true;
    });
}

// Gemini returns raw 16-bit PCM; browsers need a WAV header to play it.
function toWav(pcm, sampleRate) {
    const header = Buffer.alloc(44);
    header.write('RIFF', 0);
    header.writeUInt32LE(36 + pcm.length, 4);
    header.write('WAVEfmt ', 8);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20); // PCM
    header.writeUInt16LE(1, 22); // mono
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(sampleRate * 2, 28);
    header.writeUInt16LE(2, 32);
    header.writeUInt16LE(16, 34);
    header.write('data', 36);
    header.writeUInt32LE(pcm.length, 40);
    return Buffer.concat([header, pcm]);
}

// Resolves to { audio, temporary }, or null. `temporary` means a better model
// was only busy or slow, so this recording must not be kept.
async function synthesize(text, models, voiceName) {
    let temporary = false;
    for (const model of models) {
        if (missing.has(model)) continue;
        let part;
        try {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
                body: JSON.stringify({
                    contents: [{ parts: [{ text }] }],
                    generationConfig: {
                        responseModalities: ['AUDIO'],
                        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
                    },
                }),
                signal: AbortSignal.timeout(20_000),
            });
            if (!res.ok) {
                console.warn(`[tts] ${model} answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
                if (res.status === 404) missing.add(model);
                else if (res.status === 429 || res.status >= 500) temporary = true;
                continue;
            }
            part = (await res.json()).candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData;
        } catch (e) {
            console.warn(`[tts] ${model} failed: ${e.message}`);
            temporary = true;
            continue;
        }
        if (!part?.data) continue;
        let audio = Buffer.from(part.data, 'base64');
        if (audio.subarray(0, 4).toString() !== 'RIFF') {
            audio = toWav(audio, Number(/rate=(\d+)/.exec(part.mimeType || '')?.[1]) || 24000);
        }
        return { audio, temporary };
    }
    return null;
}

// Safari only plays media from servers that honour byte ranges.
function audioResponse(audio, range, temporary) {
    const headers = { 'Content-Type': 'audio/wav', 'Accept-Ranges': 'bytes' };
    const match = /^bytes=(\d*)-(\d*)$/.exec(range || '');
    if (match && (match[1] || match[2])) {
        const start = match[1] ? Number(match[1]) : Math.max(0, audio.length - Number(match[2]));
        const end = match[1] && match[2] ? Math.min(Number(match[2]), audio.length - 1) : audio.length - 1;
        if (start > end) {
            return new NextResponse(null, { status: 416, headers: { 'Content-Range': `bytes */${audio.length}` } });
        }
        return new NextResponse(audio.subarray(start, end + 1), {
            status: 206,
            headers: {
                ...headers,
                'Content-Range': `bytes ${start}-${end}/${audio.length}`,
                'Content-Length': String(end - start + 1),
            },
        });
    }
    const caching = temporary ? { 'Cache-Control': 'no-store' } : {
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Netlify-CDN-Cache-Control': 'public, durable, max-age=31536000, immutable',
        'Netlify-Vary': 'query',
    };
    return new NextResponse(audio, {
        headers: { ...headers, ...caching, 'Content-Length': String(audio.length) },
    });
}

const fail = (status, error) => NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const text = searchParams.get('t')?.trim();
    const available = !!process.env.GEMINI_API_KEY;

    if (text === undefined) {
        return NextResponse.json({ available }, { headers: { 'Cache-Control': 'no-store' } });
    }
    if (!available) return fail(503, 'Narration is not configured.');
    if (request.headers.get('sec-fetch-site') === 'cross-site') return fail(403, 'Forbidden.');

    if (!text || text.length > MAX_CHARS) return fail(400, 'Invalid text.');

    try {
        const tamil = TAMIL_SCRIPT.test(text);
        const voice = tamil ? TAMIL_VOICE : VOICE;
        const version = tamil ? 'v3' : 'v2';
        const key = createHash('sha256').update(`${version}|${voice}|${text}`).digest('hex');
        let audio = await readCache(key);
        let temporary = false;
        if (!audio) {
            if (!(await withinBudget(text.length))) return fail(429, 'Daily narration limit reached.');
            const made = await synthesize(text, tamil ? TAMIL_MODELS : MODELS, voice);
            if (!made) return fail(502, 'Could not create audio.');
            ({ audio, temporary } = made);
            if (!temporary) await writeCache(key, audio);
        }
        return audioResponse(audio, request.headers.get('range'), temporary);
    } catch (e) {
        console.error('[tts]', e);
        return fail(500, 'Could not create audio.');
    }
}
