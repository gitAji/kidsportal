import { llmsText } from '@/lib/llmsContent';

export const dynamic = 'force-static';

export function GET() {
    return new Response(llmsText({ full: true }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
