"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { FaTimes } from "react-icons/fa";
import { GiftArt } from '@/app/components/ui/icons';
import { forgetGiftCode, savedGiftCode } from "./giftCodeStore";

const none = () => () => { };

/** Reminds a parent of a gift code they opened before signing in. */
export default function ClaimGiftBanner() {
  const code = useSyncExternalStore(none, savedGiftCode, () => null);
  const [dismissed, setDismissed] = useState(false);
  if (!code || dismissed) return null;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4">
      <GiftArt aria-hidden="true" className="text-xl text-wp-blue" />
      <p className="min-w-0 flex-1 font-bold text-slate-900">You have a gift card to claim.</p>
      <Link href={`/redeem?code=${code}`} className="flex min-h-11 items-center rounded-lg bg-wp-blue px-4 text-sm font-bold !text-white">Claim it</Link>
      <button type="button" aria-label="Dismiss" onClick={() => { forgetGiftCode(); setDismissed(true); }} className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-white">
        <FaTimes />
      </button>
    </div>
  );
}
