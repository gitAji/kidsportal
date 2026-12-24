import { adminDb } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { verifyChildToken } from '@/lib/childSession';
import { notConfigured } from '@/lib/notConfigured';

const isId = (v) => typeof v === 'string' && v.length > 0 && !v.includes('/');

/**
 * A child's data is open to that child (login token) and their parent (sign-in),
 * nobody else. Returns { ref, child }, or { denied } holding the response to send.
 */
export async function authorizeChild(request, parentUid, childId) {
    const deny = (error, status) => ({ denied: Response.json({ error }, { status }) });
    if (!isId(parentUid) || !isId(childId)) return deny('Invalid request.', 400);
    if (!adminDb) return { denied: notConfigured('child access') };

    const isParent = (await getVerifiedUid(request)) === parentUid;
    if (!isParent && !verifyChildToken(request.headers.get('x-child-token'), parentUid, childId)) {
        return deny('Please sign in again.', 401);
    }

    const ref = adminDb.doc(`users/${parentUid}/children/${childId}`);
    const snap = await ref.get();
    if (!snap.exists) return deny('Profile not found.', 404);
    if (!isParent && snap.data().loginEnabled === false) return deny('This account is disabled.', 403);
    return { ref, child: snap.data() };
}
