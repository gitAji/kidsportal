// The AI routes cost money on every call, so only signed-in parents, teachers
// and children may use them, within daily ceilings per account and overall.
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebaseAdmin';
import { getToken, passedLoginCheck } from '@/lib/session';
import { verifyChildToken } from '@/lib/childSession';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';

const TOTAL_PER_DAY = Number(process.env.AI_DAILY_CALL_LIMIT) || 5000;
const deny = (error, status) => Response.json({ error }, { status });

// Parents and teachers by their sign-in; a child counts against their family.
async function callerOf(request) {
    const token = await getToken(request);
    if (token && (await passedLoginCheck(token))) return { uid: token.uid, email: token.email?.toLowerCase() };
    const parentUid = request.headers.get('x-parent-uid');
    const childId = request.headers.get('x-child-id');
    if (parentUid && childId && verifyChildToken(request.headers.get('x-child-token'), parentUid, childId)) return { uid: parentUid };
    return null;
}

async function isStaff(request, email) {
    if (await verifySuperAdmin(request)) return true;
    if (!email || !adminDb) return false;
    return (await adminDb.doc(`teachers/${email}`).get()).data()?.status === 'active';
}

// Counts one call against both ceilings; false once either is used up.
async function withinDailyLimit(key, limit) {
    if (!adminDb) return false;
    const day = new Date().toISOString().slice(0, 10);
    const mine = adminDb.doc(`aiUsage/${day}_${key}`);
    const total = adminDb.doc(`aiUsage/${day}_total`);
    return adminDb.runTransaction(async (tx) => {
        const [a, b] = await tx.getAll(mine, total);
        if ((a.data()?.calls || 0) >= limit || (b.data()?.calls || 0) >= TOTAL_PER_DAY) return false;
        tx.set(mine, { calls: FieldValue.increment(1) }, { merge: true });
        tx.set(total, { calls: FieldValue.increment(1) }, { merge: true });
        return true;
    });
}

/**
 * Returns the response to send when a call isn't allowed, or null to carry on.
 * `limit` is how many times a day one account may use this feature.
 */
export async function guardAi(request, feature, limit, { staffOnly = false } = {}) {
    try {
        const caller = await callerOf(request);
        if (!caller) return deny('Please sign in again.', 401);
        if (staffOnly && !(await isStaff(request, caller.email))) return deny('Teachers only.', 403);
        if (!(await withinDailyLimit(`${feature}_${caller.uid}`, limit))) return deny('Daily limit reached. Please try again tomorrow.', 429);
        return null;
    } catch (e) {
        console.error('[aiGuard]', e.message);
        return deny('AI features are unavailable right now.', 503);
    }
}
