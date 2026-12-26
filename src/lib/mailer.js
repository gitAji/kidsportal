import nodemailer from 'nodemailer';
import { renderEmail, LOGO_CID } from '@/lib/emailTemplate';
import { EMAIL_LOGO_BASE64 } from '@/lib/emailLogo';

// Gmail SMTP with an app password, both read from server environment
// variables. Without them mail is skipped and dashboard notifications still work.
const user = process.env.GMAIL_USER;
const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
const transport = user && pass ? nodemailer.createTransport({
    service: 'gmail', auth: { user, pass }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
}) : null;

// Every email goes out through here, so every one gets the same header and
// footer. `heading`, `code`, `action` and `giftCard` are explained in emailTemplate.js.
export async function sendMail({ to, subject, text, heading, code, action, giftCard, attachments = [] }) {
    if (!transport) {
        console.warn('Email skipped: GMAIL_USER / GMAIL_APP_PASSWORD are not set.');
        return false;
    }
    if (!to) return false;
    const body = renderEmail({ title: heading || subject, text, code, action, giftCard });
    const logo = { filename: 'wonderpupil.png', content: EMAIL_LOGO_BASE64, encoding: 'base64', cid: LOGO_CID, contentDisposition: 'inline' };
    await transport.sendMail({ from: `"WonderPupil" <${user}>`, to, subject, text: body.text, html: body.html, attachments: [logo, ...attachments] });
    return true;
}
