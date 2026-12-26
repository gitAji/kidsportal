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

/** Cancels an unused code (after a refund in Stripe), or changes its end date. */
export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('admin/gift-cards');
        const admin = await verifySuperAdmin(request);
        if (!admin) return Response.json({ error: 'Unauthorized.' }, { status: 401 });

        const body = await request.json();
        const code = normalizeCode(body.code);
        if (!code) return Response.json({ error: 'Missing code.' }, { status: 400 });

        const ref = adminDb.doc(`giftCards/${code}`);

        if (body.expiresAt !== undefined) {
            // The whole of the chosen day counts, as on cards when they are sold.
            const end = new Date(`${body.expiresAt}T23:59:59.999Z`);
            if (!/^\d{4}-\d{2}-\d{2}$/.test(body.expiresAt) || !(end.getTime() > Date.now())) {
                return Response.json({ error: 'Choose a date from today onwards.' }, { status: 400 });
            }
            const changed = await adminDb.runTransaction(async (t) => {
                if ((await t.get(ref)).data()?.status !== 'active') return false;
                t.update(ref, { expiresAt: Timestamp.fromDate(end), expiryChangedAt: Timestamp.now(), expiryChangedBy: admin.email });
                return true;
            });
            if (!changed) return Response.json({ error: 'Only an unused code can be changed.' }, { status: 409 });
            return Response.json({ success: true });
        }

        const cancelled = await adminDb.runTransaction(async (t) => {
            if ((await t.get(ref)).data()?.status !== 'active') return false;
            t.update(ref, { status: 'cancelled', cancelledAt: Timestamp.now(), cancelledBy: admin.email });
            return true;
        });
        if (!cancelled) return Response.json({ error: 'Only an unused code can be cancelled.' }, { status: 409 });
        return Response.json({ success: true });
    } catch (error) {
        return safeErrorResponse('Admin gift cards POST error:', error, 'Failed to change the code.');
    }
}
