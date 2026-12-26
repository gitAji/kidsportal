import { getStripe } from '@/lib/stripe';
import { adminDb } from '@/lib/firebaseAdmin';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';
import { issueGiftCard } from '@/lib/giftServer';

// The buyer's success page. The checkout session id is long, random and only in
// their own address bar, so it is what proves the purchase is theirs.
export async function POST(request) {
    try {
        if (!adminDb) return notConfigured('gift/order');
        const { sessionId } = await request.json();
        const missing = () => Response.json({ error: "We couldn't find that purchase." }, { status: 404 });
        if (typeof sessionId !== 'string' || !/^cs_\w{6,200}$/.test(sessionId)) return missing();

        const session = await getStripe().checkout.sessions.retrieve(sessionId).catch((error) => {
            if (error.code === 'resource_missing') return null;
            throw error;
        });
        if (session?.metadata?.type !== 'gift') return missing();

        const card = await issueGiftCard(session);
        if (!card) return Response.json({ pending: true });
        const { code, months, buyerName, recipientName, message, buyerEmail } = card;
        return Response.json({ code, months, buyerName, recipientName, message, buyerEmail, expiresAt: card.expiresAt?.toMillis() || null });
    } catch (error) {
        return safeErrorResponse('Gift order error:', error, "We couldn't load your gift card. Refresh the page to try again.");
    }
}
