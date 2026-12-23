import Link from 'next/link';
import { FaShieldAlt, FaUserLock, FaDatabase, FaEye, FaCheck } from 'react-icons/fa';
import { SiStripe } from 'react-icons/si';
import { PageShell, Section, Card, ClosingPanel, Highlight, BUTTONS, CARD, TONES, toneAt } from '../../components/pages/PageKit';

const FEATURES = [
    {
        icon: FaEye,
        title: "100% Ad-Free",
        text: "No distractions. No manipulative marketing. We don't sell attention; we foster learning.",
    },
    {
        icon: FaUserLock,
        title: "No Unmoderated Chat",
        text: "Children cannot communicate with strangers. Our platform is a closed learning loop.",
    },
    {
        icon: FaShieldAlt,
        title: "COPPA Compliant",
        text: "Exceeding industry standards for children's online privacy and data protection.",
    },
];

const CONTROLS = [
    "Audit all activity and learning sessions",
    "Request complete data deletion instantly",
    "Customize profiles without using real names",
    "Restrict access to specific subjects or levels",
    "Export detailed progress to use outside the portal",
];

export default function SafetyHubPage() {
    return (
        <PageShell
            current="/safety"
            label="Child Safety"
            icon={FaShieldAlt}
            title={<>Your Child&apos;s Safety <Highlight>Our #1 Priority.</Highlight></>}
            intro="We've built more than a portal—we've built a fortress for young minds. Explore our safety standards and parent guarantees."
        >
            <Section>
                <div className="grid gap-6 md:grid-cols-3">
                    {FEATURES.map((f, i) => (
                        <Card key={f.title} icon={f.icon} tone={toneAt(i)} title={f.title}>{f.text}</Card>
                    ))}
                </div>
            </Section>

            <Section tint title="Parental Sovereignty" intro="We believe you should have total command over your family's digital experience. At any time, you can:">
                <div className="grid gap-8 lg:grid-cols-5">
                    <ul className={`${CARD} space-y-1 p-6 sm:p-8 lg:col-span-3`}>
                        {CONTROLS.map((item, i) => (
                            <li key={item} className="relative flex items-center gap-4 py-3 font-bold text-wp-ink">
                                {i < CONTROLS.length - 1 && <span aria-hidden="true" className="absolute left-[15px] top-1/2 h-full w-0.5 bg-wp-ink/10" />}
                                <span aria-hidden="true" className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-white ${TONES[toneAt(i)].solid}`}>
                                    <FaCheck />
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-col items-center justify-center rounded-[28px] bg-wp-ink p-8 text-center lg:col-span-2">
                        <FaDatabase aria-hidden="true" className="mb-5 text-6xl text-wp-sun" />
                        <h3 className="font-learn text-2xl font-extrabold text-white">Encrypted Store</h3>
                        <p className="mt-3 font-semibold leading-relaxed text-blue-100">
                            All data is protected by AES-256 bank-level encryption. Your family&apos;s data is as secure as a digital vault.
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
                        <h2 className="font-learn text-2xl font-extrabold text-wp-ink sm:text-3xl">PCI-DSS Compliant Payments</h2>
                        <p className="mt-3 text-lg font-semibold leading-relaxed text-slate-600">
                            We never store your credit card details. All financial transactions are handled securely by Stripe—the world&apos;s most trusted payment gateway.
                        </p>
                        <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                            {["Secured with SSL", "No Data Storage"].map((pill, i) => (
                                <span key={pill} className={`rounded-full px-4 py-2 text-sm font-extrabold ${TONES[i ? 'blue' : 'green'].chip}`}>{pill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            <ClosingPanel title="Enter The Safe Haven.">
                <Link href="/register" className={BUTTONS.sun}>Join Now Securely</Link>
                <Link href="/help" className={BUTTONS.ghost}>Ask about Safety</Link>
            </ClosingPanel>
        </PageShell>
    );
}
