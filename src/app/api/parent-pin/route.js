import { FieldValue } from 'firebase-admin/firestore';
import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';
import { hashSecret } from '@/lib/childPassword';

// The parent's 4-digit PIN that unlocks their children's passwords. Setting or
// replacing it needs a sign-in made in the last few minutes, so a child holding
// the parent's open phone cannot choose a PIN of their own.
const FRESH_SECONDS = 5 * 60;
const EASY = /^(\d)\1{3}$|^(1234|4321)$/;
const fail = (error, status = 400) => Response.json({ error }, { status });

export async function GET(request) {
    try {
        if (!adminDb) return notConfigured('parent-pin');
        const uid = await getVerifiedUid(request);
        if (!uid) return fail('Unauthorized.', 401);
        const saved = await adminDb.doc(`parentPins/${uid}`).get();
        return Response.json({ isSet: saved.exists });
    } catch (error) {
        return safeErrorResponse('Parent PIN read error:', error, 'Could not check your PIN.');
    }
}

export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('parent-pin');
        const uid = await getVerifiedUid(request);
        if (!uid) return fail('Unauthorized.', 401);
        const { pin, proof } = await request.json();
        if (typeof pin !== 'string' || !/^\d{4}$/.test(pin)) return fail('The PIN is four digits.');
        if (EASY.test(pin)) return fail('That PIN is too easy to guess. Choose another.');

        const signIn = await adminAuth.verifyIdToken(String(proof || '')).catch(() => null);
        if (signIn?.uid !== uid || Date.now() / 1000 - signIn.auth_time > FRESH_SECONDS) {
            return fail('Please confirm it is you again.', 403);
        }

        await adminDb.doc(`parentPins/${uid}`).set({
            ...hashSecret(pin), failures: 0, lockedUntil: 0, updatedAt: FieldValue.serverTimestamp(),
        });
        return Response.json({ ok: true });
    } catch (error) {
        return safeErrorResponse('Parent PIN save error:', error, 'Could not save your PIN.');
    }
}
