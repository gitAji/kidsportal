// src/app/api/stripe/verify-session/route.js
import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { adminDb } from '@/lib/firebaseAdmin';
import { Timestamp } from 'firebase-admin/firestore';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { safeErrorResponse } from '@/lib/apiError';
import { notifyUpgrade } from '@/lib/notify';

export async function POST(request) {
    try {
        const { sessionId, uid: clientUid } = await request.json();

        if (!sessionId) return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 });

        const stripe = getStripe();
        const session = await stripe.checkout.sessions.retrieve(sessionId, {
            expand: ['subscription', 'subscription.default_payment_method', 'invoice']
        });

        if (session.payment_status === 'paid' || session.status === 'complete') {
            const subscription = session.subscription;
            const invoice = session.invoice;

            // Trust the uid Stripe already has on file for this session (set server-side
            // when we created the checkout session) over whatever the client claims —
            // otherwise anyone who gets hold of a completed sessionId (e.g. from a
            // browser Referer header or shared screenshot) could call this endpoint
            // with their own uid and grant themselves premium off someone else's payment.
            const metadataUid = session.metadata?.firebaseUid || (typeof subscription !== 'string' ? subscription.metadata?.firebaseUid : null);
            let firebaseUid = metadataUid;
            if (!firebaseUid && clientUid) {
                // No metadata to fall back on — only trust the client-supplied uid if
                // the caller can actually prove they are that signed-in user.
                const verifiedUid = await getVerifiedUid(request);
                if (verifiedUid && verifiedUid === clientUid) {
                    firebaseUid = clientUid;
                }
            }

            if (firebaseUid && adminDb) {
                const userRef = adminDb.doc(`users/${firebaseUid}`);
                const userSnap = await userRef.get();
                const userData = userSnap.data() || {};

                // 1. Record the payment if we have an invoice
                if (invoice && typeof invoice !== 'string') {
                    const paymentRef = adminDb.collection(`users/${firebaseUid}/payments`).doc(invoice.id);
                    const paymentSnap = await paymentRef.get();

                    if (!paymentSnap.exists) {
                        console.log(`VerifySession: Recording manual payment ${invoice.id}`);
                        await paymentRef.set({
                            invoiceId: invoice.id,
                            amountPaid: invoice.amount_paid / 100,
                            currency: invoice.currency,
                            status: invoice.status,
                            hostedInvoiceUrl: invoice.hosted_invoice_url,
                            paymentDate: Timestamp.now(),
                            subscriptionId: invoice.subscription,
                            billingReason: invoice.billing_reason,
                        });
                    }
                }

                // 2. Force update Firestore if it's lagging (webhook failure backup)
                const isAddOn = session.metadata?.plan === 'ai_tutor_pack';
                if (isAddOn && subscription && typeof subscription !== 'string') {
                    await userRef.set({
                        aiTutorPack: {
                            stripeSubscriptionId: subscription.id,
                            stripeCustomerId: session.customer,
                            status: subscription.status,
                            active: ['active', 'trialing'].includes(subscription.status),
                            currentPeriodEnd: Timestamp.fromMillis(subscription.current_period_end * 1000),
                            lastUpdated: Timestamp.now(),
                        },
                    }, { merge: true });
                }
                if (!isAddOn && userData.planType !== 'paid') {
                    console.log(`VerifySession: Forcing plan update for user ${firebaseUid}`);

                    const plan = session.metadata?.plan || (typeof subscription !== 'string' ? subscription.metadata?.plan : 'premium_monthly');
                    const pm = typeof subscription !== 'string' ? subscription.default_payment_method : null;
                    let cardData = null;

                    if (pm && typeof pm !== 'string' && pm.card) {
                        cardData = {
                            brand: pm.card.brand,
                            last4: pm.card.last4,
                            expiry: `${pm.card.exp_month}/${pm.card.exp_year}`
                        };
                    }

                    const subData = {
                        stripeSubscriptionId: typeof subscription === 'string' ? subscription : subscription.id,
                        stripeCustomerId: session.customer,
                        status: typeof subscription === 'string' ? 'active' : subscription.status,
                        plan: plan,
                        currentPeriodEnd: typeof subscription !== 'string' ? Timestamp.fromMillis(subscription.current_period_end * 1000) : Timestamp.now(),
                        lastUpdated: Timestamp.now(),
                    };

                    if (cardData) subData.card = cardData;

                    await userRef.set({
                        subscription: subData,
                        subscriptionStatus: subData.status,
                        subscriptionPlan: plan,
                        subscriptionExpiresAt: subData.currentPeriodEnd,
                        planType: 'paid',
                    }, { merge: true });
                }

                // Also covers a missed or delayed webhook; sends only once.
                const paidPlan = session.metadata?.plan || (typeof subscription !== 'string' ? subscription?.metadata?.plan : null);
                await notifyUpgrade(firebaseUid, paidPlan, session.id);

                return NextResponse.json({ success: true, status: 'paid' });
            }
        }

        return NextResponse.json({ success: false, status: session.payment_status });
    } catch (error) {
        return safeErrorResponse('Verify session error:', error, 'Failed to verify payment.');
    }
}
