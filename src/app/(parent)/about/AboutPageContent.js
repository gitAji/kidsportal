import Link from 'next/link';
import { FaHeart, FaLightbulb, FaRocket, FaUsers } from 'react-icons/fa';
import { PageShell, Section, Card, ClosingPanel, Highlight, BUTTONS, CARD, toneAt } from '../../components/pages/PageKit';
import { msg } from '@/app/i18n/msg';
import T from '@/app/i18n/T';

const Values = [
    {
        icon: FaHeart,
        title: msg("Child-First Philosophy"),
        text: msg("Every lesson, button, and interaction is designed with children's emotional and cognitive safety at its core. We don't just teach; we care."),
    },
    {
        icon: FaLightbulb,
        title: msg("Inspiring Curiosity"),
        text: msg("We believe the goal of education is to ignite a lifelong fire of curiosity. Our curriculum encourages children to ask 'why' and explore deeper."),
    },
    {
        icon: FaRocket,
        title: msg("Future-Ready Skills"),
        text: msg("From global literacy to critical thinking, we equip children with the tools they need to lead in a rapidly evolving digital world."),
    },
    {
        icon: FaUsers,
        title: msg("Inclusive Community"),
        text: msg("Education is a universal right. We strive to make our portal accessible and representative of all families, everywhere."),
    },
];

const STATS = [
    ["10k+", msg("Global Learners")],
    ["50+", msg("Educational Experts on the team")],
];

export default function AboutUsPage() {
    return (
        <PageShell
            current="/about"
            label={msg("About Us")}
            icon={FaHeart}
            title={<><T>{"Making Learning"}</T>{' '}<Highlight><T>{"Pure Magic."}</T></Highlight></>}
            intro={msg("WonderPupil was founded with a single, radical idea: that education should be as engaging as a child's favorite game.")}
        >
            <Section>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className={`${CARD} p-7 sm:p-10 lg:col-span-2`}>
                        <h2 className="font-learn text-3xl font-extrabold text-wp-ink sm:text-4xl"><T>{"The Story Behind"}</T>{' '}<Highlight><T>{"The Portal"}</T></Highlight></h2>
                        <p className="mt-6 text-lg font-semibold leading-relaxed text-slate-700">
                            <T>{"In 2024, a team of educators and developers stood in front of a white board with one question:"}</T>{' '}<span className="italic"><T>{"\"Why does learning feel like a chore?\""}</T></span>
                        </p>
                        <p className="mt-4 font-semibold leading-relaxed text-slate-600">
                            <T>{"We noticed that children could memorize complex game mechanics in hours but struggled with basic grammar in weeks. We realized the problem wasn't the children—it was the format. WonderPupil was built to bridge that gap, using gamification, interactivity, and emotional storytelling to teach the national curriculum."}</T>
                        </p>
                    </div>
                    <ul className="grid grid-cols-2 gap-5 lg:grid-cols-1">
                        {STATS.map(([value, label], i) => (
                            <li key={label} className={`${CARD} flex flex-col items-center justify-center p-6 text-center`}>
                                <span className={`font-learn text-5xl font-extrabold ${i ? 'text-wp-red' : 'text-wp-blue'}`}>{value}</span>
                                <span className="mt-1 text-sm font-extrabold text-slate-600"><T>{label}</T></span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Section>

            <Section tint title={msg("Our Core Foundations")} intro={msg("These four pillars guide every single lesson and feature we build.")}>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {Values.map((v, i) => (
                        <Card key={v.title} icon={v.icon} tone={toneAt(i)} title={v.title}>{v.text}</Card>
                    ))}
                </div>
            </Section>

            <ClosingPanel title={msg("Ready to join the family?")}>
                <Link href="/register" className={BUTTONS.sun}><T>{"Join the Adventure"}</T></Link>
                <Link href="/help" className={BUTTONS.ghost}><T>{"How It Works"}</T></Link>
            </ClosingPanel>
        </PageShell>
    );
}
