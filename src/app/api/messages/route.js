import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { verifyChildToken } from '@/lib/childSession';
import { notifyUser } from '@/lib/notify';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';

const MAX_LENGTH = 500;
const CHILD_HOURLY_LIMIT = 30;

// Parent <-> child messages, stored under the child's profile. Firestore rules
// give clients no access to that subcollection; everything goes through here.
export const POST = async (req) => {
    try {
        const { parentUid, childId, as, action, text } = await req.json();
        const isId = (v) => typeof v === 'string' && v.length > 0 && !v.includes('/');
        if (!isId(parentUid) || !isId(childId) || !['parent', 'child'].includes(as) || !['list', 'unread', 'send'].includes(action)) {
            return Response.json({ error: 'Invalid request' }, { status: 400 });
        }
        if (!adminDb) return notConfigured('messages');

        const isParent = (await getVerifiedUid(req)) === parentUid;
        const isChild = as === 'child' && verifyChildToken(req.headers.get('x-child-token'), parentUid, childId);
        if (!isParent && !isChild) return Response.json({ error: 'Unauthorized.' }, { status: 401 });

        const childRef = adminDb.doc(`users/${parentUid}/children/${childId}`);
        const childSnap = await childRef.get();
        if (!childSnap.exists) return Response.json({ error: 'Profile not found.' }, { status: 404 });
        const child = childSnap.data();
        if (as === 'child' && !isParent && child.loginEnabled === false) {
            return Response.json({ error: 'This account is disabled.' }, { status: 403 });
        }

        const messages = childRef.collection('messages');
        const readField = as === 'parent' ? 'readByParent' : 'readByChild';
        const recent = async () => (await messages.orderBy('createdAt', 'desc').limit(100).get()).docs;

        if (action === 'send') {
            const body = typeof text === 'string' ? text.trim() : '';
            if (!body || body.length > MAX_LENGTH) {
                return Response.json({ error: `Messages need 1 to ${MAX_LENGTH} characters.` }, { status: 400 });
            }
            if (as === 'child') {
                const hourAgo = Date.now() - 60 * 60 * 1000;
                const sent = (await recent()).filter((d) => d.data().from === 'child' && d.data().createdAt?.toMillis() > hourAgo);
                if (sent.length >= CHILD_HOURLY_LIMIT) {
                    return Response.json({ error: 'That is a lot of messages! Try again a little later.' }, { status: 429 });
                }
            }
            await messages.add({
                from: as, text: body, createdAt: FieldValue.serverTimestamp(),
                readByParent: as === 'parent', readByChild: as === 'child',
            });
            // Children have no email, so only child-to-parent messages notify.
            if (as === 'child') {
                const name = child.name || 'Your child';
                await notifyUser(parentUid, { title: `New message from ${name}`, message: `${name}: ${body}` });
            }
            return Response.json({ ok: true });
        }

        const docs = await recent();
        const unread = docs.filter((d) => !d.data()[readField]);
        if (action === 'unread') return Response.json({ unread: unread.length });

        if (unread.length) {
            const batch = adminDb.batch();
            unread.forEach((d) => batch.update(d.ref, { [readField]: true }));
            await batch.commit();
        }
        return Response.json({
            messages: docs.reverse().map((d) => ({
                id: d.id, from: d.data().from, text: d.data().text, sentAt: d.data().createdAt?.toMillis() || null,
            })),
        });
    } catch (error) {
        return safeErrorResponse('Messages API error:', error, 'Messaging failed.');
    }
};
