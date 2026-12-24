"use client";
import { useEffect, useRef, useState } from 'react';
import { RecaptchaVerifier, linkWithPhoneNumber, unlink } from 'firebase/auth';
import { auth } from '@/firebase/config';
import { childHeaders, postJson } from '@/app/utils/apiClient';
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const input = 'w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400';
const button = 'min-h-[44px] flex-shrink-0 rounded-xl bg-blue-600 px-5 text-sm font-black text-white hover:bg-blue-700 disabled:opacity-50';
const quiet = 'min-h-[44px] flex-shrink-0 rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50';

const PHONE_ERRORS = {
    'auth/operation-not-allowed': msg('Mobile verification is not switched on yet.'),
    'auth/invalid-phone-number': msg('Use the international format, for example +47 412 34 567.'),
    'auth/invalid-verification-code': msg('That code is not right.'),
    'auth/credential-already-in-use': msg('This number is already used by another account.'),
    'auth/account-exists-with-different-credential': msg('This number is already used by another account.'),
    'auth/too-many-requests': msg('Too many tries. Wait a while and try again.'),
    'auth/requires-recent-login': msg('Sign out and in again, then retry.'),
};

// Enter submits this row, not the profile form around it.
const onEnter = (action) => (e) => { if (e.key === 'Enter') { e.preventDefault(); action(); } };

/** The optional extras: an emailed code at each sign-in, and a verified mobile. */
export default function AccountSecurity({ defaultPhone = '' }) {
  const tr = useT();
    const [emailCode, setEmailCode] = useState({ enabled: false, asking: false, code: '' });
    const [phone, setPhone] = useState({ number: defaultPhone, verified: auth.currentUser?.phoneNumber || '', confirmation: null, code: '' });
    const [busy, setBusy] = useState(false);
    const [note, setNote] = useState({ text: '', error: false });
    const verifier = useRef(null);
    const say = (text, error = false) => setNote({ text, error });

    useEffect(() => {
        childHeaders().then((headers) => fetch('/api/account/login-check', { headers }))
            .then((res) => res.json())
            .then((data) => setEmailCode((s) => ({ ...s, enabled: !!data.enabled })))
            .catch(() => { });
    }, []);

    const run = async (action) => {
        setBusy(true);
        say('');
        try {
            await action();
        } catch (err) {
            say(PHONE_ERRORS[err.code] || err.message, true);
            verifier.current?.clear();
            verifier.current = null;
        } finally {
            setBusy(false);
        }
    };

    const loginCheck = (body) => postJson('/api/account/login-check', body);
    const askForCode = () => run(async () => {
        await loginCheck({ action: 'send' });
        setEmailCode((s) => ({ ...s, asking: true, code: '' }));
        say(msg('We emailed you a code. Enter it to switch this on.'));
    });
    const confirmEmailCode = () => run(async () => {
        await loginCheck({ action: 'confirm', code: emailCode.code });
        setEmailCode({ enabled: true, asking: false, code: '' });
        say(msg('On. We will email a code at every new sign-in.'));
    });
    const turnOff = () => run(async () => {
        await loginCheck({ action: 'disable' });
        setEmailCode({ enabled: false, asking: false, code: '' });
        say(msg('Sign-in codes are off.'));
    });

    const sendSms = () => run(async () => {
        verifier.current ||= new RecaptchaVerifier(auth, 'phone-recaptcha', { size: 'invisible' });
        const confirmation = await linkWithPhoneNumber(auth.currentUser, phone.number.replace(/[\s()-]/g, ''), verifier.current);
        setPhone((s) => ({ ...s, confirmation, code: '' }));
        say(msg('We sent a code by SMS.'));
    });
    const confirmSms = () => run(async () => {
        const { user } = await phone.confirmation.confirm(phone.code);
        setPhone((s) => ({ ...s, verified: user.phoneNumber, confirmation: null, code: '' }));
        say(msg('Mobile number verified.'));
    });
    const removePhone = () => run(async () => {
        await unlink(auth.currentUser, 'phone');
        setPhone((s) => ({ ...s, verified: '' }));
        say(msg('Mobile number removed.'));
    });

    return (
        <section className="rounded-2xl border border-slate-100 bg-white p-6 space-y-6">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">{tr("Sign-in security")}</h3>

            <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-sm font-bold text-slate-800">{tr("Email me a code at every sign-in")}</p>
                        <p className="text-xs text-slate-500">{emailCode.enabled ? tr("On") : tr("Off")}{' '}{tr("· a second check besides your password.")}</p>
                    </div>
                    {emailCode.enabled
                        ? <button type="button" className={quiet} disabled={busy} onClick={turnOff}>{tr("Turn off")}</button>
                        : <button type="button" className={button} disabled={busy} onClick={askForCode}>{tr("Turn on")}</button>}
                </div>
                {emailCode.asking && (
                    <div className="flex gap-2">
                        <input aria-label={tr("Code from the email")} inputMode="numeric" autoComplete="one-time-code" maxLength={6} className={input} value={emailCode.code}
                            onChange={(e) => setEmailCode((s) => ({ ...s, code: e.target.value.replace(/\D/g, '') }))} onKeyDown={onEnter(confirmEmailCode)} />
                        <button type="button" className={button} disabled={busy || emailCode.code.length !== 6} onClick={confirmEmailCode}>{tr("Confirm")}</button>
                    </div>
                )}
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-6">
                <div>
                    <p className="text-sm font-bold text-slate-800">{tr("Mobile number")}{' '}<span className="font-medium text-slate-500">{tr("(optional)")}</span></p>
                    <p className="text-xs text-slate-500">{phone.verified ? `Verified: ${phone.verified}` : tr("Not verified.")}</p>
                </div>
                {phone.verified ? (
                    <button type="button" className={quiet} disabled={busy} onClick={removePhone}>{tr("Remove number")}</button>
                ) : phone.confirmation ? (
                    <div className="flex gap-2">
                        <input aria-label={tr("Code from the SMS")} inputMode="numeric" autoComplete="one-time-code" maxLength={6} className={input} value={phone.code}
                            onChange={(e) => setPhone((s) => ({ ...s, code: e.target.value.replace(/\D/g, '') }))} onKeyDown={onEnter(confirmSms)} />
                        <button type="button" className={button} disabled={busy || phone.code.length !== 6} onClick={confirmSms}>{tr("Confirm")}</button>
                    </div>
                ) : (
                    <div className="flex gap-2">
                        <input aria-label={tr("Mobile number")} type="tel" autoComplete="tel" placeholder="+47 412 34 567" className={input} value={phone.number}
                            onChange={(e) => setPhone((s) => ({ ...s, number: e.target.value }))} onKeyDown={onEnter(sendSms)} />
                        <button type="button" className={button} disabled={busy || !phone.number.trim()} onClick={sendSms}>{tr("Verify")}</button>
                    </div>
                )}
                <div id="phone-recaptcha" />
            </div>

            <p role="status" className={`min-h-[1rem] text-xs font-bold ${note.error ? 'text-rose-600' : 'text-emerald-700'}`}>{tr(note.text)}</p>
        </section>
    );
}
