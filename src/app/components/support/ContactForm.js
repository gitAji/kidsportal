"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { onAuthStateChanged } from 'firebase/auth';
import { PaperPlaneArt } from '@/app/components/ui/icons';
import { auth } from '@/firebase/config';
import { postJson } from '../../utils/apiClient';
import { BUTTONS } from '../pages/PageKit';
import { useT } from '@/app/i18n';

const field = 'mt-1 w-full rounded-2xl border-2 border-wp-ink/15 bg-white px-4 py-3 text-base font-semibold text-wp-ink focus:border-wp-blue outline-none';

// Visitors send a message; signed-in users get a ticket they can follow.
export default function ContactForm() {
  const tr = useT();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  useEffect(() => onAuthStateChanged(auth, setUser), []);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const data = user
        ? await postJson('/api/tickets', { action: 'create', type: 'contact', subject: form.subject, message: form.message })
        : await postJson('/api/contact', form);
      setReference(data.reference);
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  if (reference) {
    return (
      <div role="status" className="text-center py-8">
        <h2 className="font-learn text-2xl font-extrabold text-wp-ink mb-2">{tr("Message sent")}</h2>
        <p className="text-base text-slate-600">{tr("Your reference number is")}{' '}<strong>{reference}</strong>{tr(". We usually reply within one business day.")}</p>
        {user && <p className="mt-2 text-base"><Link href="/support" className="font-bold text-wp-blue underline">{tr("See your messages")}</Link></p>}
        <button type="button" onClick={() => setReference('')} className="mt-5 rounded-2xl bg-slate-100 px-6 py-3 font-bold text-slate-700">{tr("Send another message")}</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h2 className="font-learn text-3xl font-extrabold text-wp-ink">{tr("Send us a message")}</h2>
      {user ? (
        <p className="text-base text-slate-600">{tr("You are signed in as")}{' '}<strong>{user.email}</strong>{tr(". This opens a ticket you can follow under")}{' '}<Link href="/support" className="text-wp-blue underline">{tr("Support")}</Link>.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-base font-bold text-slate-700">{tr("Your name")}
            <input required value={form.name} onChange={set('name')} maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="block text-base font-bold text-slate-700">{tr("Your email")}
            <input required type="email" value={form.email} onChange={set('email')} maxLength={200} autoComplete="email" className={field} />
          </label>
        </div>
      )}
      <label className="block text-base font-bold text-slate-700">{tr("Subject")}
        <input required value={form.subject} onChange={set('subject')} maxLength={150} className={field} />
      </label>
      <label className="block text-base font-bold text-slate-700">{tr("Message")}
        <textarea required rows={5} value={form.message} onChange={set('message')} maxLength={4000} className={field} />
      </label>
      {/* Hidden from people; catches form-filling bots. */}
      <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 font-bold text-rose-700">{tr(error)}</p>}
      <button type="submit" disabled={sending} className={`${BUTTONS.primary} w-full text-lg disabled:opacity-50`}>
        <PaperPlaneArt className="brightness-0 invert" /> {sending ? tr("Sending...") : tr("Send message")}
      </button>
    </form>
  );
}
