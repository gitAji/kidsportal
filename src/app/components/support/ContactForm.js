"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { onAuthStateChanged } from 'firebase/auth';
import { FaPaperPlane } from 'react-icons/fa';
import { auth } from '@/firebase/config';
import { postJson } from '../../utils/apiClient';

const field = 'mt-1 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-base font-normal text-slate-800 focus:border-blue-500 outline-none';

// Visitors send a message; signed-in users get a ticket they can follow.
export default function ContactForm() {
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
        <h2 className="text-2xl font-black text-slate-800 mb-2">Message sent</h2>
        <p className="text-base text-slate-600">Your reference number is <strong>{reference}</strong>. We usually reply within one business day.</p>
        {user && <p className="mt-2 text-base"><Link href="/support" className="font-bold text-blue-600 underline">See your messages</Link></p>}
        <button type="button" onClick={() => setReference('')} className="mt-5 rounded-2xl bg-slate-100 px-6 py-3 font-bold text-slate-700">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h2 className="text-2xl font-black text-slate-800">Send us a message</h2>
      {user ? (
        <p className="text-base text-slate-600">You are signed in as <strong>{user.email}</strong>. This opens a ticket you can follow under <Link href="/support" className="text-blue-600 underline">Support</Link>.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-base font-bold text-slate-700">Your name
            <input required value={form.name} onChange={set('name')} maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="block text-base font-bold text-slate-700">Your email
            <input required type="email" value={form.email} onChange={set('email')} maxLength={200} autoComplete="email" className={field} />
          </label>
        </div>
      )}
      <label className="block text-base font-bold text-slate-700">Subject
        <input required value={form.subject} onChange={set('subject')} maxLength={150} className={field} />
      </label>
      <label className="block text-base font-bold text-slate-700">Message
        <textarea required rows={5} value={form.message} onChange={set('message')} maxLength={4000} className={field} />
      </label>
      {/* Hidden from people; catches form-filling bots. */}
      <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 font-bold text-rose-700">{error}</p>}
      <button type="submit" disabled={sending} className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-lg font-bold text-white disabled:opacity-50">
        <FaPaperPlane /> {sending ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
}
