"use client";
import React, { useState, useEffect } from 'react';
import {
    collection, getDocs, query, orderBy
} from 'firebase/firestore';
import { db } from '@/firebase/config';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FaCreditCard, FaSearch, FaFilter, FaDownload,
    FaCheckCircle, FaExclamationCircle, FaRedo
} from 'react-icons/fa';

export default function SubscriptionsManagement() {
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const shown = subscriptions.filter((s) => filter === 'all' || s.subscriptionStatus === filter);

    useEffect(() => {
        const fetchSubs = async () => {
            try {
                // Fetch users who have a subscription object
                const snap = await getDocs(query(collection(db, 'users'), orderBy('subscriptionExpiresAt', 'desc')));
                const subscribers = snap.docs
                    .map(doc => ({ id: doc.id, ...doc.data() }))
                    .filter(user => user.subscriptionStatus); // Only those with a status (active, past_due, canceled)
                setSubscriptions(subscribers);
            } catch (err) {
                console.error("Error fetching subscriptions:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSubs();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tight mb-2 flex items-center gap-4">
                        <FaCreditCard className="text-purple-500" />
                        Billing & Revenue
                    </h1>
                    <p className="text-slate-500 font-medium font-outfit uppercase tracking-widest text-xs">Monitor subscription cycles and platform earnings</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/super-admin/payments" className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 text-white px-6 py-4 rounded-2xl font-bold text-sm border border-slate-700 transition-all">
                        <FaDownload /> Payment report & invoices
                    </Link>
                </div>
            </div>

            {/* ── Revenue Summary ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Estimated Monthly Revenue', value: `$${subscriptions.reduce((acc, sub) => acc + (sub.subscriptionPlan === 'premium_monthly' ? 29 : (sub.subscriptionPlan === 'premium_yearly' ? 24 : 0)), 0)}`, color: 'blue' },
                    { label: 'Active Subscriptions', value: subscriptions.filter(s => s.subscriptionStatus === 'active').length, color: 'emerald' },
                    { label: 'Past Due / Issues', value: subscriptions.filter(s => s.subscriptionStatus === 'past_due').length, color: 'rose' },
                ].map((stat, i) => (
                    <div key={i} className="bg-slate-950 border border-slate-800 p-8 rounded-[2rem]">
                        <p className="text-[10px] font-black uppercase tracking-[2px] text-slate-500 mb-2">{stat.label}</p>
                        <h3 className={`text-4xl font-black text-${stat.color}-400 tracking-tighter`}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* ── Subscriptions Table ── */}
            <div className="bg-slate-950 border border-slate-800 rounded-[3rem] overflow-hidden">
                <div className="p-8 border-b border-slate-800/50 flex flex-col md:flex-row justify-between gap-4">
                    <h2 className="text-xl font-black text-white">Active Transactions</h2>
                    <div className="flex gap-4">
                        <div className="relative">
                            <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Status" className="bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold px-10 py-3 rounded-xl appearance-none outline-none focus:border-purple-500">
                                <option value="all">All Statuses</option>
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
                            <tr className="bg-slate-900/30">
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[3px] text-slate-500">Customer</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[3px] text-slate-500">Plan</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[3px] text-slate-500">Last Payment</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[3px] text-slate-500">Next Billing</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[3px] text-slate-500 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/30">
                            {shown.map((sub, i) => (
                                <tr key={i} className="hover:bg-slate-900/50 transition-colors">
                                    <td className="px-10 py-6">
                                        <div className="font-black text-white">{sub.displayName || sub.name || 'User'}</div>
                                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sub.email}</div>
                                    </td>
                                    <td className="px-10 py-6">
                                        <span className="text-slate-300 font-bold text-sm capitalize">{sub.subscriptionPlan?.replace('_', ' ')}</span>
                                    </td>
                                    <td className="px-10 py-6">
                                        <span className="text-white font-black">
                                            {sub.lastPayment ? `$${sub.lastPayment.amountPaid}` : '—'}
                                        </span>
                                    </td>
                                    <td className="px-10 py-6 text-slate-400 font-bold text-sm">
                                        {sub.subscriptionExpiresAt?.toDate().toLocaleDateString()}
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${sub.subscriptionStatus === 'active' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                                            }`}>
                                            {sub.subscriptionStatus === 'active' ? <FaCheckCircle /> : <FaExclamationCircle />}
                                            {sub.subscriptionStatus}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {shown.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-10 py-20 text-center text-slate-500 font-bold">
                                        No active subscriptions found.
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
