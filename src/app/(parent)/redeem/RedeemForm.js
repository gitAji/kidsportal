"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { WpSpinner } from '@/app/components/ui/glyphs';
import { auth } from "@/firebase/config";
import { postJson } from "@/app/utils/apiClient";
import { BUTTONS, CARD, IconNode } from "@/app/components/pages/PageKit";
import { forgetGiftCode, rememberGiftCode, savedGiftCode } from "@/app/components/gift/giftCodeStore";
import { giftOption, normalizeCode } from "@/lib/giftCards";
import { DoneIcon, GiftIcon } from '@/app/components/ui/Drawings';

export default function RedeemForm() {
  const linked = useSearchParams().get("code") || "";
  const [code, setCode] = useState(linked);
  const [user, setUser] = useState(undefined); // undefined until Firebase has answered
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  // Keep the code through signing up: the dashboard offers it again afterwards.
  useEffect(() => {
    if (normalizeCode(linked)) rememberGiftCode(normalizeCode(linked));
    else setCode((current) => current || savedGiftCode() || "");
  }, [linked]);

  const claim = async (event) => {
    event.preventDefault();
    setError("");
    const clean = normalizeCode(code);
    if (!clean) return setError("A gift code looks like GIFT-XXXX-XXXX-XXXX.");
    setBusy(true);
    try {
      setDone(await postJson("/api/gift/redeem", { code: clean }));
      forgetGiftCode();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const back = `/redeem${normalizeCode(code) ? `?code=${normalizeCode(code)}` : ""}`;

  return (
    <div className="mx-auto max-w-xl px-5 py-12 text-wp-ink sm:py-20">
      <div className={`${CARD} p-7 text-center sm:p-10`}>
        <IconNode icon={done ? DoneIcon : GiftIcon} tone={done ? "green" : "blue"} className="mx-auto mb-6" />
        {done ? (
          <div role="status">
            <h1 className="font-learn text-3xl font-extrabold">Your gift is active</h1>
            <p className="mt-3 text-lg font-semibold text-slate-600">
              {giftOption(done.months)?.label} of Premium, until {new Date(done.until).toLocaleDateString("en-GB", { dateStyle: "long" })}.
            </p>
            <Link href="/dashboard" className={`${BUTTONS.primary} mt-7 w-full`}>Go to my dashboard</Link>
          </div>
        ) : (
          <>
            <h1 className="font-learn text-3xl font-extrabold">Claim a gift card</h1>
            <p className="mt-3 font-semibold text-slate-600">Enter the code to add Premium to your family.</p>
            <form onSubmit={claim} className="mt-7 text-left">
              <label className="text-sm font-extrabold">
                Gift code
                <input
                  value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck={false}
                  placeholder="GIFT-XXXX-XXXX-XXXX" maxLength={30}
                  className="mt-1.5 w-full rounded-2xl border-2 border-wp-ink/15 px-4 py-3.5 text-center font-mono text-lg font-bold uppercase tracking-wider focus:border-wp-blue focus:outline-none"
                />
              </label>
              {user && (
                <button type="submit" disabled={busy} className={`${BUTTONS.primary} mt-5 w-full disabled:cursor-wait disabled:opacity-70`}>
                  {busy ? <><WpSpinner className="animate-spin" /> Claiming...</> : "Claim gift"}
                </button>
              )}
            </form>
            {error && <p role="alert" className="mt-4 font-bold text-wp-red">{error}</p>}
            {user && <p className="mt-4 text-sm font-semibold text-slate-500">Signed in as {user.email}</p>}
            {user === null && (
              <div className="mt-5 space-y-3">
                <p className="font-semibold text-slate-600">You need a parent account to claim it. It&apos;s free.</p>
                <Link href="/register" className={`${BUTTONS.primary} w-full`}>Create a parent account</Link>
                <Link href={`/login?role=parent&redirect=${encodeURIComponent(back)}`} className={`${BUTTONS.secondary} w-full`}>I already have one: log in</Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
