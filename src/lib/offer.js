// The welcome offer shown to visitors who are about to leave. Stripe holds the
// code itself (see offerServer.js); deactivating it on the Promo Codes page of
// super admin turns the whole offer off.
export const OFFER = { code: 'WELCOME20', percent: 20 };

/** An amount in the smallest unit with the offer taken off, rounded as Stripe does. */
export const withOffer = (minor) => minor - Math.round(minor * OFFER.percent / 100);

/** The same for a display price: "kr 539" becomes "kr 431.20". */
export const priceWithOffer = (price) => price.replace(/\d+(\.\d+)?/, (n) => {
    const result = withOffer(Math.round(Number(n) * 100)) / 100;
    return Number.isInteger(result) ? String(result) : result.toFixed(2);
});
