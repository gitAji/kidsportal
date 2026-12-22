// src/lib/verifyAuth.js
// Verifies the Firebase ID token sent by the client in the Authorization header,
// so payment API routes never trust a client-supplied uid at face value.
import { getToken, passedLoginCheck } from '@/lib/session';

/**
 * Returns the uid of a signed-in caller, or null if the token is
 * missing/invalid/expired, or still owes its emailed sign-in code.
 */
export async function getVerifiedUid(request) {
    const token = await getToken(request);
    return token && (await passedLoginCheck(token)) ? token.uid : null;
}
