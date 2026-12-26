"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { WpArrowLeft, WpCheck, WpDownload, WpEnvelope, WpFileAlt, WpPrint, WpSearch, WpSpinner } from '@/app/components/ui/glyphs';
import { downloadCsv } from "../../utils/csv";
import { auth } from "@/firebase/config";
import ChildReport, { deriveGradeId } from "@/app/components/reports/ChildReport";
import { getSubjectsByGrade, DEFAULT_LEARNING_SUBJECTS } from "@/app/utils/learningData";

async function authedFetch(path, options = {}) {
    const idToken = await auth.currentUser?.getIdToken();
    if (!idToken) throw new Error("Not signed in.");
    const res = await fetch(path, {
        ...options,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Request failed.");
    return data;
}

const day = (ms) => (ms ? new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");

export default function ReportsPage() {
    const router = useRouter();
    const params = useSearchParams();
    const parentUid = params.get("parentUid");
    const childId = params.get("childId");

    const [requests, setRequests] = useState(null);
    const [students, setStudents] = useState(null);
    const [query, setQuery] = useState("");
    const [report, setReport] = useState(null);
    const [error, setError] = useState("");
    const [marking, setMarking] = useState(false);

    const loadLists = useCallback(async () => {
        try {
            const [r, s] = await Promise.all([authedFetch("/api/admin/reports"), authedFetch("/api/admin/students")]);
            setRequests(r.requests);
            setStudents(s.students);
        } catch (err) {
            setError(err.message);
        }
    }, []);

    const loadReport = useCallback(async () => {
        const q = new URLSearchParams({ parentUid, childId });
        return authedFetch(`/api/admin/reports?${q}`);
    }, [parentUid, childId]);

    useEffect(() => { loadLists(); }, [loadLists]);

    useEffect(() => {
        let active = true;
        setReport(null);
        setError("");
        if (parentUid && childId) {
            loadReport()
                .then((d) => active && setReport(d))
                .catch((err) => active && setError(err.message));
        }
        return () => { active = false; };
    }, [parentUid, childId, loadReport]);

    const open = (item) => {
        const q = new URLSearchParams({ parentUid: item.parentUid, childId: item.childId || item.id });
        router.push(`/super-admin/reports?${q}`);
    };

    const exportCsv = () => downloadCsv(
        `report-${report.child.name.replace(/\W+/g, "-")}.csv`,
        ["Date", "Subject", "Level", "Task", "Type", "Score", "Correct", "Answered", "Attempt"],
        report.history.map((h) => [
            h.timestamp?.seconds ? new Date(h.timestamp.seconds * 1000).toISOString() : "",
            h.subjectId, h.levelId, h.taskName || h.taskId, h.type, h.score,
            (h.history || []).filter((a) => a?.isCorrect).length, (h.history || []).length, h.attemptNumber || 1,
        ]),
    );

    const markSent = async () => {
        if (!window.confirm("Mark this report as sent? The parent will be told it is in their email.")) return;
        setMarking(true);
        try {
            await authedFetch("/api/admin/reports", { method: "POST", body: JSON.stringify({ parentUid, childId }) });
            setReport(await loadReport());
            await loadLists();
        } catch (err) {
            setError(err.message);
        }
        setMarking(false);
    };

    const matches = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q || !students) return [];
        return students.filter((s) =>
            [s.name, s.username, s.id, s.parentEmail].some((v) => (v || "").toLowerCase().includes(q))
        ).slice(0, 20);
    }, [query, students]);

    const [subjects, setSubjects] = useState([]);
    useEffect(() => {
        let cancelled = false;
        setSubjects([]);
        const gradeId = report && deriveGradeId(report.child);
        if (gradeId) {
            getSubjectsByGrade(gradeId, report.learningSubjects || DEFAULT_LEARNING_SUBJECTS)
                .then((list) => { if (!cancelled) setSubjects(list); })
                .catch(() => { if (!cancelled) setError("The lessons did not load. Check your internet and try again."); });
        }
        return () => { cancelled = true; };
    }, [report]);

    const errorBox = error && (
        <p role="alert" className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-5 py-4 rounded-2xl font-bold text-sm print:hidden">{error}</p>
    );
    const button = "flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-colors";

    // ── One student's report ──
    if (parentUid && childId) {
        const email = report?.parent.email;
        const mailto = email && `mailto:${email}?subject=${encodeURIComponent(`${report.child.name}'s learning report`)}&body=${encodeURIComponent(`Hello,\n\nPlease find ${report.child.name}'s full learning report attached.\n\nWonderPupil`)}`;
        return (
            <div className="space-y-5">
                <button onClick={() => router.push("/super-admin/reports")} className="flex items-center gap-2 py-2 text-sm font-bold text-adm-400 hover:text-adm-strong print:hidden">
                    <WpArrowLeft /> All reports
                </button>
                {errorBox}
                {!report ? (
                    !error && <p className="py-16 text-center text-adm-400 font-bold"><WpSpinner className="animate-spin inline-block mr-2" /> Building report...</p>
                ) : (
                    <>
                        <div className="bg-adm-950 border border-adm-800 rounded-3xl p-6 print:hidden">
                            <h1 className="text-2xl font-black text-adm-strong">{report.child.name}&apos;s full report</h1>
                            <p className="text-sm text-adm-400 mt-1 break-all">
                                {report.child.grade || "—"} • Student ID <span className="font-mono select-all">{report.child.id}</span> • {email || "no parent email"}
                            </p>
                            {report.request?.note && (
                                <p className="mt-3 rounded-xl bg-adm-900 border border-adm-800 px-4 py-3 text-sm text-adm-300">
                                    <span className="font-bold">Parent&apos;s note:</span> {report.request.note}
                                </p>
                            )}
                            <div className="flex flex-wrap gap-3 mt-5">
                                <button onClick={() => window.print()} className={`${button} bg-blue-600 text-white hover:bg-blue-500`}>
                                    <WpPrint /> Save as PDF or print
                                </button>
                                <button onClick={exportCsv} className={`${button} border border-adm-700 text-adm-200 hover:border-adm-500`}>
                                    <WpDownload /> Activity (CSV)
                                </button>
                                {mailto && (
                                    <a href={mailto} className={`${button} border border-adm-700 text-adm-200 hover:border-adm-500`}>
                                        <WpEnvelope /> Email parent
                                    </a>
                                )}
                                {report.request?.status === "pending" && (
                                    <button onClick={markSent} disabled={marking} className={`${button} border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 disabled:opacity-50`}>
                                        <WpCheck /> {marking ? "Saving..." : "Mark as sent"}
                                    </button>
                                )}
                            </div>
                            <p className="text-xs text-adm-500 mt-3">Save the PDF first, then attach it to the email yourself.</p>
                        </div>
                        <div className="bg-slate-50 text-slate-800 rounded-3xl p-3 sm:p-6 print:bg-white print:p-0">
                            <ChildReport child={report.child} stats={report.stats} achievements={report.achievements} history={report.history} subjects={subjects} />
                        </div>
                    </>
                )}
            </div>
        );
    }

    // ── Requests and search ──
    const card = "bg-adm-950 border border-adm-800 rounded-3xl p-6";
    const row = "w-full text-left flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-adm-800 bg-adm-900/60 px-4 py-3 hover:border-blue-500/40";
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-4xl font-black text-adm-strong tracking-tight mb-2 flex items-center gap-4">
                    <WpFileAlt className="text-blue-500" /> Student Reports
                </h1>
                <p className="text-adm-400 font-medium">Answer parents&apos; requests, or find any student to build their full report.</p>
            </div>
            {errorBox}

            <section className={card}>
                <label htmlFor="student-search" className="block text-sm font-black text-adm-strong mb-3">Find a student</label>
                <div className="relative">
                    <WpSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-adm-500" />
                    <input
                        id="student-search"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Student name, student ID, username or parent email"
                        className="w-full bg-adm-900 border border-adm-800 rounded-2xl pl-11 pr-4 py-4 text-adm-strong font-bold placeholder:text-adm-500 focus:border-blue-500/50"
                    />
                </div>
                {query.trim() && (
                    <ul className="mt-3 space-y-2">
                        {matches.map((s) => (
                            <li key={`${s.parentUid}-${s.id}`}>
                                <button onClick={() => open(s)} className={row}>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-black text-adm-strong">{s.name} <span className="text-adm-500 font-bold">{s.grade || ""}</span></span>
                                        <span className="block text-xs text-adm-500 break-all">ID {s.id} • {s.parentEmail}</span>
                                    </span>
                                    <span className="text-xs font-black text-blue-400">Generate report</span>
                                </button>
                            </li>
                        ))}
                        {matches.length === 0 && (
                            <li className="text-sm font-bold text-adm-500 py-3">{students ? "No students found." : "Loading students..."}</li>
                        )}
                    </ul>
                )}
            </section>

            <section className={card}>
                <h2 className="text-sm font-black text-adm-strong mb-3">
                    Parent requests{requests && ` (${requests.filter((r) => r.status === "pending").length} waiting)`}
                </h2>
                {!requests ? (
                    <p className="text-sm font-bold text-adm-500">{error ? "Couldn't load requests." : "Loading..."}</p>
                ) : requests.length === 0 ? (
                    <p className="text-sm font-bold text-adm-500">No requests yet.</p>
                ) : (
                    <ul className="space-y-2">
                        {requests.map((r) => (
                            <li key={`${r.parentUid}-${r.childId}`}>
                                <button onClick={() => open(r)} className={row}>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-black text-adm-strong">{r.childName} <span className="text-adm-500 font-bold">{r.grade || ""}</span></span>
                                        <span className="block text-xs text-adm-500 break-all">{r.parentEmail} • asked {day(r.requestedAt)}</span>
                                        {r.note && <span className="block text-xs text-adm-400 mt-1">&ldquo;{r.note}&rdquo;</span>}
                                    </span>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${r.status === "pending" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"}`}>
                                        {r.status === "pending" ? "Waiting" : `Sent ${day(r.fulfilledAt)}`}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
