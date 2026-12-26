"use client";
import Link from "next/link";
import { msg } from '@/app/i18n/msg';
import { useT } from '@/app/i18n';

// Related pages are kept together, so each page only lists its own few
// neighbours. The footer still links to every page.
const GROUPS = [
  [
    ["/learning", msg("Curriculum")],
    ["/maths-practice", msg("Free Maths")],
    ["/pricing", msg("Pricing")],
    ["/gift", msg("Gift Cards")],
  ],
  [
    ["/about", msg("About Us")],
    ["/help", msg("Help Centre")],
    ["/contact", msg("Contact")],
  ],
  [
    ["/safety", msg("Child Safety")],
    ["/privacy", msg("Privacy")],
    ["/cookies", msg("Cookies")],
    ["/terms", msg("Terms")],
  ],
];

// The pages of one group as stops on one line, so a parent can hop between them.
export default function TrailNav({ current }) {
  const tr = useT();
  const pages = GROUPS.find((group) => group.some(([href]) => href === current));
  if (!pages) return null;

  return (
    <nav aria-label={tr("About WonderPupil")} className="relative z-10 border-b-2 border-wp-ink/10 bg-white">
      <ul className="mx-auto flex max-w-3xl px-2 sm:px-6">
        {pages.map(([href, name], i) => {
          const active = href === current;
          return (
            <li key={href} className="relative min-w-0 flex-1">
              <span aria-hidden="true" className={`absolute top-[17px] h-0.5 bg-wp-ink/10 ${i === 0 ? "left-1/2" : "left-0"} ${i === pages.length - 1 ? "right-1/2" : "right-0"}`} />
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex h-full min-h-[64px] flex-col items-center gap-2 px-1 pt-3 pb-2 text-center text-sm font-extrabold ${active ? "text-wp-blue" : "text-slate-600 hover:text-wp-ink"}`}
              >
                <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full border-2 transition ${active ? "scale-125 border-wp-blue bg-wp-blue ring-4 ring-wp-blue/20" : "border-wp-ink/30 bg-white group-hover:border-wp-blue"}`} />
                {tr(name)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
