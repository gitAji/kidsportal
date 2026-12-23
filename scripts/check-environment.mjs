// Runs before every build. On Netlify, a build that isn't the live site must
// not take real payments, and says so loudly if it points at the live database.
const LIVE_PROJECT = 'kidsportal-afc7a';
const { CONTEXT, NEXT_PUBLIC_FIREBASE_PROJECT_ID: web, FIREBASE_ADMIN_PROJECT_ID: admin } = process.env;

if (CONTEXT && !['production', 'dev'].includes(CONTEXT)) {
    const realMoney = ['STRIPE_SECRET_KEY', 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY']
        .filter((name) => /^(sk|rk|pk)_live_/.test(process.env[name] || ''));
    if (realMoney.length) {
        console.error(`Stopped: this is a test build (${CONTEXT}), but there are live Stripe keys in ${realMoney.join(" and ")}. Use test keys.`);
        process.exit(1);
    }
    if (!web || web === LIVE_PROJECT || admin === LIVE_PROJECT) {
        console.warn(`WARNING: this test build (${CONTEXT}) uses the LIVE database. See docs/environments.md.`);
    }
}
