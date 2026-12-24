import { OFFER } from './offer';

/** The Stripe promotion code for the welcome offer, or null if it was switched off. */
export async function welcomeOfferId(stripe) {
    const find = async () => (await stripe.promotionCodes.list({ code: OFFER.code, limit: 1 })).data[0];
    let found = await find();
    if (!found) {
        try {
            const coupon = await stripe.coupons.create({ percent_off: OFFER.percent, duration: 'once', name: 'WonderPupil welcome offer' });
            found = await stripe.promotionCodes.create({ coupon: coupon.id, code: OFFER.code });
        } catch (error) {
            found = await find(); // someone else created it in the meantime
            if (!found) throw error;
        }
    }
    // A code edited to another discount would not match what the page promises.
    const coupon = typeof found.coupon === 'string' ? await stripe.coupons.retrieve(found.coupon) : found.coupon;
    return found.active && coupon.percent_off === OFFER.percent ? found.id : null;
}

export const OFFER_GONE = 'The welcome offer is no longer available. The normal price is shown now.';
