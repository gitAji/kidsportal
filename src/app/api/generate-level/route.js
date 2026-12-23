import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebaseAdmin';
import { GoogleGenAI } from "@google/genai";
import dbData from '@/app/data/db.json';
import { mergeLevels, nextLevelNumber } from '@/app/utils/levels';
import { safeErrorResponse } from '@/lib/apiError';
import { missingGeminiKeyResponse } from '@/lib/geminiAuth';
import { guardAi } from '@/lib/aiGuard';

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const subjectDisplayNames = {
    english: 'English',
    math: 'Math',
    science: 'Science',
    tamil: 'Tamil',
    computerscience: 'Computer Science',
    coding: 'Coding',
    lifeskills: 'Life Skills',
};

function getSubjectDisplayName(subjectId) {
    const prefix = (subjectId || '').replace(/-\d+$/, '').toLowerCase();
    return subjectDisplayNames[prefix] || prefix;
}

// Existing levels for this grade+subject, Firestore first (includes any
// previously AI-generated bonus levels) with a local db.json fallback —
// mirrors the read pattern already used by the subject/level pages.
async function getExistingLevels(gradeId, subjectId) {
    const snap = await adminDb.collection('levels').where('subjectId', '==', subjectId).get();
    const saved = snap.docs
        .map(doc => doc.data())
        .filter(l => l.gradeId === gradeId);

    const gradeData = dbData.grades.find(g => g.gradeId === gradeId);
    const subject = gradeData?.subjects?.find(s => s.subjectId === subjectId);
    return mergeLevels(subject?.levels, saved);
}

// Generate a brand-new curriculum level (lesson + quiz + exam) once a
// student has finished every existing level in a subject, so there's
// always somewhere further to go instead of a dead end.
export async function POST(request) {
    const refused = await guardAi(request, 'generate-level', 10);
    if (refused) return refused;
    const missingKey = missingGeminiKeyResponse();
    if (missingKey) return missingKey;

    try {
        const { gradeId, subjectId } = await request.json();

        if (!gradeId || !subjectId) {
            return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
        }

        // Only real grade and subject pairs may create levels.
        const known = dbData.grades.find(g => g.gradeId === gradeId)?.subjects?.some(s => s.subjectId === subjectId);
        if (!known) {
            return NextResponse.json({ error: 'Unknown grade or subject' }, { status: 400 });
        }

        const existingLevels = await getExistingLevels(gradeId, subjectId);
        const levelId = `${subjectId}-level-${nextLevelNumber(existingLevels)}`;
        const coveredTopics = existingLevels.map(l => l.levelName).filter(Boolean);
        const lastModule = existingLevels[existingLevels.length - 1]?.moduleName || null;
        const parsedGradeNumber = parseInt(gradeId.replace(/\D/g, ''), 10);
        const gradeNumber = Number.isNaN(parsedGradeNumber) ? '' : parsedGradeNumber;
        const gradeLabel = gradeNumber === 0 ? 'Preschool' : `Grade ${gradeNumber}`;
        const subjectName = getSubjectDisplayName(subjectId);
        const isTamil = subjectId.toLowerCase().includes('tamil');
        // Preschool (grade-0) and Grade 1-3 kids are still learning to
        // type/spell, so keep their questions tap-to-select only instead of
        // testing typing ability.
        const questionTypeRule = gradeNumber !== '' && gradeNumber <= 3
            ? 'Every question must be type "multiple-choice" (4 options) — this grade is still learning to type and spell, so there must be NO "identification" (typed-answer) questions at all.'
            : 'Keep a healthy mix of "multiple-choice" and "identification" question types across the quiz and exam.';

        const prompt = `You are an expert curriculum designer creating the NEXT level for a ${subjectName} course for ${gradeLabel} students (age-appropriate for that grade).

This student has already completed every existing level in this subject, so this is bonus/extension content that continues their learning journey. It must be a NEW topic, appropriately harder or a natural next step after what they've already covered.

Topics already covered (do NOT repeat these): ${coveredTopics.length ? coveredTopics.join(', ') : 'none yet'}.
${lastModule ? `The most recent module was "${lastModule}" — you may continue it or start a fitting new module.` : ''}
${isTamil ? 'Write the lesson and questions in the same bilingual style as the rest of this course: primarily Tamil script for the language content and terms, with short English glosses in parentheses where helpful, exactly like a Tamil-language lesson for this grade would already read.' : ''}

Generate exactly one new level with:
- levelName: a short, specific topic title (e.g. "Fractions of Shapes")
- moduleName: a module grouping label (e.g. "Module 5: ...") — reuse the current module name if this topic still fits it, otherwise name the next module
- badgeEmoji: one single emoji that fits the topic
- lessonContent: 2-4 sentences teaching the concept clearly, with at least one worked example, matching the tone of a friendly children's course
- quizQuestions: exactly 4 questions practicing the concept, each with a questionText, a type of either "multiple-choice" (with exactly 4 options) or "identification" (typed answer, no options), and the correctAnswer
- examQuestions: exactly 5 questions that are somewhat harder than the quiz, same type/options/correctAnswer shape

${questionTypeRule}`;

        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
            config: {
                temperature: 0.8,
                responseMimeType: "application/json",
                responseSchema: {
                    type: "object",
                    properties: {
                        levelName: { type: "string" },
                        moduleName: { type: "string" },
                        badgeEmoji: { type: "string" },
                        lessonContent: { type: "string" },
                        quizQuestions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    questionText: { type: "string" },
                                    type: { type: "string" },
                                    options: { type: "array", items: { type: "string" } },
                                    correctAnswer: { type: "string" }
                                },
                                required: ["questionText", "type", "correctAnswer"]
                            }
                        },
                        examQuestions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    questionText: { type: "string" },
                                    type: { type: "string" },
                                    options: { type: "array", items: { type: "string" } },
                                    correctAnswer: { type: "string" }
                                },
                                required: ["questionText", "type", "correctAnswer"]
                            }
                        }
                    },
                    required: ["levelName", "moduleName", "lessonContent", "quizQuestions", "examQuestions"]
                }
            }
        });
        const generated = JSON.parse(result.text);

        const newLevel = {
            levelId,
            gradeId,
            subjectId,
            levelName: generated.levelName,
            moduleName: generated.moduleName,
            badgeEmoji: generated.badgeEmoji || '⭐',
            isLocked: false,
            isAiGenerated: true,
            tasks: [
                {
                    taskId: `${levelId}-lesson`,
                    taskName: `Lesson: ${generated.levelName}`,
                    type: 'lesson',
                    content: generated.lessonContent,
                    questions: [],
                },
                {
                    taskId: `${levelId}-quiz`,
                    taskName: 'Practice Quiz',
                    type: 'quiz',
                    timeLimit: 180,
                    content: "Let's practice what we just learned!",
                    questions: (generated.quizQuestions || []).map((q, i) => ({
                        questionId: `${levelId}-quiz-q${i + 1}`,
                        questionText: q.questionText,
                        correctAnswer: q.correctAnswer,
                        type: q.type,
                        ...(q.type === 'multiple-choice' ? { options: q.options } : {}),
                    })),
                },
                {
                    taskId: `${levelId}-exam`,
                    taskName: 'Level Challenge!',
                    type: 'exam',
                    timeLimit: 300,
                    content: 'Time to show what you know!',
                    questions: (generated.examQuestions || []).map((q, i) => ({
                        questionId: `${levelId}-exam-q${i + 1}`,
                        questionText: q.questionText,
                        correctAnswer: q.correctAnswer,
                        type: q.type,
                        ...(q.type === 'multiple-choice' ? { options: q.options } : {}),
                    })),
                },
            ],
        };

        await adminDb.collection('levels').doc(`${gradeId}_${subjectId}_${levelId}`).set(newLevel);

        return NextResponse.json(newLevel);
    } catch (error) {
        return safeErrorResponse('Level Generation Error:', error, 'Failed to generate level.');
    }
}
