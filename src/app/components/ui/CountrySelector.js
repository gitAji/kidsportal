"use client";
import { GlobeArt } from '@/app/components/ui/icons';
import { useT } from "@/app/i18n";
import { COUNTRIES } from "@/lib/countries";
import { setCountry, useRegion } from "../../utils/region";

export default function CountrySelector() {
  const tr = useT();
  const { country, currency } = useRegion();

  return (
    <label className="flex items-center gap-2 rounded-lg border border-slate-700/50 bg-slate-800/50 pl-3 text-xs font-semibold text-slate-300">
      <GlobeArt aria-hidden="true" />
      <span className="sr-only">Country and currency</span>
      <select value={country} onChange={(e) => setCountry(e.target.value)} className="min-h-11 cursor-pointer rounded-lg bg-transparent py-2 pr-2 text-slate-300 hover:text-white">
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code} className="bg-slate-800 text-white">
            {tr(c.name)} ({c.code === country ? currency : c.currency})
          </option>
        ))}
      </select>
    </label>
  );
}
