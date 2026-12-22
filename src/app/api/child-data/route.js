import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { authorizeChild } from '@/lib/childAccess';
import { safeErrorResponse } from '@/lib/apiError';

// Children have no Firebase Auth account, so Firestore rules refuse them. The
// learning zone reads its progress and records screen time through here.
const MAX_HISTORY = 60;
const MAX_MINUTES_PER_CALL = 5; // the timer reports every 30 seconds

export async function POST(request) {
    try {
        const { parentUid, childId, action, limit, dateKey, minutes } = await request.json();
        const { denied } = await authorizeChild(request, parentUid, childId);
        if (denied) return denied;

        const statsRef = adminDb.doc(`childStats/${childId}`);

        if (action === 'stats') {
            const snap = await statsRef.get();
            return Response.json({ stats: snap.data() || {} });
        }

        if (action === 'history') {
            const count = Math.min(Math.max(Number.parseInt(limit, 10) || 1, 1), MAX_HISTORY);
            const snap = await statsRef.collection('taskHistory').orderBy('timestamp', 'desc').limit(count).get();
            return Response.json({ history: snap.docs.map((d) => ({ id: d.id, ...d.data() })) });
        }

        if (action === 'addTime') {
            // Only ever adds: a child can't lower their own screen time.
            if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || !(minutes > 0 && minutes <= MAX_MINUTES_PER_CALL)) {
                return Response.json({ error: 'Invalid request.' }, { status: 400 });
            }
            await statsRef.set({
                timeUsage: { [dateKey]: FieldValue.increment(minutes) },
                updatedAt: FieldValue.serverTimestamp(),
            }, { merge: true });
            return Response.json({ ok: true });
        }

        return Response.json({ error: 'Invalid request.' }, { status: 400 });
    } catch (error) {
        return safeErrorResponse('Child data error:', error, 'Failed to load progress.');
    }
}
