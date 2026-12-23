// A label on every build that isn't the live site, so nobody mistakes one for
// the other. Netlify sets CONTEXT at build time.
import { IS_PREVIEW_DEPLOY } from '@/lib/seo';

const LIVE_PROJECT = 'kidsportal-afc7a';

export default function TestSiteBanner() {
    if (!IS_PREVIEW_DEPLOY) return null;
    const web = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    const liveData = !web || web === LIVE_PROJECT || process.env.FIREBASE_ADMIN_PROJECT_ID === LIVE_PROJECT;
    return (
        <p className={`pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 z-[1000] rounded-b-lg px-3 py-1 text-[11px] font-black uppercase tracking-widest text-white whitespace-nowrap ${liveData ? 'bg-red-600' : 'bg-amber-600'}`}>
            {liveData ? 'Test site · LIVE data' : 'Test site'}
        </p>
    );
}
