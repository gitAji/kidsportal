'use client';

import { LOCALES, setLocale, useLocale } from '@/app/i18n';

// `onDark` is for the coloured strip at the top of the public pages.
export default function LanguageSwitch({ className = '', onDark = false }) {
    const locale = useLocale();
    return (
        <div role="group" aria-label={locale === 'nb' ? 'Språk' : 'Language'} className={`inline-flex shrink-0 rounded-xl border p-0.5 ${onDark ? 'border-white/40' : 'border-slate-200 bg-white'} ${className}`}>
            {LOCALES.map(({ code, label, name }) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-label={name}
                    aria-pressed={locale === code}
                    onClick={() => setLocale(code)}
                    className={`min-w-[34px] rounded-lg px-2 text-xs font-black transition ${onDark ? 'min-h-[26px]' : 'min-h-[34px]'} ${locale === code ? (onDark ? 'bg-white text-indigo-700' : 'bg-slate-800 text-white') : (onDark ? 'text-white hover:bg-white/20' : 'text-slate-500 hover:text-slate-900')}`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
