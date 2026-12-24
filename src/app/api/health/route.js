// Says whether the server can check sign-ins, without showing any setting.
// Open /api/health after a deploy, or when logins fail.
import { adminDb, WEB_PROJECT_ID } from '@/lib/firebaseAdmin';

export const dynamic = 'force-dynamic';

const NEEDED = ['FIREBASE_ADMIN_PROJECT_ID', 'FIREBASE_ADMIN_CLIENT_EMAIL', 'FIREBASE_ADMIN_PRIVATE_KEY'];
let last = { at: 0 };

async function findProblem() {
    if (!NEEDED.every((name) => process.env[name])) return 'admin-credentials-missing';
    const project = process.env.FIREBASE_ADMIN_PROJECT_ID.trim().replace(/^["']|["'],?$/g, '');
    if (project !== WEB_PROJECT_ID) return 'admin-key-is-for-another-project';
    if (!adminDb) return 'admin-private-key-unreadable';
    try {
        await adminDb.doc('health/ping').get();
    } catch (error) {
        console.error('Health check: the database refused the server key.', error.message);
        return 'database-refused-the-server-key';
    }
    return null;
}

export async function GET() {
    // One database read a minute at most, however often this is opened.
    if (Date.now() - last.at > 60000) last = { at: Date.now(), problem: await findProblem() };
    const { problem } = last;
    return Response.json(problem ? { ok: false, problem } : { ok: true }, {
        status: problem ? 503 : 200,
        headers: { 'Cache-Control': 'no-store' },
    });
}
