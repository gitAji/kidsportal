"use client";
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FaArrowLeft, FaDownload, FaPrint } from 'react-icons/fa';
import { auth } from '@/firebase/config';
import { downloadCsv } from '../../../utils/csv';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const day = (ms) => (ms ? new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
const subjectName = (id) => id.replace(/-\d+$/, '').replace(/^./, (c) => c.toUpperCase());
const percent = (correct, answered) => (answered ? `${Math.round((correct / answered) * 100)}%` : '—');

function bySubject(history) {
  const map = {};
  history.forEach((h) => {
    const key = subjectName(h.subject);
    const s = map[key] || (map[key] = { subject: key, tasks: 0, correct: 0, answered: 0, score: 0, last: 0 });
    s.tasks += 1;
    s.correct += h.correct;
    s.answered += h.answered;
    s.score += h.score;
    s.last = Math.max(s.last, h.at || 0);
  });
  return Object.values(map).sort((a, b) => b.tasks - a.tasks);
}

function Table({ head, rows, empty }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr className="border-b-2 border-slate-200">{head.map((h) => <th key={h} className="py-2 pr-4">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => <tr key={i} className="border-b border-slate-100">{row.map((c, j) => <td key={j} className="py-2 pr-4 align-top">{c}</td>)}</tr>)}
          {rows.length === 0 && <tr><td colSpan={head.length} className="py-4 text-slate-500">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

function Report() {
  const params = useSearchParams();
  const parentUid = params.get('parentUid');
  const childId = params.get('childId');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      await auth.authStateReady();
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch(`/api/admin/students?parentUid=${encodeURIComponent(parentUid)}&childId=${encodeURIComponent(childId)}`, { headers: { Authorization: `Bearer ${token}` } });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Could not load the report.');
      setData(body);
    })().catch((err) => setError(err.message));
  }, [parentUid, childId]);

  if (error) return <p role="alert" className="text-rose-300 font-bold">{error}</p>;
  if (!data) return <p className="text-slate-400 font-bold">Loading report...</p>;

  const subjects = bySubject(data.history);
  const answered = data.history.reduce((n, h) => n + h.answered, 0);
  const correct = data.history.reduce((n, h) => n + h.correct, 0);
  const limits = data.timeLimits?.enabled ? `${data.timeLimits.dailyMinutes || '—'} min a day, ${data.timeLimits.weeklyMinutes || '—'} min a week` : 'Not set';
  const hours = data.learningSchedule?.enabled
    ? `${(data.learningSchedule.days || []).map((d) => WEEKDAYS[d]).join(', ')} ${data.learningSchedule.startTime}–${data.learningSchedule.endTime}`
    : 'Any time';

  const exportCsv = () => downloadCsv(
    `report-${(data.username || data.name).replace(/\W+/g, '-')}.csv`,
    ['Date', 'Subject', 'Level', 'Task', 'Type', 'Score', 'Correct', 'Answered', 'Attempt'],
    data.history.map((h) => [h.at ? new Date(h.at).toISOString() : '', subjectName(h.subject), h.level, h.task, h.type, h.score, h.correct, h.answered, h.attempt]),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 print:hidden">
        <Link href="/super-admin/students" className="inline-flex items-center gap-2 rounded-xl bg-slate-800 text-white px-4 py-3 text-sm font-bold"><FaArrowLeft /> All students</Link>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-4 py-3 text-sm font-bold"><FaPrint /> Print or save as PDF</button>
        <button type="button" onClick={exportCsv} className="inline-flex items-center gap-2 rounded-xl bg-slate-800 text-white px-4 py-3 text-sm font-bold"><FaDownload /> Activity (CSV)</button>
      </div>

      <article className="bg-white text-slate-800 rounded-3xl p-6 md:p-10 space-y-8 print:p-0 print:rounded-none">
        <header>
          <h1 className="text-3xl font-black">{data.name}</h1>
          <p className="text-slate-600">{data.grade || 'No grade'} · @{data.username || '—'} · {data.loginEnabled ? 'Login active' : 'Login blocked'}</p>
          <p className="text-slate-600">Parent: {data.parentName || '—'} ({data.parentEmail}) · Plan: {data.plan || '—'}</p>
        </header>

        <dl className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ['Tasks completed', data.totalTasksCompleted], ['Total score', data.totalScore],
            ['Correct answers', percent(correct, answered)], ['Minutes learning', data.totalMinutesActive],
            ['Active days', data.uniqueDaysActive], ['Joined', day(data.createdAt)],
            ['First login', day(data.firstLoginAt)], ['Last active', day(data.lastActive)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-200 p-4">
              <dt className="text-xs font-bold text-slate-500 uppercase tracking-wide">{label}</dt>
              <dd className="text-xl font-black">{value}</dd>
            </div>
          ))}
        </dl>

        <section>
          <h2 className="text-xl font-black mb-2">By subject</h2>
          <Table head={['Subject', 'Tasks', 'Correct answers', 'Score', 'Last activity']} empty="No activity yet."
            rows={subjects.map((s) => [s.subject, s.tasks, percent(s.correct, s.answered), s.score, day(s.last)])} />
        </section>

        <section>
          <h2 className="text-xl font-black mb-2">Parent controls</h2>
          <p>Time limit: {limits}</p>
          <p>Learning hours: {hours}</p>
        </section>

        <section>
          <h2 className="text-xl font-black mb-2">Badges ({data.achievements.length})</h2>
          <p>{data.achievements.map((a) => `${a.emoji || ''} ${a.name}`).join(' · ') || 'None yet.'}</p>
        </section>

        <section>
          <h2 className="text-xl font-black mb-2">Time learning by day</h2>
          <Table head={['Date', 'Minutes']} empty="No time recorded." rows={data.timeByDay.map((t) => [t.day, t.minutes])} />
        </section>

        <section>
          <h2 className="text-xl font-black mb-2">Every activity ({data.history.length})</h2>
          <Table head={['Date', 'Subject', 'Task', 'Type', 'Score', 'Correct']} empty="No activity yet."
            rows={data.history.map((h) => [day(h.at), subjectName(h.subject), `${h.task}${h.attempt > 1 ? ` (try ${h.attempt})` : ''}`, h.type, h.score, h.answered ? `${h.correct}/${h.answered}` : '—'])} />
        </section>
      </article>
    </div>
  );
}

export default function StudentReportPage() {
  return <Suspense fallback={null}><Report /></Suspense>;
}
