import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { authorizeChild } from '@/lib/childAccess';
import { checkPin } from '@/lib/childPassword';
import { safeErrorResponse } from '@/lib/apiError';
import { getTimeStatus } from '@/app/utils/timeLimits';

// A grown-up standing next to the child types the parent PIN in the learning
// zone to give more time, open it outside learning hours, or unlock a level.
const CHOICES = { time: [15, 30, 60], hours: [30, 60] };
const DAY_MS = 24 * 60 * 60 * 1000;
const fail = (error, status = 400) => Response.json({ error }, { status });

export async function POST(request) {
    try {
        const { parentUid, childId, pin, action, minutes, dateKey, level } = await request.json();
        const { denied, ref, child } = await authorizeChild(request, parentUid, childId);
        if (denied) return denied;

        // Checked before the PIN, so a bad request doesn't use up a try.
        const valid = action === 'level'
            ? typeof level === 'string' && /^[^/]{1,100}\/[^/]{1,100}$/.test(level)
            : CHOICES[action]?.includes(minutes);
        // The child's own calendar day, which is never far from ours.
        const day = /^\d{4}-\d{2}-\d{2}$/.test(dateKey) ? new Date(`${dateKey}T12:00:00`) : null;
        if (!valid || (action === 'time' && !(Math.abs(day - Date.now()) < 2 * DAY_MS))) return fail('Invalid request.');

        const problem = await checkPin(parentUid, String(pin || ''));
        if (problem) return fail(problem.error, problem.status);

        if (action === 'level') {
            await ref.update({ unlockedLevels: FieldValue.arrayUnion(level) });
            return Response.json({ level });
        }

        if (action === 'hours') {
            const openUntil = Date.now() + minutes * 60000;
            await ref.update({ 'learningSchedule.openUntil': openUntil });
            return Response.json({ openUntil });
        }

        const statsRef = adminDb.doc(`childStats/${childId}`);
        await adminDb.runTransaction(async (t) => {
            const stats = (await t.get(statsRef)).data() || {};
            const now = getTimeStatus({ timeLimits: child.timeLimits, timeUsage: stats.timeUsage, timeBonus: stats.timeBonus }, day);
            // Time already run over is made up too, so "15 minutes" means 15 more.
            const over = Math.max(0,
                now.dailyLimitMinutes && now.dailyUsedMinutes - now.dailyLimitMinutes,
                now.weeklyLimitMinutes && now.weeklyUsedMinutes - now.weeklyLimitMinutes);
            t.set(statsRef, {
                timeBonus: { [dateKey]: FieldValue.increment(minutes + Math.ceil(over)) },
                updatedAt: FieldValue.serverTimestamp(),
            }, { merge: true });
            t.update(ref, { timeExtensionRequest: null });
        });
        return Response.json({ ok: true });
    } catch (error) {
        return safeErrorResponse('Parent unlock error:', error, 'Could not unlock. Please try again.');
    }
}
