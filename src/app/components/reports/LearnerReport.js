"use client";

// One child's full report, with the parent's "Reset Level" action. Used by
// /analytics/[childId] and the Report tab of the child page.
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WpExclamationTriangle, WpTimes } from '@/app/components/ui/glyphs';
import { auth } from "@/firebase/config";
import ChildReport from "./ChildReport";
import RequestReportCard from "./RequestReportCard";
import { useT } from '@/app/i18n';

export default function LearnerReport({ parentUid, data }) {
  const tr = useT();
  const { child, stats, achievements, history, subjects } = data;
  const childId = child.id;
  const [resetTarget, setResetTarget] = useState(null); // { levelId, levelName, subjectName, taskIds } | null
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState(null);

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
      setResetMessage({ type: "success", text: tr("{level} has been reset — it'll show as not completed next time they open it.", { level: resetTarget.levelName }) });
      setResetTarget(null);
      await data.reload();
    } catch (e) {
      console.error("Failed to reset level:", e);
      setResetMessage({ type: "error", text: tr("Couldn't reset this level right now. Please try again.") });
    }
    setResetting(false);
  }

  return (
    <div className="space-y-8">
      <RequestReportCard childId={child.id} childName={child.name} />

      <ChildReport
        child={child}
        stats={stats}
        achievements={achievements}
        history={history}
        subjects={subjects}
        onResetLevel={setResetTarget}
      />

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
                  <WpExclamationTriangle />
                </div>
                <button onClick={() => !resetting && setResetTarget(null)} className="text-slate-400 hover:text-slate-600">
                  <WpTimes />
                </button>
              </div>
              <h3 className="text-base font-black text-slate-800 mb-1">{tr("Reset \"")}{resetTarget.levelName}&quot;?</h3>
              <p className="text-sm text-slate-500 font-medium mb-4">
                {tr("This marks the level as not completed so")}{' '}{child.name}{' '}{tr("can try it again, and clears its past quiz/exam attempts from this report. Any XP or stars already earned stay — this doesn't take those away.")}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setResetTarget(null)}
                  disabled={resetting}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-colors disabled:opacity-50"
                >
                  {tr("Cancel")}
                </button>
                <button
                  onClick={handleResetLevel}
                  disabled={resetting}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-rose-500 text-white font-bold text-sm hover:bg-rose-600 transition-colors disabled:opacity-50"
                >
                  {resetting ? tr("Resetting…") : tr("Reset Level")}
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
                <WpTimes />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
