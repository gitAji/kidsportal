import Link from "next/link";
import Image from "next/image";
import { FaShieldAlt, FaHeart, FaChalkboardTeacher } from "react-icons/fa";
import CountrySelector from "../../ui/CountrySelector";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const LINKS = {
  [msg('Product')]: [
    { href: "/learning", label: msg("Curriculum") },
    { href: "/pricing", label: msg("Pricing") },
    { href: "/about", label: msg("About Us") },
    { href: "/help", label: msg("Help Centre") },
  ],
  [msg('Trust')]: [
    { href: "/safety", label: msg("Child Safety") },
    { href: "/privacy", label: msg("Privacy Policy") },
    { href: "/cookies", label: msg("Cookie Settings") },
    { href: "/terms", label: msg("Terms of Service") },
    { href: "/contact", label: msg("Contact Us") },
  ],
};

const TRUST_BADGES = [
  { icon: "🔒", label: msg("Safe & Secure") },
  { icon: "🚫", label: msg("Zero Ads") },
  { icon: "🏅", label: msg("10K+ Families") },
  { icon: "⭐", label: msg("4.9 / 5 Stars") },
];

export default function Footer() {
  const tr = useT();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-400">

      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 py-12 px-4">
        <div className="container mx-auto text-center">
          <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3">{tr("Ready to get started?")}</p>
          <h2 className="text-white text-3xl sm:text-4xl font-black mb-6">
            {tr("Give your child the gift of")}{' '}<span className="text-yellow-300">{tr("learning")}</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-white text-indigo-600 font-black text-sm px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              {tr("Start Free Today →")}
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 bg-white/15 text-white font-bold text-sm px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/25 transition-all"
            >
              {tr("View Pricing")}
            </Link>
          </div>
        </div>
      </div>

      {/* Trust badges strip */}
      <div className="border-b border-slate-800/60 py-6 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TRUST_BADGES.map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 bg-slate-800/40 rounded-2xl px-4 py-3">
                <span className="text-xl">{icon}</span>
                <span className="text-slate-300 text-sm font-semibold">{tr(label)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1">
                <Image src="/logo-mark.png" alt="" width={36} height={36} className="h-10 w-10 rounded-xl bg-white p-0.5 object-contain" />
              </span>
              <span className="text-white font-black text-xl tracking-tight">WonderPupil</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              {tr("A safe, engaging, and ad-free learning platform built for kids aged 5–16. Trusted by 10,000+ families worldwide to make education fun.")}
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">{tr(heading)}</h4>
              <ul>
                {items.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="inline-block py-2 text-slate-400 text-sm hover:text-white transition-colors">
                      {tr(label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800/60 py-5 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span>© {year}{' '}{tr("WonderPupil. All rights reserved.")}</span>
            <span className="hidden sm:flex items-center gap-1.5">
              {tr("Made with")}{' '}<FaHeart className="text-rose-400 text-[10px]" />{' '}{tr("for curious minds")}
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <CountrySelector />
            <Link href="/teacher-admin/login" className="group flex items-center gap-1.5 py-2 hover:text-slate-300 transition-colors" title={tr("Teacher Portal")}>
              <FaChalkboardTeacher className="text-sm group-hover:scale-110 transition-transform" />{' '}{tr("Teacher Portal")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
