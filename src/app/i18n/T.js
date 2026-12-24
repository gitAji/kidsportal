'use client';

// Translated text for server components, which can't use the hook. Anything
// that isn't plain text (a heading with its own markup) is shown as it is.
import { useT } from './index';

export default function T({ children, values }) {
    const t = useT();
    return typeof children === 'string' ? t(children, values) : children;
}
