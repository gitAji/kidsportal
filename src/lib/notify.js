import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { sendMail } from '@/lib/mailer';
import { SUPER_ADMIN_EMAILS } from '@/lib/superAdmin';

// Every notification goes two places: the `notifications` collection (the
// dashboard) and the account's registered email. Failures are logged and never
// thrown, so a mail outage can't break a payment webhook or a message send.

const logFailures = (results) => results.forEach((r) => {
    if (r.status === 'rejected') console.error('Notification failed:', r.reason?.message || r.reason);
});

export async function notifyUser(uid, { title, message }) {
    if (!adminDb || !adminAuth || !uid) return;
    logFailures(await Promise.allSettled([
        adminDb.collection('notifications').add({
            userId: uid, title, message, read: false, timestamp: FieldValue.serverTimestamp(),
        }),
        adminAuth.getUser(uid).then(({ email }) => sendMail({ to: email, subject: title, text: `${message}\n\n— WonderPupil` })),
    ]));
}

export async function notifyAdmins({ title, message }) {
    if (!adminAuth) return;
    logFailures(await Promise.allSettled(SUPER_ADMIN_EMAILS.map(async (email) => {
        const admin = await adminAuth.getUserByEmail(email).catch(() => null);
        // An admin who has never signed in has no dashboard yet, but still gets mail.
        if (admin) return notifyUser(admin.uid, { title, message });
        return sendMail({ to: email, subject: title, text: message });
    })));
}

/** True only the first time a key is claimed, so retried events notify once. */
export async function claimOnce(key) {
    if (!adminDb) return false;
    try {
        await adminDb.collection('notificationLog').doc(key).create({ at: FieldValue.serverTimestamp() });
        return true;
    } catch (err) {
        if (err.code !== 6) console.error('claimOnce failed:', err.message); // 6 = already exists
        return false;
    }
}

export async function notifyUpgrade(uid, plan, key) {
    if (!uid || !(await claimOnce(`upgrade_${key}`))) return;
    const name = plan === 'ai_tutor_pack' ? 'the AI Tutor Pack' : plan === 'premium_yearly' ? 'Premium (yearly)' : 'Premium (monthly)';
    const email = await adminAuth.getUser(uid).then((u) => u.email).catch(() => uid);
    await Promise.all([
        notifyUser(uid, { title: 'Your WonderPupil upgrade is active', message: `Thank you! Your account now has ${name}.` }),
        notifyAdmins({ title: 'New upgrade', message: `${email} upgraded to ${name}.` }),
    ]);
}
