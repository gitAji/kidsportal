import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { claimOnce, notifyUser, notifyAdmins } from '@/lib/notify';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';
import { msg } from '@/app/i18n/msg';

export const POST = async (req) => {
    try {
        if (!adminDb) return notConfigured('notifications');
        const uid = await getVerifiedUid(req);
        if (!uid) return Response.json({ error: 'Unauthorized.' }, { status: 401 });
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
                        title: msg('Welcome to WonderPupil'),
                        message: isTeacher
                            ? 'We have your teacher application. We will review it before you can add content.'
                            : msg('Thanks for signing up. Add a learner from your dashboard to get started.'),
                    }),
                    notifyAdmins(isTeacher
                        ? { title: 'New teacher application', message: `${user.email} applied to be a teacher and is waiting for approval.` }
                        : { title: 'New registration', message: `${user.email} just registered.` }),
                ]);
            }
            return Response.json({ ok: true });
        }

        return Response.json({ error: 'Invalid request' }, { status: 400 });
    } catch (error) {
        return safeErrorResponse('Notifications API error:', error, 'Notification request failed.');
    }
};
