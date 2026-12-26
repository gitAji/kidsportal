import Link from 'next/link';
import ContactForm from '../../components/support/ContactForm';
import { WpArrowRight } from '@/app/components/ui/glyphs';
import { PageShell, Section, IconNode, ClosingPanel, Highlight, BUTTONS, CARD } from '../../components/pages/PageKit';
import { msg } from '@/app/i18n/msg';
import T from '@/app/i18n/T';
import { ClockIcon, EnvelopeIcon, TicketIcon } from '@/app/components/ui/Drawings';

export default function ContactPage() {
  return (
    <PageShell
      current="/contact"
      label={msg("Contact Us")}
      icon={EnvelopeIcon}
      title={<><T>{"Get in"}</T>{' '}<Highlight><T>{"Touch"}</T></Highlight></>}
      intro={msg("Have a question about a lesson or your subscription? We're here to help you and your little learner every step of the way.")}
    >
      <Section>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
          <div className={`${CARD} p-6 sm:p-10 lg:col-span-3`}>
            <ContactForm />
          </div>

          <div className="space-y-6 lg:col-span-2">
            <a href="mailto:support@wonderpupil.com" className={`${CARD} flex gap-6 p-7 transition hover:-translate-y-0.5 hover:border-wp-blue/40`}>
              <IconNode icon={EnvelopeIcon} tone="blue" />
              <span className="min-w-0">
                <span className="block font-learn text-xl font-extrabold text-wp-ink"><T>{"Email Us"}</T></span>
                <span className="block break-words font-extrabold text-wp-blue">support@wonderpupil.com</span>
                <span className="mt-1 block font-semibold text-slate-600"><T>{"Drop us a line anytime — we typically reply within one business day."}</T></span>
              </span>
            </a>

            <div className={`${CARD} flex gap-6 p-7`}>
              <IconNode icon={TicketIcon} tone="red" />
              <div className="min-w-0">
                <h2 className="font-learn text-xl font-extrabold text-wp-ink"><T>{"Open a Support Ticket"}</T></h2>
                <p className="mt-1 font-semibold text-slate-600">
                  <T>{"For registered users: sign in for account-specific help with your child's progress, billing, or profile."}</T>
                </p>
                <Link href="/support" className={`${BUTTONS.secondary} mt-4`}>
                  <T>{"Open a Ticket"}</T>{' '}<WpArrowRight className="text-xs" />
                </Link>
              </div>
            </div>

            <div className={`${CARD} flex items-center gap-6 p-7`}>
              <IconNode icon={ClockIcon} tone="yellow" />
              <div>
                <h2 className="font-learn text-xl font-extrabold text-wp-ink"><T>{"Support Hours"}</T></h2>
                <p className="font-bold text-slate-600"><T>{"Mon–Fri, 9am–6pm EST"}</T></p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <ClosingPanel title={msg("Looking for immediate answers?")} text={msg("Check our Help Center.")}>
        <Link href="/help" className={BUTTONS.sun}><T>{"Visit the Help Center"}</T></Link>
      </ClosingPanel>
    </PageShell>
  );
}
