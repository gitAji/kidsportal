import { adminDb } from '@/lib/firebaseAdmin';
import { Timestamp } from 'firebase-admin/firestore';
import { cleanText, createTicket } from '@/lib/tickets';
import { safeErrorResponse } from '@/lib/apiError';

// Public contact form for visitors who are not signed in. Because anyone can
// call it, it never emails the address typed in, and it is rate limited.
const PER_EMAIL = 3;
const PER_HOUR = 30;

export const POST = async (req) => {
    try {
        const body = await req.json();
        // Hidden field people never see; form-filling bots do.
        if (body.website) return Response.json({ reference: 'KP-000000' });

        const name = cleanText(body.name, 'name');
        const email = cleanText(body.email, 'email')?.toLowerCase();
        const subject = cleanText(body.subject, 'subject');
        const message = cleanText(body.message, 'message');
        if (!name || !email || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !subject || !message) {
            return Response.json({ error: 'Please fill in your name, a valid email, a subject and a message.' }, { status: 400 });
        }
        if (!adminDb) return Response.json({ error: 'The contact form is unavailable right now.' }, { status: 500 });

        const recent = (await adminDb.collection('tickets')
            .where('createdAt', '>', Timestamp.fromMillis(Date.now() - 60 * 60 * 1000)).get())
            .docs.map((d) => d.data()).filter((t) => !t.parentUid);
        if (recent.length >= PER_HOUR || recent.filter((t) => t.email === email).length >= PER_EMAIL) {
            return Response.json({ error: 'Too many messages just now. Please try again in an hour.' }, { status: 429 });
        }

        const { reference } = await createTicket({ name, email, subject, message, type: 'contact' });
        return Response.json({ reference });
    } catch (error) {
        return safeErrorResponse('Contact API error:', error, 'Your message could not be sent. Please try again.');
    }
};
