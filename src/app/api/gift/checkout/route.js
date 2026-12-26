import { getStripe } from '@/lib/stripe';
import { safeErrorResponse } from '@/lib/apiError';
import { GIFT_CURRENCIES, GIFT_VALID_YEARS, giftAmount, giftOption } from '@/lib/giftCards';
import { OFFER_GONE, welcomeOfferId } from '@/lib/offerServer';

// Anyone can buy a gift card, so there is no sign-in here. The price is worked
// out on the server, and there is no box for promotion codes: a free-subscription
// code must not turn into free gift cards. Only the welcome offer is applied.
const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export async function POST(request) {
    try {
        const body = await request.json();
        const option = giftOption(body.months);
        const currency = text(body.currency, 3).toUpperCase();
        if (!option || !GIFT_CURRENCIES.includes(currency)) {
            return Response.json({ error: 'Choose a gift and a currency.' }, { status: 400 });
        }

        const base = process.env.NEXT_PUBLIC_BASE_URL || new URL(request.url).origin;
        const stripe = getStripe();
        const offerId = body.offer ? await welcomeOfferId(stripe) : null;
        if (body.offer && !offerId) return Response.json({ error: OFFER_GONE, offerGone: true }, { status: 409 });

        const session = await stripe.checkout.sessions.create({
            ...(offerId && { discounts: [{ promotion_code: offerId }] }),
            mode: 'payment',
            line_items: [{
                quantity: 1,
                price_data: {
                    currency: currency.toLowerCase(),
                    unit_amount: giftAmount(option.months, currency),
                    product_data: { name: `WonderPupil gift card: ${option.label} of Premium`, description: `The code is valid for ${GIFT_VALID_YEARS} years from purchase.` },
                },
            }],
            metadata: {
                type: 'gift',
                months: String(option.months),
                buyerName: text(body.buyerName, 60),
                recipientName: text(body.recipientName, 60),
                message: text(body.message, 300),
            },
            success_url: `${base}/gift/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${base}/gift`,
        });
        return Response.json({ url: session.url });
    } catch (error) {
        return safeErrorResponse('Gift checkout error:', error, "We couldn't start checkout. Please try again.");
    }
}
