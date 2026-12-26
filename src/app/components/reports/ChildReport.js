"use client";

// The full learning report for one child. Shown to parents on
// /analytics/[childId] and to super admins on /super-admin/reports.
import { useMemo } from "react";
import { motion } from "framer-motion";
import { WpStar, WpTrophy, WpClock, WpCheckCircle, WpMedal, WpBookOpen, WpBrain, WpHistory, WpRedo, WpGraduationCap, WpChartPie, WpLayerGroup, WpFire, WpUndo, WpBullseye, WpChartLine } from '@/app/components/ui/glyphs';
import { accuracyFor, percent } from "@/app/utils/childProgress";
import { SUBJECT_ICON_MAP } from "@/app/utils/subjectStyles";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";
import { useT, dateLocale, gradeLabel } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import AchievementIcon from '@/app/components/ui/AchievementIcon';

// Same friendly names used in the Learning Zone, kept in sync here so a
// parent sees the same subject names their child sees.
const SUBJECT_DISPLAY_NAMES = {
  english: msg("English"), math: msg("Math"), science: msg("Science"),
  tamil: msg("Tamil"), computerscience: msg("Computer Science"), coding: msg("Coding"),
};
function subjectDisplayName(subjectId) {
  const prefix = (subjectId || "").replace(/-\d+$/, "").toLowerCase();
  return SUBJECT_DISPLAY_NAMES[prefix] || (prefix ? prefix[0].toUpperCase() + prefix.slice(1) : msg("Subject"));
}

export function deriveGradeId(child) {
  if (!child?.grade) return child?.gradeId || null;
  const gradeNum = parseInt(String(child.grade).replace("Grade ", ""), 10);
  return !isNaN(gradeNum) ? `grade-${gradeNum}` : String(child.grade).toLowerCase().replace(" ", "-");
}

function formatDate(ts) {
  if (!ts) return "";
  const date = ts.seconds ? new Date(ts.seconds * 1000) : new Date(ts);
  return date.toLocaleString(dateLocale(), { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function tierForPct(pct) {
  if (pct === null) return null;
  if (pct === 100) return { label: msg("Gold"), icon: WpTrophy, color: "text-amber-500 bg-amber-50 border-amber-100" };
  if (pct >= 75) return { label: msg("Silver"), icon: WpMedal, color: "text-slate-500 bg-slate-50 border-slate-200" };
  if (pct >= 50) return { label: msg("Bronze"), icon: WpMedal, color: "text-orange-500 bg-orange-50 border-orange-100" };
  return { label: msg("Needs Practice"), icon: WpChartLine, color: "text-rose-500 bg-rose-50 border-rose-100" };
}

// ── Small presentational pieces ────────────────────────────────────
function StatTile({ icon, label, value, color = "blue" }) {
  const palette = {
    blue: { bg: "bg-blue-50", text: "text-blue-600", icon: "bg-blue-100" },
    amber: { bg: "bg-amber-50", text: "text-amber-600", icon: "bg-amber-100" },
    violet: { bg: "bg-violet-50", text: "text-violet-600", icon: "bg-violet-100" },
    emerald: { bg: "bg-emerald-50", text: "text-emerald-600", icon: "bg-emerald-100" },
    rose: { bg: "bg-rose-50", text: "text-rose-600", icon: "bg-rose-100" },
    slate: { bg: "bg-slate-50", text: "text-slate-600", icon: "bg-slate-100" },
  };
  const p = palette[color] || palette.blue;
  return (
    <div className={`${p.bg} rounded-2xl p-4 sm:p-5 border ${p.bg.replace("50", "100")} flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4`}>
      <div className={`w-11 h-11 ${p.icon} rounded-xl flex items-center justify-center ${p.text} text-lg flex-shrink-0`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className={`text-xl font-black ${p.text} leading-tight`}>{value}</p>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function SectionCard({ icon, title, right, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden print:overflow-visible">
      <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-50">
        <span className="text-base">{icon}</span>
        <h2 className="text-sm font-black text-slate-700 uppercase tracking-wider">{title}</h2>
        {right && <div className="ml-auto">{right}</div>}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function RadarTooltip({ active, payload }) {
  const tr = useT();
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="bg-slate-800 text-white rounded-lg px-3 py-2 shadow-lg text-xs font-bold">
      {p.payload.subject}: {p.value}{tr("% complete")}
    </div>
  );
}

function ModuleBadge({ status, pct }) {
  const tr = useT();
  if (status === "finished") {
    return <span className="flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2.5 py-1"><WpCheckCircle className="text-[10px]" />{' '}{tr("Finished")}</span>;
  }
  if (status === "in-progress") {
    return <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 bg-amber-50 border border-amber-100 rounded-full px-2.5 py-1">{pct}{tr("% In Progress")}</span>;
  }
  return <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-1">{tr("Not Started")}</span>;
}

function SubjectPicture({ name }) {
  const Icon = SUBJECT_ICON_MAP[name] || SUBJECT_ICON_MAP.default;
  return <Icon className="text-2xl" />;
}

export default function ChildReport({ child, stats, achievements, history, subjects, onResetLevel }) {
  const tr = useT();
  // ── Derived report data ──────────────────────────────────────────
  const completedTaskIds = useMemo(() => new Set(stats?.completedTasks_list || []), [stats]);

  const subjectReports = useMemo(() => {
    return subjects.map((subject) => {
      const levels = (subject.levels || []).map((level) => {
        const tasks = level.tasks || [];
        const totalTasks = tasks.length;
        const completedCount = tasks.filter((t) => completedTaskIds.has(t.taskId)).length;
        const isCompleted = totalTasks > 0 && completedCount === totalTasks;
        return { levelId: level.levelId, levelName: level.levelName, moduleName: level.moduleName || msg("Levels"), totalTasks, completedCount, isCompleted };
      });

      const totalLevels = levels.length;
      const completedLevels = levels.filter((l) => l.isCompleted).length;
      // By activities, so the bar moves before a whole level is finished.
      const totalTasks = levels.reduce((n, l) => n + l.totalTasks, 0);
      const completedTasks = levels.reduce((n, l) => n + l.completedCount, 0);
      const pct = percent(completedTasks, totalTasks);

      const moduleMap = {};
      levels.forEach((l) => {
        if (!moduleMap[l.moduleName]) moduleMap[l.moduleName] = [];
        moduleMap[l.moduleName].push(l);
      });
      const modules = Object.entries(moduleMap).map(([name, lvls]) => {
        const done = lvls.filter((l) => l.isCompleted).length;
        const status = done === lvls.length ? "finished" : done > 0 ? "in-progress" : "not-started";
        const totalTasksInModule = lvls.reduce((n, l) => n + l.totalTasks, 0);
        const completedTasksInModule = lvls.reduce((n, l) => n + l.completedCount, 0);
        const modulePct = totalTasksInModule > 0 ? Math.round((completedTasksInModule / totalTasksInModule) * 100) : 0;
        return { name, total: lvls.length, done, status, pct: modulePct };
      });

      const allSubjectEntries = history.filter((h) => h.subjectId === subject.subjectId);
      const gradedSubjectEntries = allSubjectEntries.filter((h) => h.type === "quiz" || h.type === "exam");
      const accuracy = accuracyFor(gradedSubjectEntries);
      const subjectXP = allSubjectEntries.reduce((n, h) => n + (h.score || 0), 0);

      return {
        subjectId: subject.subjectId,
        subjectName: subject.subjectName || subjectDisplayName(subject.subjectId),
        totalLevels, completedLevels, totalTasks, completedTasks, pct, levels, modules, accuracy, subjectXP,
      };
    });
  }, [subjects, completedTaskIds, history]);

  // Quick lookup: levelId -> { levelName, subjectName, taskIds } for friendly
  // names in the exam-results/activity-log sections, and the task IDs a
  // "Reset Level" action needs to un-complete.
  const levelLookup = useMemo(() => {
    const map = {};
    subjects.forEach((s) => {
      (s.levels || []).forEach((l) => {
        map[l.levelId] = {
          levelName: l.levelName,
          subjectName: s.subjectName || subjectDisplayName(s.subjectId),
          taskIds: (l.tasks || []).map((t) => t.taskId),
        };
      });
    });
    return map;
  }, [subjects]);

  const gradedEntries = useMemo(() => history.filter((h) => h.type === "quiz" || h.type === "exam"), [history]);
  const overallAccuracy = useMemo(() => accuracyFor(gradedEntries), [gradedEntries]);
  const examEntries = useMemo(
    () => history.filter((h) => h.type === "exam").map((e) => ({ ...e, pct: accuracyFor([e]) })),
    [history]
  );

  // Group every exam attempt by the level it belongs to, so a parent can see
  // exactly how many times an exam was attempted and the result of each try
  // — not just the latest one.
  const examsByLevel = useMemo(() => {
    const map = {};
    examEntries.forEach((e) => {
      const key = e.levelId || "unknown";
      if (!map[key]) map[key] = [];
      map[key].push(e);
    });
    return Object.values(map)
      .map((attempts) => {
        const sorted = [...attempts].sort((a, b) => (a.timestamp?.seconds || 0) - (b.timestamp?.seconds || 0));
        const numbered = sorted.map((a, i) => ({ ...a, seq: i + 1 }));
        const bestPct = Math.max(...sorted.map((a) => a.pct ?? 0));
        const latest = sorted[sorted.length - 1];
        return { levelId: latest.levelId, subjectId: latest.subjectId, attempts: numbered, attemptCount: sorted.length, bestPct, latest };
      })
      .sort((a, b) => (b.latest.timestamp?.seconds || 0) - (a.latest.timestamp?.seconds || 0));
  }, [examEntries]);

  const radarData = useMemo(
    () => subjectReports.map((s) => ({ subject: tr(s.subjectName), pct: s.pct })),
    [subjectReports, tr]
  );

  const totalLevelsAll = subjectReports.reduce((n, s) => n + s.totalLevels, 0);
  const completedLevelsAll = subjectReports.reduce((n, s) => n + s.completedLevels, 0);
  const overallPct = percent(
    subjectReports.reduce((n, s) => n + s.completedTasks, 0),
    subjectReports.reduce((n, s) => n + s.totalTasks, 0),
  );

  return (
    <div>
      {/* Title for printed and saved copies, where the page header is hidden */}
      <div className="hidden print:block mb-6">
        <h1 className="text-2xl font-black text-slate-900">{child.name}{tr("'s learning report")}</h1>
        <p className="text-sm text-slate-600">
          {child.grade ? gradeLabel(tr, child.grade) : tr("Elementary")}{' '}{tr("• Student ID")}{' '}{child.id}{' '}{tr("• Generated")}{' '}{new Date().toLocaleDateString(dateLocale(), { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      <div className="space-y-8">
        {/* ── Overall Results ── */}
        <SectionCard icon={<WpChartPie className="text-blue-500" />} title={tr("Overall Results")}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
            <StatTile icon={<WpGraduationCap />} label={tr("Levels Completed")} value={`${completedLevelsAll} / ${totalLevelsAll}`} color="blue" />
            <StatTile icon={<WpChartPie />} label={tr("Overall Accuracy")} value={overallAccuracy !== null ? `${overallAccuracy}%` : "—"} color="emerald" />
            <StatTile icon={<WpStar />} label={tr("Total XP")} value={(stats?.totalScore || 0).toLocaleString(dateLocale())} color="amber" />
            <StatTile icon={<WpClock />} label={tr("Learning Minutes")} value={`${Math.round((stats?.totalTimeTaken || 0) / 60)}m`} color="violet" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            <StatTile icon={<WpBookOpen />} label={tr("Lessons Done")} value={stats?.lessonsCompleted || 0} color="slate" />
            <StatTile icon={<WpBrain />} label={tr("Quizzes Done")} value={stats?.quizzesCompleted || 0} color="slate" />
            <StatTile icon={<WpMedal />} label={tr("Exams Done")} value={stats?.examsCompleted || 0} color="slate" />
            <StatTile icon={<WpFire />} label={tr("Days Learning")} value={stats?.uniqueDays || 0} color="rose" />
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-bold text-slate-500">{tr("Overall curriculum progress")}</p>
              <p className="text-sm font-black text-blue-600">{overallPct}%</p>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallPct}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6">
            {[
              { icon: WpTrophy, color: "text-amber-500", label: msg("Gold Medals"), count: stats?.goldMedals || 0 },
              { icon: WpMedal, color: "text-slate-400", label: msg("Silver Medals"), count: stats?.silverMedals || 0 },
              { icon: WpMedal, color: "text-orange-500", label: msg("Bronze Medals"), count: stats?.bronzeMedals || 0 },
            ].map((m) => (
              <div key={m.label} className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
                <m.icon className={`mx-auto mb-1 text-2xl ${m.color}`} />
                <p className="text-lg font-black text-slate-800">{m.count}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{tr(m.label)}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* ── Progress at a Glance (radar) ── */}
        <SectionCard icon={<WpBullseye className="text-blue-500" />} title={tr("Progress at a Glance")}>
          {radarData.length < 3 ? (
            <p className="text-sm font-bold text-slate-400 text-center py-8">
              {tr("Add a few more subjects to see this as a chart — meanwhile, see the breakdown below.")}
            </p>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-full h-72 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} outerRadius="60%" margin={{ top: 20, right: 40, bottom: 20, left: 40 }}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: "#475569", fontSize: 12, fontWeight: 700 }}
                      tickFormatter={(name) => (name === "Computer Science" ? "Comp. Sci." : name)}
                    />
                    <PolarRadiusAxis
                      domain={[0, 100]}
                      tickCount={5}
                      tick={{ fill: "#94a3b8", fontSize: 10 }}
                      axisLine={false}
                    />
                    <Radar
                      dataKey="pct"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.25}
                      strokeWidth={2}
                    />
                    <Tooltip content={<RadarTooltip />} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center mt-2">
                <p className="text-3xl font-black text-slate-800">{overallPct}%</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                  {tr("Overall curriculum progress across")}{' '}{subjectReports.length}{' '}{tr("subjects")}
                </p>
              </div>
            </div>
          )}
        </SectionCard>

        {/* ── Per-Subject Progress & Modules ── */}
        <SectionCard icon={<WpLayerGroup className="text-violet-500" />} title={tr("Subjects, Levels & Modules")}>
          {subjectReports.length === 0 ? (
            <p className="text-sm font-bold text-slate-400 text-center py-8">{tr("No subjects set up for this learner's grade yet.")}</p>
          ) : (
            <div className="space-y-6">
              {subjectReports.map((s) => (
                <div key={s.subjectId} className="border border-slate-100 rounded-2xl overflow-hidden">
                  <div className="bg-slate-50 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 text-base font-black text-slate-800"><SubjectPicture name={s.subjectName} />{tr(s.subjectName)}</h3>
                      <p className="text-xs font-bold text-slate-400 mt-0.5">
                        {s.completedLevels}{' '}{tr("of")}{' '}{s.totalLevels}{' '}{tr("levels complete")}
                        {s.accuracy !== null && <> • {s.accuracy}{tr("% accuracy on quizzes & exams")}</>}
                        {" "}• {s.subjectXP.toLocaleString(dateLocale())}{' '}{tr("XP earned")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style={{ width: `${s.pct}%` }} />
                      </div>
                      <span className="text-sm font-black text-slate-700 w-10 text-right">{s.pct}%</span>
                    </div>
                  </div>
                  <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {s.modules.map((m) => (
                      <div key={m.name} className="flex items-center justify-between gap-3 bg-white border border-slate-100 rounded-xl px-4 py-3">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-700 truncate">{m.name.replace(/^Module \d+:\s*/, "")}</p>
                          <p className="text-[11px] font-medium text-slate-400">{m.done}{' '}{tr("of")}{' '}{m.total}{' '}{tr("levels")}</p>
                        </div>
                        <ModuleBadge status={m.status} pct={m.pct} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>

        {/* ── Exam Results ── */}
        <SectionCard
          icon={<WpMedal className="text-amber-500" />}
          title={tr("Exam Results")}
          right={<span className="text-xs font-bold text-slate-400">{tr("{attempts} across {exams}", { attempts: tr(examEntries.length === 1 ? "{count} attempt" : "{count} attempts", { count: examEntries.length }), exams: tr(examsByLevel.length === 1 ? "{count} exam" : "{count} exams", { count: examsByLevel.length }) })}</span>}
        >
          {examsByLevel.length === 0 ? (
            <p className="text-sm font-bold text-slate-400 text-center py-8">{tr("No exams taken yet.")}</p>
          ) : (
            <div className="space-y-4">
              {examsByLevel.map((group) => {
                const lookup = levelLookup[group.levelId] || {};
                const bestTier = tierForPct(group.bestPct);
                return (
                  <div key={group.levelId} className="border border-slate-100 rounded-2xl overflow-hidden">
                    <div className="bg-slate-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-black text-slate-800 truncate">
                          {lookup.levelName || group.levelId} <span className="text-slate-400 font-medium">· {tr(lookup.subjectName || subjectDisplayName(group.subjectId))}</span>
                        </p>
                        <p className="text-xs font-bold text-slate-400 mt-0.5">
                          {tr(group.attemptCount === 1 ? "{count} attempt" : "{count} attempts", { count: group.attemptCount })}{' '}{tr("• Best score:")}{' '}{group.bestPct}%
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {bestTier && (
                          <span className={`flex items-center gap-1 text-[11px] font-black uppercase tracking-wider rounded-full px-2.5 py-1 border ${bestTier.color}`}>
                            <bestTier.icon className="text-sm" />{' '}{tr("Best:")}{' '}{tr(bestTier.label)}
                          </span>
                        )}
                        {onResetLevel && (
                        <button
                          onClick={() => onResetLevel({
                            levelId: group.levelId,
                            levelName: lookup.levelName || group.levelId,
                            subjectName: lookup.subjectName || subjectDisplayName(group.subjectId),
                            taskIds: lookup.taskIds || [],
                          })}
                          disabled={!lookup.taskIds?.length}
                          className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider rounded-full px-2.5 py-1 border border-slate-200 text-slate-500 bg-white hover:border-rose-300 hover:text-rose-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                          title={tr("Mark this level as not completed so they can try it again")}
                        >
                          <WpUndo className="text-[10px]" />{' '}{tr("Reset Level")}
                        </button>
                        )}
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      {group.attempts.map((a) => {
                        const tier = tierForPct(a.pct);
                        return (
                          <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-100 rounded-xl px-4 py-2.5">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 rounded-full px-2 py-1 flex-shrink-0">
                                {tr("Attempt")}{' '}{a.seq}
                              </span>
                              <p className="text-xs text-slate-400 font-medium truncate">{formatDate(a.timestamp)}</p>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              {tier && (
                                <span className={`flex items-center gap-1 text-[11px] font-black uppercase tracking-wider rounded-full px-2.5 py-1 border ${tier.color}`}>
                                  <tier.icon className="text-sm" /> {tr(tier.label)}
                                </span>
                              )}
                              <span className="text-sm font-black text-slate-700">{a.pct !== null ? `${a.pct}%` : "—"}</span>
                              <span className="text-xs font-bold text-slate-400">({a.score ?? 0}{' '}{tr("pts)")}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>

        {/* ── Full Detailed Activity Log ── */}
        <SectionCard icon={<WpHistory className="text-blue-500" />} title={tr("Full Detailed Activity Log")} right={<span className="text-xs font-bold text-slate-400">{tr(history.length === 1 ? "{count} attempt" : "{count} attempts", { count: history.length })}</span>}>
          {history.length === 0 ? (
            <p className="text-sm font-bold text-slate-400 text-center py-8">{tr("No activity recorded yet.")}</p>
          ) : (
            <div className="space-y-2 max-h-[32rem] overflow-y-auto pr-1 custom-scrollbar print:max-h-none print:overflow-visible">
              {history.map((entry) => {
                const lookup = levelLookup[entry.levelId] || {};
                const pct = (entry.type === "quiz" || entry.type === "exam") ? accuracyFor([entry]) : null;
                return (
                  <div key={entry.id} className="bg-white border border-slate-100 rounded-xl p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex items-center gap-3">
                      <span className={`text-[10px] font-black uppercase tracking-wider rounded-full px-2 py-1 flex-shrink-0 ${entry.type === "exam" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                        entry.type === "quiz" ? "bg-blue-50 text-blue-600 border border-blue-100" :
                          "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        }`}>
                        {entry.type || tr("task")}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-black text-slate-800 truncate">
                          {lookup.levelName || entry.levelId} <span className="text-slate-400 font-medium">· {tr(lookup.subjectName || subjectDisplayName(entry.subjectId))}</span>
                        </p>
                        <p className="text-xs text-slate-400 font-medium">{formatDate(entry.timestamp)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {entry.isRetake && (
                        <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-rose-600 bg-rose-50 border border-rose-100 rounded-full px-2 py-1">
                          <WpRedo className="text-[9px]" />{' '}{tr("Retake")}
                        </span>
                      )}
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 rounded-full px-2 py-1">
                        {tr("Attempt #")}{entry.attemptNumber || 1}
                      </span>
                      {pct !== null && <span className="text-xs font-black text-slate-600">{pct}%</span>}
                      <span className="text-sm font-black text-blue-600">{entry.score ?? 0}{' '}{tr("pts")}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>

        {/* ── Stickers / Achievements ── */}
        <SectionCard icon={<WpTrophy className="text-amber-500" />} title={tr("Stickers Earned")}>
          {achievements.length === 0 ? (
            <p className="text-sm font-bold text-slate-400 text-center py-8">{tr("No stickers earned yet.")}</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {achievements.map((ach, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center gap-2">
                  <AchievementIcon achievement={ach} className="shrink-0 text-2xl text-amber-500" />
                  <p className="text-xs font-black text-slate-700 leading-tight line-clamp-2">{ach.name}</p>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
}
