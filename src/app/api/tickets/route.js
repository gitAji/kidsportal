import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { getVerifiedUid } from '@/lib/verifyAuth';
import { cleanText, createTicket, replyToTicket, setTicketField, getTicket, ticketView } from '@/lib/tickets';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';

const HOURLY_LIMIT = 10;
const bad = (error, status = 400) => Response.json({ error }, { status });

// A signed-in user's own support tickets.
export const POST = async (req) => {
    try {
        if (!adminDb) return notConfigured('tickets');
        const uid = await getVerifiedUid(req);
        if (!uid) return bad('Please sign in.', 401);
        const body = await req.json();
        const mine = async () => (await adminDb.collection('tickets').where('parentUid', '==', uid).get()).docs;

        if (body.action === 'list') {
            const list = (await mine()).map(ticketView).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
            return Response.json({ tickets: list });
        }

        if (body.action === 'create') {
            const user = await adminAuth.getUser(uid);
            const name = cleanText(body.name, 'name') || user.displayName || user.email;
            const subject = cleanText(body.subject, 'subject');
            const message = cleanText(body.message, 'message');
            if (!subject || !message) return bad('Please fill in a subject and a message.');
            const hourAgo = Date.now() - 60 * 60 * 1000;
            const recent = (await mine()).filter((d) => d.data().createdAt?.toMillis() > hourAgo && !d.data().openedByAdmin);
            if (recent.length >= HOURLY_LIMIT) return bad('That is a lot of tickets. Please try again a little later.', 429);
            const type = body.type === 'contact' ? 'contact' : 'support';
            // The reply address is the account's own, never one typed into the form.
            return Response.json(await createTicket({ uid, name, email: user.email, subject, message, type }));
        }

        const doc = await getTicket(body.id);
        if (!doc || doc.data().parentUid !== uid) return bad('Ticket not found.', 404);

        if (body.action === 'reply') {
            const message = cleanText(body.message, 'message');
            if (!message) return bad('Please write a message.');
            // Each reply emails the team, and the conversation is one document.
            const own = (doc.data().responses || []).filter((r) => !r.fromAdmin);
            if (own.filter((r) => new Date(r.timestamp).getTime() > Date.now() - 60 * 60 * 1000).length >= HOURLY_LIMIT * 2) {
                return bad('That is a lot of replies. Please try again a little later.', 429);
            }
            if (doc.data().responses?.length >= 200) return bad('This conversation is very long. Please start a new message.', 409);
            await replyToTicket(doc, { message });
            return Response.json({ ok: true });
        }
        if (body.action === 'close') {
            await setTicketField(doc, 'status', 'closed', doc.data().email);
            return Response.json({ ok: true });
        }
        if (body.action === 'read') {
            if (doc.data().unreadForUser) await doc.ref.update({ unreadForUser: false });
            return Response.json({ ok: true });
        }
        return bad('Invalid request');
    } catch (error) {
        return safeErrorResponse('Tickets API error:', error, 'Something went wrong with your ticket.');
    }
};
