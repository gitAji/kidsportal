"use client";
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { WpDownload, WpEnvelope, WpFilePdf, WpExternalLinkAlt } from '@/app/components/ui/glyphs';
import { postJson } from '../../utils/apiClient';
import { downloadCsv } from '../../utils/csv';

const input = 'rounded-xl bg-adm-900 border border-adm-700 text-adm-strong px-4 py-3 text-sm outline-none focus:border-blue-500';
const button = 'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold disabled:opacity-40';
const day = (ms) => (ms ? new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
const money = (amount, currency) => new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount);

// Totals are kept per currency; adding different currencies would be wrong.
const totals = (rows, wanted) => {
  const sums = {};
  rows.filter((p) => wanted(p.status)).forEach((p) => { sums[p.currency] = (sums[p.currency] || 0) + p.amount; });
  const text = Object.entries(sums).map(([currency, sum]) => money(sum, currency)).join(' + ');
  return text || '—';
};

function Payments() {
  const [report, setReport] = useState(null);
  const [search, setSearch] = useState(useSearchParams().get('q') || '');
  const [status, setStatus] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [sending, setSending] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    postJson('/api/admin/payments', { action: 'list' })
      .then(setReport)
      .catch((err) => { setError(err.message); setReport({ payments: [] }); });
  }, []);

  const rows = (report?.payments || []).filter((p) =>
    `${p.name} ${p.email} ${p.number} ${p.how || ''} ${p.promo || ''}`.toLowerCase().includes(search.toLowerCase())
    && (status === 'all' || p.status === status)
    && (!from || p.date >= new Date(`${from}T00:00:00`).getTime())
    && (!to || p.date <= new Date(`${to}T23:59:59`).getTime()));

  const emailInvoice = async (p) => {
    const address = window.prompt(`Email invoice ${p.number} to:`, p.email);
    if (!address) return;
    setSending(p.id);
    setError('');
    setNotice('');
    try {
      const data = await postJson('/api/admin/payments', { action: 'email', invoiceId: p.id, to: address });
      setNotice(`Invoice ${p.number} sent to ${data.to}.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending('');
    }
  };

  const exportCsv = () => downloadCsv(
    `payments-${new Date().toISOString().slice(0, 10)}.csv`,
    ['Date', 'Invoice', 'Name', 'Email', 'Amount', 'Currency', 'Status', 'Paid with', 'Promo code', 'Online invoice', 'PDF'],
    rows.map((p) => [p.date ? new Date(p.date).toISOString().slice(0, 10) : '', p.number, p.name, p.email, p.amount, p.currency, p.status, p.how, p.promo, p.url, p.pdf]),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-adm-strong">Payments</h1>
          <p className="text-adm-400">All invoices, or one customer&apos;s. {report?.source && `Source: ${report.source}.`}</p>
        </div>
        <button type="button" onClick={exportCsv} disabled={!rows.length} className={`${button} bg-blue-600 text-white text-sm px-5 py-3`}><WpDownload /> Download report (CSV)</button>
      </div>

      {error && <p role="alert" className="rounded-xl bg-rose-500/10 text-rose-300 px-4 py-3 font-bold">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-500/10 text-emerald-300 px-4 py-3 font-bold">{notice}</p>}
      {report?.truncated && <p className="text-amber-300 text-sm">Only the newest 2000 invoices are shown. Use Stripe for older ones.</p>}

      <div className="flex flex-wrap gap-3 items-end">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, email, invoice number or promo code" aria-label="Search payments" className={`${input} w-80 max-w-full`} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status" className={input}>
          <option value="all">All statuses</option>
          <option value="paid">Paid</option>
          <option value="open">Unpaid</option>
          <option value="void">Cancelled</option>
          <option value="uncollectible">Uncollectible</option>
          <option value="draft">Draft</option>
        </select>
        <label className="text-xs text-adm-400">From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={`${input} block`} /></label>
        <label className="text-xs text-adm-400">To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className={`${input} block`} /></label>
        {(search || status !== 'all' || from || to) && (
          <button type="button" onClick={() => { setSearch(''); setStatus('all'); setFrom(''); setTo(''); }} className={`${button} bg-adm-800 text-adm-strong`}>Show all</button>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[['Paid', totals(rows, (s) => s === 'paid'), 'text-emerald-400'], ['Unpaid', totals(rows, (s) => s === 'open'), 'text-amber-400'], ['Invoices shown', rows.length, 'text-adm-strong']].map(([label, value, color]) => (
          <div key={label} className="rounded-2xl border border-adm-800 bg-adm-950 p-5">
            <p className="text-xs uppercase tracking-widest text-adm-500 font-bold">{label}</p>
            <p className={`text-3xl font-black ${color}`}>{value}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-adm-500">Refunds are not subtracted from these totals.</p>

      <div className="overflow-x-auto rounded-2xl border border-adm-800 bg-adm-950">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="text-xs uppercase tracking-widest text-adm-500">
            <tr>{['Date', 'Customer', 'Invoice', 'Amount', 'Paid with', 'Status', 'Actions'].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-adm-800/60">
            {report === null && <tr><td colSpan={7} className="px-4 py-8 text-adm-500">Loading...</td></tr>}
            {report && rows.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-adm-500">No payments found.</td></tr>}
            {rows.map((p) => (
              <tr key={p.id} className="text-adm-300">
                <td className="px-4 py-3 whitespace-nowrap">{day(p.date)}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => setSearch(p.email)} title="Show only this customer" className="text-left hover:underline">
                    <span className="block font-bold text-adm-strong">{p.name || 'Customer'}</span>
                    <span className="block text-xs text-adm-500">{p.email}</span>
                  </button>
                </td>
                <td className="px-4 py-3 text-xs">{p.number}</td>
                <td className="px-4 py-3 font-bold text-adm-strong whitespace-nowrap">{money(p.amount, p.currency)}</td>
                <td className="px-4 py-3 text-xs">
                  {p.how || '—'}
                  {p.promo && <span className="block text-emerald-400 font-bold">Code: {p.promo}</span>}
                </td>
                <td className="px-4 py-3 capitalize">{p.status === 'open' ? 'Unpaid' : p.status}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {p.pdf && <a href={p.pdf} className={`${button} bg-adm-800 text-adm-strong`}><WpFilePdf /> PDF</a>}
                    {p.url && <a href={p.url} target="_blank" rel="noreferrer" className={`${button} bg-adm-800 text-adm-strong`}><WpExternalLinkAlt /> View</a>}
                    {p.pdf && <button type="button" onClick={() => emailInvoice(p)} disabled={sending === p.id} className={`${button} bg-blue-600 text-white`}><WpEnvelope /> {sending === p.id ? 'Sending...' : 'Email'}</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function PaymentsPage() {
  return <Suspense fallback={null}><Payments /></Suspense>;
}
