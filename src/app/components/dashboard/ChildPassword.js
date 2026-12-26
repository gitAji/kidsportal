"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { KeyArt } from '@/app/components/ui/icons';
import { postJson } from '@/app/utils/apiClient';
import { useT } from '@/app/i18n';

const SHOWN_FOR = 30 * 1000;
const action = 'min-h-[44px] rounded-lg px-3 text-xs font-bold';

/** A child's password: hashes until the parent enters their PIN. */
export default function ChildPassword({ childId, name }) {
  const tr = useT();
    const [asking, setAsking] = useState(false);
    const [pin, setPin] = useState('');
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    // Not left on screen for whoever picks the phone up next.
    useEffect(() => {
        if (!password) return;
        const timer = setTimeout(() => setPassword(''), SHOWN_FOR);
        return () => clearTimeout(timer);
    }, [password]);

    const close = () => { setAsking(false); setPin(''); setError(''); setPassword(''); };

    const unlock = async () => {
        if (busy || pin.length !== 4) return;
        setBusy(true);
        setError('');
        try {
            const data = await postJson('/api/child-password', { action: 'reveal', childId, pin });
            setPassword(data.password);
            setAsking(false);
        } catch (err) {
            setError(err.message);
        } finally {
            setPin('');
            setBusy(false);
        }
    };

    return (
        <div className="w-full">
            <div className="flex flex-wrap items-center gap-2">
                <span className="flex min-w-0 items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-600">
                    <KeyArt aria-hidden className="flex-shrink-0 text-slate-400" />
                    <span className="sr-only">{tr("Password:")}{' '}</span>
                    {password
                        ? <span data-testid="child-password" className="break-all">{password}</span>
                        : <><span aria-hidden className="tracking-widest">######</span><span className="sr-only">{tr("hidden")}</span></>}
                </span>
                {password || asking ? (
                    <button type="button" className={`${action} text-slate-500 hover:text-slate-800`} onClick={close}>
                        {password ? tr("Hide") : tr("Cancel")}
                    </button>
                ) : (
                    <button type="button" className={`${action} text-blue-700 hover:bg-blue-50`} aria-label={tr('Show {name}’s password', { name })} onClick={() => setAsking(true)}>
                        {tr("Show")}
                    </button>
                )}
            </div>

            {asking && (
                <div className="mt-2">
                    <div className="flex gap-2">
                        <input aria-label={tr("Parent PIN")} placeholder={tr("Parent PIN")} type="password" inputMode="numeric" autoComplete="one-time-code" autoFocus
                            className="min-h-[44px] w-32 rounded-lg border-2 border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500"
                            value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            // Enter unlocks; it must not save a form around this.
                            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); unlock(); } }} />
                        <button type="button" className={`${action} bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50`} disabled={busy || pin.length !== 4} onClick={unlock}>
                            {tr("Unlock")}
                        </button>
                    </div>
                    {error && <p role="alert" className="mt-1.5 text-xs font-bold text-rose-600">{error}</p>}
                    <Link href="/profile#parent-pin" className="mt-1 inline-block py-1.5 text-xs font-semibold text-slate-500 underline hover:text-blue-700">
                        {tr("No PIN, or forgot it?")}
                    </Link>
                </div>
            )}
        </div>
    );
}
