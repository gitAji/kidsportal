import { NextResponse } from 'next/server';
import { createPass, humanCheckOn, passCookie } from '@/lib/humanCheck';

/** What a page needs to show the check itself: nothing while it is off. */
export function GET() {
    return NextResponse.json(humanCheckOn() ? { siteKey: process.env.TURNSTILE_SITE_KEY } : {}, { headers: { 'Cache-Control': 'no-store' } });
}

/** Asks Cloudflare whether the widget's answer is real, then hands out a pass. */
export async function POST(request) {
    if (!humanCheckOn()) return NextResponse.json({ ok: true });

    const { token } = await request.json().catch(() => ({}));
    if (typeof token !== 'string' || !token || token.length > 2048) {
        return NextResponse.json({ error: 'Missing check.' }, { status: 400 });
    }

    const ip = request.headers.get('x-nf-client-connection-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim();
    let result;
    try {
        const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: token, ...(ip && { remoteip: ip }) }),
            signal: AbortSignal.timeout(8000),
        });
        result = await res.json();
    } catch (error) {
        console.error('Human check could not reach Cloudflare:', error);
        return NextResponse.json({ error: 'The check is not available. Please try again.' }, { status: 503 });
    }
    if (!result.success) return NextResponse.json({ error: 'The check did not pass.' }, { status: 403 });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(passCookie(await createPass(request.headers.get('user-agent') || '')));
    return response;
}
