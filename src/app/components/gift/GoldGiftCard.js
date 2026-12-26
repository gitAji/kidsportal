import Image from "next/image";
import { formatGiftDate, GIFT_VALID_YEARS } from "@/lib/giftCards";

// The gift card itself, in the shape of a bank card. Sizes follow the card's own
// width (cqw), so it looks the same on a phone, a wide screen and on paper.
const GOLD = "#e9c765";
const PALE = "#f8e9b5";
const FOIL = "linear-gradient(120deg, #8c6a1f 0%, #f7e7a4 22%, #c9a13b 45%, #fbf0bd 66%, #b08a2c 84%, #e9c765 100%)";

// `expiresAt` is null on cards sold before there was an end date, and left out
// while the date is still being worked out.
const validity = (expiresAt, validYears) => {
  if (expiresAt) return formatGiftDate(expiresAt);
  return expiresAt === null ? "no end date" : `${validYears} ${validYears === 1 ? "year" : "years"} from today`;
};

export default function GoldGiftCard({ label, code, expiresAt, recipientName, buyerName, validYears = GIFT_VALID_YEARS }) {
  return (
    <div className="mx-auto w-full max-w-[520px]" style={{ containerType: "inline-size" }}>
      {/* The foil edge */}
      <div style={{ background: FOIL, borderRadius: "5cqw", padding: "0.8cqw" }} className="shadow-2xl">
        <div
          data-testid="gold-card"
          className="relative flex aspect-[1.586] flex-col overflow-hidden"
          style={{ borderRadius: "4.3cqw", padding: "5.5cqw 6.5cqw", background: "radial-gradient(120% 90% at 85% 0%, #3d2f10 0%, #1d170b 48%, #0f0c06 100%)", color: PALE }}
        >
          {/* A band of light across the card, and two thin rings */}
          <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(115deg, transparent 38%, rgba(247,231,164,0.10) 50%, transparent 62%)" }} />
          <span aria-hidden="true" className="absolute rounded-full" style={{ width: "58cqw", height: "58cqw", right: "-22cqw", bottom: "-30cqw", border: "0.25cqw solid rgba(233,199,101,0.35)" }} />
          <span aria-hidden="true" className="absolute rounded-full" style={{ width: "44cqw", height: "44cqw", right: "-15cqw", bottom: "-23cqw", border: "0.25cqw solid rgba(233,199,101,0.2)" }} />

          <div className="relative flex items-center justify-between" style={{ gap: "2cqw" }}>
            <div className="flex items-center" style={{ gap: "2.2cqw" }}>
              <span style={{ background: FOIL, borderRadius: "2.6cqw", padding: "0.5cqw" }}>
                <Image src="/logo-mark.png" alt="" width={64} height={64} className="block bg-white" style={{ width: "9.5cqw", height: "9.5cqw", borderRadius: "2.1cqw", padding: "0.6cqw" }} />
              </span>
              <span className="font-learn font-extrabold" style={{ fontSize: "5cqw" }}>WonderPupil</span>
            </div>
            <span className="font-extrabold uppercase" style={{ fontSize: "2.8cqw", letterSpacing: "0.32em", color: GOLD }}>Gift card</span>
          </div>

          <p className="relative my-auto font-serif font-bold leading-none" style={{ fontSize: "9cqw" }}>
            {label} <span className="font-normal italic" style={{ fontSize: "5.4cqw", color: GOLD }}>of Premium</span>
          </p>

          <p data-testid="gift-code" className="relative whitespace-nowrap font-mono font-bold" style={{ fontSize: "5.2cqw", letterSpacing: "0.1em", color: code ? PALE : "rgba(248,233,181,0.45)" }}>
            {code || "GIFT-••••-••••-••••"}
          </p>

          <div className="relative flex items-end justify-between" style={{ marginTop: "3cqw", paddingTop: "2.6cqw", borderTop: "0.25cqw solid rgba(233,199,101,0.35)", gap: "3cqw" }}>
            <p className="min-w-0 font-bold" style={{ fontSize: "3.2cqw", lineHeight: 1.45 }}>
              {recipientName && <span className="block truncate">To {recipientName}</span>}
              {buyerName && <span className="block truncate">From {buyerName}</span>}
            </p>
            <p className="shrink-0 text-right" style={{ fontSize: "3.2cqw", lineHeight: 1.45 }}>
              <span className="block uppercase" style={{ letterSpacing: "0.14em", color: GOLD, fontSize: "2.4cqw" }}>{expiresAt === null ? "Valid with" : "Valid until"}</span>
              <strong className="block">{validity(expiresAt, validYears)}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
