import Link from 'next/link';
import { PageShell, Section, Card, ClosingPanel, Highlight, BUTTONS, CARD, toneAt } from '../../components/pages/PageKit';
import { msg } from '@/app/i18n/msg';
import T from '@/app/i18n/T';
import { FamilyIcon, HeartIcon, IdeaIcon, RocketIcon } from '@/app/components/ui/Drawings';

const Values = [
    {
        icon: HeartIcon,
        title: msg("Child-First Philosophy"),
        text: msg("Every lesson, button, and interaction is designed with children's emotional and cognitive safety at its core. We don't just teach; we care."),
    },
    {
        icon: IdeaIcon,
        title: msg("Inspiring Curiosity"),
        text: msg("We believe the goal of education is to ignite a lifelong fire of curiosity. Our curriculum encourages children to ask 'why' and explore deeper."),
    },
    {
        icon: RocketIcon,
        title: msg("Future-Ready Skills"),
        text: msg("From global literacy to critical thinking, we equip children with the tools they need to lead in a rapidly evolving digital world."),
    },
    {
        icon: FamilyIcon,
        title: msg("Inclusive Community"),
        text: msg("Education is a universal right. We strive to make our portal accessible and representative of all families, everywhere."),
    },
];

export default function AboutUsPage() {
    return (
        <PageShell
            current="/about"
            label={msg("About Us")}
            icon={HeartIcon}
            title={<><T>{"Making Learning"}</T>{' '}<Highlight><T>{"Pure Magic."}</T></Highlight></>}
            intro={msg("WonderPupil was founded with a single, radical idea: that education should be as engaging as a child's favorite game.")}
        >
            <Section>
                <div className={`${CARD} p-7 sm:p-10`}>
                    <h2 className="font-learn text-3xl font-extrabold text-wp-ink sm:text-4xl"><T>{"The Story Behind"}</T>{' '}<Highlight><T>{"The Portal"}</T></Highlight></h2>
                    <p className="mt-6 text-lg font-semibold leading-relaxed text-slate-700">
                        <T>{"In 2024, a team of educators and developers stood in front of a white board with one question:"}</T>{' '}<span className="italic"><T>{"\"Why does learning feel like a chore?\""}</T></span>
                    </p>
                    <p className="mt-4 font-semibold leading-relaxed text-slate-600">
                        <T>{"We noticed that children could memorize complex game mechanics in hours but struggled with basic grammar in weeks. We realized the problem wasn't the children—it was the format. WonderPupil was built to bridge that gap, using gamification, interactivity, and emotional storytelling to teach the national curriculum."}</T>
                    </p>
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
