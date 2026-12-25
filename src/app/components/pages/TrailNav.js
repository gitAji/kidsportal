"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { msg } from '@/app/i18n/msg';
import { useT } from '@/app/i18n';

const PAGES = [
  ["/learning", msg("Curriculum")],
  ["/maths-practice", msg("Free Maths")],
  ["/pricing", msg("Pricing")],
  ["/gift", msg("Gift Cards")],
  ["/about", msg("About Us")],
  ["/help", msg("Help Centre")],
  ["/safety", msg("Child Safety")],
  ["/privacy", msg("Privacy")],
  ["/cookies", msg("Cookies")],
  ["/terms", msg("Terms")],
  ["/contact", msg("Contact")],
];

// The footer pages as stops on one line, so a parent can hop between them.
export default function TrailNav({ current }) {
  const tr = useT();
  const list = useRef(null);

  // On a narrow screen the line scrolls sideways; bring this page into view.
  useEffect(() => {
    const box = list.current;
    const here = box?.querySelector('[aria-current="page"]')?.parentElement; // the <li>, placed within the list
    if (here) box.scrollLeft = here.offsetLeft - (box.clientWidth - here.offsetWidth) / 2;
  }, [current]);

  return (
    <nav aria-label={tr("About WonderPupil")} className="relative z-10 border-b-2 border-wp-ink/10 bg-white">
      <ul ref={list} className="relative mx-auto flex max-w-6xl overflow-x-auto px-3 [scrollbar-width:none] sm:px-6 lg:justify-between">
        {PAGES.map(([href, name], i) => {
          const active = href === current;
          return (
            <li key={href} className="relative shrink-0 lg:flex-1">
              <span aria-hidden="true" className={`absolute top-[17px] h-0.5 bg-wp-ink/10 ${i === 0 ? "left-1/2" : "left-0"} ${i === PAGES.length - 1 ? "right-1/2" : "right-0"}`} />
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex min-h-[64px] flex-col items-center gap-2 px-4 lg:px-1 pt-3 pb-2 text-sm font-extrabold whitespace-nowrap ${active ? "text-wp-blue" : "text-slate-600 hover:text-wp-ink"}`}
              >
                <span aria-hidden="true" className={`h-3 w-3 rounded-full border-2 transition ${active ? "scale-125 border-wp-blue bg-wp-blue ring-4 ring-wp-blue/20" : "border-wp-ink/30 bg-white group-hover:border-wp-blue"}`} />
                {tr(name)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
