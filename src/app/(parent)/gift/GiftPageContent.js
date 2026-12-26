"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import { WpCheck, WpSpinner } from '@/app/components/ui/glyphs';
import { auth } from "@/firebase/config";
import { BUTTONS, CARD, ClosingPanel, Highlight, PageShell, Path, Section } from "@/app/components/pages/PageKit";
import { CURRENCY_PRICES, NATIVE_CURRENCIES } from "@/lib/pricingConfig";
import { OFFER, withOffer } from "@/lib/offer";
import { useRegion } from "@/app/utils/region";
import { saveOffer, useOfferClaimed } from "@/app/components/offer/offerStore";
import { formatMoney, GIFT_CURRENCIES, GIFT_OPTIONS, GIFT_VALID_YEARS, giftAmount, giftExpiry, giftOption, giftSaving, monthlyMinor } from "@/lib/giftCards";
import GoldGiftCard from "@/app/components/gift/GoldGiftCard";
import { FamilyIcon, GiftIcon } from '@/app/components/ui/Drawings';

const FIELD = "mt-1.5 w-full rounded-2xl border-2 border-wp-ink/15 bg-white px-4 py-3 font-semibold text-wp-ink focus:border-wp-blue focus:outline-none";

const STEPS = [
  { title: "Buy the gift", text: "Pick how long, and pay securely with Stripe. You don't need an account." },
  { title: "Get your code", text: "Print the gift card or send the code. We also email it to you." },
  { title: "A parent claims it", text: "They enter the code in their free parent account, and Premium starts." },
];

export default function GiftPageContent() {
  const [months, setMonths] = useState(12);
  const region = useRegion();
  const offer = useOfferClaimed();
  // Currencies Stripe can't charge in are billed in US dollars.
  const currency = NATIVE_CURRENCIES.has(region.currency) ? region.currency : "USD";
  const price = (length) => offer ? withOffer(giftAmount(length, currency)) : giftAmount(length, currency);
  const [form, setForm] = useState({ recipientName: "", buyerName: "", message: "" });
  const [signedIn, setSignedIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Worked out in the browser: a page built weeks ago would show an old date.
  const [expiresAt, setExpiresAt] = useState();
  useEffect(() => setExpiresAt(giftExpiry()), []);

  useEffect(() => onAuthStateChanged(auth, (user) => setSignedIn(!!user)), []);

  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const buy = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/gift/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ months, currency, offer, ...form }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.offerGone) saveOffer({ claimed: false, used: true });
      if (!data.url) throw new Error(data.error);
      window.location.href = data.url;
    } catch (err) {
      setError(err.message || "We couldn't start checkout. Please check your connection and try again.");
      setBusy(false);
    }
  };

  return (
    <PageShell
      current="/gift"
      label="Gift cards"
      icon={GiftIcon}
      title={<>Give the gift of <Highlight>learning</Highlight></>}
      intro="Buy 1 month, 6 months or a year of WonderPupil Premium for a child you know. You get a code, and their parent claims it."
    >
      <Section narrow>
        {/* Parents have a cheaper, simpler way for their own children. */}
        <p className={`${CARD} mb-8 flex flex-col gap-3 p-5 font-semibold text-slate-700 sm:flex-row sm:items-center ${signedIn ? "!border-wp-blue" : ""}`}>
          <FamilyIcon className="h-10 w-10 shrink-0 text-wp-blue" />
          <span className="min-w-0 flex-1">
            <strong className="text-wp-ink">Is it for your own children?</strong> You don&apos;t need a gift card. Subscribe instead.
          </span>
          <Link href="/pricing" className={BUTTONS.secondary}>See subscriptions</Link>
        </p>

        <form onSubmit={buy} className={`${CARD} p-6 sm:p-9`}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-learn text-2xl font-extrabold text-wp-ink">Choose your gift</h2>
            <label className="text-sm font-extrabold text-slate-600">
              Currency
              <select value={currency} onChange={(e) => region.setCurrency(e.target.value)} className="ml-2 min-h-[44px] rounded-xl border-2 border-wp-ink/15 bg-white px-3 font-bold text-wp-ink">
                {GIFT_CURRENCIES.map((code) => <option key={code} value={code}>{CURRENCY_PRICES[code].flag} {code}</option>)}
              </select>
            </label>
          </div>

          {offer && (
            <p role="status" className="mt-4 rounded-2xl border-2 border-dashed border-wp-blue bg-wp-blue/5 p-3 text-center font-extrabold text-wp-ink">
              {OFFER.code} applied: {OFFER.percent}% off your gift card.
            </p>
          )}

          <fieldset className="mt-5 grid gap-4 sm:grid-cols-3">
            <legend className="sr-only">How long</legend>
            {GIFT_OPTIONS.map((option) => {
              const saving = option.yearly ? `Save ${giftSaving(option.months, currency)}%`
                : option.months > option.paidMonths ? `${option.months - option.paidMonths} month free` : null;
              return (
                <label key={option.months} className={`relative flex cursor-pointer flex-col rounded-3xl border-2 p-5 transition focus-within:outline focus-within:outline-4 focus-within:outline-wp-sun ${months === option.months ? "border-wp-blue bg-wp-blue/5" : "border-wp-ink/10 hover:border-wp-blue/50"}`}>
                  <input type="radio" name="months" className="sr-only" checked={months === option.months} onChange={() => setMonths(option.months)} />
                  <span className="flex items-center justify-between font-extrabold text-wp-ink">
                    {option.label}
                    <span aria-hidden="true" className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${months === option.months ? "bg-wp-blue text-white" : "border-2 border-wp-ink/20"}`}>
                      {months === option.months && <WpCheck />}
                    </span>
                  </span>
                  <span className="mt-2 font-learn text-4xl font-extrabold text-wp-ink">{formatMoney(price(option.months), currency)}</span>
                  {saving || offer ? (
                    <span className="mt-2 flex flex-wrap items-center gap-2 text-sm font-bold">
                      <s className="text-slate-500">{formatMoney(monthlyMinor(currency) * option.months, currency)}</s>
                      {saving && <span className="rounded-full bg-wp-sun px-2.5 py-0.5 font-extrabold text-wp-ink">{saving}</span>}
                      {offer && <span className="rounded-full bg-wp-green/10 px-2.5 py-0.5 font-extrabold text-wp-green">{OFFER.percent}% off</span>}
                    </span>
                  ) : (
                    <span className="mt-2 text-sm font-bold text-slate-500">One-time payment</span>
                  )}
                </label>
              );
            })}
          </fieldset>

          <div className="mt-8 rounded-3xl bg-[#fdf8e8] px-4 py-6 sm:px-8" role="group" aria-label="Your gift card">
            <GoldGiftCard label={giftOption(months).label} expiresAt={expiresAt} recipientName={form.recipientName} buyerName={form.buyerName} />
            <p className="mt-4 text-center text-sm font-semibold text-slate-600">Your card looks like this. The code appears when you have paid.</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-extrabold text-wp-ink">
              To <span className="font-semibold text-slate-500">(optional)</span>
              <input {...field("recipientName")} maxLength={60} placeholder="Child or family name" className={FIELD} />
            </label>
            <label className="text-sm font-extrabold text-wp-ink">
              From <span className="font-semibold text-slate-500">(optional)</span>
              <input {...field("buyerName")} maxLength={60} placeholder="Your name" className={FIELD} />
            </label>
            <label className="text-sm font-extrabold text-wp-ink sm:col-span-2">
              Message <span className="font-semibold text-slate-500">(optional)</span>
              <textarea {...field("message")} maxLength={300} rows={3} placeholder="Happy birthday! Have fun learning." className={FIELD} />
            </label>
          </div>

          <button type="submit" disabled={busy} className={`${BUTTONS.primary} mt-7 w-full disabled:cursor-wait disabled:opacity-70`}>
            {busy ? <><WpSpinner className="animate-spin" /> Opening secure checkout...</> : <>Buy {giftOption(months).label} gift card · {formatMoney(price(months), currency)}</>}
          </button>
          {error && <p role="alert" className="mt-3 text-center text-sm font-bold text-wp-red">{error}</p>}
          <p className="mt-4 text-center text-sm font-semibold text-slate-500">
            Premium covers every grade and subject for up to 4 children. The AI Tutor Pack is not included. A code works once and is valid for {GIFT_VALID_YEARS} years.
          </p>
        </form>
      </Section>

      <Section title="How it works" tint>
        <Path items={STEPS} />
      </Section>

      <ClosingPanel title="Been given a gift card?" text="Claim it in your parent account.">
        <Link href="/redeem" className={BUTTONS.sun}>Claim a gift code</Link>
        <Link href="/contact" className={BUTTONS.ghost}>Ask us a question</Link>
      </ClosingPanel>
    </PageShell>
  );
}
