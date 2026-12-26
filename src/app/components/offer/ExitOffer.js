"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { WpTimes } from '@/app/components/ui/glyphs';
import { auth } from "@/firebase/config";
import { BUTTONS } from "@/app/components/pages/PageKit";
import { OFFER } from "@/lib/offer";
import { readOffer, saveOffer } from "./offerStore";

// Only the public pages that sell. Never the sign-in, checkout or child pages.
const PAGES = ["/", "/pricing", "/gift", "/learning", "/about", "/help", "/safety", "/contact"];
const AGAIN_AFTER = 7 * 24 * 60 * 60 * 1000;
const ARM_AFTER = 3000;
const IDLE_ON_PHONE = 30000;

// A member, or a child using this device, is not a visitor to sell to.
function ruledOut() {
  const offer = readOffer();
  if (offer.member || offer.claimed || offer.used || Date.now() - offer.seenAt < AGAIN_AFTER) return true;
  try { return !!(localStorage.getItem("childUser") || sessionStorage.getItem("childUser")); } catch { return false; }
}

/**
 * Offers a discount to a visitor who is not signed in and is about to leave.
 * With a mouse that is the pointer leaving through the top of the window; on a
 * phone, coming back to the tab or half a minute without touching the page.
 */
export default function ExitOffer() {
  const pathname = usePathname();
  const router = useRouter();
  const dialog = useRef(null);
  const [signedOut, setSignedOut] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => onAuthStateChanged(auth, (user) => {
    setSignedOut(!user);
    if (user) {
      saveOffer({ member: true });
      setOpen(false);
    }
  }), []);

  useEffect(() => {
    if (!signedOut || !PAGES.includes(pathname) || ruledOut()) return;
    let done = false;
    let armed = false;
    let idle;
    const listeners = [];
    const listen = (target, name, fn) => {
      target.addEventListener(name, fn, { passive: true });
      listeners.push(() => target.removeEventListener(name, fn));
    };
    const stop = () => {
      done = true;
      clearTimeout(arm);
      clearTimeout(idle);
      listeners.splice(0).forEach((off) => off());
    };
    const show = async () => {
      if (done || !armed || ruledOut()) return;
      stop();
      const data = await fetch("/api/offer").then((res) => res.json()).catch(() => null);
      if (!data?.active) return;
      saveOffer({ seenAt: Date.now() });
      setOpen(true);
    };
    const arm = setTimeout(() => {
      armed = true;
      if (window.matchMedia("(pointer: coarse)").matches) {
        const restart = () => { clearTimeout(idle); idle = setTimeout(show, IDLE_ON_PHONE); };
        listen(window, "scroll", restart);
        listen(window, "touchstart", restart);
        listen(document, "visibilitychange", () => document.visibilityState === "visible" && show());
        restart();
      } else {
        listen(document, "mouseout", (e) => !e.relatedTarget && e.clientY <= 0 && show());
      }
    }, ARM_AFTER);
    return stop;
  }, [signedOut, pathname]);

  useEffect(() => {
    if (!open || dialog.current.open) return;
    dialog.current.showModal();
    dialog.current.querySelector("[data-claim]").focus();
  }, [open]);

  if (!open) return null;

  const close = () => setOpen(false);
  const claim = (to) => {
    saveOffer({ claimed: true });
    close();
    router.push(to);
  };
  const main = pathname === "/gift" ? "/gift" : "/pricing";

  return (
    <dialog ref={dialog} onClose={close} aria-labelledby="exit-offer-title" className="w-[min(28rem,calc(100vw-2rem))] rounded-3xl p-0 text-wp-ink shadow-2xl backdrop:bg-slate-900/60">
      <div className="relative bg-wp-ink px-6 pb-7 pt-10 text-center text-white">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-xl text-white/80 hover:bg-white/10 hover:text-white">
          <WpTimes />
        </button>
        <p className="text-sm font-extrabold uppercase tracking-widest text-wp-sun">Before you go</p>
        <h2 id="exit-offer-title" className="mt-2 font-learn text-4xl font-extrabold leading-tight !text-white">{OFFER.percent}% off your purchase</h2>
      </div>
      <div className="px-6 py-6 text-center">
        <p className="font-semibold text-slate-600">Off your first payment for WonderPupil Premium, or off a gift card.</p>
        <p className="mt-4 rounded-2xl border-2 border-dashed border-wp-blue bg-wp-blue/5 py-3 font-mono text-2xl font-bold tracking-widest">{OFFER.code}</p>
        <button type="button" data-claim onClick={() => claim(main)} className={`${BUTTONS.primary} mt-5 w-full`}>Claim the offer</button>
        {main !== "/gift" && (
          <button type="button" onClick={() => claim("/gift")} className="mt-2 min-h-11 w-full text-sm font-extrabold text-wp-blue underline">
            Buying a gift? Use it on a gift card
          </button>
        )}
        <button type="button" onClick={close} className="min-h-11 w-full text-sm font-bold text-slate-500 hover:text-wp-ink">No thanks</button>
      </div>
    </dialog>
  );
}
