"use client";
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { FaCheck, FaEnvelopeOpenText, FaHourglassHalf, FaKey, FaTimesCircle, FaSpinner } from 'react-icons/fa';
import { auth } from '@/firebase/config';
import { resendVerificationEmail } from '@/firebase/auth';
import { fetchAccountState } from '@/app/utils/accountStatus';
import { postJson } from '@/app/utils/apiClient';

const STEPS = ['Verify email', 'Approval', 'Start learning'];
const VIEWS = {
    verify: { icon: <FaEnvelopeOpenText />, title: 'Check your inbox', step: 0 },
    pending: { icon: <FaHourglassHalf />, title: 'Waiting for approval', step: 1 },
    rejected: { icon: <FaTimesCircle />, title: 'Account not approved' },
    code: { icon: <FaKey />, title: 'Enter your sign-in code' },
};
const primary = 'w-full min-h-[48px] rounded-2xl bg-blue-600 px-5 font-black text-white transition hover:bg-blue-700 disabled:opacity-50';
const secondary = 'w-full min-h-[48px] rounded-2xl border-2 border-slate-200 px-5 font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50';

function AccountStatus() {
    const router = useRouter();
    const next = useSearchParams().get('next');
    // Only ever send people to a page of this site.
    const target = next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
    const [state, setState] = useState(null);
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [busy, setBusy] = useState(false);
    const [note, setNote] = useState({ error: false, text: '' });
    const codeRequested = useRef(false);

    const say = (text, error = false) => setNote({ text, error });

    const check = useCallback(async () => {
        if (!auth.currentUser) return;
        await auth.currentUser.reload();
        // A fresh token carries the new "email verified" flag to the server.
        await auth.currentUser.getIdToken(true);
        const found = await fetchAccountState();
        if (found === 'ok') router.replace(target);
        else setState(found);
        return found;
    }, [router, target]);

    useEffect(() => onAuthStateChanged(auth, (user) => {
        if (!user) { router.replace('/login'); return; }
        setEmail(user.email || '');
        check().catch(() => say('Could not check your account. Try again.', true));
    }), [router, check]);

    useEffect(() => {
        if (state !== 'verify' && state !== 'pending') return;
        const timer = setInterval(() => check().catch(() => { }), state === 'verify' ? 10000 : 30000);
        return () => clearInterval(timer);
    }, [state, check]);

    const sendCode = useCallback(async () => {
        try {
            await postJson('/api/account/login-check', { action: 'send' });
            say('We sent a 6-digit code to your email.');
        } catch (err) {
            say(err.message, true);
        }
    }, []);

    useEffect(() => {
        if (state !== 'code' || codeRequested.current) return;
        codeRequested.current = true;
        sendCode();
    }, [state, sendCode]);

    const run = async (action) => {
        setBusy(true);
        say('');
        try {
            await action();
        } catch (err) {
            say(err.message || 'Something went wrong. Try again.', true);
        } finally {
            setBusy(false);
        }
    };

    const submitCode = (e) => {
        e.preventDefault();
        run(async () => {
            await postJson('/api/account/login-check', { action: 'confirm', code });
            await check();
        });
    };

    const view = VIEWS[state];
    return (
        <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-xl text-center">
                {!view ? (
                    <p className="flex items-center justify-center gap-3 py-10 font-bold text-slate-500" role="status">
                        <FaSpinner className="animate-spin" /> Checking your account…
                    </p>
                ) : (
                    <>
                        {view.step !== undefined && (
                            <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Sign-up progress">
                                {STEPS.map((label, i) => (
                                    <li key={label} aria-current={i === view.step ? 'step' : undefined} className="space-y-2">
                                        <span className={`flex h-1.5 rounded-full ${i <= view.step ? 'bg-blue-600' : 'bg-slate-200'}`} />
                                        <span className={`flex items-center justify-center gap-1 text-xs font-bold ${i === view.step ? 'text-blue-700' : 'text-slate-500'}`}>
                                            {i < view.step && <FaCheck aria-hidden />}{label}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        )}
                        <div aria-hidden className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">{view.icon}</div>
                        <h1 className="text-2xl font-black text-slate-900">{view.title}</h1>
                        <p className="mt-2 mb-6 text-slate-600">
                            {state === 'verify' && <>We sent a link to <strong className="break-words">{email}</strong>. Open it, then come back here.</>}
                            {state === 'pending' && <>Your email is confirmed. Our team is reviewing your account and will email <strong className="break-words">{email}</strong> when it is ready.</>}
                            {state === 'rejected' && <>Please contact us if you think this is a mistake.</>}
                            {state === 'code' && <>You asked for a code at every sign-in. It was sent to your email.</>}
                        </p>

                        <div className="space-y-3">
                            {state === 'verify' && (
                                <>
                                    <button className={primary} disabled={busy} onClick={() => run(async () => { if ((await check()) === 'verify') say('Not verified yet. Open the link in the email first.', true); })}>I have verified my email</button>
                                    <button className={secondary} disabled={busy} onClick={() => run(async () => { await resendVerificationEmail(); say('Sent again. Check your spam folder too.'); })}>Send the email again</button>
                                </>
                            )}
                            {state === 'pending' && (
                                <button className={primary} disabled={busy} onClick={() => run(async () => { if ((await check()) === 'pending') say('Still waiting. We will email you.'); })}>Check again</button>
                            )}
                            {state === 'rejected' && <a className={`${primary} flex items-center justify-center`} href="/contact">Contact us</a>}
                            {state === 'code' && (
                                <form onSubmit={submitCode} className="space-y-3">
                                    <label htmlFor="signin-code" className="sr-only">6-digit code</label>
                                    <input id="signin-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code}
                                        onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                                        className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-center text-2xl font-black tracking-[0.4em] outline-none focus:border-blue-500" />
                                    <button type="submit" className={primary} disabled={busy || code.length !== 6}>Continue</button>
                                    <button type="button" className={secondary} disabled={busy} onClick={() => run(sendCode)}>Send a new code</button>
                                </form>
                            )}
                        </div>
                    </>
                )}
                <p role="status" className={`mt-4 min-h-[1.5rem] text-sm font-bold ${note.error ? 'text-rose-600' : 'text-emerald-700'}`}>{note.text}</p>
                <button onClick={() => signOut(auth).then(() => router.replace('/login'))} className="min-h-[44px] text-sm font-bold text-slate-500 underline hover:text-slate-700">Sign out</button>
            </div>
        </main>
    );
}

export default function AccountStatusPage() {
    return (
        <Suspense fallback={null}>
            <AccountStatus />
        </Suspense>
    );
}
