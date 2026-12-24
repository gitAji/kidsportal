'use client';

// Tells screen readers which language the page is in. The children's area is
// still English, whatever the parent has chosen. Their sign-in page is
// translated, as a parent often helps with it.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { isChildArea } from '@/app/utils/consent';
import { useLocale } from './index';

export default function HtmlLang() {
    const locale = useLocale();
    const pathname = usePathname();
    const childArea = isChildArea(pathname) && pathname !== '/child-login';
    useEffect(() => { document.documentElement.lang = childArea ? 'en' : locale; }, [locale, childArea]);
    return null;
}
