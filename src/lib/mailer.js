import nodemailer from 'nodemailer';

// Gmail SMTP with an app password, both read from server environment
// variables. Without them mail is skipped and dashboard notifications still work.
const user = process.env.GMAIL_USER;
const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
const transport = user && pass ? nodemailer.createTransport({
    service: 'gmail', auth: { user, pass }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
}) : null;

export async function sendMail({ to, subject, text, attachments }) {
    if (!transport) {
        console.warn('Email skipped: GMAIL_USER / GMAIL_APP_PASSWORD are not set.');
        return false;
    }
    if (!to) return false;
    await transport.sendMail({ from: `"WonderPupil" <${user}>`, to, subject, text, attachments });
    return true;
}
