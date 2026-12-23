import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebaseAdmin';
import { authorizeChild } from '@/lib/childAccess';
import { GoogleGenAI } from "@google/genai";
import { safeErrorResponse } from '@/lib/apiError';
import { missingGeminiKeyResponse } from '@/lib/geminiAuth';
import { guardAi } from '@/lib/aiGuard';

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const model = "gemini-2.5-flash-lite";

// Create a customized task based on child past performance using Vertex AI / Gemini
export async function POST(request) {
    const refused = await guardAi(request, 'generate-task', 40);
    if (refused) return refused;
    const missingKey = missingGeminiKeyResponse();
    if (missingKey) return missingKey;

    try {
        const { gradeId, subjectId, levelId, taskId, childId, parentUid } = await request.json();

        if (!gradeId || !subjectId || !levelId || !taskId) {
            return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
        }

        let pastPerformanceContext = "";

        // Fetch past task history for context if childId is provided
        if (childId && !(await authorizeChild(request, parentUid, childId)).denied) {
            // We limit to 3 but do not order by timestamp yet to avoid the missing composite index error
            const historySnap = await adminDb.collection(`childStats/${childId}/taskHistory`)
                .where('subjectId', '==', subjectId)
                .limit(3)
                .get();

            if (!historySnap.empty) {
                pastPerformanceContext = "Here is the student's recent performance on similar tasks:\\n";
                historySnap.docs.forEach(doc => {
                    const data = doc.data();
                    pastPerformanceContext += `- Score: ${data.score}. Interactions: ${JSON.stringify(data.history?.map(h => ({ q: h.question, correct: h.isCorrect })) || [])}\\n`;
                });
                pastPerformanceContext += "Use this to adjust the difficulty of the next questions.\\n";
            }
        }

        let researchContext = "";
        // Fetch Level details for research context
        const levelRefId = `${gradeId}_${subjectId}_${levelId}`;
        const levelDoc = await adminDb.collection('levels').doc(levelRefId).get();
        if (levelDoc.exists) {
            researchContext = levelDoc.data().researchContext || "";
        }

        // Grade 1-3 kids are still learning to type/spell, so a typed-answer
        // question tests typing as much as the actual concept — keep their
        // tasks tap-to-select only. Older grades keep the existing mix.
        const gradeNumber = parseInt(String(gradeId).replace(/\D/g, ''), 10) || 0;
        const questionTypeInstruction = gradeNumber >= 0 && gradeNumber <= 3
            ? `2. type: Always "multiple-choice" — this grade is still learning to type and spell, so every question must be tap-to-select, never typed.`
            : `2. type: Either "multiple-choice" or "identification" (where they type the answer). Ensure a mix of both.`;

        const prompt = `You are an expert AI tutor creating a micro-task for a student in ${gradeId}.
The subject is ${subjectId}.
The task is part of level: ${levelId}, task: ${taskId}.

${researchContext ? `RESEARCH CONTEXT: ${researchContext}\nUse the above research-driven concepts to inform the question themes and vocabulary.` : ''}

${pastPerformanceContext}

Generate a short educational task with exactly 3 questions.
For each question, provide:
1. questionText: A fun, engaging question.
${questionTypeInstruction}
3. options: Array of exactly 4 strings if multiple-choice. Omit this if identification.
4. correctAnswer: The correct answer string.`;

        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
            config: {
                temperature: 0.7,
                responseMimeType: "application/json",
                responseSchema: {
                    type: "object",
                    properties: {
                        taskName: { type: "string" },
                        description: { type: "string" },
                        type: { type: "string" },
                        timeLimit: { type: "number" },
                        questions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    questionText: { type: "string" },
                                    type: { type: "string" },
                                    options: {
                                        type: "array",
                                        items: { type: "string" }
                                    },
                                    correctAnswer: { type: "string" }
                                },
                                required: ["questionText", "type", "correctAnswer"]
                            }
                        }
                    },
                    required: ["taskName", "description", "type", "questions"]
                }
            }
        });
        const generatedTask = JSON.parse(result.text);

        // Ensure we stamp it with the requested IDs
        generatedTask.taskId = taskId;
        generatedTask.isAiGenerated = true;

        return NextResponse.json(generatedTask);

    } catch (error) {
        return safeErrorResponse('Task Generation Error:', error, 'Failed to generate task.');
    }
}
