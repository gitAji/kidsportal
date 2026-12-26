"use client";
import { useCallback, useEffect, useState } from 'react';
import { FaArrowLeft, FaPlus } from 'react-icons/fa';
import { PaperPlaneArt } from '@/app/components/ui/icons';
import { postJson } from '../../utils/apiClient';
import { useT, dateLocale } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const STATUS = {
  open: [msg('Waiting for us'), 'bg-amber-100 text-amber-800'],
  in_progress: [msg('Being worked on'), 'bg-blue-100 text-blue-800'],
  resolved: [msg('Solved'), 'bg-emerald-100 text-emerald-800'],
  closed: [msg('Closed'), 'bg-slate-200 text-slate-700'],
};
const when = (ms) => (ms ? new Date(ms).toLocaleString(dateLocale(), { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '');
const field = 'w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-base text-slate-800 focus:border-blue-500 outline-none';
const button = 'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold disabled:opacity-50';

function Bubble({ mine, who, at, text }) {
  const tr = useT();
  return (
    <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${mine ? 'self-end bg-blue-600 text-white' : 'self-start bg-slate-100 text-slate-800'}`}>
      <p className="text-sm font-bold opacity-80">{tr(who)} · {when(at)}</p>
      <p className="text-base whitespace-pre-wrap break-words">{text}</p>
    </div>
  );
}

// Tickets and messages between a signed-in user and the WonderPupil team.
// Used by parents (Support) and teachers (Help).
export default function SupportCenter({ defaultName = '' }) {
  const tr = useT();
  const [tickets, setTickets] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [writing, setWriting] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(() => postJson('/api/tickets', { action: 'list' })
    .then((data) => setTickets(data.tickets))
    .catch((err) => { setError(err.message); setTickets([]); }), []);

  useEffect(() => { load(); }, [load]);

  const run = async (body, after) => {
    setBusy(true);
    setError('');
    try {
      const data = await postJson('/api/tickets', body);
      after?.(data);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const open = (ticket) => {
    setOpenId(ticket.id);
    setWriting(false);
    setReply('');
    setNotice('');
    if (ticket.unreadForUser) run({ action: 'read', id: ticket.id });
  };

  const create = (e) => {
    e.preventDefault();
    run({ action: 'create', name: defaultName, subject, message }, ({ reference }) => {
      setSubject('');
      setMessage('');
      setWriting(false);
      setNotice(tr('Sent. Your reference number is {reference}.', { reference }));
    });
  };

  const current = tickets?.find((t) => t.id === openId);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8">
      {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-base font-bold text-rose-700">{tr(error)}</p>}
      {notice && <p role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-base font-bold text-emerald-700">{notice}</p>}

      {current ? (
        <div>
          <button type="button" onClick={() => setOpenId(null)} className={`${button} bg-slate-100 text-slate-700 mb-4`}><FaArrowLeft />{' '}{tr("All my messages")}</button>
          <h2 className="text-xl font-black text-slate-800">{current.subject}</h2>
          <p className="text-sm text-slate-500 mb-4">{current.reference} · {tr(STATUS[current.status]?.[0])}</p>
          <div className="flex flex-col gap-3 mb-5">
            <Bubble mine={current.type !== 'message'} who={current.type === 'message' ? msg('WonderPupil team') : msg('You')} at={current.createdAt} text={current.message} />
            {current.responses.map((r, i) => <Bubble key={i} mine={!r.fromAdmin} who={r.fromAdmin ? msg('WonderPupil team') : msg('You')} at={r.at} text={r.message} />)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); run({ action: 'reply', id: current.id, message: reply }, () => setReply('')); }}>
            <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={3} maxLength={4000} aria-label={tr("Your reply")} placeholder={tr("Write your reply...")} className={field} />
            <div className="flex flex-wrap gap-3 mt-3">
              <button type="submit" disabled={busy || !reply.trim()} className={`${button} bg-blue-600 text-white`}><PaperPlaneArt className="brightness-0 invert" />{' '}{tr("Send reply")}</button>
              {current.status !== 'closed' && (
                <button type="button" disabled={busy} onClick={() => run({ action: 'close', id: current.id })} className={`${button} bg-slate-100 text-slate-700`}>{tr("This is solved, close it")}</button>
              )}
            </div>
          </form>
        </div>
      ) : writing ? (
        <form onSubmit={create} className="space-y-4">
          <h2 className="text-xl font-black text-slate-800">{tr("Write to us")}</h2>
          <label className="block text-base font-bold text-slate-700">{tr("What is it about?")}
            <input required value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={150} className={`${field} mt-1 font-normal`} />
          </label>
          <label className="block text-base font-bold text-slate-700">{tr("Your message")}
            <textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={5} maxLength={4000} className={`${field} mt-1 font-normal`} />
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={busy} className={`${button} bg-blue-600 text-white`}><PaperPlaneArt className="brightness-0 invert" /> {busy ? tr("Sending...") : tr("Send")}</button>
            <button type="button" onClick={() => setWriting(false)} className={`${button} bg-slate-100 text-slate-700`}>{tr("Cancel")}</button>
          </div>
        </form>
      ) : (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-xl font-black text-slate-800">{tr("My messages")}</h2>
            <button type="button" onClick={() => { setWriting(true); setNotice(''); }} className={`${button} bg-blue-600 text-white`}><FaPlus />{' '}{tr("Write to us")}</button>
          </div>
          {tickets === null && <p className="text-base text-slate-500">{tr("Loading...")}</p>}
          {tickets?.length === 0 && <p className="text-base text-slate-500">{tr("You have no messages yet. Press “Write to us” if you need help.")}</p>}
          <ul className="space-y-3">
            {tickets?.map((t) => (
              <li key={t.id}>
                <button type="button" onClick={() => open(t)} className="w-full text-left rounded-2xl border-2 border-slate-200 hover:border-blue-400 px-4 py-4">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-slate-800">{t.subject}</span>
                    {t.unreadForUser && <span className="rounded-full bg-rose-500 px-3 py-0.5 text-sm font-bold text-white">{tr("New reply")}</span>}
                    <span className={`ml-auto rounded-full px-3 py-0.5 text-sm font-bold ${STATUS[t.status]?.[1]}`}>{tr(STATUS[t.status]?.[0])}</span>
                  </span>
                  <span className="block text-sm text-slate-500 mt-1">{t.reference} · {when(t.updatedAt)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
