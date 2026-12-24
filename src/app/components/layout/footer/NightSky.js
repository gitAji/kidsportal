"use client";
import { useState } from "react";

// [left %, top %, size px, delay s]
const STARS = [
  [3, 22, 3, 0], [9, 68, 2, 1.2], [15, 38, 2, 2.1], [21, 80, 3, 0.4], [27, 16, 2, 1.7], [34, 56, 2, 2.6],
  [41, 26, 3, 0.9], [48, 76, 2, 1.5], [55, 14, 2, 0.2], [61, 62, 3, 2.3], [68, 32, 2, 1.1], [74, 78, 2, 0.7],
  [80, 20, 3, 1.9], [86, 58, 2, 0.3], [92, 36, 2, 2.4], [97, 74, 3, 1.4],
];

// English and Tamil letters, a number and a sum sign: what children learn here.
const SYMBOLS = [
  { text: "A", left: "11%", top: "14%", colour: "text-sky-300", delay: 0 },
  { text: "அ", left: "31%", top: "24%", colour: "text-amber-300", delay: 1.3 },
  { text: "1", left: "69%", top: "10%", colour: "text-emerald-300", delay: 0.6 },
  { text: "+", left: "88%", top: "26%", colour: "text-rose-300", delay: 2 },
];

function Rocket() {
  return (
    <svg viewBox="0 0 48 28" width="48" height="28" aria-hidden="true">
      <path d="M2 3 46 14 2 25l9-11z" fill="#fff" />
      <path d="M11 14h35L2 25z" fill="#cbd5e1" />
    </svg>
  );
}

/** A small night sky along the top of the footer. Tapping the rocket loops it. */
export default function NightSky() {
  const [looping, setLooping] = useState(false);

  return (
    <div className="relative h-32 overflow-clip">
      <div aria-hidden="true">
        {STARS.map(([left, top, size, delay]) => (
          <span key={left} className="sky-star absolute rounded-full bg-white" style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }} />
        ))}
        {SYMBOLS.map((s) => (
          <span key={s.text} className={`sky-float absolute select-none text-2xl font-black ${s.colour}`} style={{ left: s.left, top: s.top, animationDelay: `${s.delay}s` }}>{s.text}</span>
        ))}
      </div>

      <div className="sky-flight pointer-events-none absolute inset-x-0 top-[4.5rem] motion-reduce:invisible">
        <button type="button" onClick={() => setLooping(true)} aria-label="Make the paper rocket loop" className="pointer-events-auto flex h-12 w-14 items-center justify-center rounded-xl">
          <span className={looping ? "sky-loop block" : "block"} onAnimationEnd={() => setLooping(false)}>
            <Rocket />
          </span>
        </button>
      </div>
      {/* For visitors who turn animations off: the rocket rests in place. */}
      <span className="absolute left-1/2 top-[4.5rem] hidden motion-reduce:block"><Rocket /></span>
    </div>
  );
}
