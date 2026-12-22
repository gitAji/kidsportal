import crypto from 'crypto';
import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { notifyAdmins, notifyUser } from '@/lib/notify';
import { sendMail } from '@/lib/mailer';

// One place for everything that happens to a support ticket, so that every
// change is logged and the right person is told. The conversation lives on the
// ticket (its owner may read it); the audit log is a subcollection that
// Firestore rules give no client access to.
export const STATUSES = ['open', 'in_progress', 'resolved', 'closed'];
export const PRIORITIES = ['low', 'medium', 'high'];
const LIMITS = { name: 100, email: 200, subject: 150, message: 4000 };
const STATUS_WORDS = { open: 'open', in_progress: 'being worked on', resolved: 'resolved', closed: 'closed' };

/** Trimmed text, or null when missing or too long. */
export function cleanText(value, field) {
    const text = typeof value === 'string' ? value.trim() : '';
    return text && text.length <= LIMITS[field] ? text : null;
}

const ref = (ticket) => `KP-${ticket.id.slice(0, 6).toUpperCase()}`;
const tickets = () => adminDb.collection('tickets');
const logEntry = (ticketRef, by, action, detail = '') =>
    ticketRef.collection('log').add({ by, action, detail, at: FieldValue.serverTimestamp() });

const toMillis = (v) => (v?.toMillis ? v.toMillis() : v ? new Date(v).getTime() || null : null);

export function ticketView(doc) {
    const t = doc.data();
    return {
        id: doc.id,
        reference: ref(doc),
        name: t.name || '',
        email: t.email || '',
        subject: t.subject || '',
        message: t.message || '',
        type: t.type || 'support',
        status: t.status || 'open',
        priority: t.priority || 'medium',
        parentUid: t.parentUid || null,
        unreadForUser: !!t.unreadForUser,
        unreadForAdmin: !!t.unreadForAdmin,
        createdAt: toMillis(t.createdAt),
        updatedAt: toMillis(t.updatedAt) || toMillis(t.createdAt),
        responses: (t.responses || []).map((r) => ({
            by: r.by, fromAdmin: r.fromAdmin !== false, message: r.message, at: toMillis(r.timestamp),
        })),
    };
}

/**
 * Creates a ticket. `uid` is null for a guest using the contact form.
 * `startedByAdmin` is the admin's email when the team writes to a user first.
 */
export async function createTicket({ uid = null, name, email, subject, message, type = 'support', startedByAdmin = null }) {
    const doc = tickets().doc(crypto.randomBytes(12).toString('hex'));
    await doc.set({
        name, email, subject, message, type,
        parentUid: uid,
        status: startedByAdmin ? 'in_progress' : 'open',
        priority: 'medium',
        openedByAdmin: !!startedByAdmin,
        unreadForUser: !!startedByAdmin,
        unreadForAdmin: !startedByAdmin,
        responses: [],
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
    });
    await logEntry(doc, startedByAdmin || email, startedByAdmin ? 'Message sent by the team' : 'Ticket opened', subject);
    const number = ref(doc);

    if (startedByAdmin) {
        await notifyUser(uid, { title: `Message from KidsPortal: ${subject}`, message: `${message}\n\nSign in to KidsPortal and open your messages to reply.` });
    } else {
        await Promise.all([
            notifyAdmins({ title: `New ${type === 'contact' ? 'contact message' : 'support ticket'} ${number}`, message: `${name} <${email}>\n${subject}\n\n${message}` }),
            uid ? notifyUser(uid, { title: `We received your ticket ${number}`, message: `Thanks, we have your message "${subject}" and will reply soon.` }) : null,
        ]);
    }
    return { id: doc.id, reference: number };
}

/** Adds a reply from the team (`admin` = their email) or from the ticket's owner. */
export async function replyToTicket(doc, { message, admin = null }) {
    const ticket = doc.data();
    const by = admin || ticket.email;
    await doc.ref.update({
        responses: FieldValue.arrayUnion({ by: admin ? 'KidsPortal team' : ticket.name, fromAdmin: !!admin, message, timestamp: new Date().toISOString() }),
        status: admin ? 'in_progress' : 'open',
        unreadForUser: !!admin,
        unreadForAdmin: !admin,
        updatedAt: FieldValue.serverTimestamp(),
    });
    await logEntry(doc.ref, by, admin ? 'Team replied' : 'Customer replied', message);
    const number = ref(doc);
    if (!admin) {
        await notifyAdmins({ title: `Reply on ticket ${number}`, message: `${ticket.name} <${ticket.email}>\n${ticket.subject}\n\n${message}` });
    } else if (ticket.parentUid) {
        await notifyUser(ticket.parentUid, { title: `Reply to your ticket ${number}`, message: `${message}\n\nSign in to KidsPortal and open your messages to answer.` });
    } else {
        // A guest has no account or dashboard, so email is the only way back.
        const sent = await sendMail({ to: ticket.email, subject: `Re: ${ticket.subject} (${number})`, text: `Hello ${ticket.name},\n\n${message}\n\n— KidsPortal` })
            .catch((err) => { console.error('Reply email failed:', err.message); return false; });
        await logEntry(doc.ref, 'system', sent ? 'Reply emailed' : 'Reply NOT emailed', ticket.email);
        return { emailed: sent };
    }
    return {};
}

export async function setTicketField(doc, field, value, by) {
    const ticket = doc.data();
    const before = ticket[field] || (field === 'status' ? 'open' : 'medium');
    if (before === value) return;
    await doc.ref.update({ [field]: value, updatedAt: FieldValue.serverTimestamp() });
    await logEntry(doc.ref, by, `${field === 'status' ? 'Status' : 'Priority'} changed`, `${before} → ${value}`);
    if (field === 'status' && ticket.parentUid && by !== ticket.email) {
        await notifyUser(ticket.parentUid, { title: `Ticket ${ref(doc)} is ${STATUS_WORDS[value]}`, message: `Your ticket "${ticket.subject}" is now ${STATUS_WORDS[value]}.` });
    }
}

export async function ticketLog(doc) {
    const snap = await doc.ref.collection('log').orderBy('at', 'asc').get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data(), at: toMillis(d.data().at) }));
}

export async function getTicket(id) {
    if (typeof id !== 'string' || !id || id.includes('/')) return null;
    const doc = await tickets().doc(id).get();
    return doc.exists ? doc : null;
}
