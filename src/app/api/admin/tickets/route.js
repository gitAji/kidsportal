import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';
import {
    cleanText, createTicket, replyToTicket, setTicketField, getTicket, ticketView, ticketLog, STATUSES, PRIORITIES,
} from '@/lib/tickets';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';

const bad = (error, status = 400) => Response.json({ error }, { status });

export const POST = async (req) => {
    try {
        if (!adminDb) return notConfigured('admin/tickets');
        const admin = await verifySuperAdmin(req);
        if (!admin) return bad('Unauthorized.', 401);
        const body = await req.json();

        if (body.action === 'list') {
            const snap = await adminDb.collection('tickets').get();
            const tickets = snap.docs.map(ticketView).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
            return Response.json({ tickets });
        }

        // The full history of every ticket, for the CSV download.
        if (body.action === 'export') {
            const snap = await adminDb.collection('tickets').get();
            const rows = await Promise.all(snap.docs.map(async (d) => ({ ...ticketView(d), log: await ticketLog(d) })));
            return Response.json({ tickets: rows });
        }

        // The team writes to a user first.
        if (body.action === 'start') {
            const email = cleanText(body.email, 'email')?.toLowerCase();
            const subject = cleanText(body.subject, 'subject');
            const message = cleanText(body.message, 'message');
            if (!email || !subject || !message) return bad('Please fill in the email, subject and message.');
            const user = await adminAuth.getUserByEmail(email).catch(() => null);
            if (!user) return bad('No account uses that email address.', 404);
            return Response.json(await createTicket({
                uid: user.uid, name: user.displayName || email, email, subject, message, type: 'message', startedByAdmin: admin.email,
            }));
        }

        const doc = await getTicket(body.id);
        if (!doc) return bad('Ticket not found.', 404);

        if (body.action === 'open') {
            if (doc.data().unreadForAdmin) await doc.ref.update({ unreadForAdmin: false });
            return Response.json({ log: await ticketLog(doc) });
        }
        if (body.action === 'reply') {
            const message = cleanText(body.message, 'message');
            if (!message) return bad('Please write a message.');
            return Response.json({ ok: true, ...(await replyToTicket(doc, { message, admin: admin.email })) });
        }
        if (body.action === 'status' && STATUSES.includes(body.value)) {
            await setTicketField(doc, 'status', body.value, admin.email);
            return Response.json({ ok: true });
        }
        if (body.action === 'priority' && PRIORITIES.includes(body.value)) {
            await setTicketField(doc, 'priority', body.value, admin.email);
            return Response.json({ ok: true });
        }
        return bad('Invalid request');
    } catch (error) {
        return safeErrorResponse('Admin tickets API error:', error, 'The ticket action failed.');
    }
};
