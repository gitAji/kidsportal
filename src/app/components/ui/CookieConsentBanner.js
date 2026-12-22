"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaCookieBite } from "react-icons/fa";
import { initAnalytics } from "@/firebase/config";

const STORAGE_KEY = "cookie-consent";

// Analytics only ever starts from one of these two places: a returning
// visitor's stored "accepted" choice (effect below) or this banner's Accept
// click — never from firebase/config.js on its own, so there is no path
// that tracks a visitor before they've chosen.
export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const bannerRef = useRef(null);
  // The Learning Zone has its own fixed bottom tab bar (BottomNav) that this
  // banner would otherwise sit directly on top of — bump it up clear of
  // that bar there, same offset BottomNav's own layout already reserves.
  const isLearningZone = pathname?.startsWith("/learning-zone");

  useEffect(() => {
    let choice;
    try {
      choice = localStorage.getItem(STORAGE_KEY);
    } catch {
      choice = null;
    }

    if (choice === "accepted") {
      initAnalytics();
    } else if (choice !== "rejected") {
      setVisible(true);
    }
  }, []);

  // Being `position: fixed` keeps this banner clear of the document's normal
  // flow, which is exactly why nothing pushed it out of the way of whatever
  // page content happened to render underneath — on Pricing that was the
  // plan CTAs, on the home page's mobile hero it was "Start Free Trial",
  // both unreachable until a visitor dismissed the banner first. Reserve the
  // same amount of space at the bottom of the page as the banner (plus
  // whatever offset it's lifted by on Learning Zone, read back from the
  // resolved style rather than assumed) so real content never renders
  // underneath it. Re-measured on resize since the text reflows at
  // different widths.
  useEffect(() => {
    if (!visible) return;
    const el = bannerRef.current;
    if (!el) return;

    const applyReservedSpace = () => {
      const bottomOffset = parseFloat(getComputedStyle(el).bottom) || 0;
      document.body.style.paddingBottom = `${el.offsetHeight + bottomOffset}px`;
    };

    applyReservedSpace();
    const resizeObserver = new ResizeObserver(applyReservedSpace);
    resizeObserver.observe(el);
    window.addEventListener("resize", applyReservedSpace);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", applyReservedSpace);
      document.body.style.paddingBottom = "";
    };
  }, [visible, isLearningZone]);

  function choose(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch { }
    if (value === "accepted") {
      initAnalytics();
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      ref={bannerRef}
      className={`fixed inset-x-0 z-[200] p-3 sm:p-5 ${isLearningZone ? "bottom-24 sm:bottom-28" : "bottom-0"}`}
    >
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <div className="hidden sm:flex flex-shrink-0 w-11 h-11 rounded-xl bg-sky-50 text-sky-600 items-center justify-center text-xl">
          <FaCookieBite />
        </div>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed flex-grow">
          We use a small amount of analytics to understand how KidsPortal is used and keep improving it. We only turn this
          on with your consent &mdash; see our{" "}
          <Link href="/privacy" className="text-sky-600 font-bold hover:underline">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-bold text-slate-600 border-2 border-slate-100 hover:border-slate-200 transition-colors"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-indigo-500 hover:shadow-lg hover:shadow-sky-200/60 transition-all"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
