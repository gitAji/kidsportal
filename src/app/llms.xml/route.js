import { llmsXml } from '@/lib/llmsContent';

export const dynamic = 'force-static';

export function GET() {
    return new Response(llmsXml(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
