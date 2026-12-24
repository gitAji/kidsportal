import crypto from 'crypto';
import { adminDb } from '@/lib/firebaseAdmin';
import { getToken, passedLoginCheck } from '@/lib/session';
import { sendMail } from '@/lib/mailer';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';

// The optional emailed code at every sign-in. Turning it on goes through the
// same send-and-confirm steps, so it cannot be enabled unless mail arrives.
const LIFETIME_MS = 10 * 60 * 1000;
const RESEND_MS = 60 * 1000;
const MAX_ATTEMPTS = 5;
const hash = (uid, code) => crypto.createHash('sha256').update(`${uid}:${code}`).digest('hex');
const fail = (error, status = 400) => Response.json({ error }, { status });

export async function GET(request) {
    if (!adminDb) return notConfigured('account/login-check');
    const token = await getToken(request);
    if (!token) return fail('Unauthorized.', 401);
    const check = (await adminDb.doc(`loginChecks/${token.uid}`).get()).data();
    return Response.json({ enabled: !!check?.enabled });
}

export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('account/login-check');
        const token = await getToken(request);
        if (!token) return fail('Unauthorized.', 401);
        const { action, code } = await request.json();
        const ref = adminDb.doc(`loginChecks/${token.uid}`);

        if (action === 'send') {
            if (!token.email || !token.email_verified) return fail('Verify your email address first.');
            const check = (await ref.get()).data();
            // While codes are on they go to the address that switched them on, so
            // someone who only has the password cannot redirect them.
            const to = check?.enabled ? check.email : token.email;
            if (Date.now() - (check?.sentAt || 0) < RESEND_MS) return fail('A code was just sent. Wait a minute before asking again.', 429);
            const fresh = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
            const sent = await sendMail({
                to,
                subject: `${fresh} is your WonderPupil sign-in code`,
                heading: 'Your sign-in code',
                code: fresh,
                action: null,
                text: `Your sign-in code is ${fresh}. It works for 10 minutes.\n\nIf you did not try to sign in, change your password.`,
            });
            if (!sent) return fail('Email sending is not set up yet, so a code cannot be sent.', 503);
            await ref.set({ codeHash: hash(token.uid, fresh), codeExpires: Date.now() + LIFETIME_MS, attempts: 0, sentAt: Date.now() }, { merge: true });
            return Response.json({ ok: true });
        }

        if (action === 'confirm') {
            const problem = await adminDb.runTransaction(async (t) => {
                const check = (await t.get(ref)).data();
                if (!check?.codeHash || check.codeExpires < Date.now()) return 'That code has expired. Ask for a new one.';
                if (check.attempts >= MAX_ATTEMPTS) return 'Too many tries. Ask for a new code.';
                if (hash(token.uid, String(code || '').trim()) !== check.codeHash) {
                    t.update(ref, { attempts: check.attempts + 1 });
                    return 'That code is not right.';
                }
                const sessions = [...new Set([...(check.sessions || []), token.auth_time])].slice(-10);
                t.update(ref, { enabled: true, email: check.enabled ? check.email : token.email, sessions, codeHash: null });
                return null;
            });
            return problem ? fail(problem) : Response.json({ ok: true });
        }

        if (action === 'disable') {
            if (!(await passedLoginCheck(token))) return fail('Unauthorized.', 401);
            await ref.set({ enabled: false, sessions: [], codeHash: null }, { merge: true });
            return Response.json({ ok: true });
        }

        return fail('Invalid request.');
    } catch (error) {
        return safeErrorResponse('Login check error:', error, 'Could not process the sign-in code.');
    }
}
