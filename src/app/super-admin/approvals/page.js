"use client";
import { useCallback, useEffect, useState } from 'react';
import { auth } from '@/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { postJson } from '@/app/utils/apiClient';

const when = (ms) => (ms ? new Date(ms).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '');
const badge = { pending: 'bg-amber-500/15 text-amber-300', approved: 'bg-emerald-500/15 text-emerald-300', rejected: 'bg-rose-500/15 text-rose-300' };

export default function ApprovalsPage() {
    const [accounts, setAccounts] = useState(null);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState('');

    const load = useCallback(async () => {
        setError('');
        try {
            const res = await fetch('/api/admin/approvals', { headers: { Authorization: `Bearer ${await auth.currentUser.getIdToken()}` } });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setAccounts(data.accounts);
        } catch (err) {
            setError(err.message || 'Failed to load approvals.');
        }
    }, []);

    useEffect(() => onAuthStateChanged(auth, (user) => { if (user) load(); }), [load]);

    const decide = async (account, decision) => {
        if (decision === 'rejected' && !window.confirm(`Reject ${account.email}? They will be told by email.`)) return;
        setBusy(account.uid);
        try {
            await postJson('/api/admin/approvals', { uid: account.uid, decision });
            await load();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy('');
        }
    };

    const waiting = accounts?.filter((a) => a.status === 'pending') || [];
    const decided = accounts?.filter((a) => a.status !== 'pending') || [];

    const row = (account) => (
        <li key={account.uid} className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <p className="font-bold text-white break-words">{account.name || 'No name given'}</p>
                <p className="text-sm text-slate-400 break-all">{account.email}</p>
                <p className="mt-1 text-xs text-slate-500">{account.provider} sign-up · {when(account.requestedAt)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-black capitalize ${badge[account.status]}`}>{account.status}</span>
                {account.status !== 'approved' && (
                    <button onClick={() => decide(account, 'approved')} disabled={busy === account.uid} className="min-h-[44px] rounded-xl bg-emerald-600 px-4 text-sm font-black text-white hover:bg-emerald-500 disabled:opacity-50">Approve</button>
                )}
                {account.status !== 'rejected' && (
                    <button onClick={() => decide(account, 'rejected')} disabled={busy === account.uid} className="min-h-[44px] rounded-xl border border-slate-700 px-4 text-sm font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-50">Reject</button>
                )}
            </div>
        </li>
    );

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-black text-white">Approvals</h1>
                <p className="text-slate-400">New parent accounts cannot add learners until you approve them.</p>
            </header>
            {error && <p role="alert" className="rounded-xl bg-rose-500/10 p-4 text-sm font-bold text-rose-300">{error}</p>}
            {!accounts && !error && <p className="text-slate-400">Loading…</p>}
            {accounts && (
                <>
                    <section className="space-y-3">
                        <h2 className="text-sm font-black uppercase tracking-widest text-slate-500">Waiting ({waiting.length})</h2>
                        {waiting.length === 0 ? <p className="text-slate-400">No one is waiting.</p> : <ul className="space-y-3">{waiting.map(row)}</ul>}
                    </section>
                    {decided.length > 0 && (
                        <section className="space-y-3">
                            <h2 className="text-sm font-black uppercase tracking-widest text-slate-500">Decided</h2>
                            <ul className="space-y-3">{decided.map(row)}</ul>
                        </section>
                    )}
                </>
            )}
        </div>
    );
}
