"use client";
import { useState } from "react";
import Link from "next/link";
import { FaCheckCircle, FaCookieBite } from "react-icons/fa";
import CookiePreferences from "../../components/cookies/CookiePreferences";
import { useConsent } from "../../utils/consent";

export default function CookiePageContent() {
  const consent = useConsent();
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-slate-50 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600">
            <FaCookieBite />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Cookie settings</h1>
          <p className="mt-3 leading-relaxed text-slate-600">
            Cookies and browser storage are small pieces of information kept on your device. Here is everything we keep and what you can switch off.
          </p>
        </div>

        {consent !== undefined && (
          <CookiePreferences key={consent?.date || "new"} consent={consent} onSaved={() => setSaved(true)} />
        )}

        <p role="status" className="mt-3 flex min-h-6 items-center gap-2 text-sm font-bold text-emerald-700">
          {saved && <><FaCheckCircle /> Saved. You can change this whenever you like.</>}
        </p>

        <div className="mt-8 space-y-3 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">
          <h2 className="text-lg font-black text-slate-900">Other sites you may visit</h2>
          <p>If you choose &quot;Continue with Google&quot;, or go to Stripe to pay, those services set their own cookies on their own pages.</p>
          <h2 className="pt-2 text-lg font-black text-slate-900">Changing your mind</h2>
          <p>Use this page or the cookie tab at the side of the screen. Switching analytics off also removes its cookies from this browser. We ask again after 12 months.</p>
          <p>More about your data is in our <Link href="/privacy" className="font-bold text-indigo-600 underline">Privacy Policy</Link>.</p>
        </div>
      </div>
    </div>
  );
}
