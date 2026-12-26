import Link from 'next/link';
import { WpCheck } from '@/app/components/ui/glyphs';
import { SiStripe } from 'react-icons/si';
import { PageShell, Section, Card, ClosingPanel, Highlight, BUTTONS, CARD, TONES, toneAt } from '../../components/pages/PageKit';
import { msg } from '@/app/i18n/msg';
import T from '@/app/i18n/T';
import { DatabaseIcon, EyeIcon, PersonLockIcon, ShieldIcon } from '@/app/components/ui/Drawings';

const FEATURES = [
    {
        icon: EyeIcon,
        title: msg("100% Ad-Free"),
        text: msg("No distractions. No manipulative marketing. We don't sell attention; we foster learning."),
    },
    {
        icon: PersonLockIcon,
        title: msg("No Unmoderated Chat"),
        text: msg("Children cannot communicate with strangers. Our platform is a closed learning loop."),
    },
    {
        icon: ShieldIcon,
        title: msg("COPPA Compliant"),
        text: msg("Exceeding industry standards for children's online privacy and data protection."),
    },
];

const CONTROLS = [
    msg("Audit all activity and learning sessions"),
    msg("Request complete data deletion instantly"),
    msg("Customize profiles without using real names"),
    msg("Restrict access to specific subjects or levels"),
    msg("Export detailed progress to use outside the portal"),
];

export default function SafetyHubPage() {
    return (
        <PageShell
            current="/safety"
            label={msg("Child Safety")}
            icon={ShieldIcon}
            title={<><T>{"Your Child's Safety"}</T>{' '}<Highlight><T>{"Our #1 Priority."}</T></Highlight></>}
            intro={msg("We've built more than a portal—we've built a fortress for young minds. Explore our safety standards and parent guarantees.")}
        >
            <Section>
                <div className="grid gap-6 md:grid-cols-3">
                    {FEATURES.map((f, i) => (
                        <Card key={f.title} icon={f.icon} tone={toneAt(i)} title={f.title}>{f.text}</Card>
                    ))}
                </div>
            </Section>

            <Section tint title={msg("Parental Sovereignty")} intro={msg("We believe you should have total command over your family's digital experience. At any time, you can:")}>
                <div className="grid gap-8 lg:grid-cols-5">
                    <ul className={`${CARD} space-y-1 p-6 sm:p-8 lg:col-span-3`}>
                        {CONTROLS.map((item, i) => (
                            <li key={item} className="relative flex items-center gap-4 py-3 font-bold text-wp-ink">
                                {i < CONTROLS.length - 1 && <span aria-hidden="true" className="absolute left-[15px] top-1/2 h-full w-0.5 bg-wp-ink/10" />}
                                <span aria-hidden="true" className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-white ${TONES[toneAt(i)].solid}`}>
                                    <WpCheck />
                                </span>
                                <T>{item}</T>
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-col items-center justify-center rounded-[28px] bg-wp-ink p-8 text-center lg:col-span-2">
                        <DatabaseIcon className="mb-5 h-24 w-24 text-white" />
                        <h3 className="font-learn text-2xl font-extrabold text-white"><T>{"Encrypted Store"}</T></h3>
                        <p className="mt-3 font-semibold leading-relaxed text-blue-100">
                            <T>{"All data is protected by AES-256 bank-level encryption. Your family's data is as secure as a digital vault."}</T>
                        </p>
                    </div>
                </div>
            </Section>

            <Section narrow>
                <div className={`${CARD} flex flex-col items-center gap-8 p-7 text-center sm:p-10 md:flex-row md:text-left`}>
                    <span aria-hidden="true" className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-wp-blue/10 text-5xl text-wp-blue ring-8 ring-wp-blue/10">
                        <SiStripe />
                    </span>
                    <div>
                        <h2 className="font-learn text-2xl font-extrabold text-wp-ink sm:text-3xl"><T>{"PCI-DSS Compliant Payments"}</T></h2>
                        <p className="mt-3 text-lg font-semibold leading-relaxed text-slate-600">
                            <T>{"We never store your credit card details. All financial transactions are handled securely by Stripe—the world's most trusted payment gateway."}</T>
                        </p>
                        <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                            {[msg("Secured with SSL"), msg("No Data Storage")].map((pill, i) => (
                                <span key={pill} className={`rounded-full px-4 py-2 text-sm font-extrabold ${TONES[i ? 'blue' : 'green'].chip}`}><T>{pill}</T></span>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            <ClosingPanel title={msg("Enter The Safe Haven.")}>
                <Link href="/register" className={BUTTONS.sun}><T>{"Join Now Securely"}</T></Link>
                <Link href="/help" className={BUTTONS.ghost}><T>{"Ask about Safety"}</T></Link>
            </ClosingPanel>
        </PageShell>
    );
}
