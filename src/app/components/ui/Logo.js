import Image from "next/image";

const HEART = "M12 21s-7.5-4.6-9.6-9.3C.8 8 3 4 6.8 4c2.2 0 3.9 1.2 5.2 3 1.3-1.8 3-3 5.2-3C21 4 23.2 8 21.6 11.7 19.5 16.4 12 21 12 21z";

function Heart({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={HEART} />
    </svg>
  );
}

// The WonderPupil logo: the pupil beside a two-tone wordmark, with a heart for
// the dot on the "i" that reacts on hover (see .kp-logo in globals.css).
// Everything scales with the font size given in `className`.
export default function Logo({ className = "text-2xl", onDark = false, priority = false }) {
  return (
    <span role="img" aria-label="WonderPupil" className={`kp-logo inline-flex items-center gap-[0.3em] whitespace-nowrap font-extrabold leading-none tracking-tight ${className}`}>
      <Image
        src="/logo-mark.png"
        alt=""
        width={96}
        height={96}
        priority={priority}
        className={`h-[1.7em] w-[1.7em] shrink-0 object-contain ${onDark ? "rounded-[0.4em] bg-white p-[0.1em]" : ""}`}
      />
      {/* A dotless ı, so the heart can be its dot */}
      <span aria-hidden="true" className={onDark ? "text-white" : "text-[#14245c]"}>
        Wonder
        <span className={onDark ? "text-sky-300" : "text-[#2563eb]"}>
          Pup
          <span className="relative inline-block">
            ı
            <span className="kp-logo-heart">
              <Heart className="kp-logo-beat" />
              <Heart className="kp-logo-float" />
              <Heart className="kp-logo-float" />
            </span>
          </span>
          l
        </span>
      </span>
    </span>
  );
}
