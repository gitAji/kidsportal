"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaCheck, FaCopy, FaPrint, FaSpinner } from "react-icons/fa";
import { BUTTONS, CARD } from "@/app/components/pages/PageKit";
import { giftOption } from "@/lib/giftCards";
import { saveOffer } from "@/app/components/offer/offerStore";

// Printing the page prints the gift card alone: everything that is not the
// card or around it is taken out of the layout.
const PRINT = `@media print {
  body :not(:has(#gift-card)):not(#gift-card):not(#gift-card *) { display: none !important }
  body * { transition: none !important; min-height: 0 !important }
  #gift-card { box-shadow: none; -webkit-print-color-adjust: exact; print-color-adjust: exact }
}`;

export default function GiftCardReady() {
  const sessionId = useSearchParams().get("session_id");
  const [gift, setGift] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/gift/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "We couldn't load your gift card. Refresh the page to try again.");
    return data;
  }, [sessionId]);

  useEffect(() => {
    let timer;
    let gone = false;
    let tries = 0;
    const attempt = () => load()
      .then((data) => {
        if (gone) return;
        setGift(data);
        if (!data.pending) saveOffer({ claimed: false, used: true });
        if (data.pending && ++tries < 10) timer = setTimeout(attempt, 3000);
      })
      .catch((err) => !gone && setError(err.message));
    attempt();
    return () => { gone = true; clearTimeout(timer); };
  }, [load]);

  const copy = () => navigator.clipboard.writeText(gift.code).then(() => setCopied(true)).catch(() => { });

  if (error || !gift || gift.pending) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center text-wp-ink">
        {error ? (
          <>
            <p role="alert" className="text-lg font-bold">{error}</p>
            <Link href="/contact" className={`${BUTTONS.secondary} mt-6`}>Contact us</Link>
          </>
        ) : (
          <p className="flex flex-col items-center gap-4 text-lg font-bold">
            <FaSpinner aria-hidden="true" className="animate-spin text-3xl text-wp-blue" />
            {gift?.pending ? "Waiting for your payment to clear. We'll email your code as soon as it does." : "Getting your gift card..."}
          </p>
        )}
      </div>
    );
  }

  const { label } = giftOption(gift.months);
  return (
    <div className="mx-auto max-w-2xl px-5 py-12 text-wp-ink">
      <style>{PRINT}</style>
      <h1 className="font-learn text-3xl font-extrabold sm:text-4xl">Your gift card is ready</h1>
      {gift.buyerEmail && <p className="mt-2 font-semibold text-slate-600">We also send the code to {gift.buyerEmail}.</p>}

      <div id="gift-card" className={`${CARD} mt-8 overflow-hidden`}>
        <div className="flex items-center gap-3 bg-wp-ink px-6 py-5 text-white">
          <Image src="/logo-mark.png" alt="" width={44} height={44} className="rounded-xl bg-white p-1" />
          <p className="font-learn text-xl font-extrabold">WonderPupil gift card</p>
        </div>
        <div className="p-6 sm:p-9">
          <p className="font-learn text-3xl font-extrabold">{label} of Premium</p>
          {(gift.recipientName || gift.buyerName) && (
            <p className="mt-3 font-bold text-slate-600">
              {gift.recipientName && <>To {gift.recipientName}</>}
              {gift.recipientName && gift.buyerName && " · "}
              {gift.buyerName && <>From {gift.buyerName}</>}
            </p>
          )}
          {gift.message && <p className="mt-3 whitespace-pre-line rounded-2xl bg-wp-ink/5 px-4 py-3 font-semibold italic">{gift.message}</p>}
          <p className="mt-6 text-sm font-extrabold uppercase tracking-widest text-slate-500">Gift code</p>
          <p data-testid="gift-code" className="mt-1 rounded-2xl border-2 border-dashed border-wp-blue bg-wp-blue/5 px-3 py-4 text-center font-mono text-xl font-bold tracking-wider sm:text-2xl">{gift.code}</p>
          <p className="mt-5 font-semibold leading-relaxed text-slate-600">
            To claim it, a parent goes to <strong className="text-wp-ink">{window.location.host}/redeem</strong> and enters the code. The code works once and does not expire.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={copy} className={`${BUTTONS.primary} flex-1`}>
          {copied ? <><FaCheck /> Copied</> : <><FaCopy /> Copy code</>}
        </button>
        <button type="button" onClick={() => window.print()} className={`${BUTTONS.secondary} flex-1`}><FaPrint /> Print the card</button>
        <Link href="/gift" className={`${BUTTONS.secondary} flex-1`}>Buy another</Link>
      </div>
    </div>
  );
}
