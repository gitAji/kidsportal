// How a family got what they have: card or other payment method, promo code,
// free access given by WonderPupil, or free trial. Stripe is the source of truth,
// so this also works for people who paid before these details were shown.
import { getStripe } from '@/lib/stripe';
import { resolveSubscription } from '@/lib/subscriptionStatus';
import { giftEndsAt, hasGiftAccess } from '@/lib/giftCards';

const LIVE = ['active', 'trialing', 'past_due'];
export const SUBSCRIPTION_DETAILS = ['data.default_payment_method', 'data.discount.promotion_code'];
export const INVOICE_DETAILS = ['data.charge', 'data.discount.promotion_code'];
const PLAN_NAMES = { premium_monthly: 'Premium Monthly', premium_yearly: 'Premium Yearly' };
const METHOD_NAMES = { paypal: 'PayPal', sepa_debit: 'Bank debit', bacs_debit: 'Bank debit', us_bank_account: 'Bank account', link: 'Link', klarna: 'Klarna' };

const words = (text) => String(text).split(/[_ ]+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const money = (cents, currency) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: (currency || 'usd').toUpperCase() }).format(cents / 100);
const isAddOn = (sub) => sub.metadata?.plan === 'ai_tutor_pack';
const newestFirst = (list) => [...list].sort((a, b) => (b.created || 0) - (a.created || 0));
const millis = (value) => value?.toMillis?.() || null;

export const stripeReady = () => {
    const key = process.env.STRIPE_SECRET_KEY;
    return !!key && !key.includes('REPLACE_WITH');
};

export const customerIds = (user) => [...new Set([user?.subscription?.stripeCustomerId, user?.aiTutorPack?.stripeCustomerId].filter(Boolean))];

// Accepts a Stripe PaymentMethod or a charge's payment_method_details.
export function describeMethod(method) {
    if (!method?.type) return null;
    const details = method[method.type] || {};
    if (method.type === 'card') {
        const wallet = details.wallet?.type ? ` (${words(details.wallet.type)})` : '';
        return `${words(details.brand || 'bank')} card ending ${details.last4}${wallet}`;
    }
    const name = METHOD_NAMES[method.type] || words(method.type);
    return details.last4 ? `${name} ending ${details.last4}` : name;
}

export function describeDiscount(discount) {
    const coupon = discount?.coupon;
    if (!coupon) return null;
    const code = discount.promotion_code?.code || null;
    const off = coupon.percent_off ? `${coupon.percent_off}% off` : `${money(coupon.amount_off || 0, coupon.currency)} off`;
    const when = coupon.duration === 'forever' ? 'every payment' : coupon.duration === 'once' ? 'one payment' : `for ${coupon.duration_in_months} months`;
    const name = code || coupon.name || 'Discount';
    return { code: name, label: `${name} (${off}, ${when})`, free: coupon.percent_off === 100 };
}

export function invoiceView(inv) {
    const promo = describeDiscount(inv.discount);
    const amount = (inv.status === 'paid' ? inv.amount_paid : inv.amount_due) / 100;
    let how = inv.paid_out_of_band ? 'Paid outside Stripe' : describeMethod(inv.charge?.payment_method_details);
    if (!how && amount === 0) how = promo ? 'Promo code' : 'Nothing to pay';
    return {
        id: inv.id,
        number: inv.number || inv.id,
        date: inv.created * 1000,
        status: inv.status,
        amount,
        currency: (inv.currency || 'usd').toUpperCase(),
        how: how || null,
        promo: promo?.label || null,
        url: inv.hosted_invoice_url || null,
        pdf: inv.invoice_pdf || null,
    };
}

// What a plan subscription brings in per month, from the newest paid invoice that
// charged for a whole period (prorations are skipped). This is the price the family
// really pays, in their own currency, after discounts; a yearly charge is divided by 12.
export function monthlyRevenue(invoices, subscriptionId) {
    for (const invoice of newestFirst(invoices)) {
        if (invoice.subscription !== subscriptionId || invoice.status !== 'paid') continue;
        const line = invoice.lines?.data?.find((l) => !l.proration && l.price?.recurring);
        if (!line) continue;
        const { interval, interval_count: count = 1 } = line.price.recurring;
        const months = { month: 1, year: 12 }[interval];
        if (!months) continue;
        const discount = (line.discount_amounts || []).reduce((sum, d) => sum + d.amount, 0);
        return { amount: (line.amount - discount) / 100 / (months * count), currency: (line.currency || invoice.currency).toUpperCase() };
    }
    return null;
}

export function familyBilling(user = {}, { subscriptions = [], invoices = [] } = {}) {
    const subs = newestFirst(subscriptions);
    const bills = newestFirst(invoices);
    const describe = (sub) => {
        const own = bills.filter((i) => i.subscription === sub.id);
        return {
            method: describeMethod(sub.default_payment_method) || own.map((i) => describeMethod(i.charge?.payment_method_details)).find(Boolean) || null,
            promo: describeDiscount(sub.discount) || own.map((i) => describeDiscount(i.discount)).find(Boolean) || null,
        };
    };

    const main = subs.find((s) => !isAddOn(s) && LIVE.includes(s.status));
    const extra = subs.find((s) => isAddOn(s) && LIVE.includes(s.status));
    const paid = !!main || (user.planType === 'paid' && LIVE.includes(user.subscriptionStatus) && user.subscriptionPlan !== 'ai_tutor_pack');
    const stored = user.subscription?.card;
    const fromStripe = main ? describe(main) : { method: null, promo: null };
    const method = fromStripe.method || (paid && stored?.last4 ? `${words(stored.brand || 'bank')} card ending ${stored.last4}` : null);
    const promo = fromStripe.promo;

    let access;
    if (paid) access = 'paid';
    else if (user.pilotAccess) access = 'granted';
    else if (hasGiftAccess(user)) access = 'gift';
    else access = resolveSubscription(user)?.status === 'active' && user.planType !== 'paid' ? 'trial' : 'none';

    const plan = paid ? PLAN_NAMES[main?.metadata?.plan || user.subscriptionPlan] || 'Premium' : null;
    let how;
    if (access === 'paid') {
        if (promo?.free) how = `Promo code ${promo.label}`;
        else how = [method || 'Stripe', promo && `promo code ${promo.label}`].filter(Boolean).join(' + ');
    } else if (access === 'granted') how = 'Free access given by WonderPupil';
    else if (access === 'gift') how = `Gift card, until ${giftEndsAt(user).toLocaleDateString('en-GB')}`;
    else if (access === 'trial') how = 'Free trial, nothing paid yet';
    else how = 'Not paying';

    const codes = [...subs.map((s) => s.discount), ...bills.map((i) => i.discount)].map(describeDiscount).filter(Boolean);
    return {
        access,
        plan,
        status: main?.status || user.subscriptionStatus || null,
        renewsAt: main?.current_period_end ? main.current_period_end * 1000 : millis(user.subscriptionExpiresAt),
        how,
        method,
        promo,
        grantedAt: user.pilotAccess ? millis(user.pilotAccessGrantedAt) : null,
        granted: !!user.pilotAccess,
        addOn: extra ? describe(extra) : user.aiTutorPack?.active ? { method: null, promo: null } : null,
        codesUsed: [...new Set(codes.map((c) => c.label))],
        monthlyRevenue: main ? monthlyRevenue(bills, main.id) : null,
        payments: bills.map(invoiceView),
    };
}

export async function billingForUser(user) {
    const subscriptions = [];
    const invoices = [];
    let fromStripe = stripeReady();
    if (fromStripe) {
        try {
            const stripe = getStripe();
            for (const customer of customerIds(user)) {
                const [s, i] = await Promise.all([
                    stripe.subscriptions.list({ customer, status: 'all', limit: 100, expand: SUBSCRIPTION_DETAILS }),
                    stripe.invoices.list({ customer, limit: 100, expand: INVOICE_DETAILS }),
                ]);
                subscriptions.push(...s.data);
                invoices.push(...i.data);
            }
        } catch (error) {
            console.error('Could not read billing details from Stripe:', error);
            fromStripe = false;
        }
    }
    return { ...familyBilling(user, { subscriptions, invoices }), fromStripe };
}
