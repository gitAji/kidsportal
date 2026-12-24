"use client";
import { useState, useEffect, useRef } from "react";
import { FaGlobe, FaChevronDown } from "react-icons/fa";
import { useConsent } from "../../utils/consent";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const COUNTRIES = [
  { code: "GLOBAL", name: msg("Global"), currency: "USD", symbol: "$" },
  { code: "US", name: msg("United States"), currency: "USD", symbol: "$" },
  { code: "GB", name: msg("United Kingdom"), currency: "GBP", symbol: "£" },
  { code: "CA", name: msg("Canada"), currency: "CAD", symbol: "C$" },
  { code: "AU", name: msg("Australia"), currency: "AUD", symbol: "A$" },
  { code: "IN", name: msg("India"), currency: "INR", symbol: "₹" },
  { code: "LK", name: msg("Sri Lanka"), currency: "INR", symbol: "₹" },
  { code: "AE", name: msg("UAE"), currency: "AED", symbol: "د.إ" },
  
  // Scandinavia
  { code: "NO", name: msg("Norway"), currency: "NOK", symbol: "kr" },
  { code: "SE", name: msg("Sweden"), currency: "SEK", symbol: "kr" },
  { code: "DK", name: msg("Denmark"), currency: "DKK", symbol: "kr" },
  { code: "FI", name: msg("Finland"), currency: "EUR", symbol: "€" },
  { code: "IS", name: msg("Iceland"), currency: "ISK", symbol: "kr" },
  
  // Europe
  { code: "FR", name: msg("France"), currency: "EUR", symbol: "€" },
  { code: "DE", name: msg("Germany"), currency: "EUR", symbol: "€" },
  { code: "IT", name: msg("Italy"), currency: "EUR", symbol: "€" },
  { code: "ES", name: msg("Spain"), currency: "EUR", symbol: "€" },
  { code: "NL", name: msg("Netherlands"), currency: "EUR", symbol: "€" },
  { code: "BE", name: msg("Belgium"), currency: "EUR", symbol: "€" },
  { code: "AT", name: msg("Austria"), currency: "EUR", symbol: "€" },
  { code: "PT", name: msg("Portugal"), currency: "EUR", symbol: "€" },
  { code: "GR", name: msg("Greece"), currency: "EUR", symbol: "€" },
  { code: "IE", name: msg("Ireland"), currency: "EUR", symbol: "€" },
  { code: "CH", name: msg("Switzerland"), currency: "CHF", symbol: "CHF" },
  { code: "PL", name: msg("Poland"), currency: "PLN", symbol: "zł" },
];

export default function CountrySelector() {
  const tr = useT();
  const [picked, setPicked] = useState(null);
  const [detected, setDetected] = useState(null);
  // The lookup sends the visitor's IP to a third party, so it needs consent.
  const allowed = !!useConsent()?.location;
  const selectedCountry = picked || (allowed && detected) || COUNTRIES[0]; // Global is default
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!allowed) return;
    const detectCountry = async () => {
      try {
        const res = await fetch("https://get.geojs.io/v1/ip/geo.json");
        const data = await res.json();
        const match = COUNTRIES.find(c => c.code === data.country_code);
        if (match) setDetected(match);
      } catch {
        // Ad blockers and strict networks block this lookup; keep the default.
      }
    };
    detectCountry();
  }, [allowed]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (country) => {
    setPicked(country);
    setIsOpen(false);
    // TODO: In the future, this can update a global CurrencyContext 
    // or trigger a currency change in the pricing store.
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-semibold bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700/50"
      >
        <FaGlobe /> 
        {tr(selectedCountry.name)} ({selectedCountry.currency})
        <FaChevronDown className="text-[10px] ml-1 opacity-70" />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0 mb-2 w-48 bg-[#1e293b] border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
          <ul className="max-h-48 overflow-y-auto py-1">
            {COUNTRIES.map((country) => (
              <li key={country.code}>
                <button
                  onClick={() => handleSelect(country)}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-slate-700 transition-colors ${selectedCountry.code === country.code ? 'text-white font-bold bg-slate-700/50' : 'text-slate-400'}`}
                >
                  <span className="inline-block w-6 text-slate-500">{country.symbol}</span>
                  {tr(country.name)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
