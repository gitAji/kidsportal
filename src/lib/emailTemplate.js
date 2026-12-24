// The one design every email from WonderPupil goes out in: the logo on top, the
// message, and how to reach us underneath. Written with tables and inline styles
// because mail apps ignore most other CSS.
import { SITE_URL } from './seo';

export const CONTACT = {
    support: 'support@wonderpupil.com',
    privacy: 'privacy@wonderpupil.com',
    hours: 'Mon–Fri, 9am–6pm EST',
};
export const LOGO_CID = 'wonderpupil-logo';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
// Messages carry names and words that people typed, so nothing is trusted as HTML.
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ENTITIES[c]);

const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
const link = (href, label) => `<a href="${escape(href)}" style="color:#2563eb;text-decoration:underline;">${escape(label)}</a>`;

const paragraphs = (text) => String(text ?? '').trim().split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#334155;word-break:break-word;">${escape(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

/**
 * `action` is the button: { label, url }. Leave it out for a link to the site,
 * or pass null for none. `code` is shown large, for sign-in codes.
 */
export function renderEmail({ title, text, code, action }) {
    const button = action === null ? null : action || { label: 'Go to WonderPupil', url: SITE_URL };
    const site = SITE_URL.replace(/^https?:\/\//, '');
    const year = new Date().getFullYear();

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;${FONT}">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;">
  <tr><td align="center" style="padding:24px 24px 20px;border-bottom:4px solid #2563eb;">
    <a href="${escape(SITE_URL)}" style="text-decoration:none;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="padding-right:10px;vertical-align:middle;"><img src="cid:${LOGO_CID}" width="56" height="56" alt="" style="display:block;border:0;"></td>
        <td style="vertical-align:middle;font-size:28px;font-weight:800;letter-spacing:-0.5px;color:#14245c;">Wonder<span style="color:#2563eb;">Pupil</span></td>
      </tr></table>
    </a>
  </td></tr>
  <tr><td style="padding:32px 32px 16px;">
    <h1 style="margin:0 0 20px;font-size:22px;line-height:1.35;color:#14245c;">${escape(title)}</h1>
    ${code ? `<p style="margin:0 0 20px;padding:16px;background:#eff6ff;border-radius:12px;text-align:center;font-size:34px;font-weight:800;letter-spacing:8px;color:#14245c;">${escape(code)}</p>` : ''}
    ${paragraphs(text)}
    ${button ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 16px;"><tr><td style="background:#2563eb;border-radius:10px;">
      <a href="${escape(button.url)}" style="display:inline-block;padding:14px 26px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;">${escape(button.label)}</a>
    </td></tr></table>` : ''}
  </td></tr>
  <tr><td align="center" style="padding:24px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:13px;line-height:1.8;color:#64748b;">
    <strong style="color:#14245c;">WonderPupil</strong><br>
    Help: ${link(`mailto:${CONTACT.support}`, CONTACT.support)}<br>
    Privacy: ${link(`mailto:${CONTACT.privacy}`, CONTACT.privacy)}<br>
    Support hours: ${escape(CONTACT.hours)}<br>
    ${link(SITE_URL, site)} &nbsp;·&nbsp; ${link(`${SITE_URL}/privacy`, 'Privacy Policy')} &nbsp;·&nbsp; ${link(`${SITE_URL}/terms`, 'Terms')}<br>
    © ${year} WonderPupil
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

    const plain = [
        String(text ?? '').trim(),
        action ? `${action.label}: ${action.url}` : null,
        `--\nWonderPupil · ${SITE_URL}\nHelp: ${CONTACT.support}\nPrivacy: ${CONTACT.privacy}\nSupport hours: ${CONTACT.hours}`,
    ].filter(Boolean).join('\n\n');

    return { html, text: plain };
}
