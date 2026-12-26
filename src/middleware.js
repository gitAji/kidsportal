// Keeps robots out: every page and API call needs a pass from the Cloudflare
// human check, except for Google and Meta reading the public pages. Does nothing
// until both keys are set (see humanCheck.js).
import { NextResponse } from 'next/server';
import { HUMAN_COOKIE, PASS_SECONDS, crawlerMayRead, createPass, humanCheckOn, passCookie, passSecondsLeft } from '@/lib/humanCheck';
import { humanCheckPage } from '@/lib/humanCheckPage';

// Reached by machines on purpose: Stripe's payment notices, uptime checks,
// domain verification, and the robots file that tells crawlers to stay out.
const OPEN = ['/api/stripe/webhook', '/api/health', '/api/human-check', '/robots.txt'];

export async function middleware(request) {
    const { pathname } = request.nextUrl;
    if (!humanCheckOn() || OPEN.includes(pathname) || pathname.startsWith('/.well-known/')) return NextResponse.next();

    const userAgent = request.headers.get('user-agent') || '';
    if (crawlerMayRead(request.method, pathname, userAgent)) return NextResponse.next();

    const left = await passSecondsLeft(request.cookies.get(HUMAN_COOKIE)?.value, userAgent);
    if (left) {
        const response = NextResponse.next();
        // Someone still using the site is not asked again halfway through.
        if (left < PASS_SECONDS / 2) response.cookies.set(passCookie(await createPass(userAgent)));
        return response;
    }

    if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Please reload the page to confirm you are human.' }, { status: 403 });
    }
    return new NextResponse(humanCheckPage(process.env.TURNSTILE_SITE_KEY), {
        status: 403,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    });
}

export const config = {
    matcher: ['/api/:path*', '/((?!_next/|.*\\.(?:png|jpe?g|gif|svg|webp|ico|css|js|woff2?|mp3|wav|ogg|mp4|json|mjs|wasm|zip)$).*)'],
};
