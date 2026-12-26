"use client";
import { useState } from "react";
import Link from "next/link";
import { WpArrowLeft, WpEye, WpEyeSlash } from '@/app/components/ui/glyphs';
import { FcGoogle } from "react-icons/fc";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import LanguageSwitch from '@/app/components/ui/LanguageSwitch';
import { SHOW_LANGUAGES } from '@/app/i18n/config';
import Logo from "@/app/components/ui/Logo";

// One look for every sign-in and sign-up screen. Only the accent colour and
// the icon change between parents, students, teachers and admins.
const ACCENTS = {
  blue: {
    badge: "bg-blue-50 text-blue-600",
    button: "bg-blue-600 hover:bg-blue-700",
    link: "text-blue-600",
    input: "focus:border-blue-500",
    blob: "bg-blue-100/60",
  },
  teal: {
    badge: "bg-teal-50 text-teal-600",
    button: "bg-teal-600 hover:bg-teal-700",
    link: "text-teal-700",
    input: "focus:border-teal-500",
    blob: "bg-teal-100/60",
  },
  indigo: {
    badge: "bg-indigo-50 text-indigo-600",
    button: "bg-indigo-600 hover:bg-indigo-700",
    link: "text-indigo-600",
    input: "focus:border-indigo-500",
    blob: "bg-indigo-100/60",
  },
  slate: {
    badge: "bg-slate-100 text-slate-700",
    button: "bg-slate-800 hover:bg-slate-900",
    link: "text-slate-700",
    input: "focus:border-slate-500",
    blob: "bg-slate-200/60",
  },
};

export const accentLink = (accent) => `font-bold hover:underline ${ACCENTS[accent].link}`;

export default function AuthShell({ accent = "blue", icon, title, subtitle, children, footer }) {
  const tr = useT();
  const tone = ACCENTS[accent];
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-50 font-outfit">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className={`absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl ${tone.blob}`} />
        <div className={`absolute -bottom-24 -left-24 h-96 w-96 rounded-full blur-3xl ${tone.blob}`} />
      </div>

      <header className="relative z-10 flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <Link href="/" aria-label={tr("WonderPupil home")} className="py-1">
          <Logo className="text-xl sm:text-2xl" priority />
        </Link>
        <nav className="flex items-center gap-3 sm:gap-4">
          <LanguageSwitch />
          <Link href="/cookies" className={`${SHOW_LANGUAGES ? "hidden sm:inline" : ""} py-2 text-sm font-bold text-slate-500 hover:text-slate-800`}>
            {tr("Cookies")}
          </Link>
          <Link href="/" className="flex items-center gap-2 py-2 text-sm font-bold text-slate-500 hover:text-slate-800">
            <WpArrowLeft className="text-xs" />{' '}{tr("Home")}
          </Link>
        </nav>
      </header>

      <main className="relative z-10 flex flex-1 items-start justify-center px-4 pb-10 pt-2 sm:items-center">
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
            <div className="mb-6 text-center">
              {icon && (
                <div className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-[2.25rem] ${tone.badge}`}>
                  {icon}
                </div>
              )}
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
              {subtitle && <p className="mt-1 text-slate-500">{subtitle}</p>}
            </div>
            {children}
          </div>
          {footer && <div className="mt-5 space-y-2 text-center text-sm text-slate-600">{footer}</div>}
        </div>
      </main>
    </div>
  );
}

export function AuthField({ label, id, type = "text", accent = "blue", hint, right, ...props }) {
  const tr = useT();
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-bold text-slate-700">{label}</label>
        {right}
      </div>
      <div className="relative">
        <input
          id={id}
          type={isPassword && shown ? "text" : type}
          className={`w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-base text-slate-800 outline-none transition-colors placeholder:text-slate-400 ${isPassword ? "pr-12" : ""} ${ACCENTS[accent].input}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown((v) => !v)}
            aria-label={shown ? tr("Hide password") : tr("Show password")}
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-slate-400 hover:text-slate-700"
          >
            {shown ? <WpEyeSlash /> : <WpEye />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function AuthButton({ accent = "blue", busy, children, type = "submit", ...props }) {
  const tr = useT();
  return (
    <button
      type={type}
      {...props}
      disabled={busy || props.disabled}
      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 font-bold text-white transition-colors disabled:opacity-60 ${ACCENTS[accent].button}`}
    >
      {busy ? <span aria-label={tr("Please wait")} className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : children}
    </button>
  );
}

export function GoogleButton({ children = msg("Continue with Google"), ...props }) {
  const tr = useT();
  return (
    <button
      type="button"
      {...props}
      className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
    >
      <FcGoogle className="text-2xl" /> {typeof children === "string" ? tr(children) : children}
    </button>
  );
}

export function AuthDivider({ children = "or" }) {
  return (
    <div className="my-5 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-400">
      <span className="h-px flex-1 bg-slate-200" />
      {children}
      <span className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

const TONES = {
  error: "border-rose-100 bg-rose-50 text-rose-700",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  success: "border-emerald-100 bg-emerald-50 text-emerald-700",
};

export function AuthNotice({ tone = "error", title, children }) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`mb-5 rounded-xl border p-4 text-sm font-semibold ${TONES[tone]}`}>
      {title && <p className="mb-1 font-black">{title}</p>}
      {children}
    </div>
  );
}
