"use client";
import React, { useState, useEffect } from 'react';
import { postJson } from '../../utils/apiClient';
import Link from 'next/link';
import { WpCreditCard, WpFilter, WpDownload, WpCheckCircle, WpExclamationCircle } from '@/app/components/ui/glyphs';

export default function SubscriptionsManagement() {
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const shown = subscriptions.filter((s) => (filter === 'all' || s.status === filter || s.access === filter)
        && `${s.name} ${s.email} ${s.how} ${s.codesUsed.join(' ')}`.toLowerCase().includes(search.trim().toLowerCase()));
    const paying = subscriptions.filter((s) => s.access === 'paid' && s.status === 'active' && !s.promo?.free);

    // One total per currency: there are no exchange rates here to add them together.
    const revenue = {};
    paying.forEach(({ monthlyRevenue: m }) => {
        if (m) revenue[m.currency] = (revenue[m.currency] || 0) + m.amount;
    });
    const totals = Object.entries(revenue).map(([currency, amount]) => new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount));
    const uncounted = paying.filter((s) => !s.monthlyRevenue).length;

    useEffect(() => {
        postJson('/api/admin/payments', { action: 'families' })
            .then((data) => setSubscriptions(data.families))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-adm-strong tracking-tight mb-2 flex items-center gap-4">
                        <WpCreditCard className="text-purple-500" />
                        Billing & Revenue
                    </h1>
                    <p className="text-adm-500 font-medium font-outfit uppercase tracking-widest text-xs">Monitor subscription cycles and platform earnings</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/super-admin/payments" className="flex items-center gap-3 bg-adm-800 hover:bg-adm-700 text-adm-strong px-6 py-4 rounded-2xl font-bold text-sm border border-adm-700 transition-all">
                        <WpDownload /> Payment report & invoices
                    </Link>
                </div>
            </div>

            {/* ── Revenue Summary ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    {
                        label: 'Estimated Monthly Revenue',
                        value: totals.length ? totals.map((total) => <span key={total} className="block">{total}</span>) : '—',
                        note: `Premium plans, from what each active subscriber was last charged. Yearly is divided by 12.${uncounted ? ` Not counted, no payment found: ${uncounted}.` : ''}`,
                        color: 'blue',
                    },
                    { label: 'Active Subscriptions', value: subscriptions.filter(s => s.access === 'paid' && s.status === 'active').length, color: 'emerald' },
                    { label: 'Past Due / Issues', value: subscriptions.filter(s => s.status === 'past_due').length, color: 'rose' },
                ].map((stat, i) => (
                    <div key={i} className="bg-adm-950 border border-adm-800 p-8 rounded-[2rem]">
                        <p className="text-[10px] font-black uppercase tracking-[2px] text-adm-500 mb-2">{stat.label}</p>
                        <h3 className={`text-4xl font-black text-${stat.color}-400 tracking-tighter`}>{stat.value}</h3>
                        {stat.note && <p className="mt-3 text-xs text-slate-500">{stat.note}</p>}
                    </div>
                ))}
            </div>

            {error && <p role="alert" className="rounded-xl bg-rose-500/10 text-rose-300 px-4 py-3 font-bold">{error}</p>}

            {/* ── Subscriptions Table ── */}
            <div className="bg-adm-950 border border-adm-800 rounded-[3rem] overflow-hidden">
                <div className="p-8 border-b border-adm-800/50 flex flex-col md:flex-row justify-between gap-4">
                    <h2 className="text-xl font-black text-adm-strong">Who has what, and how they paid</h2>
                    <div className="flex flex-wrap gap-4">
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, email or promo code" aria-label="Search families" className="bg-adm-900 border border-adm-800 text-adm-strong text-sm px-4 py-3 rounded-xl outline-none focus:border-purple-500" />
                        <div className="relative">
                            <WpFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-adm-600" />
                            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Status" className="bg-adm-900 border border-adm-800 text-adm-400 text-xs font-bold px-10 py-3 rounded-xl appearance-none outline-none focus:border-purple-500">
                                <option value="all">All Statuses</option>
                                <option value="granted">Free access from you</option>
                                <option value="gift">Gift card</option>
                                <option value="active">Active</option>
                                <option value="trialing">Trial</option>
                                <option value="past_due">Past Due</option>
                                <option value="canceled">Canceled</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-adm-900/30">
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[3px] text-adm-500">Customer</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[3px] text-adm-500">Plan</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[3px] text-adm-500">How they paid</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[3px] text-adm-500">Last Payment</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[3px] text-adm-500">Next Billing</th>
                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[3px] text-adm-500 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-adm-800/30">
                            {shown.map((sub) => (
                                <tr key={sub.uid} className="hover:bg-adm-900/50 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="font-black text-adm-strong">{sub.name || 'User'}</div>
                                        <div className="text-[10px] text-adm-500 font-bold uppercase tracking-widest">{sub.email}</div>
                                    </td>
                                    <td className="px-6 py-5 text-adm-300 font-bold text-sm">
                                        {sub.plan || (sub.access === 'granted' ? 'Premium (free)' : sub.access === 'gift' ? 'Premium (gift)' : '—')}
                                        {sub.addOn && <span className="block text-xs text-adm-500">+ AI Tutor Pack</span>}
                                    </td>
                                    <td className="px-6 py-5 text-sm text-adm-300 max-w-xs">
                                        {sub.how}
                                        {sub.access !== 'paid' && sub.codesUsed.length > 0 && <span className="block text-xs text-emerald-400">Used: {sub.codesUsed.join(', ')}</span>}
                                    </td>
                                    <td className="px-6 py-5 text-adm-strong font-black whitespace-nowrap">
                                        {sub.lastPayment ? new Intl.NumberFormat('en-GB', { style: 'currency', currency: sub.lastPayment.currency }).format(sub.lastPayment.amount) : '—'}
                                    </td>
                                    <td className="px-6 py-5 text-adm-400 font-bold text-sm">
                                        {sub.access === 'paid' && sub.renewsAt ? new Date(sub.renewsAt).toLocaleDateString('en-GB') : '—'}
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${['active', 'trialing'].includes(sub.status) || ['granted', 'gift'].includes(sub.access) ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
                                            {['active', 'trialing'].includes(sub.status) || ['granted', 'gift'].includes(sub.access) ? <WpCheckCircle /> : <WpExclamationCircle />}
                                            {sub.access === 'granted' ? 'Free access' : sub.access === 'gift' ? 'Gift' : sub.status || sub.access}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {shown.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-16 text-center text-adm-500 font-bold">
                                        {loading ? 'Loading...' : 'No subscriptions found.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
