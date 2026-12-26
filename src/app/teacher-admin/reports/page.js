"use client";
import { useState, useEffect, useCallback } from 'react';
import { getDocs, collectionGroup } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { WpSync } from '@/app/components/ui/glyphs';
import { useTeacher } from '@/context/TeacherContext';

export default function ReportsPage() {
    const { isCurriculumAdmin, assignments } = useTeacher();

    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ modules: [], recentActivity: [], total: 0, students: 0, average: null });

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            // 1. Fetch data
            const childrenSnap = await getDocs(collectionGroup(db, 'children'));
            const childrenMap = {};
            childrenSnap.docs.forEach(doc => { childrenMap[doc.id] = doc.data(); });

            const historySnap = await getDocs(collectionGroup(db, 'taskHistory'));
            const historyDocs = historySnap.docs;

            const moduleData = {};
            const activity = [];

            historyDocs.forEach(doc => {
                const data = doc.data();
                const childId = doc.ref.parent.parent.id;
                const child = childrenMap[childId] || { name: 'Student' };
                const taskId = data.taskId || '';
                const rawSubject = data.subjectId;
                const rawLevel = data.levelId;

                // 1. Extract Module (Subject)
                let module = 'general';
                if (rawSubject && rawSubject !== 'unknown_subject') {
                    module = rawSubject.toLowerCase();
                } else if (taskId.toLowerCase().startsWith('english')) module = 'english';
                else if (taskId.toLowerCase().startsWith('math')) module = 'math';
                else if (taskId.toLowerCase().startsWith('science')) module = 'science';
                else if (taskId.toLowerCase().startsWith('tamil')) module = 'tamil';
                else if (taskId.toLowerCase().startsWith('computerscience')) module = 'computer science';
                else if (taskId.toLowerCase().startsWith('coding')) module = 'coding';

                // 2. Extract Grade
                let grade = 'Other';
                const gradeMatch = taskId.match(/grade-?(\d+)/i) || (rawLevel || '').match(/grade-?(\d+)/i);
                if (gradeMatch) {
                    grade = `grade-${gradeMatch[1]}`;
                } else {
                    const dashMatch = taskId.match(/^([a-z]+)-(\d+)/i);
                    if (dashMatch) grade = `grade-${dashMatch[2]}`;
                }

                if (grade === 'Other' && child.grade) {
                    grade = `grade-${child.grade}`;
                }

                // --- ROLE BASED FILTERING ---
                if (!isCurriculumAdmin) {
                    const hasAccess = assignments.some(a =>
                        (a.grade === 'all' || a.grade === grade) &&
                        (a.subject === 'all' || a.subject.toLowerCase() === module.toLowerCase())
                    );
                    if (!hasAccess) return; // Skip this entry if teacher is not assigned to this data
                }

                // Aggregate
                moduleData[module] = (moduleData[module] || 0) + 1;

                activity.push({
                    childId,
                    studentName: child.name || 'Student',
                    taskName: data.taskName || taskId.split('-').pop()?.replace(/task/, 'Task ') || "Task",
                    score: data.score,
                    completedAt: data.timestamp?.toDate ? data.timestamp.toDate().toISOString() : (data.completedAt || new Date().toISOString()),
                    module,
                    grade: grade.replace('grade-', 'Grade ')
                });
            });

            // Process Data for UI
            const totalCompletions = activity.length;

            const modules = Object.entries(moduleData).map(([name, count]) => ({
                name: name.charAt(0).toUpperCase() + name.slice(1),
                count,
                pct: totalCompletions > 0 ? Math.round((count / totalCompletions) * 100) : 0
            })).sort((a, b) => b.count - a.count);

            const scored = activity.filter((a) => a.score !== undefined && a.score !== null);

            setStats({
                modules,
                total: totalCompletions,
                students: new Set(activity.map((a) => a.childId)).size,
                average: scored.length ? Math.round(scored.reduce((sum, a) => sum + (Number(a.score) || 0), 0) / scored.length) : null,
                recentActivity: activity.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)).slice(0, 30)
            });

        } catch (e) {
            console.error("Data Fetch Error:", e);
        } finally {
            setLoading(false);
        }
    }, [isCurriculumAdmin, assignments]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-20 md:pt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-slate-900">Student Results</h1>
                    <p className="text-lg text-slate-600">What children have finished in your subjects.</p>
                </div>
                <button type="button" onClick={fetchData} disabled={loading} className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-5 text-base font-bold text-slate-700">
                    <WpSync className={loading ? 'animate-spin' : ''} /> {loading ? 'Loading...' : 'Refresh'}
                </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[['Children learning', stats.students], ['Activities finished', stats.total], ['Average score', stats.average ?? '—']].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border-2 border-slate-200 bg-white p-5">
                        <dt className="text-base font-bold text-slate-600">{label}</dt>
                        <dd className="text-3xl font-black text-slate-900">{loading ? '…' : value}</dd>
                    </div>
                ))}
            </dl>

            <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
                <h2 className="text-xl font-black text-slate-900 mb-3">By subject</h2>
                {!loading && stats.modules.length === 0 && <p className="text-lg text-slate-500">No results yet.</p>}
                <ul className="space-y-3">
                    {stats.modules.map((m) => (
                        <li key={m.name}>
                            <p className="text-lg text-slate-800"><strong>{m.name}</strong>: {m.count} finished</p>
                            <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-blue-600" style={{ width: `${m.pct}%` }} /></div>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
                <h2 className="text-xl font-black text-slate-900 mb-3">Latest work</h2>
                {!loading && stats.recentActivity.length === 0 && <p className="text-lg text-slate-500">Nothing yet.</p>}
                <ul className="divide-y-2 divide-slate-100">
                    {stats.recentActivity.map((act, i) => (
                        <li key={i} className="flex flex-wrap items-center gap-x-4 py-3">
                            <div className="mr-auto min-w-0">
                                <p className="text-lg font-bold text-slate-900">{act.studentName}</p>
                                <p className="text-base text-slate-600 break-words">{act.taskName} · <span className="capitalize">{act.module}</span> · {act.grade}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-black text-slate-900">{act.score !== undefined ? `Score ${act.score}` : 'Done'}</p>
                                <p className="text-base text-slate-500">{new Date(act.completedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
