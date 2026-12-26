// The "connect the dots" design shared by every page linked from the footer:
// a dotted-paper hero with a constellation, a trail linking the pages, chunky
// sticker cards and a navy closing panel. Colours come from the logo.
import { BookIcon } from "@/app/components/ui/Drawings";
import TrailNav from "./TrailNav";
import T from "@/app/i18n/T";

export const TONES = {
  blue: { chip: "bg-wp-blue/10 text-wp-blue", solid: "bg-wp-blue", ring: "ring-wp-blue/20" },
  red: { chip: "bg-wp-red/10 text-wp-red", solid: "bg-wp-red", ring: "ring-wp-red/20" },
  yellow: { chip: "bg-wp-sun/20 text-wp-amber [--accent:#4080f0]", solid: "bg-wp-amber", ring: "ring-wp-sun/30" },
  green: { chip: "bg-wp-green/10 text-wp-green", solid: "bg-wp-green", ring: "ring-wp-green/20" },
};
const ORDER = ["blue", "red", "yellow", "green"];
export const toneAt = (i) => ORDER[i % ORDER.length];

const BUTTON = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-center font-extrabold transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-wp-sun";
export const BUTTONS = {
  primary: `${BUTTON} bg-wp-blue text-white shadow-[0_5px_0_#103070] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_2px_0_#103070]`,
  secondary: `${BUTTON} border-2 border-wp-ink/15 bg-white text-wp-ink hover:border-wp-blue`,
  sun: `${BUTTON} bg-wp-sun text-wp-ink shadow-[0_5px_0_rgba(0,0,0,0.3)] hover:-translate-y-0.5`,
  ghost: `${BUTTON} border-2 border-white/30 text-white hover:bg-white/10`,
};

export const CARD = "rounded-[28px] border-2 border-wp-ink/10 bg-white shadow-[0_6px_0_rgba(16,48,112,0.08)]";

// Where the dots sit, on a 320 x 260 board.
const NODES = [
  [40, 70, "#4080f0", 11], [112, 26, "#e84030", 9], [230, 34, "#4080f0", 12], [290, 112, "#8b3fa0", 9],
  [262, 214, "#30a050", 11], [160, 240, "#f8b008", 9], [56, 196, "#e84030", 10], [24, 134, "#f8b008", 7],
];
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]];
const SPOKES = [0, 2, 3, 4, 6];

export function Constellation({ icon: Icon = BookIcon, className = "", faint = false }) {
  return (
    <div aria-hidden="true" className={`aspect-[16/13] ${faint ? "" : "relative"} ${className}`}>
      <svg viewBox="0 0 320 260" className={`h-full w-full ${faint ? "opacity-30" : ""}`} fill="none">
        {EDGES.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke={NODES[a][2]} strokeWidth="3" strokeLinecap="round" />
        ))}
        {SPOKES.map((i) => (
          <line key={i} x1="160" y1="130" x2={NODES[i][0]} y2={NODES[i][1]} stroke={NODES[i][2]} strokeWidth="3" strokeLinecap="round" />
        ))}
        {NODES.map(([x, y, fill, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={fill} className={i % 3 === 0 ? "motion-safe:animate-pulse" : ""} />
        ))}
        {!faint && <circle cx="160" cy="130" r="54" fill="#103070" stroke="#4080f0" strokeWidth="8" />}
      </svg>
      {!faint && <Icon className="absolute left-1/2 top-1/2 h-[28%] w-[23%] -translate-x-1/2 -translate-y-1/2 text-white" />}
    </div>
  );
}

// Four dots joined by a line: marks the start of every heading block.
function Dots({ className = "" }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-center ${className}`}>
      {ORDER.map((tone, i) => (
        <span key={tone} className="flex items-center">
          {i > 0 && <span className="h-0.5 w-2.5 bg-wp-ink/20" />}
          <span className={`h-2 w-2 rounded-full ${TONES[tone].solid}`} />
        </span>
      ))}
    </span>
  );
}

export function Highlight({ children }) {
  return <span className="bg-[linear-gradient(transparent_64%,#ffe08a_64%,#ffe08a_92%,transparent_92%)] box-decoration-clone px-1">{children}</span>;
}

export function PageShell({ current, label, icon, title, intro, heroExtra, children }) {
  return (
    <div className="bg-[#fdfcf8] text-wp-ink">
      <section
        className="relative z-20 bg-[#eef4ff]"
        style={{ backgroundImage: "radial-gradient(rgba(16,48,112,0.13) 1.5px, transparent 1.5px)", backgroundSize: "24px 24px" }}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 md:py-16">
          <div className="min-w-0 flex-1">
            <p className="mb-4 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.14em] text-wp-blue">
              <Dots /> <T>{label}</T>
            </p>
            <h1 className="font-learn text-[2.6rem] font-extrabold leading-[1.12] text-wp-ink sm:text-6xl"><T>{title}</T></h1>
            {intro && <p className="mt-5 max-w-2xl text-lg font-semibold leading-relaxed text-slate-600"><T>{intro}</T></p>}
            {heroExtra && <div className="mt-7">{heroExtra}</div>}
          </div>
          <Constellation icon={icon} className="hidden w-80 shrink-0 lg:block" />
        </div>
      </section>
      <TrailNav current={current} />
      {children}
    </div>
  );
}

export function Section({ title, intro, tint = false, narrow = false, id, children }) {
  return (
    <section id={id} className={`scroll-mt-28 px-5 py-14 sm:px-8 md:py-20 ${tint ? "bg-[#f1f5ff]" : ""}`}>
      <div className={`mx-auto ${narrow ? "max-w-4xl" : "max-w-6xl"}`}>
        {title && (
          <div className="mb-10 max-w-2xl">
            <Dots className="mb-3" />
            <h2 className="font-learn text-3xl font-extrabold leading-tight text-wp-ink sm:text-4xl"><T>{title}</T></h2>
            {intro && <p className="mt-3 text-lg font-semibold leading-relaxed text-slate-600"><T>{intro}</T></p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function IconNode({ icon: Icon, tone = "blue", className = "" }) {
  return (
    <span aria-hidden="true" className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[2.25rem] ring-8 ${TONES[tone].chip} ${TONES[tone].ring} ${className}`}>
      <Icon />
    </span>
  );
}

// `art` is a picture with its own colours, so it goes without the tinted circle.
export function Card({ icon, art: Art, tone = "blue", title, children, className = "" }) {
  return (
    <div className={`${CARD} flex h-full flex-col p-7 ${className}`}>
      {Art && <Art className="mb-4 text-6xl" />}
      {icon && <IconNode icon={icon} tone={tone} className="mb-6" />}
      {title && <h3 className="font-learn text-2xl font-extrabold leading-snug text-wp-ink"><T>{title}</T></h3>}
      <div className="mt-2 font-semibold leading-relaxed text-slate-600"><T>{children}</T></div>
    </div>
  );
}

// A numbered path: dots joined by a line, down the page on phones and across
// it on wide screens.
export function Path({ items }) {
  return (
    <ol className="grid gap-8 lg:auto-cols-fr lg:grid-flow-col lg:gap-5">
      {items.map((item, i) => {
        const tone = toneAt(i);
        return (
          <li key={item.title} className="relative flex gap-5 lg:flex-col">
            {i < items.length - 1 && (
              <span aria-hidden="true" className="absolute left-6 top-12 h-[calc(100%-1rem)] w-1 rounded bg-wp-ink/10 lg:left-12 lg:top-[22px] lg:h-1 lg:w-[calc(100%-1.75rem)]" />
            )}
            <span aria-hidden="true" className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-learn text-xl font-extrabold text-white [--accent:#fff] ${TONES[tone].solid}`}>
              {item.icon ? <item.icon className="h-8 w-8" strokeWidth="4" /> : i + 1}
            </span>
            <div className="min-w-0 flex-1">
              {item.tag && <p className={`mb-2 inline-block rounded-full px-3 py-1 text-xs font-extrabold ${TONES[tone].chip}`}><T>{item.tag}</T></p>}
              <h3 className="font-learn text-xl font-extrabold text-wp-ink"><T>{item.title}</T></h3>
              {item.meta && <p className="text-sm font-bold text-slate-500"><T>{item.meta}</T></p>}
              <p className="mt-1 font-semibold leading-relaxed text-slate-600"><T>{item.text}</T></p>
              {item.quote && <p className="mt-3 rounded-2xl bg-wp-ink/5 px-4 py-3 text-sm font-bold italic text-wp-ink"><T>{item.quote}</T></p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// The navy panel that closes every page.
export function ClosingPanel({ title, text, children }) {
  return (
    <section className="px-5 py-14 sm:px-8 md:py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-wp-ink px-6 py-12 text-center text-white sm:px-12">
        <Constellation faint className="absolute -left-16 -top-10 w-72" />
        <Constellation faint className="absolute -bottom-12 -right-16 w-72 rotate-180" />
        <div className="relative">
          <h2 className="font-learn text-3xl font-extrabold text-white sm:text-4xl"><T>{title}</T></h2>
          {text && <p className="mx-auto mt-3 max-w-xl text-lg font-semibold text-blue-100"><T>{text}</T></p>}
          <div className="mt-7 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">{children}</div>
        </div>
      </div>
    </section>
  );
}

// One numbered part of a long document.
export function LegalSection({ id, index, title, icon, children }) {
  return (
    <section id={id} className={`${CARD} scroll-mt-32 p-6 sm:p-10`}>
      <div className="mb-6 flex items-center gap-5">
        <IconNode icon={icon} tone={toneAt(index)} />
        <h2 className="font-learn text-2xl font-extrabold leading-snug text-wp-ink"><T>{title}</T></h2>
      </div>
      {children}
    </section>
  );
}
