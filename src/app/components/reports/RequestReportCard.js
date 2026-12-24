"use client";

import { useEffect, useState } from "react";
import { auth } from "@/firebase/config";
import { useT, dateLocale } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

async function callApi(url, options = {}) {
  const idToken = await auth.currentUser?.getIdToken();
  const res = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || msg("Something went wrong."));
  return data;
}

const day = (ms) => (ms ? new Date(ms).toLocaleDateString(dateLocale(), { day: "numeric", month: "long", year: "numeric" }) : "");

// Lets a parent ask the team for a full report on this child.
export default function RequestReportCard({ childId, childName }) {
  const tr = useT();
  const [request, setRequest] = useState(undefined); // undefined = still checking
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    callApi(`/api/report-request?childId=${encodeURIComponent(childId)}`)
      .then((d) => active && setRequest(d.request))
      .catch(() => active && setRequest(null));
    return () => { active = false; };
  }, [childId]);

  async function send(e) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const d = await callApi("/api/report-request", { method: "POST", body: JSON.stringify({ childId, note }) });
      setRequest(d.request);
      setNote("");
    } catch (err) {
      setError(err.message);
    }
    setSending(false);
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 print:hidden">
      <h2 className="text-base font-black text-slate-800">{tr("Request a full report from our team")}</h2>
      <p className="text-sm text-slate-500 mt-1">
        {tr("We'll prepare")}{' '}{childName}{tr("'s report and email it to you. Student ID:")}{" "}
        <span className="font-mono font-bold text-slate-700 select-all break-all">{childId}</span>
      </p>

      {request === undefined ? null : request?.status === "pending" ? (
        <p role="status" className="mt-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-800 text-sm font-bold px-4 py-3">
          {request.requestedAt ? tr('Requested on {date}. Our team will email it to you.', { date: day(request.requestedAt) }) : tr('Requested. Our team will email it to you.')}
        </p>
      ) : (
        <form onSubmit={send} className="mt-4 space-y-3">
          {request?.status === "sent" && (
            <p role="status" className="rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-sm font-bold px-4 py-3">
              {request.fulfilledAt ? tr('Your last report was sent on {date}. Check your email.', { date: day(request.fulfilledAt) }) : tr('Your last report was sent. Check your email.')}
            </p>
          )}
          <label htmlFor="report-note" className="block text-sm font-bold text-slate-600">
            {tr("Anything you want us to look at? (optional)")}
          </label>
          <textarea
            id="report-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={500}
            rows={2}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 focus:border-blue-500"
          />
          <button type="submit" disabled={sending} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60">
            {sending ? tr("Sending...") : tr("Request full report")}
          </button>
        </form>
      )}
      {error && <p role="alert" className="mt-3 text-sm font-bold text-rose-600">{tr(error)}</p>}
    </div>
  );
}
