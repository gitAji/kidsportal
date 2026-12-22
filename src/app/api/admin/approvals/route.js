import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';
import { notifyUser } from '@/lib/notify';
import { safeErrorResponse } from '@/lib/apiError';

export async function GET(request) {
    try {
        if (!(await verifySuperAdmin(request))) return Response.json({ error: 'Unauthorized.' }, { status: 401 });
        const snap = await adminDb.collection('approvals').orderBy('requestedAt', 'desc').limit(200).get();
        const accounts = snap.docs.map((d) => ({
            uid: d.id, ...d.data(),
            requestedAt: d.data().requestedAt?.toMillis() || null,
            decidedAt: d.data().decidedAt?.toMillis() || null,
        }));
        return Response.json({ accounts });
    } catch (error) {
        return safeErrorResponse('Approvals list error:', error, 'Failed to load approvals.');
    }
}

export async function POST(request) {
    try {
        const admin = await verifySuperAdmin(request);
        if (!admin) return Response.json({ error: 'Unauthorized.' }, { status: 401 });
        const { uid, decision } = await request.json();
        if (typeof uid !== 'string' || !uid || uid.includes('/') || !['approved', 'rejected'].includes(decision)) {
            return Response.json({ error: 'Invalid request.' }, { status: 400 });
        }
        const ref = adminDb.doc(`approvals/${uid}`);
        const snap = await ref.get();
        if (!snap.exists) return Response.json({ error: 'No such request.' }, { status: 404 });
        if (snap.data().status === decision) return Response.json({ ok: true });

        await ref.update({ status: decision, decidedAt: FieldValue.serverTimestamp(), decidedBy: admin.email });
        await notifyUser(uid, decision === 'approved'
            ? { title: 'Your KidsPortal account is approved', message: 'You can now sign in and add your learners.' }
            : { title: 'Your KidsPortal account was not approved', message: 'Please contact us if you think this is a mistake.' });
        return Response.json({ ok: true });
    } catch (error) {
        return safeErrorResponse('Approval decision error:', error, 'Failed to save the decision.');
    }
}
