"use client";
import React, { useState, useEffect } from 'react';
import {
    collection, getDocs, query, where, limit, doc, updateDoc,
    serverTimestamp, orderBy, collectionGroup
} from 'firebase/firestore';
import { db, auth } from '@/firebase/config';
import { motion, AnimatePresence } from 'framer-motion';
import { WpChalkboardTeacher, WpUsers, WpChild, WpCreditCard, WpArrowUp, WpCalendarPlus, WpUserShield, WpCheck, WpTimes, WpBell, WpChartLine, WpDatabase, WpGlobe, WpClock, WpUserPlus, WpTicketAlt, WpCog } from '@/app/components/ui/glyphs';
import Link from 'next/link';
import LiveNotifications from '../components/dashboard/LiveNotifications';
import { postJson } from '../utils/apiClient';

export default function SuperAdminDashboard() {
    const [stats, setStats] = useState({
        totalTeachers: 0,
        activeTeachers: 0,
        pendingTeachers: 0,
        suspendedTeachers: 0,
        totalParents: 0,
        totalStudents: 0,
    });
    const [pendingTeachers, setPendingTeachers] = useState([]);
    const [recentParents, setRecentParents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            await Promise.all([
                fetchStats(),
                fetchPendingTeachers(),
                fetchRecentParents(),
                fetchTickets(),
            ]);
        } catch (error) {
            console.error("Dashboard data error:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            // Fetch teachers with status breakdown
            const teachersSnap = await getDocs(collection(db, 'teachers'));
            const teachersList = teachersSnap.docs.map(d => d.data());

            // Fetch parents
            const parentsSnap = await getDocs(collection(db, 'users'));

            // Fetch all children using a collection group query
            let totalStudents = 0;
            try {
                const childrenSnap = await getDocs(collectionGroup(db, 'children'));
                totalStudents = childrenSnap.size;
            } catch (err) {
                // Fallback: children live in a users/{uid}/children subcollection,
                // not an array field on the parent doc, so count per parent instead
                // of reading a field that was never there.
                console.error("Collection group query for children failed, falling back to per-parent count:", err);
                const counts = await Promise.all(parentsSnap.docs.map(async (p) => {
                    try {
                        const childrenOfParent = await getDocs(collection(db, 'users', p.id, 'children'));
                        return childrenOfParent.size;
                    } catch {
                        return 0;
                    }
                }));
                totalStudents = counts.reduce((acc, n) => acc + n, 0);
            }

            setStats({
                totalTeachers: teachersList.length,
                activeTeachers: teachersList.filter(t => t.status === 'active').length,
                pendingTeachers: teachersList.filter(t => t.status === 'pending').length,
                suspendedTeachers: teachersList.filter(t => t.status === 'suspended' || t.status === 'denied').length,
                totalParents: parentsSnap.size,
                totalStudents: totalStudents,
            });
        } catch (error) {
            console.error("Error fetching stats:", error);
        }
    };

    const fetchPendingTeachers = async () => {
        try {
            const q = query(
                collection(db, 'teachers'),
                where('status', '==', 'pending'),
                limit(5)
            );
            const snap = await getDocs(q);
            setPendingTeachers(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } catch (error) {
            console.error("Error fetching pending:", error);
        }
    };

    const fetchRecentParents = async () => {
        try {
            // Not every parent doc has createdAt (accounts created before
            // that field existed never got it retroactively), and Firestore's
            // orderBy silently drops any doc missing the sorted field — so
            // ordering server-side here made this widget show nothing at all
            // rather than just sort imperfectly. Sort client-side instead.
            const snap = await getDocs(collection(db, 'users'));
            const allParents = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            allParents.sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
            setRecentParents(allParents.slice(0, 5));
        } catch (error) {
            console.error("Error fetching recent parents:", error);
        }
    };

    const fetchTickets = async () => {
        try {
            const data = await postJson('/api/admin/tickets', { action: 'list' });
            setTickets(data.tickets);
        } catch (error) {
            console.error("Error fetching tickets:", error);
        }
    };

    const handleAuthorize = async (id) => {
        setActionLoading(id);
        try {
            await updateDoc(doc(db, 'teachers', id), {
                status: 'active',
                authorizedAt: serverTimestamp()
            });
            setPendingTeachers(prev => prev.filter(t => t.id !== id));
            fetchStats();
        } catch (error) {
            alert("Error: " + error.message);
        } finally {
            setActionLoading(null);
        }
    };

    const handleDeny = async (id) => {
        if (!confirm("Deny this teacher application?")) return;
        setActionLoading(id);
        try {
            await updateDoc(doc(db, 'teachers', id), {
                status: 'suspended',
                suspendedAt: serverTimestamp()
            });
            setPendingTeachers(prev => prev.filter(t => t.id !== id));
            fetchStats();
        } catch (error) {
            alert("Error: " + error.message);
        } finally {
            setActionLoading(null);
        }
    };

    const statCards = [
        {
            name: 'Total Teachers',
            value: stats.totalTeachers,
            detail: `${stats.activeTeachers} active, ${stats.pendingTeachers} pending`,
            icon: <WpChalkboardTeacher />,
            gradient: 'from-blue-600 to-blue-700',
            path: '/super-admin/teachers'
        },
        {
            name: 'Total Parents',
            value: stats.totalParents,
            detail: 'Registered accounts',
            icon: <WpUsers />,
            gradient: 'from-emerald-600 to-emerald-700',
            path: '/super-admin/parents'
        },
        {
            name: 'Total Students',
            value: stats.totalStudents,
            detail: 'Active child profiles',
            icon: <WpChild />,
            gradient: 'from-violet-600 to-violet-700',
            path: '/super-admin/parents'
        },
        {
            name: 'Open Tickets',
            value: tickets.filter(t => t.status === 'open' || t.status === 'in_progress').length,
            detail: 'Support requests',
            icon: <WpTicketAlt />,
            gradient: 'from-rose-600 to-rose-700',
            path: '/super-admin/tickets'
        },
    ];

    const now = new Date();
    const greeting = now.getHours() < 12 ? 'Good Morning' : now.getHours() < 17 ? 'Good Afternoon' : 'Good Evening';

    return (
        <div className="flex flex-col gap-10">
            {/* Registrations, upgrades and cancellations, newest first */}
            <div className="order-last bg-white rounded-3xl p-4">
                <h2 className="text-sm font-black uppercase tracking-widest text-adm-500 px-2 pt-2">Notifications</h2>
                <LiveNotifications />
            </div>

            {/* ── Welcome Header ── */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <p className="text-blue-500 font-black text-sm uppercase tracking-[3px] mb-2">{greeting}</p>
                    <h1 className="text-4xl font-black tracking-tight text-adm-strong mb-2">Systems Overview</h1>
                    <p className="text-adm-400 font-medium">Real-time platform metrics and administrative control center.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-adm-800 rounded-2xl p-4 flex items-center gap-4 border border-adm-700/50">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50" />
                        <div>
                            <p className="text-[10px] font-black text-adm-500 uppercase tracking-widest">Platform Status</p>
                            <p className="text-sm font-bold text-emerald-400 uppercase tracking-tighter">Fully Operational</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Everything in one place ── */}
            <nav aria-label="Reports and tools" className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                    ['/super-admin/reports', 'Student reports', 'Parent requests and full reports'],
                    ['/super-admin/students', 'Students', 'All learners, logins, CSV'],
                    ['/super-admin/payments', 'Payments & invoices', 'All customers or one, PDF, email'],
                    ['/super-admin/tickets', 'Support inbox', `${tickets.filter(t => t.unreadForAdmin).length} unread`],
                    ['/super-admin/parents', 'Parents', 'Accounts, message, payments'],
                    ['/super-admin/subscriptions', 'Subscriptions', 'Who is on which plan'],
                    ['/super-admin/teachers', 'Teachers', `${stats.pendingTeachers} waiting for approval`],
                    ['/super-admin/promo-codes', 'Promo codes', 'Discounts'],
                    ['/super-admin/gift-cards', 'Gift cards', 'Sold and claimed codes'],
                    ['/super-admin/team', 'Team & roles', 'Who can use this area'],
                ].map(([href, title, detail]) => (
                    <Link key={href} href={href} className="rounded-2xl border border-adm-800 bg-adm-950 p-5 hover:border-blue-500/50 transition-colors">
                        <p className="font-black text-adm-strong">{title}</p>
                        <p className="text-xs text-adm-400 mt-1">{detail}</p>
                    </Link>
                ))}
            </nav>

            {/* ── Stats Grid ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, i) => (
                    <Link href={card.path} key={i}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-adm-950 border border-adm-800 rounded-[2.5rem] p-8 relative overflow-hidden group hover:border-adm-700 transition-all duration-500 cursor-pointer"
                        >
                            <div className={`absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br ${card.gradient} rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-all duration-700`} />

                            <div className="flex items-center justify-between mb-6 relative z-10">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                                    {card.icon}
                                </div>
                            </div>

                            <div className="relative z-10">
                                <p className="text-adm-500 font-bold uppercase tracking-widest text-[10px] mb-1">{card.name}</p>
                                <h3 className="text-3xl font-black text-adm-strong tracking-tighter mb-2">
                                    {loading ? <span className="animate-pulse">...</span> : card.value}
                                </h3>
                                <p className="text-[10px] font-bold text-adm-600 uppercase tracking-wider">{card.detail}</p>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>

            {/* ── Secondary Sections ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pending Authorizations Widget */}
                <div className="bg-adm-950 border border-adm-800 rounded-[3rem] p-10 lg:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-black text-adm-strong tracking-tight flex items-center gap-3">
                                <WpBell className="text-amber-500 text-xl" />
                                Pending Teacher Approvals
                            </h2>
                            <p className="text-sm text-adm-500 font-medium mt-1">Teachers waiting for your authorization</p>
                        </div>
                        <Link href="/super-admin/teachers" className="text-[10px] font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 bg-blue-500/10 px-4 py-2 rounded-xl border border-blue-500/20 hover:bg-blue-500/20 transition-all">View All</Link>
                    </div>

                    <div className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {pendingTeachers.map((teacher) => (
                                <motion.div
                                    key={teacher.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex items-center justify-between p-5 rounded-3xl bg-adm-900/50 border border-adm-800 hover:border-adm-700 transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-black text-amber-400 text-lg">
                                            {teacher.name?.charAt(0) || 'T'}
                                        </div>
                                        <div>
                                            <p className="text-adm-strong font-bold">{teacher.name}</p>
                                            <p className="text-[10px] text-adm-500 font-medium truncate max-w-[150px] md:max-w-none">{teacher.email}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleAuthorize(teacher.id)}
                                            disabled={actionLoading === teacher.id}
                                            className="px-4 py-2 rounded-xl bg-emerald-600/10 text-emerald-500 hover:bg-emerald-600 hover:text-white flex items-center gap-2 transition-all border border-emerald-500/20 text-xs font-black uppercase tracking-wider"
                                            title="Approve"
                                        >
                                            <WpCheck /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleDeny(teacher.id)}
                                            disabled={actionLoading === teacher.id}
                                            className="px-4 py-2 rounded-xl bg-rose-600/10 text-rose-500 hover:bg-rose-600 hover:text-white flex items-center gap-2 transition-all border border-rose-500/20 text-xs font-black uppercase tracking-wider"
                                            title="Deny"
                                        >
                                            <WpTimes /> Deny
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {pendingTeachers.length === 0 && !loading && (
                            <div className="text-center py-12 bg-adm-900/20 rounded-3xl border border-dashed border-adm-800">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
                                    <WpCheck className="text-2xl text-emerald-500" />
                                </div>
                                <p className="text-adm-600 font-bold uppercase tracking-widest text-xs">All caught up! No pending applications.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Quick Actions + System Info */}
                <div className="flex flex-col gap-6">
                    {/* Admin Quick Control */}
                    <div className="bg-gradient-to-br from-blue-600 to-violet-700 rounded-[3rem] p-10 shadow-2xl shadow-blue-900/40 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                            <WpUserShield size={120} />
                        </div>
                        <h2 className="text-2xl font-black text-white tracking-tight mb-4 leading-tight relative z-10">Admin Control</h2>
                        <p className="text-blue-100/70 text-sm font-medium mb-6 relative z-10">Manage educators and platform access.</p>
                        <div className="space-y-3 relative z-10">
                            <Link
                                href="/super-admin/teachers"
                                className="block w-full text-center bg-white text-blue-700 py-4 rounded-2xl font-black text-sm shadow-xl shadow-blue-800/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                Open Teacher Registry
                            </Link>
                            <Link
                                href="/super-admin/learning-config"
                                className="block w-full text-center bg-white/10 backdrop-blur text-white border border-white/20 py-4 rounded-2xl font-black text-sm hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                <WpCog className="mr-2 inline-block align-[-0.125em]" />Learning Configuration
                            </Link>
                        </div>
                    </div>

                    {/* System Health */}
                    <div className="bg-adm-950 border border-adm-800 rounded-[3rem] p-10">
                        <h2 className="text-xl font-black text-adm-strong tracking-tight mb-6 flex items-center gap-3">
                            <WpDatabase className="text-blue-500" />
                            System Health
                        </h2>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-xs font-extrabold uppercase tracking-widest text-adm-500 mb-3">
                                    <span>Firestore</span>
                                    <span className="text-emerald-400 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Online
                                    </span>
                                </div>
                                <div className="h-2 bg-adm-900 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-full rounded-full" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-extrabold uppercase tracking-widest text-adm-500 mb-3">
                                    <span>Authentication</span>
                                    <span className="text-emerald-400 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Active
                                    </span>
                                </div>
                                <div className="h-2 bg-adm-900 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-full rounded-full" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-extrabold uppercase tracking-widest text-adm-500 mb-3">
                                    <span>Admin Session</span>
                                    <span className="text-blue-400">{auth.currentUser?.email?.split('@')[0] || 'Unknown'}</span>
                                </div>
                                <div className="h-2 bg-adm-900 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[100%] rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Recent Registrations ── */}
            <div className="bg-adm-950 border border-adm-800 rounded-[3rem] p-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-black text-adm-strong tracking-tight flex items-center gap-3">
                            <WpUserPlus className="text-emerald-500 text-xl" />
                            Recent Parent Registrations
                        </h2>
                        <p className="text-sm text-adm-500 font-medium mt-1">Newest parent accounts on the platform</p>
                    </div>
                    <Link href="/super-admin/parents" className="text-[10px] font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 bg-blue-500/10 px-4 py-2 rounded-xl border border-blue-500/20 hover:bg-blue-500/20 transition-all">View All</Link>
                </div>

                <div className="overflow-x-auto pb-4 custom-scrollbar">
                    <table className="w-full text-left min-w-[600px]">
                        <thead>
                            <tr className="border-b border-adm-800/50">
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[2px] text-adm-500">Name</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[2px] text-adm-500">Email</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[2px] text-adm-500 text-right">Joined</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-adm-800/30">
                            {recentParents.map((parent) => (
                                <tr key={parent.id} className="hover:bg-adm-900/50 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-black text-emerald-400 text-xs">
                                                {parent.displayName?.charAt(0) || parent.name?.charAt(0) || parent.email?.charAt(0).toUpperCase() || '?'}
                                            </div>
                                            <span className="text-adm-strong font-bold text-sm">{parent.displayName || parent.name || 'Unknown'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-adm-400 font-medium text-xs">{parent.email}</td>
                                    <td className="px-6 py-5 text-adm-500 text-[10px] font-bold uppercase tracking-wider text-right">
                                        {parent.createdAt?.toDate?.() ? parent.createdAt.toDate().toLocaleDateString() : 'Recently'}
                                    </td>
                                </tr>
                            ))}
                            {recentParents.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="3" className="px-6 py-12 text-center text-adm-600 font-bold text-sm">
                                        No parent registrations yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ── Support Tickets ── */}
            <div className="bg-adm-950 border border-adm-800 rounded-[3rem] p-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-black text-adm-strong tracking-tight flex items-center gap-3">
                            <WpTicketAlt className="text-rose-500 text-xl" />
                            Support Tickets & Messages
                        </h2>
                        <p className="text-sm text-adm-500 font-medium mt-1">Latest five. <Link href="/super-admin/tickets" className="text-blue-400 underline">Open the support inbox</Link></p>
                    </div>
                </div>

                <div className="overflow-x-auto pb-4 custom-scrollbar">
                    <table className="w-full text-left min-w-[800px]">
                        <thead>
                            <tr className="border-b border-adm-800/50">
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[2px] text-adm-500">From</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[2px] text-adm-500">Subject</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[2px] text-adm-500">Message</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[2px] text-adm-500 text-right">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-adm-800/30">
                            {tickets.slice(0, 5).map((ticket) => (
                                <tr key={ticket.id} className="hover:bg-adm-900/50 transition-colors">
                                    <td className="px-6 py-5">
                                        <div>
                                            <p className="text-adm-strong font-bold text-sm">{ticket.name}</p>
                                            <p className="text-[10px] text-adm-500">{ticket.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-blue-400 font-bold text-xs bg-blue-500/10 px-2 py-1 rounded-md border border-blue-500/20">{ticket.subject}</span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <p className="text-adm-400 text-sm line-clamp-1 max-w-xs">{ticket.message}</p>
                                    </td>
                                    <td className="px-6 py-5 text-adm-500 text-[10px] font-bold uppercase tracking-wider text-right">
                                        {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'Recently'}
                                    </td>
                                </tr>
                            ))}
                            {tickets.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="4" className="px-6 py-12 text-center text-adm-600 font-bold text-sm">
                                        No tickets found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ── Platform Summary Footer ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-adm-900/50 border border-adm-800 rounded-2xl p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                        <WpGlobe className="text-xl" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-adm-500 uppercase tracking-widest">Platform</p>
                        <p className="text-adm-strong font-bold">WonderPupil v2.0</p>
                    </div>
                </div>
                <div className="bg-adm-900/50 border border-adm-800 rounded-2xl p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                        <WpChartLine className="text-xl" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-adm-500 uppercase tracking-widest">Uptime</p>
                        <p className="text-emerald-400 font-bold">99.9% Available</p>
                    </div>
                </div>
                <div className="bg-adm-900/50 border border-adm-800 rounded-2xl p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                        <WpCalendarPlus className="text-xl" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-adm-500 uppercase tracking-widest">Last Updated</p>
                        <p className="text-adm-strong font-bold">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
