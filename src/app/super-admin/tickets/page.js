"use client";
import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { FaDownload, FaReply, FaPlus, FaTimes } from 'react-icons/fa';
import { postJson } from '../../utils/apiClient';
import { downloadCsv } from '../../utils/csv';

const API = '/api/admin/tickets';
const STATUS = {
  open: ['Open', 'bg-amber-500/15 text-amber-300'],
  in_progress: ['In progress', 'bg-blue-500/15 text-blue-300'],
  resolved: ['Resolved', 'bg-emerald-500/15 text-emerald-300'],
  closed: ['Closed', 'bg-slate-500/20 text-slate-300'],
};
const TYPE = { support: 'Ticket', contact: 'Contact form', message: 'Direct message' };
const when = (ms) => (ms ? new Date(ms).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
const input = 'w-full rounded-xl bg-slate-900 border border-slate-700 text-white px-4 py-3 text-sm outline-none focus:border-blue-500';
const button = 'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold disabled:opacity-40';

function Inbox() {
  const writeTo = useSearchParams().get('to') || '';
  const [tickets, setTickets] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [log, setLog] = useState([]);
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [reply, setReply] = useState('');
  const [compose, setCompose] = useState(writeTo ? { email: writeTo, subject: '', message: '' } : null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(() => postJson(API, { action: 'list' })
    .then((data) => setTickets(data.tickets))
    .catch((err) => { setError(err.message); setTickets([]); }), []);
  useEffect(() => { load(); }, [load]);

  const act = async (work) => {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await work();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  const openTicket = (id) => act(async () => {
    setSelectedId(id);
    setCompose(null);
    setReply('');
    setLog([]);
    setLog((await postJson(API, { action: 'open', id })).log);
    await load();
  });
  const change = (body) => act(async () => {
    const data = await postJson(API, { id: selectedId, ...body });
    if (body.action === 'reply') {
      setReply('');
      if (data.emailed === false) setNotice('Saved, but the email could not be sent. Check the email settings.');
    }
    setLog((await postJson(API, { action: 'open', id: selectedId })).log);
    await load();
  });
  const send = (e) => {
    e.preventDefault();
    act(async () => {
      const { reference } = await postJson(API, { action: 'start', ...compose });
      setCompose(null);
      setNotice(`Message sent (${reference}).`);
      await load();
    });
  };

  const exportCsv = () => act(async () => {
    const data = await postJson(API, { action: 'export' });
    const iso = (ms) => (ms ? new Date(ms).toISOString() : '');
    const rows = data.tickets.flatMap((t) => t.log.map((l) => [t.reference, TYPE[t.type] || t.type, t.name, t.email, t.subject, STATUS[t.status]?.[0], t.priority, iso(l.at), l.by, l.action, l.detail]));
    downloadCsv(`support-log-${new Date().toISOString().slice(0, 10)}.csv`, ['Reference', 'Type', 'Name', 'Email', 'Subject', 'Status now', 'Priority', 'Date', 'By', 'Action', 'Detail'], rows);
  });

  const shown = (tickets || []).filter((t) => (status === 'all' || t.status === status)
    && `${t.reference} ${t.name} ${t.email} ${t.subject}`.toLowerCase().includes(search.toLowerCase()));
  const current = tickets?.find((t) => t.id === selectedId);
  const count = (key) => (tickets || []).filter((t) => key === 'all' || t.status === key).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white">Support inbox</h1>
          <p className="text-slate-400">Tickets, contact form messages and direct messages, with a full history of each.</p>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => { setCompose({ email: '', subject: '', message: '' }); setSelectedId(null); }} className={`${button} bg-blue-600 text-white`}><FaPlus /> Message a user</button>
          <button type="button" onClick={exportCsv} disabled={busy || !tickets?.length} className={`${button} bg-slate-800 text-white`}><FaDownload /> Download log (CSV)</button>
        </div>
      </div>

      {error && <p role="alert" className="rounded-xl bg-rose-500/10 text-rose-300 px-4 py-3 font-bold">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-500/10 text-emerald-300 px-4 py-3 font-bold">{notice}</p>}

      <div className="flex flex-wrap gap-2">
        {['all', ...Object.keys(STATUS)].map((key) => (
          <button key={key} type="button" onClick={() => setStatus(key)} className={`${button} ${status === key ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400'}`}>
            {key === 'all' ? 'All' : STATUS[key][0]} ({count(key)})
          </button>
        ))}
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email, reference..." aria-label="Search tickets" className={`${input} max-w-xs`} />
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <ul className="lg:col-span-2 space-y-3">
          {tickets === null && <li className="text-slate-500">Loading...</li>}
          {tickets && shown.length === 0 && <li className="text-slate-500">Nothing here.</li>}
          {shown.map((t) => (
            <li key={t.id}>
              <button type="button" onClick={() => openTicket(t.id)} className={`w-full text-left rounded-2xl border p-4 ${selectedId === t.id ? 'border-blue-500 bg-blue-500/10' : 'border-slate-800 bg-slate-950'}`}>
                <span className="flex items-center gap-2">
                  {t.unreadForAdmin && <span className="w-2.5 h-2.5 rounded-full bg-rose-500" title="Unread" />}
                  <span className="font-bold text-white truncate">{t.subject}</span>
                  <span className={`ml-auto shrink-0 rounded-md px-2 py-0.5 text-xs font-bold ${STATUS[t.status]?.[1]}`}>{STATUS[t.status]?.[0]}</span>
                </span>
                <span className="block text-sm text-slate-400 truncate">{t.name} · {t.email}</span>
                <span className="block text-xs text-slate-500">{t.reference} · {TYPE[t.type] || t.type} · {when(t.updatedAt)}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-3 rounded-3xl border border-slate-800 bg-slate-950 p-6 self-start">
          {compose ? (
            <form onSubmit={send} className="space-y-3">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-black text-white">Message a user</h2>
                <button type="button" onClick={() => setCompose(null)} aria-label="Close" className="text-slate-500"><FaTimes /></button>
              </div>
              <input required type="email" value={compose.email} onChange={(e) => setCompose({ ...compose, email: e.target.value })} placeholder="User's account email" aria-label="User's account email" className={input} />
              <input required maxLength={150} value={compose.subject} onChange={(e) => setCompose({ ...compose, subject: e.target.value })} placeholder="Subject" aria-label="Subject" className={input} />
              <textarea required maxLength={4000} rows={6} value={compose.message} onChange={(e) => setCompose({ ...compose, message: e.target.value })} placeholder="Message" aria-label="Message" className={input} />
              <button type="submit" disabled={busy} className={`${button} bg-blue-600 text-white`}><FaReply /> Send</button>
            </form>
          ) : current ? (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-black text-white">{current.subject}</h2>
                <p className="text-sm text-slate-400">{current.reference} · {current.name} &lt;{current.email}&gt; · {current.parentUid ? 'has an account' : 'visitor, replies go by email'}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <label className="text-xs text-slate-400">Status
                  <select value={current.status} disabled={busy} onChange={(e) => change({ action: 'status', value: e.target.value })} className={`${input} mt-1`}>
                    {Object.entries(STATUS).map(([key, [label]]) => <option key={key} value={key}>{label}</option>)}
                  </select>
                </label>
                <label className="text-xs text-slate-400">Priority
                  <select value={current.priority} disabled={busy} onChange={(e) => change({ action: 'priority', value: e.target.value })} className={`${input} mt-1`}>
                    <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                  </select>
                </label>
              </div>
              <div className="space-y-3">
                {[{ fromAdmin: current.type === 'message', by: current.name, message: current.message, at: current.createdAt }, ...current.responses].map((m, i) => (
                  <div key={i} className={`rounded-2xl p-4 ${m.fromAdmin ? 'bg-blue-500/10 ml-8' : 'bg-slate-900 mr-8'}`}>
                    <p className="text-xs text-slate-400">{m.fromAdmin ? 'WonderPupil team' : current.name} · {when(m.at)}</p>
                    <p className="text-sm text-slate-200 whitespace-pre-wrap break-words">{m.message}</p>
                  </div>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); change({ action: 'reply', message: reply }); }}>
                <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={4} maxLength={4000} placeholder="Write your reply..." aria-label="Reply" className={input} />
                <button type="submit" disabled={busy || !reply.trim()} className={`${button} bg-blue-600 text-white mt-2`}><FaReply /> Send reply</button>
              </form>
              <div>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">History</h3>
                <ul className="space-y-1">
                  {log.map((l) => (
                    <li key={l.id} className="text-xs text-slate-400 border-b border-slate-900 py-1">
                      <span className="text-slate-500">{when(l.at)}</span> · <strong className="text-slate-300">{l.action}</strong> · {l.by}
                      {['Status changed', 'Priority changed'].includes(l.action) && ` · ${l.detail}`}
                    </li>
                  ))}
                  {log.length === 0 && <li className="text-xs text-slate-600">No history recorded for this ticket (opened before logging was added).</li>}
                </ul>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-center py-16">Pick a ticket to read and answer it.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TicketManagerPage() {
  return <Suspense fallback={null}><Inbox /></Suspense>;
}
