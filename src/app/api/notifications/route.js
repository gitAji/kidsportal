import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { claimOnce, notifyUser, notifyAdmins } from '@/lib/notify';
import { safeErrorResponse } from '@/lib/apiError';

export const POST = async (req) => {
    try {
        const uid = await getVerifiedUid(req);
        if (!uid || !adminDb) return Response.json({ error: 'Unauthorized.' }, { status: 401 });
        const { action } = await req.json();

        if (action === 'markRead') {
            const snap = await adminDb.collection('notifications').where('userId', '==', uid).get();
            const batch = adminDb.batch();
            snap.docs.filter((d) => !d.data().read).slice(0, 400).forEach((d) => batch.update(d.ref, { read: true }));
            await batch.commit();
            return Response.json({ ok: true });
        }

        if (action === 'registered') {
            const user = await adminAuth.getUser(uid);
            // Only a genuinely new account, and only once.
            const isNew = Date.now() - new Date(user.metadata.creationTime).getTime() < 60 * 60 * 1000;
            if (isNew && (await claimOnce(`welcome_${uid}`))) {
                const isTeacher = !!user.email && (await adminDb.doc(`teachers/${user.email.toLowerCase()}`).get()).exists;
                await Promise.all([
                    notifyUser(uid, {
                        title: 'Welcome to KidsPortal',
                        message: isTeacher
                            ? 'We have your teacher application. We will review it before you can add content.'
                            : 'Thanks for signing up. We will email you as soon as your account is approved.',
                    }),
                    isTeacher
                        ? notifyAdmins({ title: 'New teacher application', message: `${user.email} applied to be a teacher and is waiting for approval.` })
                        // Verified accounts are queued for approval, which emails the admin.
                        : !user.emailVerified && notifyAdmins({ title: 'New registration', message: `${user.email} registered and still has to verify their email.` }),
                ]);
            }
            return Response.json({ ok: true });
        }

        return Response.json({ error: 'Invalid request' }, { status: 400 });
    } catch (error) {
        return safeErrorResponse('Notifications API error:', error, 'Notification request failed.');
    }
};
