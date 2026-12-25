import { Timestamp } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { getAccountStatus } from '@/lib/accountStatus';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';
import { notifyAdmins, notifyUser } from '@/lib/notify';
import { GiftError, redeemGiftCard } from '@/lib/giftServer';
import { giftOption, normalizeCode } from '@/lib/giftCards';

const WRONG_PER_HOUR = 10;

export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('gift/redeem');
        const uid = await getVerifiedUid(request);
        if (!uid) return Response.json({ error: 'Please log in first.' }, { status: 401 });
        if ((await getAccountStatus(uid)).state !== 'ok') {
            return Response.json({ error: 'Please verify your email first.' }, { status: 403 });
        }

        const code = normalizeCode((await request.json()).code);
        if (!code) return Response.json({ error: 'A gift code looks like GIFT-XXXX-XXXX-XXXX.' }, { status: 400 });

        // Stops someone guessing codes.
        const attemptsRef = adminDb.doc(`giftAttempts/${uid}`);
        const attempts = (await attemptsRef.get()).data();
        const fresh = attempts && Date.now() - attempts.since.toMillis() < 60 * 60 * 1000;
        if (fresh && attempts.count >= WRONG_PER_HOUR) {
            return Response.json({ error: 'Too many wrong codes. Please try again in an hour.' }, { status: 429 });
        }

        let result;
        try {
            result = await redeemGiftCard(uid, code);
        } catch (error) {
            if (!(error instanceof GiftError)) throw error;
            if (error.status === 404) {
                await attemptsRef.set(fresh ? { since: attempts.since, count: attempts.count + 1 } : { since: Timestamp.now(), count: 1 });
            }
            return Response.json({ error: error.message }, { status: error.status });
        }

        const { label } = giftOption(result.months);
        await Promise.all([
            notifyUser(uid, { title: 'Your gift card is active', message: `You have ${label} of WonderPupil Premium, until ${new Date(result.until).toLocaleDateString('en-GB', { dateStyle: 'long' })}.` }),
            notifyAdmins({ title: 'Gift card claimed', message: `A ${label} gift card was claimed (user ${uid}).` }),
        ]);
        return Response.json(result);
    } catch (error) {
        return safeErrorResponse('Gift redeem error:', error, "We couldn't claim your gift. Please try again.");
    }
}
