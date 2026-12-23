import Link from 'next/link';
import ContactForm from '../../components/support/ContactForm';
import { FaEnvelope, FaTicketAlt, FaClock, FaArrowRight } from 'react-icons/fa';
import { PageShell, Section, IconNode, ClosingPanel, Highlight, BUTTONS, CARD } from '../../components/pages/PageKit';

export default function ContactPage() {
  return (
    <PageShell
      current="/contact"
      label="Contact Us"
      icon={FaEnvelope}
      title={<>Get in <Highlight>Touch</Highlight></>}
      intro="Have a question about a lesson or your subscription? We're here to help you and your little learner every step of the way."
    >
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-5">
          <div className={`${CARD} p-6 sm:p-10 lg:col-span-3`}>
            <ContactForm />
          </div>

          <div className="space-y-6 lg:col-span-2">
            <a href="mailto:support@wonderpupil.com" className={`${CARD} flex gap-6 p-7 transition hover:-translate-y-0.5 hover:border-wp-blue/40`}>
              <IconNode icon={FaEnvelope} tone="blue" />
              <span className="min-w-0">
                <span className="block font-learn text-xl font-extrabold text-wp-ink">Email Us</span>
                <span className="block break-words font-extrabold text-wp-blue">support@wonderpupil.com</span>
                <span className="mt-1 block font-semibold text-slate-600">Drop us a line anytime — we typically reply within one business day.</span>
              </span>
            </a>

            <div className={`${CARD} flex gap-6 p-7`}>
              <IconNode icon={FaTicketAlt} tone="red" />
              <div className="min-w-0">
                <h2 className="font-learn text-xl font-extrabold text-wp-ink">Open a Support Ticket</h2>
                <p className="mt-1 font-semibold text-slate-600">
                  For registered users: sign in for account-specific help with your child&apos;s progress, billing, or profile.
                </p>
                <Link href="/support" className={`${BUTTONS.secondary} mt-4`}>
                  Open a Ticket <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </div>

            <div className={`${CARD} flex items-center gap-6 p-7`}>
              <IconNode icon={FaClock} tone="yellow" />
              <div>
                <h2 className="font-learn text-xl font-extrabold text-wp-ink">Support Hours</h2>
                <p className="font-bold text-slate-600">Mon–Fri, 9am–6pm EST</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <ClosingPanel title="Looking for immediate answers?" text="Most questions are already answered in the Help Center.">
        <Link href="/help" className={BUTTONS.sun}>Visit the Help Center</Link>
      </ClosingPanel>
    </PageShell>
  );
}
