import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';
import { getStripe } from '@/lib/stripe';
import { sendMail } from '@/lib/mailer';
import { safeErrorResponse } from '@/lib/apiError';

const MAX_INVOICES = 2000;
const bad = (error, status = 400) => Response.json({ error }, { status });

// Stripe is the source of truth for money, so the report reads invoices from it
// and only uses Firestore to say which account each customer belongs to.
async function listPayments() {
    const users = new Map();
    const byCustomer = new Map();
    (await adminDb.collection('users').get()).docs.forEach((d) => {
        const u = d.data();
        const info = { uid: d.id, email: u.email || '', name: u.displayName || u.firstName || '' };
        users.set(d.id, info);
        [u.subscription?.stripeCustomerId, u.aiTutorPack?.stripeCustomerId].filter(Boolean).forEach((id) => byCustomer.set(id, info));
    });

    if (!process.env.STRIPE_SECRET_KEY) {
        const snap = await adminDb.collectionGroup('payments').get();
        const payments = snap.docs.map((d) => {
            const p = d.data();
            const user = users.get(d.ref.parent.parent.id) || {};
            return {
                id: p.invoiceId || d.id, number: p.invoiceId || d.id, date: p.paymentDate?.toMillis?.() || null,
                status: p.status, amount: p.amountPaid || 0, currency: (p.currency || 'usd').toUpperCase(),
                uid: user.uid || null, email: user.email || '', name: user.name || '',
                url: p.hostedInvoiceUrl || null, pdf: null,
            };
        });
        return { payments, source: 'saved records (Stripe is not connected)', truncated: false };
    }

    const invoices = await getStripe().invoices.list({ limit: 100 }).autoPagingToArray({ limit: MAX_INVOICES });
    const payments = invoices.map((inv) => {
        const customer = typeof inv.customer === 'string' ? inv.customer : inv.customer?.id;
        const user = byCustomer.get(customer) || {};
        return {
            id: inv.id,
            number: inv.number || inv.id,
            date: inv.created * 1000,
            status: inv.status,
            amount: (inv.status === 'paid' ? inv.amount_paid : inv.amount_due) / 100,
            currency: inv.currency.toUpperCase(),
            uid: user.uid || null,
            email: inv.customer_email || user.email || '',
            name: inv.customer_name || user.name || '',
            url: inv.hosted_invoice_url || null,
            pdf: inv.invoice_pdf || null,
        };
    });
    return { payments, source: 'Stripe', truncated: invoices.length === MAX_INVOICES };
}

export const POST = async (req) => {
    try {
        const admin = await verifySuperAdmin(req);
        if (!admin || !adminDb) return bad('Unauthorized.', 401);
        const body = await req.json();

        if (body.action === 'list') {
            const report = await listPayments();
            report.payments.sort((a, b) => (b.date || 0) - (a.date || 0));
            return Response.json(report);
        }

        if (body.action === 'email') {
            if (typeof body.invoiceId !== 'string' || !body.invoiceId.startsWith('in_')) return bad('That invoice cannot be emailed.');
            const inv = await getStripe().invoices.retrieve(body.invoiceId);
            if (!inv.invoice_pdf) return bad('Stripe has no PDF for this invoice yet.');
            const to = String(body.to || inv.customer_email || '').trim();
            if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(to)) return bad('Please enter one valid email address.');
            const number = inv.number || inv.id;
            const sent = await sendMail({
                to,
                subject: `Your KidsPortal invoice ${number}`,
                text: `Hello,\n\nYour invoice ${number} is attached.${inv.hosted_invoice_url ? `\nYou can also view it online: ${inv.hosted_invoice_url}` : ''}\n\n— KidsPortal`,
                attachments: [{ filename: `invoice-${number}.pdf`, path: inv.invoice_pdf }],
            });
            if (!sent) return bad('Email is not set up yet. Add GMAIL_USER and GMAIL_APP_PASSWORD in the hosting settings.', 503);
            await adminDb.collection('invoiceEmails').add({ invoiceId: inv.id, to, by: admin.email, at: FieldValue.serverTimestamp() });
            return Response.json({ ok: true, to });
        }

        return bad('Invalid request');
    } catch (error) {
        return safeErrorResponse('Admin payments API error:', error, 'The payment request failed.');
    }
};
