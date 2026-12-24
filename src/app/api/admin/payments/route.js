import { adminDb } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';
import { getStripe } from '@/lib/stripe';
import { sendMail } from '@/lib/mailer';
import { INVOICE_DETAILS, SUBSCRIPTION_DETAILS, familyBilling, customerIds, invoiceView, stripeReady } from '@/lib/billingDetails';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';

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
        customerIds(u).forEach((id) => byCustomer.set(id, info));
    });

    if (!stripeReady()) {
        const snap = await adminDb.collectionGroup('payments').get();
        const payments = snap.docs.map((d) => {
            const p = d.data();
            const user = users.get(d.ref.parent.parent.id) || {};
            return {
                id: p.invoiceId || d.id, number: p.invoiceId || d.id, date: p.paymentDate?.toMillis?.() || null,
                status: p.status, amount: p.amountPaid || 0, currency: (p.currency || 'usd').toUpperCase(),
                uid: user.uid || null, email: user.email || '', name: user.name || '',
                url: p.hostedInvoiceUrl || null, pdf: null, how: null, promo: null,
            };
        });
        return { payments, source: 'saved records (Stripe is not connected)', truncated: false };
    }

    const invoices = await getStripe().invoices.list({ limit: 100, expand: INVOICE_DETAILS }).autoPagingToArray({ limit: MAX_INVOICES });
    const payments = invoices.map((inv) => {
        const customer = typeof inv.customer === 'string' ? inv.customer : inv.customer?.id;
        const user = byCustomer.get(customer) || {};
        return {
            ...invoiceView(inv),
            uid: user.uid || null,
            email: inv.customer_email || user.email || '',
            name: inv.customer_name || user.name || '',
        };
    });
    return { payments, source: 'Stripe', truncated: invoices.length === MAX_INVOICES };
}

// One row per family that pays, paid before, used a code or was given access.
async function listFamilies() {
    const users = (await adminDb.collection('users').get()).docs.map((d) => ({ uid: d.id, data: d.data() }));
    let subscriptions = [];
    let invoices = [];
    if (stripeReady()) {
        const stripe = getStripe();
        [subscriptions, invoices] = await Promise.all([
            stripe.subscriptions.list({ status: 'all', limit: 100, expand: SUBSCRIPTION_DETAILS }).autoPagingToArray({ limit: MAX_INVOICES }),
            stripe.invoices.list({ limit: 100, expand: INVOICE_DETAILS }).autoPagingToArray({ limit: MAX_INVOICES }),
        ]);
    }
    const group = (list) => list.reduce((map, item) => {
        const id = typeof item.customer === 'string' ? item.customer : item.customer?.id;
        return map.set(id, [...(map.get(id) || []), item]);
    }, new Map());
    const subsBy = group(subscriptions);
    const billsBy = group(invoices);

    const families = users.map(({ uid, data }) => {
        const ids = customerIds(data);
        const billing = familyBilling(data, {
            subscriptions: ids.flatMap((id) => subsBy.get(id) || []),
            invoices: ids.flatMap((id) => billsBy.get(id) || []),
        });
        const last = billing.payments.find((p) => p.status === 'paid');
        delete billing.payments;
        return {
            ...billing,
            uid,
            email: data.email || '',
            name: data.displayName || data.firstName || '',
            lastPayment: last ? { amount: last.amount, currency: last.currency } : null,
        };
    }).filter((f) => ['paid', 'granted', 'gift'].includes(f.access) || f.addOn || f.lastPayment || f.codesUsed.length || f.status === 'canceled');
    families.sort((a, b) => (b.renewsAt || b.grantedAt || 0) - (a.renewsAt || a.grantedAt || 0));
    return { families, fromStripe: stripeReady() };
}

export const POST = async (req) => {
    try {
        if (!adminDb) return notConfigured('admin/payments');
        const admin = await verifySuperAdmin(req);
        if (!admin) return bad('Unauthorized.', 401);
        const body = await req.json();

        if (body.action === 'list') {
            const report = await listPayments();
            report.payments.sort((a, b) => (b.date || 0) - (a.date || 0));
            return Response.json(report);
        }

        if (body.action === 'families') return Response.json(await listFamilies());

        if (body.action === 'email') {
            if (typeof body.invoiceId !== 'string' || !body.invoiceId.startsWith('in_')) return bad('That invoice cannot be emailed.');
            const inv = await getStripe().invoices.retrieve(body.invoiceId);
            if (!inv.invoice_pdf) return bad('Stripe has no PDF for this invoice yet.');
            const to = String(body.to || inv.customer_email || '').trim();
            if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(to)) return bad('Please enter one valid email address.');
            const number = inv.number || inv.id;
            const sent = await sendMail({
                to,
                subject: `Your WonderPupil invoice ${number}`,
                text: `Hello,\n\nYour invoice ${number} is attached.\n\n— WonderPupil`,
                action: inv.hosted_invoice_url ? { label: 'View invoice', url: inv.hosted_invoice_url } : undefined,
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
