"use client";
import { useEffect, useState } from "react";
import { TONES, toneAt, CARD } from "./PageKit";
import { useT } from '@/app/i18n';

// A long document as a dotted trail: the contents stay beside the text on wide
// screens and light up as the reader reaches each part.
export default function LegalLayout({ contents, children }) {
  const tr = useT();
  const [active, setActive] = useState(contents[0].id);

  useEffect(() => {
    const onScroll = () => {
      // The last heading that has passed the upper third of the screen.
      const passed = contents.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight / 3);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? contents[contents.length - 1].id : (passed[passed.length - 1] || contents[0]).id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [contents]);

  const links = (
    <ol className="relative">
      <span aria-hidden="true" className="absolute bottom-4 left-[7px] top-4 w-0.5 bg-wp-ink/10" />
      {contents.map(({ id, title }, i) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`relative flex min-h-[36px] items-center gap-3 py-1 text-sm font-bold ${active === id ? "text-wp-blue" : "text-slate-600 hover:text-wp-ink"}`}>
            <span aria-hidden="true" className={`h-4 w-4 shrink-0 rounded-full border-[3px] border-white ${active === id ? `${TONES[toneAt(i)].solid} scale-125` : "bg-slate-300"}`} />
            {tr(title)}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
      <details className={`${CARD} mb-8 p-5 lg:hidden`}>
        <summary className="cursor-pointer font-learn text-lg font-extrabold">{tr("On this page")}</summary>
        <div className="mt-3">{links}</div>
      </details>
      <nav aria-label={tr("On this page")} className="hidden lg:block">
        <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto pr-2">{links}</div>
      </nav>
      <div className="space-y-6">{children}</div>
    </div>
  );
}
