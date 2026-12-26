"use client";
import { useEffect, useRef, useState } from 'react';
import { WpLock } from '@/app/components/ui/glyphs';
import { postJson } from '@/app/utils/apiClient';
import { getDateKey } from '@/app/utils/timeLimits';

/**
 * "Grown-up? Enter your PIN": each choice is a button that sends the PIN with
 * what to unlock. `onDone` gets the server's answer.
 */
export default function GrownUpUnlock({ childUser, action, choices, onDone, startOpen = false }) {
    const [open, setOpen] = useState(startOpen);
    const [pin, setPin] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const ready = pin.length === 4 && !busy;
    const panel = useRef(null);

    // The buttons must not open hidden behind the bottom bar of a small phone.
    useEffect(() => {
        if (open) panel.current?.scrollIntoView({ block: 'center' });
    }, [open]);

    const unlock = async (extra) => {
        if (!ready) return;
        setBusy(true);
        setError('');
        try {
            const { id, parentUid } = childUser;
            const data = await postJson('/api/parent-unlock',
                { parentUid, childId: id, pin, action, dateKey: getDateKey(), ...extra }, id);
            onDone(data);
        } catch (err) {
            setError(err.message);
        } finally {
            // Never left filled in for the child to press again.
            setPin('');
            setBusy(false);
        }
    };

    if (!open) {
        return (
            <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-12 items-center gap-2 rounded-xl px-4 text-sm font-black text-slate-600 underline hover:text-blue-700">
                <WpLock aria-hidden /> Grown-up? Use your PIN
            </button>
        );
    }

    return (
        <div ref={panel} className="space-y-3">
            <label className="block text-sm font-black text-slate-700">
                Parent PIN
                <input type="password" inputMode="numeric" autoComplete="one-time-code" autoFocus
                    className="mx-auto mt-1.5 block min-h-12 w-36 rounded-xl border-2 border-slate-200 bg-white text-center text-2xl tracking-[0.5em] text-slate-800 outline-none focus:border-blue-500"
                    value={pin} onChange={(e) => { setPin(e.target.value.replace(/\D/g, '').slice(0, 4)); setError(''); }}
                    onKeyDown={(e) => { if (e.key === 'Enter' && choices.length === 1) unlock(choices[0].extra); }} />
            </label>
            <div className="flex flex-wrap justify-center gap-2">
                {choices.map(({ label, extra }) => (
                    <button key={label} type="button" disabled={!ready} onClick={() => unlock(extra)}
                        className="min-h-12 flex-1 whitespace-nowrap rounded-xl bg-blue-600 px-4 text-sm font-black text-white hover:bg-blue-700 disabled:opacity-40">
                        {label}
                    </button>
                ))}
            </div>
            {error && <p role="alert" className="text-sm font-bold text-rose-600">{error}</p>}
        </div>
    );
}
