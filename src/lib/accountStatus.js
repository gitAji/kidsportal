import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { SUPER_ADMIN_EMAILS } from '@/lib/superAdmin';

// New parent accounts confirm their email before the workspace opens. Accounts
// created before this date were never asked to, and stay open.
const VERIFY_SINCE = Date.parse(process.env.VERIFY_REQUIRED_SINCE || '2026-12-23T00:00:00Z');

// Team members and teachers are vetted through their own invitations.
async function isStaff(user) {
    if ((await adminDb.doc(`admins/${user.uid}`).get()).data()?.status === 'active') return true;
    if (!user.email) return false;
    return (await adminDb.doc(`teachers/${user.email.toLowerCase()}`).get()).data()?.status === 'active';
}

/** state: 'ok' | 'verify' (email not confirmed). */
export async function getAccountStatus(uid) {
    const user = await adminAuth.getUser(uid);
    const open = user.emailVerified
        || SUPER_ADMIN_EMAILS.includes(user.email?.toLowerCase())
        || user.customClaims?.admin === true
        || Date.parse(user.metadata.creationTime) < VERIFY_SINCE
        || await isStaff(user);
    return { state: open ? 'ok' : 'verify' };
}
