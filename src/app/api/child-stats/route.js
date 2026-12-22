// src/app/api/child-stats/route.js
// API route for reading and writing child stats & achievements
// Uses Admin SDK to bypass Firestore security rules (children have no Auth session)
import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebaseAdmin';
import { authorizeChild } from '@/lib/childAccess';
import { FieldValue } from 'firebase-admin/firestore';
import { safeErrorResponse } from '@/lib/apiError';
import { mergeProgress } from '@/app/utils/progress';

// GET — Fetch stats + achievements for a child
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const childId = searchParams.get('childId');
        const parentUid = searchParams.get('parentUid');

        const { denied } = await authorizeChild(request, parentUid, childId);
        if (denied) return denied;

        // Fetch stats
        const statsDoc = await adminDb.doc(`childStats/${childId}`).get();
        const stats = statsDoc.exists ? statsDoc.data() : {};

        // Fetch achievements
        const achSnap = await adminDb.collection('achievements')
            .where('childId', '==', childId)
            .get();
        const achievements = achSnap.docs.map(d => d.data());

        return NextResponse.json({ stats, achievements });
    } catch (error) {
        return safeErrorResponse('Child stats GET error:', error, 'Failed to load stats.');
    }
}

// POST — Save stats and/or record new achievements
export async function POST(request) {
    try {
        const { childId, parentUid, stats, newAchievements, sessionHistory, taskId, attemptNumber, isRetake, subjectId, levelId, score, type, taskName } = await request.json();

        const { denied } = await authorizeChild(request, parentUid, childId);
        if (denied) return denied;

        const statsRef = adminDb.doc(`childStats/${childId}`);
        await adminDb.runTransaction(async (t) => {
            let progress = null;
            if (stats) {
                const saved = (await t.get(statsRef)).data() || {};
                // Screen time and bonus minutes are never taken from this payload.
                const { timeUsage: _timeUsage, timeBonus: _timeBonus, ...incoming } = stats;
                const { timeUsage: _savedUsage, timeBonus: _savedBonus, ...existing } = saved;
                progress = mergeProgress(existing, incoming);
                const finished = (list, item) => (item ? [...new Set([...list, item])] : list);
                progress.completedTasks_list = finished(progress.completedTasks_list, taskId);
                progress.levelsCompleted = finished(progress.levelsCompleted, levelId);
                progress.uniqueLevelsCompleted = progress.levelsCompleted.length;
            }

            // 1. Save detailed stats to childStats collection
            if (progress) {
                t.set(statsRef, {
                    ...progress,
                    updatedAt: FieldValue.serverTimestamp(),
                }, { merge: true });

                // 2. Sync to Child Profile for Parent Dashboard & Reports
                // We update points, level, and stars in the child document
                const childRef = adminDb.doc(`users/${parentUid}/children/${childId}`);

                // Map our recordTaskCompletion stats to the child document fields
                const syncData = {
                    points: progress.totalScore || 0,
                    level: progress.currentLevel || 1,
                    stars: progress.totalStars || 0,
                    lastActive: FieldValue.serverTimestamp()
                };

                // If we have task info, record it in the assignedTasks array (even if it wasn't pre-assigned)
                if (taskId || stats.taskId) {
                    const taskEntry = {
                        taskId: taskId || stats.taskId,
                        taskName: taskName || stats.taskName || taskId || stats.taskId, // fallback
                        subjectId: subjectId || stats.subjectId || 'unknown_subject',
                        levelId: levelId || stats.levelId || 'unknown_level',
                        status: 'completed',
                        completedAt: new Date().toISOString(),
                        score: score ?? stats.score ?? 0,
                        type: type || stats.type || 'task',
                        attemptNumber: attemptNumber || 1,
                        isRetake: !!isRetake
                    };

                    // Use FieldValue.arrayUnion to add to assignedTasks
                    syncData.assignedTasks = FieldValue.arrayUnion(taskEntry);
                }

                t.set(childRef, syncData, { merge: true });
            }

            // Record new achievements
            if (newAchievements && newAchievements.length > 0) {
                for (const ach of newAchievements) {
                    const achRef = adminDb.doc(`achievements/${childId}_${ach.id}`);
                    t.set(achRef, {
                        childId,
                        achievementId: ach.id,
                        name: ach.name,
                        emoji: ach.emoji,
                        unlockedAt: FieldValue.serverTimestamp(),
                    });
                }
            }

            // Record user interaction history for AI analysis
            if (sessionHistory && sessionHistory.length > 0) {
                const historyRef = adminDb.collection(`childStats/${childId}/taskHistory`).doc();
                t.set(historyRef, {
                    taskId: taskId || (stats && stats.taskId) || "unknown_task",
                    subjectId: subjectId || (stats && stats.subjectId) || "unknown_subject",
                    levelId: levelId || (stats && stats.levelId) || "unknown_level",
                    taskName: taskName || (stats && stats.taskName) || null,
                    timestamp: FieldValue.serverTimestamp(),
                    history: sessionHistory,
                    score: score ?? (stats && stats.score) ?? 0,
                    type: type || (stats && stats.type) || "task",
                    attemptNumber: attemptNumber || 1,
                    isRetake: !!isRetake
                });
            }
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        return safeErrorResponse('Child stats POST error:', error, 'Failed to save stats.');
    }
}
