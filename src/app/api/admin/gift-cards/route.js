import { Timestamp } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebaseAdmin';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';
import { normalizeCode } from '@/lib/giftCards';

const millis = (value) => value?.toMillis?.() || null;

export async function GET(request) {
    try {
        if (!adminDb) return notConfigured('admin/gift-cards');
        if (!(await verifySuperAdmin(request))) return Response.json({ error: 'Unauthorized.' }, { status: 401 });

        const snap = await adminDb.collection('giftCards').orderBy('createdAt', 'desc').limit(500).get();
        const cards = snap.docs.map((doc) => {
            const card = doc.data();
            return { ...card, createdAt: millis(card.createdAt), claimedAt: millis(card.claimedAt), cancelledAt: millis(card.cancelledAt), accessUntil: millis(card.accessUntil), expiresAt: millis(card.expiresAt) };
        });
        return Response.json({ cards });
    } catch (error) {
        return safeErrorResponse('Admin gift cards GET error:', error, 'Failed to load gift cards.');
    }
}

/** Cancels an unused code, for example after a refund in Stripe. */
export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('admin/gift-cards');
        const admin = await verifySuperAdmin(request);
        if (!admin) return Response.json({ error: 'Unauthorized.' }, { status: 401 });

        const code = normalizeCode((await request.json()).code);
        if (!code) return Response.json({ error: 'Missing code.' }, { status: 400 });

        const ref = adminDb.doc(`giftCards/${code}`);
        const cancelled = await adminDb.runTransaction(async (t) => {
            if ((await t.get(ref)).data()?.status !== 'active') return false;
            t.update(ref, { status: 'cancelled', cancelledAt: Timestamp.now(), cancelledBy: admin.email });
            return true;
        });
        if (!cancelled) return Response.json({ error: 'Only an unused code can be cancelled.' }, { status: 409 });
        return Response.json({ success: true });
    } catch (error) {
        return safeErrorResponse('Admin gift cards POST error:', error, 'Failed to cancel the code.');
    }
}
