"use client";
// The try-it-yourself window in the hero: three questions, then an invitation
// to sign up. It behaves like a Mac window (close, minimise, maximise).
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import { WpTrophy, WpCheck, WpTimes, WpMinus, WpExpandAlt, WpCompressAlt, WpRocket } from '@/app/components/ui/glyphs';
import { TrophyIcon, CalculatorIcon } from '@/app/components/ui/Drawings';

const QUESTIONS = [
  { question: msg("Which shape has exactly 3 sides and 3 angles?"), answer: "Triangle", explain: msg("A triangle has 3 sides and 3 angles.") },
  { question: msg("Which shape has no corners at all, so it rolls smoothly?"), answer: "Circle", explain: msg("A circle has no corners, so it rolls smoothly.") },
  { question: msg("Which shape has 4 equal sides and 4 corners?"), answer: "Square", explain: msg("A square has 4 equal sides and 4 corners.") },
];
const SHAPES = [msg("Square"), msg("Triangle"), msg("Circle")];
// Long enough to read why the answer was right before the next one appears.
const NEXT_AFTER_MS = 1800;

function ShapeGlyph({ shape, active }) {
  if (shape === "Triangle") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <path d="M13 3 L24 23 L2 23 Z" stroke={active ? "#10b981" : "#94a3b8"} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }
  if (shape === "Circle") {
    return <span aria-hidden="true" className={`w-7 h-7 rounded-full border-[3px] ${active ? "border-sky-400" : "border-slate-300"}`} />;
  }
  return <span aria-hidden="true" className={`w-7 h-7 rounded-md border-[3px] ${active ? "border-amber-400" : "border-slate-300"}`} />;
}

function TrafficLight({ label, color, onClick, children }) {
  const tr = useT();
  return (
    <button type="button" onClick={onClick} aria-label={tr(label)} title={tr(label)} className="w-7 h-7 flex items-center justify-center rounded-full">
      <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] text-black/60 ${color}`}>
        <span aria-hidden="true" className="opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100">{children}</span>
      </span>
    </button>
  );
}

export default function ActivityWindow() {
  const tr = useT();
  const [view, setView] = useState("open"); // open | minimised | maximised | closed
  const [step, setStep] = useState(0); // QUESTIONS.length once all are answered
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  const quiz = QUESTIONS[step];
  const isCorrect = !!quiz && selected === quiz.answer;
  const maximised = view === "maximised";

  useEffect(() => {
    if (!isCorrect) return;
    const timer = setTimeout(() => {
      setSelected(null);
      setStep((s) => s + 1);
    }, NEXT_AFTER_MS);
    return () => clearTimeout(timer);
  }, [isCorrect]);

  // A modal dialog sits above the whole page, keeps keyboard focus inside and
  // closes on Escape without any of that being written here.
  useEffect(() => {
    if (!maximised) return;
    dialog.current?.showModal();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = overflow; };
  }, [maximised]);

  const titleBar = (large) => (
    <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 border-b border-slate-200">
      <div className="group flex items-center">
        <TrafficLight label={msg("Close activity")} color="bg-[#ff5f57]" onClick={() => setView("closed")}><WpTimes /></TrafficLight>
        <TrafficLight
          label={view === "minimised" ? msg("Show activity") : msg("Minimise activity")}
          color="bg-[#febc2e]"
          onClick={() => setView(view === "minimised" ? "open" : "minimised")}
        ><WpMinus /></TrafficLight>
        <TrafficLight
          label={large ? msg("Restore activity size") : msg("Maximise activity")}
          color="bg-[#28c840]"
          onClick={() => setView(large ? "open" : "maximised")}
        >{large ? <WpCompressAlt /> : <WpExpandAlt />}</TrafficLight>
      </div>
      <p className="flex-1 min-w-0 truncate text-center text-xs font-bold text-slate-500">{tr("Math Wizards: Geometry Quest")}</p>
      {/* balances the buttons so the title stays centred */}
      <span aria-hidden="true" className="w-[84px] shrink-0 hidden sm:block" />
    </div>
  );

  const question = quiz && (
    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 mb-5">
      <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">{tr("Question {number} of {total}", { number: step + 1, total: QUESTIONS.length })}</p>
      <p className="font-bold text-slate-800 text-base sm:text-lg leading-snug mb-5">{tr(quiz.question)}</p>

      <div className="grid grid-cols-3 gap-3">
        {SHAPES.map((label) => {
          // The right answer is only marked once it has been picked.
          const right = isCorrect && label === quiz.answer;
          const wrong = selected === label && label !== quiz.answer;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setSelected(label)}
              aria-pressed={selected === label}
              disabled={!!selected}
              className={`relative flex flex-col items-center gap-2 py-4 rounded-2xl border-2 transition-all ${
                right ? "bg-emerald-50 border-emerald-300" : wrong ? "bg-red-50 border-red-300" : "bg-white border-slate-100"
              } ${selected ? "cursor-default" : "hover:border-indigo-200 hover:-translate-y-0.5 cursor-pointer"}`}
            >
              <ShapeGlyph shape={label} active={!isCorrect || right} />
              <span className={`text-xs font-bold ${right ? "text-emerald-700" : wrong ? "text-red-600" : "text-slate-500"}`}>{tr(label)}</span>
              {(right || wrong) && (
                <span className={`absolute -top-2 -right-2 w-5 h-5 rounded-full text-white flex items-center justify-center text-[10px] ${right ? "bg-emerald-500" : "bg-red-500"}`}>
                  {right ? <WpCheck /> : <WpTimes />}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {selected && (
          <div className={`mt-4 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm font-bold ${isCorrect ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
            <span>{isCorrect ? `🎉 ${tr("Correct!")} ${tr(quiz.explain)}` : tr("Not quite. Have another look!")}</span>
            {!isCorrect && (
              <button type="button" onClick={() => setSelected(null)} className="flex-shrink-0 underline underline-offset-2 hover:opacity-70">
                {tr("Retry")}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const signUp = (
    <div className="bg-gradient-to-br from-sky-50 to-indigo-50 rounded-2xl p-6 border border-indigo-100 mb-5 text-center">
      <TrophyIcon className="mx-auto mb-2 text-5xl text-indigo-500" />
      <p className="font-black text-slate-800 text-lg mb-1">{tr("Brilliant! You got all {total}.", { total: QUESTIONS.length })}</p>
      <p className="text-slate-500 text-sm font-medium mb-5">{tr("Sign up today and keep the learning going.")}</p>
      <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 !text-white font-bold shadow-lg shadow-sky-200/60 hover:-translate-y-0.5 transition-all">
        <WpRocket aria-hidden="true" /> {tr("Sign up today")}
      </Link>
    </div>
  );

  const body = (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-100">
        <div className="flex items-center gap-3 min-w-0">
          <span aria-hidden="true" className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 flex items-center justify-center text-2xl text-indigo-500 flex-shrink-0"><CalculatorIcon /></span>
          <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{tr("Interactive Activity")}</p>
        </div>
        <span className="flex-shrink-0 px-3 py-1.5 rounded-full bg-sky-50 text-sky-600 text-[11px] font-bold border border-sky-100">{tr("Ages 6-10")}</span>
      </div>

      {quiz ? question : signUp}

      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold text-slate-400 mb-2">{tr("Child Progress Tracking")}</p>
          <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label={tr("Questions solved")} aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={step + (isCorrect ? 1 : 0)}>
            <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500" style={{ width: `${((step + (isCorrect ? 1 : 0)) / QUESTIONS.length) * 100}%` }} />
          </div>
        </div>
        <div className="flex-shrink-0 flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
          <span aria-hidden="true" className="w-7 h-7 rounded-full bg-amber-400 text-white flex items-center justify-center text-xs"><WpTrophy /></span>
          <div className="leading-tight">
            <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest">{tr("Daily Streak")}</p>
            <p className="text-xs font-bold text-slate-800">{tr("7 Days!")}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const frame = "bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl shadow-indigo-200/50 text-left";

  if (view === "closed") {
    return (
      <button type="button" onClick={() => setView("open")} className="relative flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 shadow-lg font-bold text-slate-700 hover:-translate-y-0.5 transition-all">
        <CalculatorIcon className="text-xl text-indigo-500" /> {tr("Try a question")}
      </button>
    );
  }

  return (
    <>
      {/* Kept in place while maximised so the page behind doesn't move. */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className={`relative w-full max-w-md mx-auto lg:mx-0 ${frame} ${maximised ? "invisible" : ""}`}
      >
        {titleBar(false)}
        {view !== "minimised" && body}
      </motion.div>

      {maximised && (
        <dialog
          ref={dialog}
          aria-label={tr("Math Wizards: Geometry Quest")}
          onClose={() => setView((v) => (v === "maximised" ? "open" : v))}
          onClick={(e) => e.target === dialog.current && setView("open")}
          className="m-auto p-0 bg-transparent w-[min(42rem,calc(100vw-1.5rem))] max-h-[92vh] backdrop:bg-slate-900/60"
        >
          <div className={frame}>
            {titleBar(true)}
            {body}
          </div>
        </dialog>
      )}
    </>
  );
}
