import crypto from 'crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebaseAdmin';

// Children's passwords and parents' PINs live where no browser can read them
// (firestore.rules allows neither path). A password is kept twice: a salted
// hash, which signs the child in, and an encrypted copy, which the parent can
// see after entering their PIN.

const scrypt = (value, salt) => crypto.scryptSync(String(value), salt, 32).toString('base64');

export function hashSecret(value) {
    const salt = crypto.randomBytes(16).toString('base64');
    return { salt, hash: scrypt(value, salt) };
}

export const matchesSecret = (value, { salt, hash } = {}) =>
    !!hash && crypto.timingSafeEqual(Buffer.from(scrypt(value, salt)), Buffer.from(hash));

// If this key ever changes, children can still sign in (that uses the hash);
// their parents just have to set a new password before they can see one.
function sealingKey() {
    const secret = process.env.CHILD_SESSION_SECRET || process.env.FIREBASE_ADMIN_PRIVATE_KEY;
    return secret ? crypto.createHash('sha256').update(`child-password:${secret}`).digest() : null;
}

function seal(text, owner) {
    const key = sealingKey();
    if (!key) return null;
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv).setAAD(Buffer.from(owner));
    const data = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
    return [iv, cipher.getAuthTag(), data].map((part) => part.toString('base64')).join('.');
}

/** The password in plain text, or null if it can no longer be decrypted. */
export function openPassword(parentUid, childId, record) {
    const key = sealingKey();
    if (!key || !record?.sealed) return null;
    try {
        const [iv, tag, data] = record.sealed.split('.').map((part) => Buffer.from(part, 'base64'));
        const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv, { authTagLength: 16 })
            .setAAD(Buffer.from(`${parentUid}/${childId}`));
        decipher.setAuthTag(tag);
        return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
    } catch {
        return null;
    }
}

export const secretRef = (parentUid, childId) => adminDb.doc(`users/${parentUid}/childSecrets/${childId}`);

export const passwordRecord = (parentUid, childId, password) => ({
    ...hashSecret(password),
    sealed: seal(password, `${parentUid}/${childId}`),
    updatedAt: FieldValue.serverTimestamp(),
});

const parentOf = (childRef) => childRef.parent.parent.id;

export async function setChildPassword(childRef, password) {
    const parentUid = parentOf(childRef);
    const batch = adminDb.batch();
    batch.set(secretRef(parentUid, childRef.id), passwordRecord(parentUid, childRef.id, password));
    batch.update(childRef, { password: FieldValue.delete() });
    await batch.commit();
}

/**
 * Returns the child's stored password record. A plain password still on the
 * child's profile (made before this, or saved by an old tab) is the newest one,
 * so it is moved into the private store first.
 */
export async function securePassword(childRef, childData) {
    const parentUid = parentOf(childRef);
    const ref = secretRef(parentUid, childRef.id);
    if (childData.password === undefined) return (await ref.get()).data();

    return adminDb.runTransaction(async (t) => {
        const [child, secret] = await t.getAll(childRef, ref);
        const plain = child.data()?.password;
        if (plain === undefined) return secret.data();
        const password = String(plain).trim();
        const record = password ? passwordRecord(parentUid, childRef.id, password) : secret.data();
        if (password) t.set(ref, record);
        t.update(childRef, { password: FieldValue.delete() });
        return record;
    });
}

const TRIES = 5;

/**
 * Null when the PIN is right, otherwise { error, status }. Every fifth wrong
 * try locks the PIN, for twice as long each time, up to a day.
 */
export function checkPin(parentUid, pin) {
    const ref = adminDb.doc(`parentPins/${parentUid}`);
    const locked = (until) => ({
        error: `Too many wrong tries. Try again in ${Math.ceil((until - Date.now()) / 60000)} minutes.`,
        status: 429,
    });
    return adminDb.runTransaction(async (t) => {
        const saved = (await t.get(ref)).data();
        if (!saved?.hash) return { error: 'Set a parent PIN in Settings first.', status: 409 };
        if (saved.lockedUntil > Date.now()) return locked(saved.lockedUntil);
        if (matchesSecret(pin, saved)) {
            if (saved.failures) t.update(ref, { failures: 0, lockedUntil: 0 });
            return null;
        }
        const failures = (saved.failures || 0) + 1;
        const lockedUntil = failures % TRIES ? 0
            : Date.now() + Math.min(15 * 2 ** (failures / TRIES - 1), 24 * 60) * 60000;
        t.update(ref, { failures, lockedUntil });
        if (lockedUntil) return locked(lockedUntil);
        const left = TRIES - (failures % TRIES);
        return { error: `That PIN is not right. ${left} ${left === 1 ? 'try' : 'tries'} left.`, status: 403 };
    });
}
