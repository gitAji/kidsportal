"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/auth";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaRocket, FaPlayCircle, FaCompass,
  FaCalculator, FaMicroscope, FaBookOpen, FaCode, FaLanguage,
} from "react-icons/fa";
import ActivityWindow from "./ActivityWindow";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

// A bright, friendly solar system behind the activity card — a smiling sun,
// bold saturated planets (one with a Saturn-style ring, instantly recognizable
// to kids), dotted orbits and a few twinkling stars. The orbits are sized in
// percentages, so they stretch with the column, and stop short of its edges so
// no planet is ever cut off.
const PLANETS = [
  { radiusPct: 18, size: 16, color: "bg-sky-500", dur: 9, startDeg: 15 },
  { radiusPct: 27, size: 22, color: "bg-emerald-500", dur: 15, startDeg: 150 },
  { radiusPct: 36, size: 18, color: "bg-violet-500", dur: 21, startDeg: 255 },
  { radiusPct: 45, size: 25, color: "bg-amber-500", dur: 28, startDeg: 75, ring: true },
];

// Points along a planet's own orbit, so it stays on the line at any shape.
const orbitPath = (radiusPct, startDeg) => {
  const angles = Array.from({ length: 37 }, (_, i) => ((startDeg + i * 10) * Math.PI) / 180);
  return {
    left: angles.map((a) => `${(50 + radiusPct * Math.cos(a)).toFixed(2)}%`),
    top: angles.map((a) => `${(50 + radiusPct * Math.sin(a)).toFixed(2)}%`),
  };
};

const SPARKLES = [
  { top: "9%", left: "10%", size: 13, delay: 0, dur: 2.4 },
  { top: "20%", left: "82%", size: 10, delay: 0.6, dur: 2.8 },
  { top: "70%", left: "9%", size: 11, delay: 1.1, dur: 2.2 },
  { top: "84%", left: "76%", size: 14, delay: 0.3, dur: 3 },
  { top: "48%", left: "93%", size: 9, delay: 1.6, dur: 2.6 },
];

function Sparkle({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0 C12 6 14 10 20 12 C14 14 12 18 12 24 C12 18 10 14 4 12 C10 10 12 6 12 0 Z" />
    </svg>
  );
}

function SolarSystemDecoration() {
  return (
    <div className="relative w-full h-full">
      {/* Twinkling stars */}
      {SPARKLES.map((s, i) => (
        <motion.span
          key={`spark-${i}`}
          className="absolute text-amber-300"
          style={{ top: s.top, left: s.left }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: s.dur, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
        >
          <Sparkle size={s.size} />
        </motion.span>
      ))}

      {/* Orbit paths, fainter the further out, so they melt into the background */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {PLANETS.map(({ radiusPct }, i) => (
          <ellipse
            key={radiusPct}
            cx="50" cy="50" rx={radiusPct} ry={radiusPct}
            fill="none" stroke="#818cf8" strokeOpacity={0.45 - i * 0.07}
            strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 9"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* Sun, with a friendly face and a gentle "breathing" pulse */}
      <motion.div
        className="absolute top-1/2 left-1/2"
        style={{ x: "-50%", y: "-50%" }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 rounded-full blur-2xl bg-amber-300/50 scale-[2.2]" />
        <svg width="60" height="60" viewBox="0 0 60 60" className="relative">
          <defs>
            <radialGradient id="heroSunGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
          </defs>
          <circle cx="30" cy="30" r="26" fill="url(#heroSunGrad)" />
          <circle cx="22" cy="28" r="2.4" fill="#92400e" />
          <circle cx="38" cy="28" r="2.4" fill="#92400e" />
          <path d="M20 36 Q30 44 40 36" stroke="#92400e" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Planets */}
      {PLANETS.map(({ radiusPct, size, color, dur, startDeg, ring }) => {
        const path = orbitPath(radiusPct, startDeg);
        return (
          <motion.div
            key={radiusPct}
            className="absolute"
            style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
            initial={{ left: path.left[0], top: path.top[0] }}
            animate={path}
            transition={{ duration: dur, repeat: Infinity, ease: "linear" }}
          >
            {ring && (
              <div
                className="absolute rounded-full border-2 border-amber-300/90"
                style={{
                  width: size * 2.1,
                  height: size * 0.85,
                  top: (size - size * 0.85) / 2,
                  left: (size - size * 2.1) / 2,
                  transform: "rotate(-18deg)",
                }}
              />
            )}
            <div className={`absolute inset-0 rounded-full ${color} shadow-md ring-2 ring-white/70`} />
          </motion.div>
        );
      })}
    </div>
  );
}

// Mirrors SUBJECT_STYLE_MAP (src/app/utils/subjectStyles.js) so the hero's
// color-coding matches what kids actually see once they're in the Learning
// Zone, instead of inventing a second palette just for this page.
const SUBJECT_TABS = [
  { label: msg("Math"), icon: FaCalculator, bg: "bg-[#72C6FF]", color: "text-[#1C7DC9]" },
  { label: msg("Science"), icon: FaMicroscope, bg: "bg-[#FFC972]", color: "text-[#B9811F]" },
  { label: msg("English"), icon: FaBookOpen, bg: "bg-[#FF9B9B]", color: "text-[#D94F4F]" },
  { label: msg("Coding"), icon: FaCode, bg: "bg-[#C48CFF]", color: "text-[#8A3FE5]" },
  { label: msg("Tamil"), icon: FaLanguage, bg: "bg-[#72E5A8]", color: "text-[#2F9A64]" },
];

export default function HeroSection() {
  const tr = useT();
  const [user, setUser]       = useState(null);
  const [activeSubject, setActiveSubject] = useState("Math");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#eef6ff] via-[#f0f4ff] to-[#f5f0ff] min-h-[88vh] flex items-center">

      {/* Soft blob decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-sky-200/40 rounded-full blur-[130px]" />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-violet-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-teal-200/30 rounded-full blur-[100px]" />
        {/* subtle grid */}
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "radial-gradient(circle, #64748b 1px, transparent 1px)", backgroundSize: "32px 32px" }}
        />
      </div>

      <div className="relative z-10 w-full container mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {/* The public hero renders on the server, so search engines and first-time
            visitors get it at once; signing in swaps it for the welcome back.
            `initial={false}` goes on single elements only: set on AnimatePresence
            it also freezes every looping animation inside. */}
        <AnimatePresence mode="wait">
          {user ? (
            /* ── Logged-in ── */
            <motion.div key="in" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white border border-sky-100 shadow-sm text-sky-600 text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse inline-block" />{' '}{tr("Welcome Back")}
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-slate-800 mb-5 leading-tight">
                {tr("Hey")}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500">
                  {user.displayName || tr("Explorer")}
                </span>
                {tr(", ready to learn? 🎉")}
              </h1>
              <p className="text-slate-500 text-base sm:text-lg mb-8 font-medium max-w-lg mx-auto leading-relaxed">
                {tr("Your children are making great progress! Jump into the dashboard to see achievements and manage their profiles.")}
              </p>
              <Link href="/dashboard"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-sky-200/60 hover:-translate-y-0.5 hover:shadow-sky-300/70 transition-all"
              >
                <FaRocket />{' '}{tr("Go to Dashboard")}
              </Link>
            </motion.div>

          ) : (
            /* ── Public ── */
            <motion.div key="out" initial={false} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-10 items-center max-w-6xl mx-auto"
            >
              {/* Left: copy */}
              <div className="min-w-0 text-center lg:text-left">
                {/* Headline */}
                <motion.h1 initial={false}
                  className="text-4xl sm:text-5xl xl:text-6xl font-black text-slate-800 leading-[1.08] tracking-tight mb-5 text-balance"
                >
                  {tr("Where Kids Fall in Love with")}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500">
                    {tr("Learning")}
                  </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p initial={false}
                  className="text-slate-500 text-base sm:text-lg font-medium max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
                >
                  {tr("Expert-designed curriculum, AI-guided tutoring, and gamified rewards — all inside a safe, ad-free platform your child will look forward to every single day.")}
                </motion.p>

                {/* Subject tabs */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
                  className="mb-9"
                >
                  <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest mb-3">{tr("Explore Core Subjects:")}</p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                    {SUBJECT_TABS.map(({ label, icon: Icon, bg, color }) => (
                      <motion.button
                        key={label}
                        type="button"
                        onClick={() => setActiveSubject(label)}
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-2 pl-2 pr-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                          activeSubject === label
                            ? "bg-white text-slate-800 shadow-md shadow-slate-200/70 ring-1 ring-slate-100"
                            : "text-slate-500 hover:bg-white/60"
                        }`}
                      >
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] ${bg} ${color}`}>
                          <Icon />
                        </span>
                        {tr(label)}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* CTAs */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}
                  className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-3"
                >
                  <div className="relative w-full sm:w-auto">
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-sky-400/60 blur-md"
                      animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.06, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <Link href="/register"
                      className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 whitespace-nowrap px-6 py-4 rounded-2xl font-bold text-base sm:text-lg text-white bg-gradient-to-r from-sky-500 to-indigo-500 shadow-xl shadow-sky-200/60 hover:shadow-sky-300/70 hover:-translate-y-1 transition-all duration-300"
                    >
                      <FaPlayCircle className="text-xl" />
                      {tr("Start Free Trial")}
                    </Link>
                  </div>

                  <Link href="#gradesCard" scroll={true}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 whitespace-nowrap px-6 py-4 rounded-2xl font-bold text-base sm:text-lg text-slate-700 bg-white border-2 border-slate-200 shadow-sm hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaCompass className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    {tr("Explore Curriculum")}
                  </Link>
                </motion.div>

                <p className="mb-8 text-sm font-semibold text-slate-500">{tr("No credit card required")}</p>

                {/* Social proof */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.44 }}
                  className="flex items-center justify-center lg:justify-start gap-3"
                >
                  <div className="flex -space-x-2 flex-shrink-0">
                    {["🧒", "👦", "👧", "🧑"].map((e, i) => (
                      <span key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-indigo-400 flex items-center justify-center text-sm border-2 border-white shadow-sm">
                        {e}
                      </span>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="text-amber-400 text-sm tracking-tight">★★★★★</span>
                      <span className="text-slate-700 font-bold text-sm">4.9/5</span>
                    </div>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium">
                      {tr("Trusted by")}{' '}<span className="font-bold text-slate-600">10,000+</span>{' '}{tr("happy families worldwide")}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Right: solar system animation filling the column, with the
                  activity preview floating on top of it */}
              <div className="relative min-w-0 self-stretch flex items-center justify-center min-h-[420px] py-12 lg:py-8">
                <div className="absolute inset-0 lg:-inset-6 pointer-events-none">
                  <SolarSystemDecoration />
                </div>
                <ActivityWindow />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 70" fill="none" className="w-full">
          <path d="M0 35 Q 180 0, 360 35 Q 540 70, 720 35 Q 900 0, 1080 35 Q 1260 70, 1440 35 L1440 70 L0 70 Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
