"use client";
import { useEffect, useRef, useState } from 'react';
import { auth } from '@/firebase/config';
import { childHeaders, postJson } from '@/app/utils/apiClient';
import { proveIdentity } from '@/app/utils/proveIdentity';
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const input = 'w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400';
const label = 'mb-1.5 block text-xs font-bold text-slate-600';
const button = 'min-h-[44px] rounded-xl bg-blue-600 px-5 text-sm font-black text-white hover:bg-blue-700 disabled:opacity-50';

const WRONG_PASSWORD = ['auth/invalid-credential', 'auth/wrong-password', 'auth/invalid-login-credentials'];
const digits = (value) => value.replace(/\D/g, '').slice(0, 4);

/** Sets or replaces the PIN that unlocks the children's passwords. */
export default function ParentPin() {
  const tr = useT();
    const [isSet, setIsSet] = useState(null);
    const [open, setOpen] = useState(false);
    const [password, setPassword] = useState('');
    const [pin, setPin] = useState('');
    const [again, setAgain] = useState('');
    const [busy, setBusy] = useState(false);
    const [note, setNote] = useState({ text: '', error: false });
    const section = useRef(null);
    const hasPassword = auth.currentUser?.providerData.some((p) => p.providerId === 'password');
    const say = (text, error = false) => setNote({ text, error });

    useEffect(() => {
        childHeaders().then((headers) => fetch('/api/parent-pin', { headers }))
            .then((res) => res.json())
            .then((data) => { setIsSet(!!data.isSet); setOpen(!data.isSet); })
            .catch(() => setOpen(true));
        // The settings page loads before this exists, so the link's own jump misses.
        if (window.location.hash === '#parent-pin') section.current?.scrollIntoView({ block: 'start' });
    }, []);

    const ready = pin.length === 4 && again.length === 4 && (!hasPassword || password);

    const save = async () => {
        if (busy || !ready) return;
        if (pin !== again) return say(msg('The two PINs do not match.'), true);
        setBusy(true);
        say('');
        try {
            const proof = await proveIdentity(hasPassword ? password : undefined);
            await postJson('/api/parent-pin', { pin, proof });
            setIsSet(true);
            setOpen(false);
            setPassword('');
            setPin('');
            setAgain('');
            say(msg('Your PIN is saved.'));
        } catch (err) {
            say(WRONG_PASSWORD.includes(err.code) ? msg('That account password is not right.') : err.message, true);
        } finally {
            setBusy(false);
        }
    };
    // Enter saves the PIN, not the profile form around it.
    const onEnter = (e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } };

    const pinField = (id, text, value, set) => (
        <div>
            <label htmlFor={id} className={label}>{text}</label>
            <input id={id} type="password" inputMode="numeric" autoComplete="one-time-code" className={input}
                value={value} onChange={(e) => set(digits(e.target.value))} onKeyDown={onEnter} />
        </div>
    );

    return (
        <section id="parent-pin" ref={section} className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-100 bg-white p-6">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">{tr("Parent PIN")}</h3>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-md text-xs text-slate-500">
                    {tr("Use this 4-digit PIN to see your children's passwords, and in the learning zone to give more time or unlock a level. Keep it to yourself.")}
                    {isSet && <span className="mt-1 block font-bold text-emerald-700">{tr("A PIN is set.")}</span>}
                </p>
                {isSet && !open && (
                    <button type="button" className="min-h-[44px] rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-600 hover:bg-slate-50"
                        onClick={() => { setOpen(true); say(''); }}>{tr("Change PIN")}</button>
                )}
            </div>

            {open && (
                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        {pinField('newPin', tr('New PIN'), pin, setPin)}
                        {pinField('repeatPin', tr('Repeat PIN'), again, setAgain)}
                    </div>
                    {hasPassword && (
                        <div>
                            <label htmlFor="pinAccountPassword" className={label}>{tr("Your account password")}</label>
                            <input id="pinAccountPassword" type="password" autoComplete="current-password" className={input}
                                value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={onEnter} />
                        </div>
                    )}
                    <button type="button" className={button} disabled={busy || !ready} onClick={save}>
                        {hasPassword ? tr("Save PIN") : tr("Confirm with Google and save")}
                    </button>
                </div>
            )}

            <p role="status" className={`min-h-[1rem] text-xs font-bold ${note.error ? 'text-rose-600' : 'text-emerald-700'}`}>{tr(note.text)}</p>
        </section>
    );
}
