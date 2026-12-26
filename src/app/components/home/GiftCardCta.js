import Link from "next/link";
import { BUTTONS } from "../pages/PageKit";
import { GIFT_OPTIONS, giftPerk } from "@/lib/giftCards";
import { giftSettingsForPage } from "@/lib/giftSettings";
import { GiftIcon } from '@/app/components/ui/Drawings';

export default async function GiftCardCta() {
  const settings = await giftSettingsForPage();
  return (
    <section aria-labelledby="gift-cta" className="bg-white px-4 py-16 sm:py-20">
      <div className="container mx-auto flex max-w-6xl flex-col gap-10 rounded-[36px] bg-wp-ink px-6 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-wp-sun">
            <GiftIcon className="h-5 w-5" strokeWidth="4.5" /> Gift cards
          </p>
          <h2 id="gift-cta" className="mt-3 font-learn text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Know a child who loves to learn?
          </h2>
          <p className="mt-3 max-w-xl text-lg font-semibold text-blue-100">
            Grandparents, aunts, uncles and friends can give WonderPupil Premium. You buy the card, their parent claims the code.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/gift" className={BUTTONS.sun}>Buy a gift card</Link>
            <Link href="/redeem" className={BUTTONS.ghost}>Claim a code</Link>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3 lg:w-64 lg:shrink-0 lg:grid-cols-1">
          {GIFT_OPTIONS.map((option) => {
            // The home page shows no prices, so the line must hold in US dollars and kroner alike.
            const perks = [giftPerk(option.months, "USD", settings), giftPerk(option.months, "NOK", settings)];
            const custom = Object.keys(settings.options[option.months].prices).length > 0;
            const free = option.months - option.paidMonths;
            const line = custom ? (perks.every(Boolean) ? "Save on monthly" : `Up to ${settings.options[option.months].maxChildren} ${settings.options[option.months].maxChildren === 1 ? "child" : "children"}`)
              : option.yearly ? "Yearly plan price" : free > 0 ? `${free} month free` : "A great first try";
            return (
            <li key={option.months} className="rounded-3xl bg-white px-5 py-4 text-wp-ink">
              <p className="font-learn text-2xl font-extrabold">{option.label}</p>
              <p className={`text-sm font-extrabold ${option.months > 1 ? "text-wp-green" : "text-slate-500"}`}>{line}</p>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
