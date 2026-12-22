"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/firebase/config";
import { doc, getDoc } from "firebase/firestore";
import {
  getChildStats, getChildAchievements, getChildTaskHistory,
} from "@/app/utils/firestoreService";
import { loadStats, loadUnlockedAchievements, ACHIEVEMENTS } from "@/app/utils/achievements";
import { getSubjectsByGrade, DEFAULT_LEARNING_SUBJECTS } from "@/app/utils/learningData";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FaArrowLeft, FaPrint, FaExclamationTriangle, FaTimes } from "react-icons/fa";
import CustomAvatar from "@/app/components/ui/CustomAvatar";
import { DashboardSkeleton } from "@/app/components/ui/SkeletonLoader";
import ChildReport, { deriveGradeId } from "@/app/components/reports/ChildReport";
import RequestReportCard from "@/app/components/reports/RequestReportCard";

// ── Main Page ────────────────────────────────────────────────────
export default function ChildReportPage() {
  const { childId } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [child, setChild] = useState(null);
  const [stats, setStats] = useState({});
  const [achievements, setAchievements] = useState([]);
  const [history, setHistory] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [error, setError] = useState(null);
  const [parentUid, setParentUid] = useState(null);
  const [resetTarget, setResetTarget] = useState(null); // { levelId, levelName, subjectName, taskIds } | null
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState(null);

  const loadReport = useCallback(async (uid) => {
    try {
      const childSnap = await getDoc(doc(db, "users", uid, "children", childId));
      if (!childSnap.exists()) {
        setError("This learner couldn't be found.");
        setLoading(false);
        return;
      }
      const childData = { id: childSnap.id, ...childSnap.data() };
      setChild(childData);

      // Parent's chosen subjects for this family (falls back to the same
      // default set used across the Learning Zone).
      let learningSubjects = DEFAULT_LEARNING_SUBJECTS;
      try {
        const parentSnap = await getDoc(doc(db, "users", uid));
        if (parentSnap.exists() && parentSnap.data().learningSubjects) {
          learningSubjects = parentSnap.data().learningSubjects;
        }
      } catch { /* use default */ }

      const gradeId = deriveGradeId(childData);
      const gradeSubjects = gradeId ? getSubjectsByGrade(gradeId, learningSubjects) : [];
      setSubjects(gradeSubjects);

      const [fsStats, fsAch, fsHistory] = await Promise.all([
        getChildStats(childId).catch(() => ({})),
        getChildAchievements(childId).catch(() => []),
        getChildTaskHistory(childId, 500).catch(() => []),
      ]);

      setStats(Object.keys(fsStats).length ? fsStats : loadStats(childId));
      setAchievements(
        fsAch.length ? fsAch : loadUnlockedAchievements(childId).map((id) => ACHIEVEMENTS.find((a) => a.id === id)).filter(Boolean)
      );
      setHistory(fsHistory);
    } catch (e) {
      console.error("Failed to load child report:", e);
      setError("We couldn't load this report right now.");
    }
    setLoading(false);
  }, [childId]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) { setLoading(false); router.push("/login"); return; }
      setParentUid(u.uid);
      await loadReport(u.uid);
    });
    return () => unsub();
  }, [childId, router, loadReport]);

  useEffect(() => {
    if (!resetMessage) return;
    const t = setTimeout(() => setResetMessage(null), 5000);
    return () => clearTimeout(t);
  }, [resetMessage]);

  async function handleResetLevel() {
    if (!resetTarget || !parentUid) return;
    setResetting(true);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      const res = await fetch("/api/reset-level", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({
          childId, parentUid,
          levelId: resetTarget.levelId,
          taskIds: resetTarget.taskIds,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setResetMessage({ type: "success", text: `${resetTarget.levelName} has been reset — it'll show as not completed next time they open it.` });
      setResetTarget(null);
      await loadReport(parentUid);
    } catch (e) {
      console.error("Failed to reset level:", e);
      setResetMessage({ type: "error", text: "Couldn't reset this level right now. Please try again." });
    }
    setResetting(false);
  }

  if (loading) return <DashboardSkeleton />;

  if (error || !child) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
        <p className="text-lg font-black text-slate-700 mb-4">{error || "Learner not found."}</p>
        <Link href="/analytics" className="text-blue-600 font-bold hover:underline">← Back to Analytics</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 print:bg-white">
      {/* ── Header ── */}
      <div className="bg-white border-b border-slate-100 px-6 sm:px-8 py-6 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center overflow-hidden flex-shrink-0">
              <CustomAvatar child={child} size="text-3xl" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight leading-tight">{child.name}&apos;s Report</h1>
              <p className="text-sm text-slate-400 font-medium mt-0.5">{child.grade || "Elementary"} • Full learning report</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:border-blue-400 hover:text-blue-600 transition-all bg-white"
            >
              <FaPrint className="text-xs" /> Print
            </button>
            <Link
              href="/analytics"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:border-blue-400 hover:text-blue-600 transition-all bg-white"
            >
              <FaArrowLeft className="text-xs" /> Analytics
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-8 space-y-8">

        <RequestReportCard childId={child.id} childName={child.name} />

        <ChildReport
          child={child}
          stats={stats}
          achievements={achievements}
          history={history}
          subjects={subjects}
          onResetLevel={setResetTarget}
        />
      </div>

      {/* ── Reset Level confirmation ── */}
      <AnimatePresence>
        {resetTarget && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 print:hidden"
            onClick={() => !resetting && setResetTarget(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500 flex-shrink-0">
                  <FaExclamationTriangle />
                </div>
                <button onClick={() => !resetting && setResetTarget(null)} className="text-slate-400 hover:text-slate-600">
                  <FaTimes />
                </button>
              </div>
              <h3 className="text-base font-black text-slate-800 mb-1">Reset &quot;{resetTarget.levelName}&quot;?</h3>
              <p className="text-sm text-slate-500 font-medium mb-4">
                This marks the level as not completed so {child?.name || "they"} can try it again, and clears its past quiz/exam attempts from this report. Any XP or stars already earned stay — this doesn&apos;t take those away.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setResetTarget(null)}
                  disabled={resetting}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResetLevel}
                  disabled={resetting}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-rose-500 text-white font-bold text-sm hover:bg-rose-600 transition-colors disabled:opacity-50"
                >
                  {resetting ? "Resetting…" : "Reset Level"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Reset result toast ── */}
      <AnimatePresence>
        {resetMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 print:hidden"
          >
            <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl shadow-lg border text-sm font-bold ${resetMessage.type === "success" ? "bg-emerald-50 border-emerald-100 text-emerald-700" : "bg-rose-50 border-rose-100 text-rose-700"}`}>
              {resetMessage.text}
              <button onClick={() => setResetMessage(null)} className="text-slate-400 hover:text-slate-600">
                <FaTimes />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
