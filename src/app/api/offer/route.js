import { getStripe } from '@/lib/stripe';
import { welcomeOfferId } from '@/lib/offerServer';

export const dynamic = 'force-dynamic';

/** Lets the page check the offer can be honoured before promising it. */
export async function GET() {
    try {
        return Response.json({ active: !!(await welcomeOfferId(getStripe())) });
    } catch (error) {
        console.error('Offer check error:', error);
        return Response.json({ active: false });
    }
}
