import { OFFER } from './offer';

/** The Stripe promotion code for the welcome offer, or null if it was switched off. */
export async function welcomeOfferId(stripe) {
    const find = async () => (await stripe.promotionCodes.list({ code: OFFER.code, limit: 1 })).data[0];
    // Stripe itself turns the code down for anyone who has paid before, however
    // they enter it, including the code box on the subscription checkouts.
    const create = (coupon) => stripe.promotionCodes.create({ coupon, code: OFFER.code, restrictions: { first_time_transaction: true } });
    let found = await find();
    if (!found) {
        try {
            const coupon = await stripe.coupons.create({ percent_off: OFFER.percent, duration: 'once', name: 'WonderPupil welcome offer' });
            found = await create(coupon.id);
        } catch (error) {
            found = await find(); // someone else created it in the meantime
            if (!found) throw error;
        }
    }
    // A code edited to another discount would not match what the page promises.
    const coupon = typeof found.coupon === 'string' ? await stripe.coupons.retrieve(found.coupon) : found.coupon;
    if (!found.active || coupon.percent_off !== OFFER.percent) return null;
    if (found.restrictions?.first_time_transaction) return found.id;

    // Stripe cannot add the limit to an existing code, so the code is replaced.
    const old = found.id;
    try {
        await stripe.promotionCodes.update(old, { active: false });
        return (await create(coupon.id)).id;
    } catch (error) {
        const current = await find(); // someone else may have replaced it already
        if (current?.id !== old && current?.active) return current.id;
        await stripe.promotionCodes.update(old, { active: true }).catch(() => { });
        throw error;
    }
}

export const OFFER_GONE = 'The welcome offer is no longer available. The normal price is shown now.';
