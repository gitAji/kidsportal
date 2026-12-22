import { adminDb, adminAuth } from '@/lib/firebaseAdmin';

/** The decoded Firebase ID token from the Authorization header, or null. */
export async function getToken(request) {
    if (!adminAuth) return null;
    const header = request.headers.get('authorization') || '';
    const idToken = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (!idToken) return null;
    try {
        return await adminAuth.verifyIdToken(idToken);
    } catch (err) {
        console.error('ID token verification failed:', err.message);
        return null;
    }
}

/**
 * False only when this account asks for an emailed code at every sign-in and
 * this sign-in (identified by the token's auth_time) has not entered one.
 * firestore.rules applies the same test.
 */
export async function passedLoginCheck(token) {
    if (!adminDb) return true;
    const check = (await adminDb.doc(`loginChecks/${token.uid}`).get()).data();
    return !check?.enabled || (check.sessions || []).includes(token.auth_time);
}
