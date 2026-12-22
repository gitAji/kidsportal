// Super-admin-only: the queue of report requests, the data for one child's
// full report, and marking a request as sent.
import { NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebaseAdmin';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';
import { safeErrorResponse } from '@/lib/apiError';
import { reportRequestRef, isDocId, toMillis } from '@/lib/reportRequests';

// Firestore timestamps become { seconds }, which the report already reads.
function plain(value) {
    if (value?.toMillis) return { seconds: value.seconds };
    if (Array.isArray(value)) return value.map(plain);
    if (value && typeof value === 'object') {
        return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, plain(v)]));
    }
    return value;
}

async function guard(request) {
    const admin = await verifySuperAdmin(request);
    if (!admin) return { error: NextResponse.json({ error: 'Unauthorized.' }, { status: 401 }) };
    if (!adminDb) return { error: NextResponse.json({ error: 'Admin database not configured.' }, { status: 500 }) };
    return { admin };
}

const parentInfo = (data) => ({
    email: data?.email || null,
    name: data?.displayName || data?.firstName || null,
});

export async function GET(request) {
    const { error } = await guard(request);
    if (error) return error;

    try {
        const { searchParams } = new URL(request.url);
        const parentUid = searchParams.get('parentUid');
        const childId = searchParams.get('childId');

        if (!parentUid && !childId) {
            const snap = await adminDb.collection('reportRequests').get();
            const requests = await Promise.all(snap.docs.map(async (d) => {
                const r = d.data();
                const parent = await adminDb.doc(`users/${r.parentUid}`).get();
                return {
                    parentUid: r.parentUid,
                    childId: r.childId,
                    childName: r.childName,
                    grade: r.grade,
                    note: r.note,
                    status: r.status,
                    requestedAt: toMillis(r.requestedAt),
                    fulfilledAt: toMillis(r.fulfilledAt),
                    parentEmail: parentInfo(parent.data()).email,
                };
            }));
            // Waiting requests first, oldest of those at the top.
            requests.sort((a, b) =>
                (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1) ||
                (a.requestedAt || 0) - (b.requestedAt || 0));
            return NextResponse.json({ requests });
        }

        if (!isDocId(parentUid) || !isDocId(childId)) {
            return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
        }

        const [childSnap, parentSnap, statsSnap, achSnap, historySnap, requestSnap] = await Promise.all([
            adminDb.doc(`users/${parentUid}/children/${childId}`).get(),
            adminDb.doc(`users/${parentUid}`).get(),
            adminDb.doc(`childStats/${childId}`).get(),
            adminDb.collection('achievements').where('childId', '==', childId).get(),
            adminDb.collection(`childStats/${childId}/taskHistory`).orderBy('timestamp', 'desc').limit(500).get(),
            reportRequestRef(parentUid, childId).get(),
        ]);
        if (!childSnap.exists) {
            return NextResponse.json({ error: 'Student not found.' }, { status: 404 });
        }

        // Pick fields by name: the child document also holds their password.
        const c = childSnap.data();
        return NextResponse.json({
            child: {
                id: childId,
                name: c.name || 'Student',
                grade: c.grade || null,
                gradeId: c.gradeId || null,
                avatar: c.avatar || null,
                photoURL: c.photoURL || null,
            },
            parent: parentInfo(parentSnap.data()),
            learningSubjects: parentSnap.data()?.learningSubjects || null,
            stats: plain(statsSnap.data() || {}),
            achievements: plain(achSnap.docs.map((d) => d.data())),
            history: plain(historySnap.docs.map((d) => ({ id: d.id, ...d.data() }))),
            request: requestSnap.exists
                ? { status: requestSnap.data().status, note: requestSnap.data().note, fulfilledAt: toMillis(requestSnap.data().fulfilledAt) }
                : null,
        });
    } catch (err) {
        return safeErrorResponse('Admin reports GET error:', err, 'Failed to load the report.');
    }
}

// Mark a waiting request as sent and tell the parent.
export async function POST(request) {
    const { admin, error } = await guard(request);
    if (error) return error;

    try {
        const { parentUid, childId } = await request.json();
        if (!isDocId(parentUid) || !isDocId(childId)) {
            return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
        }

        const ref = reportRequestRef(parentUid, childId);
        const snap = await ref.get();
        if (!snap.exists || snap.data().status !== 'pending') {
            return NextResponse.json({ error: 'There is no waiting request for this student.' }, { status: 409 });
        }

        const batch = adminDb.batch();
        batch.update(ref, {
            status: 'sent',
            fulfilledAt: FieldValue.serverTimestamp(),
            fulfilledBy: admin.email,
        });
        batch.set(adminDb.collection('notifications').doc(), {
            userId: parentUid,
            message: `${snap.data().childName}'s full report has been sent to your email.`,
            read: false,
            timestamp: FieldValue.serverTimestamp(),
        });
        await batch.commit();

        return NextResponse.json({ success: true });
    } catch (err) {
        return safeErrorResponse('Admin reports POST error:', err, 'Failed to update the request.');
    }
}
