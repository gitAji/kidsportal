// Shows Tamil course material in English. The child is learning Tamil, so the
// Tamil being taught or tested stays in Tamil script.
import { NextResponse } from 'next/server';
import { GoogleGenAI, Type } from "@google/genai";
import { safeErrorResponse } from '@/lib/apiError';
import { missingGeminiKeyResponse } from '@/lib/geminiAuth';
import { guardAi } from '@/lib/aiGuard';

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const model = "gemini-2.5-flash-lite";
const MAX_CHARS = 20_000;
const MAX_QUESTIONS = 50;

const RULES = `You translate material from a Tamil-language course for children into simple English.
The child is learning Tamil, so keep in Tamil script every letter, word, phrase or sentence they are being taught or asked about, such as letters being listed or a quoted word.
Where it helps, add how it sounds or what it means in brackets, for example: அம்மா (amma, mother).
Translate everything else into English.`;

const LESSON_RULES = `Keep the line breaks and the same number of sentences. Respond ONLY with the translated text.`;

const QUESTION_RULES = `These are quiz questions. Return one entry for each question, in the same order, with exactly the same number of options in the same order.
An option that is a Tamil letter, word or sentence being tested stays exactly as it is, with nothing added.
Translate options that are explanations or ordinary words into English.
Never add a meaning or pronunciation that gives the answer away.`;

const SCHEMA = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            questionText: { type: Type.STRING },
            passage: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["questionText"],
    },
};

async function translate(prompt, config) {
    const response = await ai.models.generateContent({ model, contents: prompt, config: { temperature: 0.2, ...config } });
    return response.text?.trim();
}

export async function POST(request) {
    const refused = await guardAi(request, 'translate', 100);
    if (refused) return refused;
    const missingKey = missingGeminiKeyResponse();
    if (missingKey) return missingKey;

    try {
        const { text, questions } = await request.json();
        const isQuiz = Array.isArray(questions);
        const source = isQuiz ? JSON.stringify(questions) : text;
        if (!source || typeof source !== 'string' || source.length > MAX_CHARS || (isQuiz && (!questions.length || questions.length > MAX_QUESTIONS))) {
            return NextResponse.json({ error: 'Nothing to translate, or too much at once.' }, { status: 400 });
        }

        if (!isQuiz) {
            const translatedText = await translate(`${RULES}\n${LESSON_RULES}\n\nText:\n${source}`);
            if (!translatedText) throw new Error('empty translation');
            return NextResponse.json({ translatedText });
        }

        const reply = JSON.parse(await translate(`${RULES}\n${QUESTION_RULES}\n\nQuestions:\n${source}`, { responseMimeType: "application/json", responseSchema: SCHEMA }));
        if (!Array.isArray(reply) || reply.length !== questions.length) throw new Error('translation lost a question');
        return NextResponse.json({ questions: reply });

    } catch (error) {
        return safeErrorResponse('Translation Error:', error, 'Failed to translate text.');
    }
}
