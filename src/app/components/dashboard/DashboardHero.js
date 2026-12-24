import React from 'react';
import Image from 'next/image';

// Both mascots are drawn on white, so each sits in a white medallion.
const Mascot = ({ src, className }) => (
  <span className={`absolute flex items-center justify-center overflow-hidden rounded-full bg-white ring-4 ring-white/15 shadow-2xl ${className}`}>
    <Image src={src} alt="" width={200} height={200} className="h-[92%] w-[92%] object-contain" />
  </span>
);

const DashboardHero = ({ eyebrow, title, text, children }) => (
  <section
    className="relative overflow-hidden rounded-[32px] bg-wp-ink px-6 py-8 text-white shadow-[0_24px_48px_-24px_rgba(16,48,112,0.6)] sm:px-10 sm:py-10"
    style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.10) 1.5px, transparent 1.5px)', backgroundSize: '22px 22px' }}
  >
    <span aria-hidden className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-wp-blue/50 blur-3xl" />
    <span aria-hidden className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-wp-sun/20 blur-3xl" />

    <div className="relative flex items-center gap-8">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-wp-sun">{eyebrow}</p>
        <h1 className="mt-2 break-words font-learn text-3xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h1>
        {text && <p className="mt-3 max-w-xl text-base font-semibold leading-relaxed text-white/80">{text}</p>}
        {children}
      </div>
      <div aria-hidden className="relative hidden h-40 w-64 flex-shrink-0 md:block">
        <Mascot src="/images/professor-owl.png" className="left-0 top-0 h-36 w-36" />
        <Mascot src="/images/smart-panda.png" className="bottom-0 right-0 h-32 w-32" />
      </div>
    </div>
  </section>
);

export default DashboardHero;
