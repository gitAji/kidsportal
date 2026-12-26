"use client";
import { useEffect, useRef, useState } from "react";
import { WpShieldAlt } from '@/app/components/ui/glyphs';
import { useT } from "@/app/i18n";

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let loading; // one copy of Cloudflare's script for the whole visit
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  loading ||= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => { script.remove(); loading = undefined; reject(new Error("blocked")); };
    document.head.appendChild(script);
  });
  return loading;
}

/**
 * Cloudflare's robot check, shown on the page with a secure mark under it.
 * Nothing shows while the check is off (no keys on the server). `onCleared`
 * hears true once the visitor may carry on.
 */
export default function SecurityCheck({ onCleared, className = "" }) {
  const tr = useT();
  const box = useRef(null);
  const [siteKey, setSiteKey] = useState(null);
  const [state, setState] = useState("checking"); // then "passed" or "failed"

  useEffect(() => {
    let gone = false;
    fetch("/api/human-check")
      .then((res) => res.json())
      .catch(() => ({})) // the check in front of the site still stands
      .then((data) => {
        if (gone) return;
        if (data.siteKey) setSiteKey(data.siteKey);
        else onCleared?.(true);
      });
    return () => { gone = true; };
  }, [onCleared]);

  useEffect(() => {
    if (!siteKey) return;
    let gone = false;
    let widget;
    const failed = () => !gone && setState("failed");
    const verify = async (token) => {
      try {
        const res = await fetch("/api/human-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
        if (!res.ok) return failed();
        if (gone) return;
        setState("passed");
        onCleared?.(true);
      } catch {
        failed();
      }
    };
    loadTurnstile()
      .then(() => {
        if (!gone) widget = window.turnstile.render(box.current, { sitekey: siteKey, size: "flexible", theme: "light", callback: verify, "error-callback": failed });
      })
      .catch(failed);
    return () => {
      gone = true;
      if (widget !== undefined) window.turnstile.remove(widget);
    };
  }, [siteKey, onCleared]);

  if (!siteKey) return null;

  return (
    <div className={`mx-auto w-full max-w-sm text-center ${className}`}>
      <div ref={box} className="flex min-h-[65px] justify-center" />
      <p role="status" className={`mt-2 flex items-center justify-center gap-2 text-xs font-bold ${state === "failed" ? "text-rose-700" : state === "passed" ? "text-emerald-700" : "text-slate-500"}`}>
        <WpShieldAlt aria-hidden="true" className="shrink-0 text-sm" />
        {state === "passed" ? tr("Secure. Protected by Cloudflare.")
          : state === "failed" ? tr("The security check did not finish. Turn off any blocker for this site, then reload the page.")
            : tr("Checking you are human...")}
      </p>
    </div>
  );
}
