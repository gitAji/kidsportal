"use client";
import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { motion } from "framer-motion";
import { WpCreditCard, WpCrown, WpCalendarAlt, WpSyncAlt, WpCheckCircle, WpSpinner, WpExclamationTriangle, WpShieldAlt, WpLock, WpFileInvoiceDollar, WpExternalLinkAlt } from '@/app/components/ui/glyphs';
import { collection, query, orderBy, limit } from "firebase/firestore";
import { DashboardSkeleton } from "@/app/components/ui/SkeletonLoader";
import { resolveSubscription } from "@/lib/subscriptionStatus";
import Link from "next/link";
import { postJson } from "@/app/utils/apiClient";
import { useT, dateLocale } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

// ── Helpers ────────────────────────────────────────────────────────
function formatDate(ts) {
    if (!ts) return "—";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString(dateLocale(), { day: "numeric", month: "long", year: "numeric" });
}

function daysLeft(ts) {
    if (!ts) return null;
    const end = ts.toDate ? ts.toDate() : new Date(ts);
    return Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
}

function getPlanInfo(plan) {
    switch (plan) {
        case "premium_monthly":
            return { label: msg("Premium Monthly"), cycle: msg("Monthly"), children: 4, color: "blue" };
        case "premium_yearly":
            return { label: msg("Premium Yearly"), cycle: msg("Yearly"), children: 4, color: "indigo" };
        case "premium_gift":
            return { label: msg("Premium (gift card)"), cycle: msg("Gift card"), children: 4, color: "indigo" };
        case "trial":
            return { label: msg("Free Trial"), cycle: msg("Trial"), children: 2, color: "amber" };
        default:
            return { label: msg("Free"), cycle: "—", children: 2, color: "slate" };
    }
}

const PALETTE = {
    blue: { bg: "bg-blue-600", text: "text-blue-600", light: "bg-blue-50", border: "border-blue-100", badge: "bg-blue-100 text-blue-600" },
    indigo: { bg: "bg-indigo-600", text: "text-indigo-600", light: "bg-indigo-50", border: "border-indigo-100", badge: "bg-indigo-100 text-indigo-600" },
    amber: { bg: "bg-amber-500", text: "text-amber-600", light: "bg-amber-50", border: "border-amber-100", badge: "bg-amber-100 text-amber-600" },
    slate: { bg: "bg-slate-700", text: "text-slate-600", light: "bg-slate-50", border: "border-slate-100", badge: "bg-slate-100 text-slate-500" },
};

// ── Row component ──────────────────────────────────────────────────
function BillingRow({ icon, label, value, valueClass = "text-slate-800" }) {
    return (
        <div className="flex items-center justify-between py-3.5 border-b border-slate-50 last:border-0">
            <div className="flex items-center gap-3">
                <span className="text-slate-300 text-sm">{icon}</span>
                <span className="text-sm text-slate-500 font-medium">{label}</span>
            </div>
            <span className={`text-sm font-black ${valueClass}`}>{value}</span>
        </div>
    );
}

// ── Main Page ──────────────────────────────────────────────────────
export default function BillingPage() {
  const tr = useT();
    const [sub, setSub] = useState(null);
    const [loading, setLoading] = useState(true);
    const [portalLoading, setPortalLoading] = useState(false);
    const [portalError, setPortalError] = useState("");
    const [payments, setPayments] = useState([]);
    const [paymentsLoading, setPaymentsLoading] = useState(true);
    const [syncing, setSyncing] = useState(false);
    const [billing, setBilling] = useState(null);

    const loadBilling = () => postJson("/api/billing", {})
        .then(setBilling)
        .catch((err) => console.error("Billing details:", err));

    const syncWithStripe = async () => {
        setSyncing(true);
        try {
            const idToken = await auth.currentUser?.getIdToken();
            const res = await fetch("/api/stripe/sync", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
                body: JSON.stringify({ uid: auth.currentUser?.uid }),
            });
            const data = await res.json();
            if (!data.success) alert(tr(data.error || msg("Sync failed.")));
            await loadBilling();
        } catch (err) {
            console.error("Sync error:", err);
            alert(tr("Network error during sync."));
        } finally {
            setSyncing(false);
        }
    };

    useEffect(() => {
        const unsubAuth = onAuthStateChanged(auth, (user) => {
            if (!user) { setLoading(false); return; }
            loadBilling();

            const ref = doc(db, "users", user.uid);
            const unsubSnap = onSnapshot(ref, (snap) => {
                setSub(resolveSubscription(snap.data()));
                setLoading(false);
            });

            // Fetch payments
            const paymentsRef = collection(db, "users", user.uid, "payments");
            const q = query(paymentsRef, orderBy("paymentDate", "desc"), limit(5));
            const unsubPayments = onSnapshot(q, (snap) => {
                const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setPayments(list);
                setPaymentsLoading(false);
            }, (err) => {
                console.error("Error fetching payments:", err);
                setPaymentsLoading(false);
            });

            return () => {
                unsubSnap();
                unsubPayments();
            };
        });
        return () => unsubAuth();
    }, []);

    const openPortal = async () => {
        setPortalLoading(true);
        setPortalError("");
        try {
            const idToken = await auth.currentUser?.getIdToken();
            const res = await fetch("/api/stripe/create-portal-session", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
                body: JSON.stringify({ uid: auth.currentUser?.uid }),
            });
            const data = await res.json();
            if (data.url) window.location.href = data.url;
            else setPortalError(data.error || msg("Could not open billing portal."));
        } catch {
            setPortalError(msg("Network error. Please try again."));
        } finally {
            setPortalLoading(false);
        }
    };

    if (loading) return <DashboardSkeleton />;

    const planInfo = getPlanInfo(sub?.plan);
    // A gift card carries its own child limit.
    if (sub?.plan === "premium_gift" && sub.maxChildren) planInfo.children = sub.maxChildren;
    const palette = PALETTE[planInfo.color];
    const isPaid = ["premium_monthly", "premium_yearly"].includes(sub?.plan);
    const isTrial = sub?.plan === "trial";
    const isActive = sub?.status === "active" || sub?.status === "trialing";
    // Free access given by the WonderPupil team counts as premium, trial or not.
    const granted = billing?.access === "granted";
    const isExpired = sub?.status === "expired" && !granted;
    const promo = billing?.promo;
    const history = billing?.payments?.length
        ? billing.payments.filter((p) => p.status !== "draft")
        : payments.map((p) => ({
            id: p.id, amount: p.amountPaid || 0, currency: (p.currency || "usd").toUpperCase(),
            date: p.paymentDate?.toMillis?.() || null, url: p.hostedInvoiceUrl,
        }));
    const days = daysLeft(sub?.currentPeriodEnd);

    // Card display
    const cardBrand = sub?.card?.brand || sub?.cardBrand || null;
    const cardLast4 = sub?.card?.last4 || sub?.cardLast4 || null;
    const cardExpiry = sub?.card?.expiry || sub?.cardExpiry || null;

    return (
        <div className="min-h-screen bg-slate-50">
            {/* ── Page Header ── */}
            <div className="bg-white border-b border-slate-100 px-8 py-6">
                <div className="max-w-3xl mx-auto flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-black text-slate-800 tracking-tight">{tr("Billing & Subscription")}</h1>
                        <p className="text-sm text-slate-400 font-medium mt-0.5">{tr("Manage your family's membership and billing history")}</p>
                    </div>
                    <button
                        onClick={syncWithStripe}
                        disabled={syncing || loading}
                        title={tr("Sync with Stripe")}
                        className={`p-3 rounded-xl border border-slate-100 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all ${syncing ? 'animate-spin' : ''}`}
                    >
                        <WpSyncAlt className="text-sm" />
                    </button>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-8 py-8 space-y-6">
                {/* ── Plan Card ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
                >
                    <div className={`h-1.5 w-full ${palette.bg}`} />
                    <div className="p-6">
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 ${palette.light} border ${palette.border} rounded-2xl flex items-center justify-center ${palette.text} text-xl`}>
                                    <WpCrown />
                                </div>
                                <div>
                                    <h2 className="text-base font-black text-slate-800">{granted ? tr("Premium (free access)") : tr(planInfo.label)}</h2>
                                    <p className="text-xs text-slate-400 font-medium mt-0.5">{tr("Up to")}{' '}{granted ? 4 : planInfo.children}{' '}{tr("children accounts")}</p>
                                </div>
                            </div>
                            <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${isActive && isPaid ? "bg-green-100 text-green-600" :
                                isActive && isTrial ? "bg-amber-100 text-amber-600" :
                                    isExpired ? "bg-red-100 text-red-500" :
                                        "bg-slate-100 text-slate-400"
                                }`}>
                                {granted ? tr("Active") : isExpired ? tr("Expired") : isActive ? tr("Active") : sub?.status || "—"}
                            </span>
                        </div>

                        <div className="divide-y divide-slate-50">
                            {promo && <BillingRow icon={<WpCheckCircle />} label={tr("Promo code")} value={promo.code} valueClass="text-green-600" />}
                            {!granted && <>
                            <BillingRow icon={<WpSyncAlt />} label={tr("Billing cycle")} value={tr(planInfo.cycle)} />
                            <BillingRow
                                icon={<WpCalendarAlt />}
                                label={isPaid && isActive ? (planInfo.cycle === "Yearly" ? tr("Renews on") : tr("Next payment")) : tr("Expires on")}
                                value={formatDate(sub?.currentPeriodEnd || (billing?.access === "paid" && billing.renewsAt))}
                                valueClass={isExpired ? "text-red-500" : "text-slate-800"}
                            />
                            {isPaid && (
                                <BillingRow
                                    icon={<WpCheckCircle />}
                                    label={tr("Status")}
                                    value={isActive ? tr("Subscription active") : tr("Subscription inactive")}
                                    valueClass={isActive ? "text-green-600" : "text-red-500"}
                                />
                            )}
                            </>}
                            {granted && <BillingRow icon={<WpCheckCircle />} label={tr("To pay")} value={tr("Nothing")} valueClass="text-green-600" />}
                        </div>

                        {!granted && isTrial && isActive && days !== null && days <= 10 && (
                            <div className="mt-4 flex items-center gap-2.5 p-3 bg-amber-50 border border-amber-100 rounded-xl text-xs font-bold text-amber-600">
                                <WpExclamationTriangle className="flex-shrink-0" />
                                {tr(days === 1 ? "Your free trial expires in {days} day." : "Your free trial expires in {days} days.", { days })}
                            </div>
                        )}

                        {isExpired && (
                            <div className="mt-4 flex items-center gap-2.5 p-3 bg-red-50 border border-red-100 rounded-xl text-xs font-bold text-red-500">
                                <WpExclamationTriangle className="flex-shrink-0" />
                                {tr("Your plan has expired. Upgrade to restore access.")}
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* ── Payment Method ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
                >
                    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-50">
                        <WpCreditCard className="text-blue-400 text-base" />
                        <h2 className="text-sm font-black text-slate-700 uppercase tracking-wider">{tr("How you pay")}</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        {granted && (
                            <p className="rounded-xl bg-green-50 border border-green-100 p-4 text-sm font-bold text-green-700">
                                {tr("The WonderPupil team gave your family free premium access")}{billing.grantedAt ? ` on ${formatDate(billing.grantedAt)}` : ""}{tr(". There is nothing to pay.")}
                            </p>
                        )}
                        {sub?.plan === "premium_gift" && (
                            <p className="rounded-xl bg-green-50 border border-green-100 p-4 text-sm font-bold text-green-700">
                                Paid for with a gift card until {formatDate(sub.currentPeriodEnd)}. There is nothing to pay.
                            </p>
                        )}
                        <p className="text-sm font-medium text-slate-500">
                            Have a gift code? <Link href="/redeem" className="font-bold text-blue-600 underline">Claim it</Link>
                        </p>
                        {promo && (
                            <p className="rounded-xl bg-green-50 border border-green-100 p-4 text-sm font-bold text-green-700">
                                {tr("Promo code applied:")}{' '}{promo.label}{promo.free ? tr(". You are not being charged.") : ""}
                            </p>
                        )}
                        {billing?.method && <p className="text-sm font-black text-slate-800">{billing.method}</p>}
                        {billing?.addOn && (billing.addOn.method || billing.addOn.promo) && (
                            <p className="text-sm font-medium text-slate-500">
                                {tr("AI Tutor Pack:")}{' '}{[billing.addOn.method, billing.addOn.promo && tr("promo code {code}", { code: billing.addOn.promo.label })].filter(Boolean).join(", ")}
                            </p>
                        )}
                        {billing?.method ? (
                            isPaid && <button onClick={openPortal} disabled={portalLoading} className="text-xs font-bold text-blue-500 hover:text-blue-700">{tr("Change payment method")}</button>
                        ) : granted || promo?.free || sub?.plan === "premium_gift" ? null : cardLast4 ? (
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-10 bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg flex items-end pb-1.5 px-2 shadow-md flex-shrink-0">
                                    <div className="flex gap-0.5">
                                        {[...Array(4)].map((_, i) => <div key={i} className="w-1 h-1 rounded-full bg-white/40" />)}
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <p className="text-sm font-black text-slate-800 capitalize">{cardBrand || tr("Card")}{' '}{tr("ending in")}{' '}{cardLast4}</p>
                                    {cardExpiry && <p className="text-xs text-slate-400 font-medium mt-0.5">{tr("Expires")}{' '}{cardExpiry}</p>}
                                </div>
                                {isPaid && (
                                    <button onClick={openPortal} disabled={portalLoading} className="text-xs font-bold text-blue-500 hover:text-blue-700">{tr("Update")}</button>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                                    <WpLock className="text-slate-300 text-lg" />
                                </div>
                                <p className="text-sm font-black text-slate-500">{billing?.access === "trial" ? tr("Free trial. Nothing has been charged.") : tr("No card on file")}</p>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* ── Invoice History ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
                >
                    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-50">
                        <WpFileInvoiceDollar className="text-green-400 text-base" />
                        <h2 className="text-sm font-black text-slate-700 uppercase tracking-wider">{tr("Invoice History")}</h2>
                    </div>
                    <div className="p-6">
                        {paymentsLoading && !billing ? (
                            <div className="flex justify-center py-4"><WpSpinner className="animate-spin text-slate-200" /></div>
                        ) : history.length > 0 ? (
                            <div className="space-y-4">
                                {history.map((p) => (
                                    <div key={p.id} className="flex items-center justify-between gap-3 py-4 border-b border-slate-50 last:border-0 px-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all">
                                        <div>
                                            <p className="text-base font-black text-slate-800">{p.currency} {p.amount.toFixed(2)}{p.status === "open" ? tr(" (not paid yet)") : ""}</p>
                                            <p className="text-xs text-slate-400 font-medium mt-0.5">{[p.date ? formatDate(p.date) : tr("Recent Payment"), p.how].filter(Boolean).join(" · ")}</p>
                                            {p.promo && <p className="text-xs text-green-600 font-bold mt-0.5">{tr("Promo code:")}{' '}{p.promo}</p>}
                                        </div>
                                        {p.url && (
                                            <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-black transition-all">
                                                {tr("View invoice")}{' '}<WpExternalLinkAlt className="text-[10px]" />
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-slate-400 font-medium text-center py-4 italic">{tr("No invoices found")}</p>
                        )}
                    </div>
                </motion.div>

                {/* ── Action Buttons ── */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }} className="space-y-3">
                    {granted && !isPaid ? null : isPaid && isActive ? (
                        <button onClick={openPortal} disabled={portalLoading} className="w-full py-4 bg-blue-600 text-white text-sm font-black rounded-2xl hover:bg-blue-700 shadow-md shadow-blue-100 flex items-center justify-center gap-2">
                            {portalLoading ? <WpSpinner className="animate-spin" /> : <WpCreditCard />}{' '}{tr("Manage Subscription")}
                        </button>
                    ) : (
                        <a href="/pricing" className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-black rounded-2xl hover:scale-[1.01] shadow-lg shadow-blue-200 block text-center transition-all">
                            {isExpired ? tr("Renew Subscription") : tr("Upgrade Plan")}
                        </a>
                    )}
                    <div className="flex items-center justify-center gap-2 text-slate-300">
                        <WpShieldAlt className="text-[10px]" />
                        <p className="text-[10px] font-bold">{tr("Payments secured by Stripe")}</p>
                    </div>
                    {portalError && <p className="text-xs text-red-500 font-bold text-center">{tr(portalError)}</p>}
                </motion.div>

                {isPaid && isActive && (
                    <div className="text-center pt-2">
                        <button onClick={openPortal} className="text-[11px] text-slate-300 hover:text-red-400 transition-colors underline underline-offset-4 decoration-dashed font-bold">
                            {tr("Cancel membership")}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
