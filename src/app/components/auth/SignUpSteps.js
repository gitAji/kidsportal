"use client";
import { WpCheck } from '@/app/components/ui/glyphs';
import { useT } from '@/app/i18n';

/** The bars showing how far through signing up someone is. */
export default function SignUpSteps({ labels, current }) {
    const tr = useT();
    return (
        <ol className={`mb-6 grid gap-2 ${labels.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`} aria-label={tr("Sign-up progress")}>
            {labels.map((label, i) => (
                <li key={label} aria-current={i === current ? 'step' : undefined} className="space-y-2 text-center">
                    <span className={`flex h-1.5 rounded-full ${i <= current ? 'bg-blue-600' : 'bg-slate-200'}`} />
                    <span className={`block text-xs font-bold ${i === current ? 'text-blue-700' : 'text-slate-500'}`}>
                        {i < current && <WpCheck aria-hidden className="mr-1 inline align-[-1px]" />}{tr(label)}
                    </span>
                </li>
            ))}
        </ol>
    );
}
