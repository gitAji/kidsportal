"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaCookieBite, FaTimes } from "react-icons/fa";
import { setAnalyticsAllowed } from "@/firebase/config";
import { OPEN_SETTINGS, isChildArea, removeAnalyticsCookies, saveConsent, useConsent } from "../../utils/consent";
import CookiePreferences from "./CookiePreferences";
import { useT } from '@/app/i18n';

const CHOICE = "min-h-11 flex-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-indigo-700";

function SettingsPanel({ consent, onClose }) {
  const tr = useT();
  const panelRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector("button")?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the panel while it is open.
      const items = [...panelRef.current.querySelectorAll("button, a[href], summary")].filter(el => el.offsetParent);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[1100] print:hidden">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/50"
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-settings-title"
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", damping: 30, stiffness: 300 }}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-slate-50 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3">
          <h2 id="cookie-settings-title" className="flex items-center gap-2.5 text-lg font-black text-slate-900">
            <FaCookieBite className="text-indigo-600" />{' '}{tr("Cookie settings")}
          </h2>
          <button type="button" onClick={onClose} aria-label={tr("Close cookie settings")} className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200">
            <FaTimes />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 pt-4 sm:px-5">
          <Link href="/cookies" onClick={onClose} className="mb-2 inline-block py-2 text-sm font-bold text-indigo-600 hover:underline">
            {tr("Read the cookie policy")}
          </Link>
          <CookiePreferences key={consent?.date || "new"} consent={consent} onSaved={onClose} stickyActions />
        </div>
      </motion.div>
    </div>
  );
}

// Applies the visitor's choice and provides the first-visit banner, the side
// tab and the settings panel. Mounted once, in the root layout.
export default function CookieManager() {
  const tr = useT();
  const consent = useConsent();
  const pathname = usePathname();
  const childArea = isChildArea(pathname);
  const [panelOpen, setPanelOpen] = useState(false);
  const bannerRef = useRef(null);
  const closePanel = useCallback(() => setPanelOpen(false), []);

  // Analytics only ever starts from here, and only with a stored "yes".
  useEffect(() => {
    if (consent === undefined) return;
    setAnalyticsAllowed(!!consent?.analytics && !childArea);
    if (!consent?.analytics) removeAnalyticsCookies();
  }, [consent, childArea]);

  // Date a choice carried over from the old banner, so it expires like any other.
  useEffect(() => {
    if (consent && !consent.date) saveConsent(consent);
  }, [consent]);

  useEffect(() => {
    const open = () => setPanelOpen(true);
    window.addEventListener(OPEN_SETTINGS, open);
    return () => window.removeEventListener(OPEN_SETTINGS, open);
  }, []);

  // The cookie page has the same switches inline, so no banner over it.
  const showBanner = consent === null && !childArea && pathname !== "/cookies" && !panelOpen;
  const showTab = consent !== undefined && !childArea && !showBanner;

  // Reserve room under the page so the banner never hides real content.
  useEffect(() => {
    const el = bannerRef.current;
    if (!showBanner || !el) return;
    const reserve = () => { document.body.style.paddingBottom = `${el.offsetHeight}px`; };
    reserve();
    const observer = new ResizeObserver(reserve);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [showBanner]);

  return (
    <>
      {showBanner && (
        <section ref={bannerRef} aria-label={tr("Cookie consent")} className="fixed bottom-0 left-0 z-[200] w-full p-3 sm:max-w-md sm:p-5 print:hidden">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-5">
            <h2 className="flex items-center gap-2.5 text-base font-black text-slate-900">
              <FaCookieBite className="text-indigo-600" />{' '}{tr("Your privacy, your choice")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {tr("We save what is needed to sign you in and keep learning progress. Analytics and country detection stay off unless you allow them.")}{" "}
              <Link href="/cookies" className="font-bold text-indigo-600 underline">{tr("Cookie policy")}</Link>
            </p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => saveConsent({ analytics: false, location: false })} className={CHOICE}>{tr("Reject all")}</button>
              <button type="button" onClick={() => saveConsent({ analytics: true, location: true })} className={CHOICE}>{tr("Accept all")}</button>
            </div>
            <button type="button" onClick={() => setPanelOpen(true)} className="mt-1 min-h-11 w-full text-sm font-bold text-slate-700 underline">
              {tr("Choose what to allow")}
            </button>
          </div>
        </section>
      )}

      {showTab && (
        <button
          type="button"
          onClick={() => setPanelOpen(true)}
          aria-label={tr("Cookie settings")}
          title={tr("Cookie settings")}
          className="fixed bottom-24 right-0 z-[70] flex h-12 w-11 items-center justify-center rounded-l-2xl border border-r-0 border-slate-200 bg-white text-xl text-indigo-600 shadow-lg transition-all hover:w-14 hover:bg-indigo-50 print:hidden"
        >
          <FaCookieBite />
        </button>
      )}

      <AnimatePresence>
        {panelOpen && <SettingsPanel consent={consent} onClose={closePanel} />}
      </AnimatePresence>
    </>
  );
}
