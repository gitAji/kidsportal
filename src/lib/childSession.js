import crypto from 'crypto';

// Children have no Firebase Auth account, so login hands them a signed token.
// It proves the holder knew the child's password, not just the two IDs.
const LIFETIME_MS = 30 * 24 * 60 * 60 * 1000;
const secret = () => process.env.CHILD_SESSION_SECRET || process.env.FIREBASE_ADMIN_PRIVATE_KEY;
const sign = (parentUid, childId, expires) =>
    crypto.createHmac('sha256', secret()).update(`child:${parentUid}/${childId}/${expires}`).digest('base64url');

export function createChildToken(parentUid, childId) {
    if (!secret()) return null;
    const expires = Date.now() + LIFETIME_MS;
    return `${expires}.${sign(parentUid, childId, expires)}`;
}

export function verifyChildToken(token, parentUid, childId) {
    const [expires, signature] = String(token || '').split('.');
    if (!secret() || !signature || !(Number(expires) > Date.now())) return false;
    const expected = Buffer.from(sign(parentUid, childId, expires));
    const given = Buffer.from(signature);
    return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}
