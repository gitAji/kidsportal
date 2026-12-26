"use client";
import Link from 'next/link';
import { useLocale, useT } from '@/app/i18n';
import TermsPageContentNb from './TermsPageContentNb';
import LegalLayout from '../../components/pages/LegalLayout';
import { PageShell, LegalSection, Highlight, BUTTONS } from '../../components/pages/PageKit';
import { BanIcon, CardIcon, CopyrightIcon, DocumentIcon, EnvelopeIcon, GavelIcon, LinkOutIcon, PersonCheckIcon, ShieldIcon } from '@/app/components/ui/Drawings';

const CONTENTS = [
  { id: "your-agreement", title: "Your Agreement" },
  { id: "account-security", title: "Account Security" },
  { id: "one-family-one-account", title: "One Family, One Account" },
  { id: "subscriptions-payments", title: "Subscriptions & Payments" },
  { id: "digital-ownership", title: "Digital Ownership" },
  { id: "respectful-conduct", title: "Respectful Conduct" },
  { id: "third-party-links", title: "Third-Party Links" },
  { id: "get-in-touch", title: "Get in Touch" },
];

export default function TermsOfServicePage() {
  const locale = useLocale();
  const tr = useT();
  if (locale === 'nb') return <TermsPageContentNb />;
  return (
    <PageShell
      current="/terms"
      label="Terms of Service"
      icon={GavelIcon}
      title={<>Terms of <Highlight>Service</Highlight></>}
      intro={<>Clear rules for a safe and inspiring community. By joining WonderPupil, you agree to follow these guidelines.</>}
      heroExtra={<><p className="inline-block rounded-full bg-white px-4 py-2 text-sm font-extrabold text-slate-600">Valid from: March 1, 2026 &middot; Last updated: October 31, 2026</p>{locale !== 'en' && <p className="mt-3 font-bold text-slate-600">{tr('This page is only available in English.')}</p>}</>}
    >
      <LegalLayout contents={CONTENTS}>
        <LegalSection id="your-agreement" index={0} title="1. Your Agreement" icon={DocumentIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            By using our services, you agree to these Terms of Service and our <Link href="/privacy" className="text-wp-blue font-bold underline underline-offset-4">Privacy Policy</Link>. You must be at least 18 years old or have the express permission of a parent or guardian to manage an account on WonderPupil.
          </p>
        </LegalSection>

        <LegalSection id="account-security" index={1} title="2. Account Security" icon={PersonCheckIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            You are the gatekeeper of your family&apos;s adventure. You are responsible for maintaining the confidentiality of your account credentials and PINs. All activities occurring under your account are your responsibility. If you suspect unauthorized access, contact us immediately.
          </p>
        </LegalSection>

        <LegalSection id="one-family-one-account" index={2} title="3. One Family, One Account" icon={ShieldIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Your account — and every child login within it, including the Learning Zone — is licensed for the exclusive use of your own household. You may not share your parent credentials, PIN, or any child&apos;s Learning Zone login with anyone outside your family, and no one other than your own children may use a child profile to access the Learning Zone.
          </p>
          <div className="mt-6 rounded-3xl bg-[#f1f5ff] p-6 sm:p-7">
            <ul className="space-y-3 text-slate-700 text-sm font-bold">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>We monitor the IP addresses used to log in to parent and child accounts, and we may block logins from other IP addresses or locations we flag as suspicious.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>A child&apos;s Learning Zone profile should only ever be used from your registered household — it should not be logged into from a different place by a different person, or logged into from multiple separate locations.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>Traveling or temporarily somewhere else? Contact us before you go so we can authorize the new location for your account. Logging in from an unapproved location without telling us may get that login blocked.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>Accounts found to be shared with, or used by, anyone outside the registered family will be suspended or permanently blocked.</span>
              </li>
            </ul>
          </div>
        </LegalSection>

        <LegalSection id="subscriptions-payments" index={3} title="4. Subscriptions & Payments" icon={CardIcon}>
          <div className="rounded-3xl bg-[#f1f5ff] p-6 sm:p-7 mb-6">
            <p className="text-slate-600 leading-relaxed font-medium">
              We offer flexible monthly and yearly plans to fuel your child&apos;s curiosity. By selecting a premium plan, you agree to the associated fees.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-4">
            {[
              "Secure Stripe-powered transactions",
              "Cancel anytime from your dashboard",
              "Automatic renewal for uninterrupted learning",
              "No hidden fees or surprise charges"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 text-sm font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue"></span>
                {item}
              </li>
            ))}
          </ul>
        </LegalSection>

        <LegalSection id="digital-ownership" index={4} title="5. Digital Ownership" icon={CopyrightIcon}>
          <p className="text-slate-600 leading-relaxed text-lg italic">
            &quot;Every lesson is a treasure, every game is a masterpiece.&quot;
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            All content, characters, and educational materials are protected by international copyright laws and remain the exclusive property of WonderPupil. You may not copy, sell, or distribute our content without written consent.
          </p>
        </LegalSection>

        <LegalSection id="respectful-conduct" index={5} title="6. Respectful Conduct" icon={BanIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            We maintain a safe harbor for children. We reserve the right to suspend any account that engages in harmful, fraudulent, or inappropriate behavior that compromises the safety of our community.
          </p>
        </LegalSection>

        <LegalSection id="third-party-links" index={6} title="7. Third-Party Links" icon={LinkOutIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Our site may link out to third-party websites or services that are not owned or controlled by WonderPupil. Each of those sites has its own terms and conditions and its own privacy policy, which are separate from ours and are not something we write or control.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            If you choose to visit or use a linked third-party site, you do so at your own discretion and must follow that site&apos;s own terms and conditions. We are not responsible for the content, policies, or practices of any third-party site, and including a link does not mean we endorse it.
          </p>
        </LegalSection>

        <LegalSection id="get-in-touch" index={7} title="8. Get in Touch" icon={EnvelopeIcon}>
          <p className="mb-6 text-lg leading-relaxed text-slate-600">
            Have questions about our rules or your rights? Our support team is here to help clarify anything.
          </p>
          <a href="mailto:support@wonderpupil.com" className={BUTTONS.primary}>
            Send to Support Team
          </a>
        </LegalSection>
      </LegalLayout>
    </PageShell>
  );
}
