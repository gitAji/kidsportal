"use client";
import { useState } from "react";
import { FaChevronDown, FaLock } from "react-icons/fa";
import { CATEGORIES, saveConsent } from "../../utils/consent";
import { useT, dateLocale } from '@/app/i18n';

const BUTTON = "min-h-11 flex-1 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors";

// The category switches and save buttons, shared by the side panel and /cookies.
// Give it key={consent?.date} so the switches follow a choice made elsewhere.
export default function CookiePreferences({ consent, onSaved, stickyActions = false }) {
  const tr = useT();
  const [draft, setDraft] = useState({ analytics: !!consent?.analytics, location: !!consent?.location });

  const save = (choice) => {
    saveConsent(choice);
    onSaved?.();
  };

  return (
    <div className="space-y-3">
      {CATEGORIES.map(({ id, title, summary, required, items }) => (
        <section key={id} className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-black text-slate-900">{tr(title)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{tr(summary)}</p>
            </div>
            {required ? (
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                <FaLock className="text-[10px]" />{' '}{tr("Always on")}
              </span>
            ) : (
              <button
                type="button"
                role="switch"
                aria-checked={draft[id]}
                aria-label={tr(title)}
                onClick={() => setDraft(d => ({ ...d, [id]: !d[id] }))}
                className="flex h-11 w-14 shrink-0 items-center justify-center rounded-full"
              >
                <span className={`relative h-7 w-12 rounded-full transition-colors ${draft[id] ? "bg-wp-blue" : "bg-slate-300"}`}>
                  <span className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${draft[id] ? "translate-x-5" : ""}`} />
                </span>
              </button>
            )}
          </div>
          <details className="group mt-2">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 py-2 text-xs font-bold text-wp-blue">
              {tr("What is stored")}{' '}<FaChevronDown className="text-[10px] transition-transform group-open:rotate-180" />
            </summary>
            <ul className="space-y-2 border-t border-slate-100 pt-3">
              {items.map(item => (
                <li key={item.name} className="text-xs leading-relaxed text-slate-600">
                  <span className="font-bold text-slate-800">{tr(item.name)}.</span> {tr(item.what)}
                  <span className="block text-slate-500">{tr("Kept:")}{' '}{tr(item.kept)}</span>
                </li>
              ))}
            </ul>
          </details>
        </section>
      ))}

      <p className="text-xs text-slate-500">
        {consent?.date
          ? tr("Your choice was saved on {date}.", { date: new Date(consent.date).toLocaleDateString(dateLocale(), { day: "numeric", month: "long", year: "numeric" }) })
          : tr("You have not chosen yet, so optional items are off.")}
      </p>

      <div className={`flex flex-wrap gap-2 ${stickyActions ? "sticky bottom-0 -mx-4 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:-mx-5 sm:px-5" : ""}`}>
        <button type="button" onClick={() => { setDraft({ analytics: false, location: false }); save({ analytics: false, location: false }); }} className={`${BUTTON} border-2 border-slate-200 bg-white text-slate-800 hover:border-slate-300`}>
          {tr("Reject optional")}
        </button>
        <button type="button" onClick={() => { setDraft({ analytics: true, location: true }); save({ analytics: true, location: true }); }} className={`${BUTTON} border-2 border-slate-200 bg-white text-slate-800 hover:border-slate-300`}>
          {tr("Accept all")}
        </button>
        <button type="button" onClick={() => save(draft)} className={`${BUTTON} basis-full bg-wp-blue text-white hover:bg-wp-ink`}>
          {tr("Save my choices")}
        </button>
      </div>
    </div>
  );
}
