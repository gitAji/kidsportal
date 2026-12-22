// A signed-in parent asks the team for their own child's full report, and
// checks whether it has been sent.
import { NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { safeErrorResponse } from '@/lib/apiError';
import { notifyAdmins } from '@/lib/notify';
import { reportRequestRef, isDocId, toMillis } from '@/lib/reportRequests';

const summary = (data) => data && {
    status: data.status,
    requestedAt: toMillis(data.requestedAt),
    fulfilledAt: toMillis(data.fulfilledAt),
};

// The child must be one of the caller's own: the lookup is under their uid.
async function findOwnChild(request, childId) {
    const uid = await getVerifiedUid(request);
    if (!uid) return { error: NextResponse.json({ error: 'Please sign in again.' }, { status: 401 }) };
    if (!isDocId(childId)) return { error: NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) };
    const snap = await adminDb.doc(`users/${uid}/children/${childId}`).get();
    if (!snap.exists) return { error: NextResponse.json({ error: 'Child not found.' }, { status: 404 }) };
    return { uid, child: snap.data() };
}

export async function GET(request) {
    try {
        const childId = new URL(request.url).searchParams.get('childId');
        const { uid, error } = await findOwnChild(request, childId);
        if (error) return error;

        const snap = await reportRequestRef(uid, childId).get();
        return NextResponse.json({ request: snap.exists ? summary(snap.data()) : null });
    } catch (error) {
        return safeErrorResponse('Report request GET error:', error, 'Failed to check your request.');
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { uid, child, error } = await findOwnChild(request, body.childId);
        if (error) return error;

        const ref = reportRequestRef(uid, body.childId);
        const snap = await ref.get();
        if (snap.data()?.status !== 'pending') {
            await ref.set({
                parentUid: uid,
                childId: body.childId,
                childName: child.name || 'Student',
                grade: child.grade || null,
                note: typeof body.note === 'string' ? body.note.trim().slice(0, 500) : '',
                status: 'pending',
                requestedAt: FieldValue.serverTimestamp(),
            });
            await notifyAdmins({
                title: 'New report request',
                message: `A parent asked for ${child.name || 'a student'}'s full report (student ID ${body.childId}).`,
            });
        }

        return NextResponse.json({ request: summary((await ref.get()).data()) });
    } catch (error) {
        return safeErrorResponse('Report request POST error:', error, 'Failed to send your request.');
    }
}
