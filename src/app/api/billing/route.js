import { adminDb } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { billingForUser } from '@/lib/billingDetails';
import { safeErrorResponse } from '@/lib/apiError';

// The signed-in parent's own payment method, promo code and invoices.
export const POST = async (req) => {
    try {
        const uid = await getVerifiedUid(req);
        if (!uid || !adminDb) return Response.json({ error: 'Unauthorized.' }, { status: 401 });
        const snap = await adminDb.doc(`users/${uid}`).get();
        return Response.json(await billingForUser(snap.data() || {}));
    } catch (error) {
        return safeErrorResponse('Billing API error:', error, 'Could not load billing details.');
    }
};
