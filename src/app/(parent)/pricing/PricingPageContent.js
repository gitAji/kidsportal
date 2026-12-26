"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/firebase/config";
import { doc, onSnapshot } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { WpCheck, WpSpinner, WpGlobe, WpChevronDown, WpLock, WpUserShield } from '@/app/components/ui/glyphs';
import { SiStripe } from "react-icons/si";

import { CURRENCY_PRICES, NATIVE_CURRENCIES } from "@/lib/pricingConfig";
import { OFFER, priceWithOffer } from "@/lib/offer";
import { useRegion } from "@/app/utils/region";
import { saveOffer, useOfferClaimed } from "@/app/components/offer/offerStore";
import { planReturnPath, planSteps } from "@/app/utils/planSignUp";
import SignUpSteps from "@/app/components/auth/SignUpSteps";
import { PageShell, Section, IconNode, ClosingPanel, Highlight, BUTTONS, CARD } from "@/app/components/pages/PageKit";
import { msg } from '@/app/i18n/msg';
import { useT } from '@/app/i18n';
import { RobotIcon, RocketIcon, ShieldIcon, TagIcon } from '@/app/components/ui/Drawings';

// ─── Currency Selector ────────────────────────────────────────────────────────
function CurrencySelector({ selected, onChange }) {
  const tr = useT();
  const [open, setOpen] = useState(false);
  const cur = CURRENCY_PRICES[selected];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        className="flex min-h-[48px] items-center gap-2 bg-white border-2 border-wp-ink/15 rounded-full px-5 text-sm font-extrabold text-wp-ink hover:border-wp-blue transition"
      >
        <WpGlobe className="text-wp-blue" />
        <span>{cur.flag} {selected}</span>
        <WpChevronDown className={`text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-14 z-50 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
          >
            <div className="max-h-72 overflow-y-auto scrollbar-hide py-2">
              {Object.entries(CURRENCY_PRICES).map(([code, c]) => (
                <button
                  key={code}
                  onClick={() => { onChange(code); setOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left hover:bg-blue-50 transition-colors ${selected === code ? "bg-blue-50 text-blue-600 font-bold" : "text-slate-700"
                    }`}
                >
                  <span className="text-lg">{c.flag}</span>
                  <span className="font-semibold w-10 flex-shrink-0">{code}</span>
                  <span className="text-slate-400">{tr(c.name)}</span>
                  {!NATIVE_CURRENCIES.has(code) && (
                    <span className="ml-auto text-xs text-slate-300">{tr("~USD")}</span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function PricingPage() {
  const tr = useT();
  const [billingCycle, setBillingCycle] = useState("monthly");
  const { currency: currencyCode, setCurrency: setCurrencyCode } = useRegion();
  const offer = useOfferClaimed();
  const [loadingPlan, setLoadingPlan] = useState(null);
  const [checkoutError, setCheckoutError] = useState(null);
  const [hasAiTutorPack, setHasAiTutorPack] = useState(false);
  const [loadingAiTutor, setLoadingAiTutor] = useState(false);
  const [aiTutorError, setAiTutorError] = useState(null);
  const router = useRouter();
  const [account, setAccount] = useState(null); // what a signed-in parent already has
  const [finish, setFinish] = useState(null); // back from signing up to buy 'premium' or 'tutor'

  // Restore what was picked before signing up.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (query.get("billing") === "yearly") setBillingCycle("yearly");
    if (Object.hasOwn(CURRENCY_PRICES, query.get("currency"))) setCurrencyCode(query.get("currency"));
    if (["premium", "tutor"].includes(query.get("finish"))) setFinish(query.get("finish"));
  }, []);

  // A visitor without an account makes one first, then comes back here.
  const signUpFirst = (plan) =>
    router.push("/register?next=" + encodeURIComponent(planReturnPath(plan, billingCycle, currencyCode)));

  // Live-track whether this family already has the AI Tutor Pack, so the
  // button reflects reality instead of letting someone buy it twice.
  useEffect(() => {
    const unsubAuth = auth.onAuthStateChanged((user) => {
      if (!user) { setHasAiTutorPack(false); setAccount(null); return; }
      const ref = doc(db, "users", user.uid);
      const unsubSnap = onSnapshot(ref, (snap) => {
        const data = snap.data();
        setHasAiTutorPack(!!data?.aiTutorPack?.active);
        setAccount({
          premium: ["premium_monthly", "premium_yearly"].includes(data?.subscription?.plan) && data.subscription.status === "active",
          trialRunning: data?.trialEndDate?.toDate?.() > new Date(),
        });
      }, () => setAccount({ premium: false, trialRunning: false }));
      return () => unsubSnap();
    });
    return () => unsubAuth();
  }, []);

  const handleAddAiTutor = async () => {
    await auth.authStateReady();
    if (!auth.currentUser) return signUpFirst("tutor");

    setAiTutorError(null);
    setLoadingAiTutor(true);
    try {
      const idToken = await auth.currentUser.getIdToken();
      const res = await fetch("/api/stripe/create-ai-tutor-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({
          uid: auth.currentUser.uid,
          email: auth.currentUser.email,
          currency: currencyCode,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Stripe error:", data.error);
        setAiTutorError(msg("We couldn't start checkout. Please try again in a moment."));
      }
    } catch (err) {
      console.error("AI Tutor checkout error:", err);
      setAiTutorError(msg("We couldn't start checkout. Please check your connection and try again."));
    } finally {
      setLoadingAiTutor(false);
    }
  };

  const currency = CURRENCY_PRICES[currencyCode];
  const monthlyDisplay = currency.monthly;
  const yearlyDisplay = currency.yearly;
  const amount = (price) => Number(/\d+(\.\d+)?/.exec(price)[0]);
  const yearlySaving = Math.round((1 - amount(yearlyDisplay) / (amount(monthlyDisplay) * 12)) * 100);
  const showFinish = !!account && ((finish === "premium" && !account.premium) || (finish === "tutor" && !hasAiTutorPack));
  const finishing = finish === "tutor" ? loadingAiTutor : loadingPlan === "Premium";
  const finishError = finish === "tutor" ? aiTutorError : checkoutError;

  const fullPrice = billingCycle === "monthly" ? monthlyDisplay : yearlyDisplay;

  const plans = [
    {
      name: msg("Free Trial"),
      icon: ShieldIcon,
      price: msg("Free"),
      period: msg("for 1 month"),
      tagline: msg("Try out our platform"),
      features: [
        msg("Access to selected grades & subjects"),
        msg("Basic practice sessions"),
        msg("Up to 2 children accounts"),
        msg("Standard support"),
        msg("Trial expires after 30 days"),
      ],
      isFree: true,
    },
    {
      name: msg("Premium"),
      icon: RocketIcon,
      price: offer ? priceWithOffer(fullPrice) : fullPrice,
      period: offer ? (billingCycle === "monthly" ? " first month" : " first year") : (billingCycle === "monthly" ? msg("/month") : msg("/year")),
      tagline: msg("Everything your family needs"),
      features: [
        msg("Full access to all grades & subjects"),
        msg("Unlimited practice sessions"),
        msg("Detailed progress & analytics"),
        msg("Up to 4 children accounts"),
        msg("Priority support"),
        msg("Exclusive premium content"),
      ],
      isFree: false,
    },
  ];

  const handleChoosePlan = async () => {
    await auth.authStateReady();
    if (!auth.currentUser) return signUpFirst("premium");

    setCheckoutError(null);
    setLoadingPlan("Premium");
    try {
      const idToken = await auth.currentUser.getIdToken();
      const res = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({
          uid: auth.currentUser.uid,
          email: auth.currentUser.email,
          billingCycle,
          // Use native currency if supported, otherwise Stripe charges USD
          currency: NATIVE_CURRENCIES.has(currencyCode) ? currencyCode : "USD",
          offer,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else if (data.offerGone) {
        saveOffer({ claimed: false, used: true });
        setCheckoutError(data.error);
      } else {
        console.error("Stripe error:", data.error);
        setCheckoutError(msg("We couldn't start checkout. Please try again in a moment."));
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setCheckoutError(msg("We couldn't start checkout. Please check your connection and try again."));
    } finally {
      setLoadingPlan(null);
    }
  };

  const cycleButton = (cycle) =>
    `flex min-h-[44px] items-center gap-2 rounded-full px-6 text-sm font-extrabold transition ${billingCycle === cycle ? "bg-wp-ink text-white" : "text-slate-600 hover:text-wp-ink"}`;

  return (
    <PageShell
      current="/pricing"
      label={msg("Pricing")}
      icon={TagIcon}
      title={<>{tr("Choose Your Learning")}{' '}<Highlight>{tr("Adventure")}</Highlight></>}
      intro={
        <>
          {tr("Showing prices in")}{' '}<span className="font-extrabold text-wp-ink">{currency.flag} {tr(currency.name)}</span>
          {!NATIVE_CURRENCIES.has(currencyCode) && <span className="text-base">{' '}{tr("(indicative · charged in USD)")}</span>}
        </>
      }
      heroExtra={
        <div className="flex flex-wrap items-center gap-4">
          <div className={`${CARD} flex items-center gap-1 !rounded-full p-1.5`} role="group" aria-label={tr("Billing period")}>
            <button type="button" aria-pressed={billingCycle === "monthly"} onClick={() => setBillingCycle("monthly")} className={cycleButton("monthly")}>
              {tr("Monthly")}
            </button>
            <button type="button" aria-pressed={billingCycle === "yearly"} onClick={() => setBillingCycle("yearly")} className={cycleButton("yearly")}>
              {tr("Yearly")}
              <span className="rounded-full bg-wp-sun px-2 py-0.5 text-xs font-extrabold text-wp-ink">{tr("Save ~{percent}%", { percent: yearlySaving })}</span>
            </button>
          </div>
          <CurrencySelector selected={currencyCode} onChange={setCurrencyCode} />
          {billingCycle === "yearly" && (
            <p className="w-full text-sm font-extrabold text-wp-green">{tr("Yearly plan — best value! Pay once, learn all year.")}</p>
          )}
        </div>
      }
    >
      <Section narrow>
        {offer && (
          <p role="status" className="mb-10 rounded-2xl border-2 border-dashed border-wp-blue bg-wp-blue/5 p-4 text-center font-extrabold text-wp-ink">
            {OFFER.code} applied: {OFFER.percent}% off your first payment.
          </p>
        )}
        {/* The last step for someone who has just signed up to buy */}
        {showFinish && (
          <div className={`${CARD} mb-10 !border-wp-blue p-7 text-center`}>
            <SignUpSteps labels={planSteps(planReturnPath(finish, billingCycle, currencyCode))} current={2} />
            <p className="mb-5 font-semibold text-slate-700">
              {finish === "tutor"
                ? tr("Your account is ready. One tap adds the AI Tutor.")
                : account.trialRunning
                  ? tr("Your account is ready. One tap finishes Premium, and you won't be charged until your free month ends.")
                  : tr("Your account is ready. One tap finishes Premium.")}
            </p>
            <button type="button" onClick={finish === "tutor" ? handleAddAiTutor : handleChoosePlan} disabled={finishing} className={`${BUTTONS.primary} disabled:cursor-wait disabled:opacity-70`}>
              {finishing ? <><WpSpinner className="animate-spin" />{' '}{tr("Redirecting...")}</>
                : finish === "tutor" ? tr("Add AI Tutor · {price}/mo", { price: currency.tutor })
                : <>{tr("Get Premium ·")}{' '}{offer
                  ? <>{priceWithOffer(billingCycle === "monthly" ? monthlyDisplay : yearlyDisplay)}{billingCycle === "monthly" ? " first month" : " first year"}</>
                  : <>{billingCycle === "monthly" ? monthlyDisplay : yearlyDisplay}{tr(billingCycle === "monthly" ? "/month" : "/year")}</>}</>}
            </button>
            {finishError && <p role="alert" className="mt-3 text-sm font-bold text-wp-red">{tr(finishError)}</p>}
          </div>
        )}

        {/* Plan cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {plans.map((plan) => (
            <div key={plan.name} className={`${CARD} relative flex flex-col justify-between p-7 sm:p-9 ${!plan.isFree ? "!border-wp-blue" : ""}`}>
              {!plan.isFree && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-wp-sun px-5 py-1.5 text-sm font-extrabold text-wp-ink">
                  {tr("Most Popular")}
                </div>
              )}

              <div>
                <div className="mb-6 flex items-center gap-5">
                  <IconNode icon={plan.icon} tone={plan.isFree ? "green" : "blue"} />
                  <div>
                    <h2 className="font-learn text-2xl font-extrabold text-wp-ink">{tr(plan.name)}</h2>
                    <p className="text-sm font-bold text-slate-500">{tr(plan.tagline)}</p>
                  </div>
                </div>

                <p className="mb-6 flex items-end gap-1" aria-live="polite">
                  <span className="font-learn text-5xl font-extrabold leading-none text-wp-ink">{tr(plan.price)}</span>
                  <span className="text-sm font-bold text-slate-500">{tr(plan.period)}</span>
                </p>
                {offer && !plan.isFree && (
                  <p className="-mt-4 mb-6 text-sm font-bold text-slate-500">
                    Then <span className="text-wp-ink">{fullPrice}</span> a {billingCycle === "monthly" ? "month" : "year"}.
                  </p>
                )}

                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 font-semibold text-slate-700">
                      <span aria-hidden="true" className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs text-white ${plan.isFree ? "bg-wp-green" : "bg-wp-blue"}`}>
                        <WpCheck />
                      </span>
                      {tr(feature)}
                    </li>
                  ))}
                </ul>
              </div>

              {plan.isFree ? (
                <button type="button" onClick={() => router.push('/register')} className={`${BUTTONS.secondary} w-full`}>
                  {tr("Start Free Trial")}
                </button>
              ) : (
                <button type="button" onClick={handleChoosePlan} disabled={loadingPlan === "Premium"} className={`${BUTTONS.primary} w-full disabled:cursor-wait disabled:opacity-70`}>
                  {loadingPlan === "Premium" ? (
                    <><WpSpinner className="animate-spin" />{' '}{tr("Redirecting to Stripe...")}</>
                  ) : (
                    <>{tr("Get Premium ·")}{' '}{plan.price}{tr(plan.period)}</>
                  )}
                </button>
              )}
              {!plan.isFree && checkoutError && (
                <p role="alert" className="mt-3 text-center text-sm font-bold text-wp-red">{tr(checkoutError)}</p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-center font-semibold text-slate-600">
          Buying for someone else&apos;s child? <Link href="/gift" className="font-extrabold text-wp-blue underline">Give a gift card</Link>.
          Have a code? <Link href="/redeem" className="font-extrabold text-wp-blue underline">Claim it</Link>.
        </p>

        {/* AI Tutor Pack add-on */}
        <div className={`${CARD} mt-8 flex flex-col items-center gap-7 p-7 sm:flex-row sm:p-9`}>
          <IconNode icon={RobotIcon} tone="red" />
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h2 className="font-learn text-2xl font-extrabold text-wp-ink">{tr("AI Tutor Pack")}</h2>
              <span className="rounded-full bg-wp-red/10 px-3 py-1 text-xs font-extrabold text-wp-red">{tr("+ {price}/month", { price: currency.tutor })}</span>
            </div>
            <p className="mt-1 max-w-md font-semibold text-slate-600">
              {tr("Unlock a personal AI tutor on every lesson: simpler explanations, live examples, and challenge questions — on top of any plan.")}
            </p>
            {aiTutorError && <p role="alert" className="mt-2 text-sm font-bold text-wp-red">{tr(aiTutorError)}</p>}
          </div>
          {hasAiTutorPack ? (
            <div className="flex min-h-[48px] shrink-0 items-center gap-2 rounded-2xl bg-wp-green/10 px-6 font-extrabold text-wp-green">
              <WpCheck />{' '}{tr("Added")}
            </div>
          ) : (
            <button type="button" onClick={handleAddAiTutor} disabled={loadingAiTutor} className={`${BUTTONS.secondary} shrink-0 disabled:cursor-wait disabled:opacity-70`}>
              {loadingAiTutor ? (
                <><WpSpinner className="animate-spin" />{' '}{tr("Redirecting...")}</>
              ) : (
                <>{tr("Add AI Tutor · {price}/mo", { price: currency.tutor })}</>
              )}
            </button>
          )}
        </div>

        {/* Membership disclosure + guarantee */}
        <div className="mt-10 space-y-6">
          <div className={`${CARD} flex items-center gap-7 p-7`}>
            <IconNode icon={ShieldIcon} tone="green" />
            <div>
              <h2 className="font-learn text-xl font-extrabold text-wp-ink">{tr("Our guarantee")}</h2>
              <p className="font-semibold leading-relaxed text-slate-600">
                {tr("If you're not satisfied within 30 days, we'll gladly provide a full refund.")}
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-extrabold text-slate-600">
            <li className="flex items-center gap-2"><SiStripe aria-hidden="true" className="text-2xl" />{' '}{tr("Powered by Stripe")}</li>
            <li className="flex items-center gap-2"><WpLock aria-hidden="true" />{' '}{tr("SSL Encrypted")}</li>
            <li className="flex items-center gap-2"><WpUserShield aria-hidden="true" className="text-lg" />{' '}{tr("PCI-DSS Ready")}</li>
          </ul>

          <p className="text-center text-sm font-semibold text-slate-600">
            {tr("Your membership will be renewed automatically. You can cancel online anytime. Sales tax may apply.")}
            {!NATIVE_CURRENCIES.has(currencyCode) && <span className="mt-1 block italic">{tr("Indicative prices — card charged in USD.")}</span>}
          </p>
        </div>
      </Section>

      <ClosingPanel title={msg("Questions about plans or billing?")} text={msg("Guaranteed Safe Checkout · Cancel Anytime with One Click")}>
        <Link href="/contact" className={BUTTONS.sun}>{tr("Contact Us")}</Link>
        <Link href="/help" className={BUTTONS.ghost}>{tr("Read the Help Center")}</Link>
      </ClosingPanel>
    </PageShell>
  );
}
