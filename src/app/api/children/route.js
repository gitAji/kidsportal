import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { safeErrorResponse } from '@/lib/apiError';
import { getAccountStatus } from '@/lib/accountStatus';
import { notConfigured } from '@/lib/notConfigured';
import { passwordRecord, secretRef } from '@/lib/childPassword';

// Child profiles are created here, never by the browser. Firestore rules treat
// "this id is in your children list" as proof of ownership, which only holds if
// a parent cannot choose the id.
const text = (v, max = 100) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('children');
        const parentUid = await getVerifiedUid(request);
        if (!parentUid) return Response.json({ error: 'Unauthorized.' }, { status: 401 });

        if ((await getAccountStatus(parentUid)).state !== 'ok') {
            return Response.json({ error: 'Please verify your email first.' }, { status: 403 });
        }

        const body = await request.json();
        const name = text(body.name);
        const username = text(body.username).toLowerCase().replace(/\s+/g, '');
        const password = typeof body.password === 'string' ? body.password.trim() : '';
        if (!name || !username || username.includes('/') || !password) {
            return Response.json({ error: 'A name, username and password are required.' }, { status: 400 });
        }

        const child = {
            name,
            age: Number.parseInt(body.age, 10) || null,
            grade: text(body.grade),
            gender: ['girl', 'boy'].includes(body.gender) ? body.gender : '',
            username,
            avatar: text(body.avatar) || 'default',
            loginEnabled: true, photoURL: '', assignedTasks: [], points: 0,
            stickers: [], progress: { overall: 0, subjects: {} }, parentUid,
            professorCharacter: 'owl', timeAlertsEnabled: true,
            sequentialProgression: body.sequentialProgression !== false,
            // Screen time limits default to off — a parent opts in from Settings.
            timeLimits: { enabled: false, dailyMinutes: 60, weeklyMinutes: 300 },
            timeExtensionRequest: null,
        };

        const childRef = adminDb.collection(`users/${parentUid}/children`).doc();
        const usernameRef = adminDb.doc(`child_usernames/${username}`);
        const taken = await adminDb.runTransaction(async (t) => {
            if ((await t.get(usernameRef)).exists) return true;
            t.set(childRef, { ...child, createdAt: FieldValue.serverTimestamp() });
            t.set(secretRef(parentUid, childRef.id), passwordRecord(parentUid, childRef.id, password));
            t.set(usernameRef, { parentUid, childId: childRef.id });
            return false;
        });
        if (taken) return Response.json({ error: 'This username is already taken.' }, { status: 409 });

        return Response.json({ child: { id: childRef.id, ...child } });
    } catch (error) {
        return safeErrorResponse('Child create error:', error, 'Failed to save child.');
    }
}
