import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { SUPER_ADMIN_EMAILS } from '@/lib/superAdmin';
import { notifyAdmins } from '@/lib/notify';

// New parent accounts verify their email and then wait for an admin. Accounts
// created before this date were never asked to, and stay open.
const APPROVAL_SINCE = Date.parse(process.env.APPROVAL_REQUIRED_SINCE || '2026-12-23T00:00:00Z');

// Team members and teachers are vetted through their own invitations.
async function isStaff(user) {
    if ((await adminDb.doc(`admins/${user.uid}`).get()).data()?.status === 'active') return true;
    if (!user.email) return false;
    return (await adminDb.doc(`teachers/${user.email.toLowerCase()}`).get()).data()?.status === 'active';
}

/**
 * state: 'ok' | 'verify' (email not confirmed) | 'pending' | 'rejected'.
 * The approvals collection is written only here and by the admin route;
 * Firestore rules give clients no access to it.
 */
export async function getAccountStatus(uid) {
    const user = await adminAuth.getUser(uid);
    const record = (await adminDb.doc(`approvals/${uid}`).get()).data();
    const exempt = SUPER_ADMIN_EMAILS.includes(user.email?.toLowerCase())
        || user.customClaims?.admin === true
        || Date.parse(user.metadata.creationTime) < APPROVAL_SINCE;

    let state = 'ok';
    if (record?.status === 'rejected') state = 'rejected';
    else if (record?.status !== 'approved' && !exempt && !(await isStaff(user))) {
        state = user.emailVerified ? 'pending' : 'verify';
    }
    return { state, user, record };
}

/** Puts a verified new account in the admin's queue, and tells the admin once. */
export async function requestApproval(user) {
    const provider = user.providerData.some((p) => p.providerId === 'google.com') ? 'Google' : 'Email';
    // Email sign-ups keep their name on the profile record, not on the login.
    const name = user.displayName || (await adminDb.doc(`users/${user.uid}`).get()).data()?.displayName || '';
    try {
        await adminDb.doc(`approvals/${user.uid}`).create({
            status: 'pending', email: user.email || '', name, provider,
            requestedAt: FieldValue.serverTimestamp(),
        });
    } catch (err) {
        if (err.code === 6) return; // already queued
        throw err;
    }
    await notifyAdmins({
        title: 'New user waiting for approval',
        message: `${name || 'A new parent'} (${user.email}) registered and is waiting for your approval in Super Admin > Approvals.`,
    });
}
