import { adminDb } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';
import { checkPin, openPassword, securePassword, setChildPassword } from '@/lib/childPassword';

// A parent sets or reveals their own child's password. Also moves any plain
// passwords left on older profiles into the private store.
const fail = (error, status = 400) => Response.json({ error }, { status });

export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('child-password');
        const parentUid = await getVerifiedUid(request);
        if (!parentUid) return fail('Unauthorized.', 401);
        const { action, childId, password, pin } = await request.json();

        if (action === 'secure') {
            const children = await adminDb.collection(`users/${parentUid}/children`).get();
            await Promise.all(children.docs.map((child) => (
                child.data().password === undefined ? null : securePassword(child.ref, child.data())
            )));
            return Response.json({ ok: true });
        }

        if (typeof childId !== 'string' || !childId || childId.includes('/')) return fail('Invalid request.');
        const childRef = adminDb.doc(`users/${parentUid}/children/${childId}`);
        const child = await childRef.get();
        if (!child.exists) return fail('Profile not found.', 404);

        if (action === 'set') {
            const next = typeof password === 'string' ? password.trim() : '';
            if (!next || next.length > 100) return fail('Type a password of up to 100 characters.');
            await setChildPassword(childRef, next);
            return Response.json({ ok: true });
        }

        if (action === 'reveal') {
            const problem = await checkPin(parentUid, String(pin || ''));
            if (problem) return fail(problem.error, problem.status);
            const record = await securePassword(childRef, child.data());
            const plain = openPassword(parentUid, childId, record);
            if (plain === null) return fail('This password cannot be shown. Set a new one under Manage.', 409);
            return Response.json({ password: plain });
        }

        return fail('Invalid request.');
    } catch (error) {
        return safeErrorResponse('Child password error:', error, 'Could not do that. Please try again.');
    }
}
