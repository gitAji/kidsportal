import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { notifyUser } from '@/lib/notify';

// A child's "Ask For More Time" goes through the server because children have
// no Firebase Auth session, so Firestore rules refuse their direct writes.
// `action: "status"` lets the block screen see when a parent has answered.
export const POST = async (req) => {
    try {
        const { parentUid, childId, action } = await req.json();
        const isId = (v) => typeof v === 'string' && v.length > 0 && !v.includes('/');

        if (!isId(parentUid) || !isId(childId) || !['request', 'status'].includes(action)) {
            return Response.json({ error: 'Invalid request' }, { status: 400 });
        }
        if (!adminDb) {
            console.error('Time request failed: adminDb is not initialized — check FIREBASE_ADMIN_* env vars.');
            return Response.json({ error: 'Internal Server Error' }, { status: 500 });
        }

        const ref = adminDb.collection('users').doc(parentUid).collection('children').doc(childId);
        const snap = await ref.get();
        if (!snap.exists) {
            return Response.json({ error: 'Profile not found.' }, { status: 404 });
        }

        const child = snap.data();
        let status = child.timeExtensionRequest?.status ?? null;

        if (action === 'request' && status !== 'pending') {
            if (!child.timeLimits?.enabled) {
                return Response.json({ error: 'No time limit is set.' }, { status: 409 });
            }
            await ref.update({
                timeExtensionRequest: { status: 'pending', requestedAt: FieldValue.serverTimestamp() },
            });
            status = 'pending';
            const name = child.name || 'Your child';
            await notifyUser(parentUid, { title: `${name} is asking for more time`, message: `${name} has used up their learning time and is asking for more. Approve it from your dashboard.` });
        }

        return Response.json({ status });
    } catch (error) {
        console.error('Time Request API Error:', error);
        return Response.json({ error: 'Internal Server Error' }, { status: 500 });
    }
};
