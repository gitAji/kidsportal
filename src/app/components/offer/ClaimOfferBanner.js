"use client";
import Link from "next/link";
import { FaTimes } from "react-icons/fa";
import { TagArt } from '@/app/components/ui/icons';
import { OFFER } from "@/lib/offer";
import { saveOffer, useOfferClaimed } from "./offerStore";

/** Brings a parent who claimed the offer back to it once their account is set up. */
export default function ClaimOfferBanner() {
  if (!useOfferClaimed()) return null;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
      <TagArt aria-hidden="true" className="text-xl text-amber-600" />
      <p className="min-w-0 flex-1 font-bold text-slate-900">Your {OFFER.percent}% off is waiting.</p>
      <Link href="/pricing" className="flex min-h-11 items-center rounded-lg bg-wp-blue px-4 text-sm font-bold !text-white">Finish your purchase</Link>
      <button type="button" aria-label="Dismiss" onClick={() => saveOffer({ claimed: false, used: true })} className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-white">
        <FaTimes />
      </button>
    </div>
  );
}
