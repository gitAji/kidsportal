import Link from 'next/link';
import { FaHeart, FaLightbulb, FaRocket, FaUsers } from 'react-icons/fa';
import { PageShell, Section, Card, ClosingPanel, Highlight, BUTTONS, CARD, toneAt } from '../../components/pages/PageKit';

const Values = [
    {
        icon: FaHeart,
        title: "Child-First Philosophy",
        text: "Every lesson, button, and interaction is designed with children's emotional and cognitive safety at its core. We don't just teach; we care.",
    },
    {
        icon: FaLightbulb,
        title: "Inspiring Curiosity",
        text: "We believe the goal of education is to ignite a lifelong fire of curiosity. Our curriculum encourages children to ask 'why' and explore deeper.",
    },
    {
        icon: FaRocket,
        title: "Future-Ready Skills",
        text: "From global literacy to critical thinking, we equip children with the tools they need to lead in a rapidly evolving digital world.",
    },
    {
        icon: FaUsers,
        title: "Inclusive Community",
        text: "Education is a universal right. We strive to make our portal accessible and representative of all families, everywhere.",
    },
];

const STATS = [
    ["10k+", "Global Learners"],
    ["50+", "Educational Experts on the team"],
];

export default function AboutUsPage() {
    return (
        <PageShell
            current="/about"
            label="About Us"
            icon={FaHeart}
            title={<>Making Learning <Highlight>Pure Magic.</Highlight></>}
            intro="WonderPupil was founded with a single, radical idea: that education should be as engaging as a child's favorite game."
        >
            <Section>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className={`${CARD} p-7 sm:p-10 lg:col-span-2`}>
                        <h2 className="font-learn text-3xl font-extrabold text-wp-ink sm:text-4xl">The Story Behind <Highlight>The Portal</Highlight></h2>
                        <p className="mt-6 text-lg font-semibold leading-relaxed text-slate-700">
                            In 2024, a team of educators and developers stood in front of a white board with one question: <span className="italic">&quot;Why does learning feel like a chore?&quot;</span>
                        </p>
                        <p className="mt-4 font-semibold leading-relaxed text-slate-600">
                            We noticed that children could memorize complex game mechanics in hours but struggled with basic grammar in weeks. We realized the problem wasn&apos;t the children—it was the format. WonderPupil was built to bridge that gap, using gamification, interactivity, and emotional storytelling to teach the national curriculum.
                        </p>
                    </div>
                    <ul className="grid grid-cols-2 gap-5 lg:grid-cols-1">
                        {STATS.map(([value, label], i) => (
                            <li key={label} className={`${CARD} flex flex-col items-center justify-center p-6 text-center`}>
                                <span className={`font-learn text-5xl font-extrabold ${i ? 'text-wp-red' : 'text-wp-blue'}`}>{value}</span>
                                <span className="mt-1 text-sm font-extrabold text-slate-600">{label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Section>

            <Section tint title="Our Core Foundations" intro="These four pillars guide every single lesson and feature we build.">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {Values.map((v, i) => (
                        <Card key={v.title} icon={v.icon} tone={toneAt(i)} title={v.title}>{v.text}</Card>
                    ))}
                </div>
            </Section>

            <ClosingPanel title="Ready to join the family?">
                <Link href="/register" className={BUTTONS.sun}>Join the Adventure</Link>
                <Link href="/help" className={BUTTONS.ghost}>How It Works</Link>
            </ClosingPanel>
        </PageShell>
    );
}
