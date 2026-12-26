'use client';

import { FaChevronDown } from 'react-icons/fa';
import { GlobeArt } from '@/app/components/ui/icons';
import { LOCALES, setLocale, useLocale, useT } from '@/app/i18n';
import { SHOW_LANGUAGES } from '@/app/i18n/config';

// A short button with the phone's or browser's own list laid over it, so it
// takes little room and works with a keyboard and a screen reader.
// `onDark` is for the coloured strip at the top of the public pages, and
// `compact` for the narrow sidebar.
export default function LanguageSwitch({ className = '', onDark = false, compact = false }) {
    const locale = useLocale();
    const tr = useT();
    if (!SHOW_LANGUAGES) return null;
    const { label, name } = LOCALES.find(({ code }) => code === locale);
    return (
        <div className={`relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-black focus-within:ring-4 focus-within:ring-sky-300 ${onDark ? 'min-h-[30px] border-white/40 text-white hover:bg-white/20' : 'min-h-[38px] border-slate-200 bg-white text-slate-600 hover:text-slate-900'} ${className}`}>
            {!compact && <GlobeArt aria-hidden="true" />}
            <span aria-hidden="true" className={compact ? '' : 'sm:hidden'}>{label}</span>
            {!compact && <span aria-hidden="true" className="hidden sm:inline">{name}</span>}
            <FaChevronDown aria-hidden="true" className="text-[9px] opacity-70" />
            <select
                aria-label={tr('Language')}
                value={locale}
                onChange={(e) => setLocale(e.target.value)}
                className="absolute inset-0 h-full w-full cursor-pointer appearance-none text-base text-slate-900 opacity-0"
            >
                {LOCALES.map((option) => <option key={option.code} value={option.code} lang={option.code}>{option.name}</option>)}
            </select>
        </div>
    );
}
