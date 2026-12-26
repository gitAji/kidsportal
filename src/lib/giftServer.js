import { randomInt } from 'node:crypto';
import { Timestamp } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebaseAdmin';
import { claimOnce, notifyAdmins } from '@/lib/notify';
import { sendMail } from '@/lib/mailer';
import { SITE_URL } from '@/lib/seo';
import { addMonths, CODE_ALPHABET, DEFAULT_MAX_CHILDREN, formatGiftDate, formatMoney, giftEndsAt, giftExpiry, giftOption, normalizeCode } from '@/lib/giftCards';

// giftCards/{code} and giftOrders/{checkout session} are reachable only from the
// server: the Firestore rules deny everything they do not name.

const newCode = () => normalizeCode(Array.from({ length: 12 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join(''));

/**
 * The gift card for a paid checkout session, made the first time it is asked
 * for. The Stripe webhook and the success page both call this.
 */
export async function issueGiftCard(session) {
    if (session.metadata?.type !== 'gift' || session.payment_status !== 'paid') return null;
    const option = giftOption(session.metadata.months);
    if (!option) return null;

    const orderRef = adminDb.doc(`giftOrders/${session.id}`);
    const card = await adminDb.runTransaction(async (t) => {
        const order = await t.get(orderRef);
        if (order.exists) return (await t.get(adminDb.doc(`giftCards/${order.data().code}`))).data();
        const data = {
            code: newCode(),
            months: option.months,
            maxChildren: Number(session.metadata.maxChildren) || DEFAULT_MAX_CHILDREN,
            amount: session.amount_total,
            currency: session.currency.toUpperCase(),
            buyerEmail: session.customer_details?.email || session.customer_email || null,
            buyerName: session.metadata.buyerName || '',
            recipientName: session.metadata.recipientName || '',
            message: session.metadata.message || '',
            sessionId: session.id,
            status: 'active',
            createdAt: Timestamp.now(),
            expiresAt: Timestamp.fromDate(giftExpiry(new Date(), Number(session.metadata.validYears) || undefined)),
        };
        t.create(adminDb.doc(`giftCards/${data.code}`), data);
        t.set(orderRef, { code: data.code });
        return data;
    });

    if (await claimOnce(`gift_mail_${session.id}`)) {
        const paid = formatMoney(card.amount, card.currency);
        const claimUrl = `${process.env.NEXT_PUBLIC_BASE_URL || SITE_URL}/redeem?code=${card.code}`;
        // Cards sold before there was an end date have none, and keep it that way.
        const validUntil = card.expiresAt ? formatGiftDate(card.expiresAt.toDate()) : null;
        const results = await Promise.allSettled([
            sendMail({
                to: card.buyerEmail,
                subject: `Your WonderPupil gift card: ${option.label}`,
                text: [
                    `Thank you! Here is your gift card for ${option.label} of WonderPupil Premium (${paid}).`,
                    '',
                    `Gift code: ${card.code}`,
                    '',
                    'Give the code to the child\'s parent. They claim it here:',
                    claimUrl,
                    '',
                    validUntil ? `The code works once and is valid until ${validUntil}.` : 'The code works once.',
                    '',
                    '— WonderPupil',
                ].join('\n'),
                action: { label: 'Claim this gift', url: claimUrl },
                giftCard: { label: option.label, code: card.code, validUntil, to: card.recipientName, from: card.buyerName },
            }),
            notifyAdmins({ title: 'Gift card sold', message: `${card.buyerEmail || 'Someone'} bought a ${option.label} gift card (${paid}).` }),
        ]);
        results.filter((r) => r.status === 'rejected').forEach((r) => console.error('Gift card mail failed:', r.reason?.message));
    }
    return card;
}

export class GiftError extends Error {
    constructor(message, status = 400) { super(message); this.status = status; }
}

/** Uses up a code and gives the parent's family Premium for its months. */
export async function redeemGiftCard(uid, code) {
    const cardRef = adminDb.doc(`giftCards/${code}`);
    const userRef = adminDb.doc(`users/${uid}`);

    return adminDb.runTransaction(async (t) => {
        const [cardSnap, userSnap] = await t.getAll(cardRef, userRef);
        if (!userSnap.exists) throw new GiftError('Only a parent account can claim a gift card.', 403);
        if (!cardSnap.exists) throw new GiftError("We couldn't find that code. Check it and try again.", 404);
        const card = cardSnap.data();
        if (card.status === 'claimed') {
            throw new GiftError(card.claimedBy === uid ? 'You have already claimed this gift.' : 'This code has already been used.', 409);
        }
        if (card.status !== 'active') throw new GiftError('This code has been cancelled. Please contact us.', 409);
        if (card.expiresAt && card.expiresAt.toMillis() < Date.now()) {
            throw new GiftError(`This gift card expired on ${formatGiftDate(card.expiresAt.toDate())}. Please contact us.`, 409);
        }

        const user = userSnap.data();
        if (user.pilotAccess) {
            throw new GiftError('Your family already has free access from WonderPupil, so we have not used your code.', 409);
        }
        // Stripe retries an overdue payment, so that subscription is still running too.
        // Overdue accounts are not always stored with planType 'paid'.
        const paying = user.subscriptionStatus === 'past_due'
            || (user.planType === 'paid' && ['active', 'trialing'].includes(user.subscriptionStatus));
        if (paying && !user.subscription?.cancelAtPeriodEnd) {
            throw new GiftError('You already have a running subscription, so we have not used your code. Stop the renewal in Billing, then claim it: your gift starts when your paid time ends.', 409);
        }

        // Gifted time is added after whatever the family already has, so no days are lost.
        const ends = [new Date(), giftEndsAt(user)];
        if (paying) ends.push(user.subscriptionExpiresAt?.toDate());
        if (user.planType === 'free_trial') ends.push(user.trialEndDate?.toDate?.());
        const until = addMonths(new Date(Math.max(...ends.filter(Boolean).map(Number))), card.months);

        // While an earlier gift is still running, its larger child limit stays.
        const running = giftEndsAt(user) > new Date() ? user.giftAccess.maxChildren || DEFAULT_MAX_CHILDREN : 0;
        const maxChildren = Math.max(running, card.maxChildren || DEFAULT_MAX_CHILDREN);

        t.set(userRef, { giftAccess: { until: Timestamp.fromDate(until), maxChildren, lastCode: code, claimedAt: Timestamp.now() } }, { merge: true });
        t.update(cardRef, { status: 'claimed', claimedBy: uid, claimedByEmail: user.email || null, claimedAt: Timestamp.now(), accessUntil: Timestamp.fromDate(until) });
        return { months: card.months, until: until.toISOString() };
    });
}
