"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";
import Link from "next/link";
import { WpArrowLeft, WpPrint } from '@/app/components/ui/glyphs';
import CustomAvatar from "@/app/components/ui/CustomAvatar";
import { DashboardSkeleton } from "@/app/components/ui/SkeletonLoader";
import LearnerReport from "@/app/components/reports/LearnerReport";
import { useLearnerData } from "@/app/utils/useLearnerData";
import { useT, gradeLabel } from '@/app/i18n';

// ── Main Page ────────────────────────────────────────────────────
export default function ChildReportPage() {
  const tr = useT();
  const { childId } = useParams();
  const router = useRouter();

  const [parentUid, setParentUid] = useState(null);
  const [signedOut, setSignedOut] = useState(false);
  const data = useLearnerData(parentUid, childId);
  const { child, error } = data;

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) { setSignedOut(true); router.push("/login"); return; }
      setParentUid(u.uid);
    });
    return () => unsub();
  }, [router]);

  if (data.loading && !signedOut) return <DashboardSkeleton />;

  if (error || !child) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
        <p className="text-lg font-black text-slate-700 mb-4">{error || tr("Learner not found.")}</p>
        <Link href="/dashboard" className="text-blue-600 font-bold hover:underline">{tr("← Back to Dashboard")}</Link>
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
              <h1 className="text-xl font-black text-slate-800 tracking-tight leading-tight">{child.name}{tr("'s Report")}</h1>
              <p className="text-sm text-slate-400 font-medium mt-0.5">{child.grade ? gradeLabel(tr, child.grade) : tr("Elementary")}{' '}{tr("• Full learning report")}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:border-blue-400 hover:text-blue-600 transition-all bg-white"
            >
              <WpPrint className="text-xs" />{' '}{tr("Print")}
            </button>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:border-blue-400 hover:text-blue-600 transition-all bg-white"
            >
              <WpArrowLeft className="text-xs" />{' '}{tr("Dashboard")}
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-8">
        <LearnerReport parentUid={parentUid} data={data} />
      </div>
    </div>
  );
}
