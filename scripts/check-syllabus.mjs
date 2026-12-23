// Flags syllabus pages that changed since they were last looked at.
// It does not judge the lessons: someone reads the change and decides.
//   node scripts/check-syllabus.mjs            report changes (exit 2 if any)
//   node scripts/check-syllabus.mjs --accept   record the pages as looked at
import fs from 'node:fs';
import crypto from 'node:crypto';

const arg = (name) => {
    const i = process.argv.indexOf(name);
    return i > -1 ? process.argv[i + 1] : undefined;
};
const file = arg('--sources') || new URL('../curriculum/sources.json', import.meta.url);
const sources = JSON.parse(fs.readFileSync(file, 'utf8'));
const accept = process.argv.includes('--accept');

const hash = (text) => crypto.createHash('sha256').update(text).digest('hex').slice(0, 16);

async function get(url) {
    const res = await fetch(url, {
        headers: { 'user-agent': 'syllabus-check/1.0', accept: 'text/html,application/json' },
        signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`the page answered ${res.status}`);
    return res;
}

// A page's linked documents say more about a syllabus than its wording does.
// Without any, fall back to the text, leaving out menus, scripts and footers.
function pageFingerprint(html, url) {
    const documents = [...html.matchAll(/href=["']([^"'#]+\.(?:pdf|docx?)(?:\?[^"']*)?)["']/gi)]
        .map(m => new URL(m[1], url).pathname);
    if (documents.length) return `documents:${hash([...new Set(documents)].sort().join('\n'))}`;

    const body = html.match(/<main[\s\S]*<\/main>/i)?.[0] || html;
    const text = body
        .replace(/<(script|style|noscript|nav|header|footer|svg|form)\b[\s\S]*?<\/\1>/gi, ' ')
        .replace(/<!--[\s\S]*?-->|<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (text.length < 200) throw new Error('the page has too little text to compare');
    return `text:${hash(text)}`;
}

async function fingerprint({ type, url }) {
    if (type === 'govuk') {
        // GOV.UK records when a document last changed in a meaningful way.
        const { origin, pathname } = new URL(url);
        const data = await (await get(`${origin}/api/content${pathname}`)).json();
        if (!data.public_updated_at) throw new Error('no update date on the page');
        return `updated:${data.public_updated_at}`;
    }
    return pageFingerprint(await (await get(url)).text(), url);
}

const today = new Date().toISOString().slice(0, 10);
const results = await Promise.all(sources.map(async (source) => {
    // The site turns automated requests away, so a person has to open it.
    if (source.type === 'manual') return { source, status: 'manual' };
    try {
        const now = await fingerprint(source);
        const status = !source.fingerprint ? 'new' : source.fingerprint === now ? 'same' : 'changed';
        return { source, now, status };
    } catch (error) {
        return { source, status: 'failed', reason: error.cause?.code || error.message };
    }
}));

if (accept) {
    for (const { source, now } of results) {
        if (now) Object.assign(source, { fingerprint: now, checked: today });
    }
    fs.writeFileSync(file, `${JSON.stringify(sources, null, 2)}\n`);
}

const headings = { changed: 'Changed', failed: 'Could not be checked', new: 'Not looked at yet', manual: 'Check by hand', same: 'Unchanged' };
const line = ({ source, status, now, reason }) =>
    `- **${source.name}** (${source.usedFor}): ${source.url}` +
    (status === 'failed' ? `\n  ${reason}` : now ? `\n  \`${source.id} ${now}\`` : '');
const report = Object.entries(headings)
    .map(([status, title]) => {
        const rows = results.filter(r => r.status === status);
        return rows.length ? `## ${title}\n\n${rows.map(line).join('\n')}` : '';
    })
    .filter(Boolean)
    .join('\n\n') + '\n';

console.log(report);
if (arg('--report')) fs.writeFileSync(arg('--report'), report);
if (process.env.GITHUB_ACTIONS) {
    const summary = results.map(r => `${r.source.id} ${r.status} ${r.now || r.reason || ''}`).join('%0A');
    console.log(`::notice title=Syllabus check::${summary}`);
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}

if (!accept && results.some(r => !['same', 'manual'].includes(r.status))) process.exitCode = 2;
