"use client";
import { useState, useEffect } from 'react';
import { auth, db } from '@/firebase/config';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { onAuthStateChanged, sendPasswordResetEmail } from 'firebase/auth';

const field = 'mt-1 w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-lg font-normal text-slate-900 focus:border-blue-600 outline-none disabled:bg-slate-100 disabled:text-slate-500';
const labelText = 'block text-base font-bold text-slate-700';
const button = 'min-h-[48px] rounded-xl px-6 py-3 text-lg font-bold disabled:opacity-50';

export default function SettingsPage() {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState({ fullName: '', schoolName: '', gradeLevel: '', bio: '' });
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState(null); // { ok, text }

    useEffect(() => onAuthStateChanged(auth, async (currentUser) => {
        setUser(currentUser);
        if (currentUser) {
            try {
                const data = (await getDoc(doc(db, 'teachers', currentUser.email.toLowerCase()))).data() || {};
                setProfile({ fullName: data.fullName || '', schoolName: data.schoolName || '', gradeLevel: data.gradeLevel || '', bio: data.bio || '' });
            } catch (e) {
                console.error('Settings load failed:', e);
            }
        }
        setLoading(false);
    }), []);

    const run = async (work, done, failed) => {
        setBusy(true);
        setMessage(null);
        try {
            await work();
            setMessage({ ok: true, text: done });
        } catch (e) {
            console.error(e);
            setMessage({ ok: false, text: failed });
        } finally {
            setBusy(false);
        }
    };

    const save = (e) => {
        e.preventDefault();
        run(() => updateDoc(doc(db, 'teachers', user.email.toLowerCase()), { ...profile, updatedAt: serverTimestamp() }),
            '✓ Your details are saved.', 'Could not save. Please try again, or use “Help & Messages” to tell us.');
    };
    const set = (key) => (e) => setProfile({ ...profile, [key]: e.target.value });

    if (loading) return <p className="p-8 text-lg text-slate-500">Loading...</p>;

    return (
        <div className="max-w-2xl mx-auto p-4 md:p-8 pt-20 md:pt-8 space-y-6">
            <h1 className="text-2xl font-black text-slate-900">My Account</h1>
            {message && <p role="status" className={`rounded-xl px-4 py-3 text-lg font-bold ${message.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}`}>{message.text}</p>}

            <form onSubmit={save} className="rounded-3xl border-2 border-slate-200 bg-white p-6 space-y-4">
                <h2 className="text-xl font-black text-slate-900">My details</h2>
                <label className={labelText}>Name<input value={profile.fullName} onChange={set('fullName')} autoComplete="name" className={field} /></label>
                <label className={labelText}>Email<input value={user?.email || ''} disabled className={field} /></label>
                <label className={labelText}>School<input value={profile.schoolName} onChange={set('schoolName')} className={field} /></label>
                <label className={labelText}>Main class
                    <select value={profile.gradeLevel} onChange={set('gradeLevel')} className={field}>
                        <option value="">Choose a class</option>
                        <option value="0">Preschool</option>
                        {Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>Grade {i + 1}</option>)}
                    </select>
                </label>
                <label className={labelText}>About me<textarea value={profile.bio} onChange={set('bio')} rows={3} className={field} /></label>
                <button type="submit" disabled={busy || !user} className={`${button} bg-emerald-700 text-white`}>Save my details</button>
            </form>

            <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 space-y-3">
                <h2 className="text-xl font-black text-slate-900">Password</h2>
                <p className="text-lg text-slate-600">We will email you a link to choose a new password.</p>
                <button type="button" disabled={busy || !user} className={`${button} bg-blue-700 text-white`}
                    onClick={() => run(() => sendPasswordResetEmail(auth, user.email), `✓ Check your email at ${user.email}.`, 'Could not send the email. Please try again later.')}>
                    Email me a password link
                </button>
            </section>
        </div>
    );
}
