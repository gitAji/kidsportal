"use client";
import Link from 'next/link';
import { WpEdit } from '@/app/components/ui/glyphs';
import { useLocale, useT } from '@/app/i18n';
import PrivacyPageContentNb from './PrivacyPageContentNb';
import LegalLayout from '../../components/pages/LegalLayout';
import { PageShell, LegalSection, Highlight } from '../../components/pages/PageKit';
import { ChildSafeIcon, CookieIcon, DatabaseIcon, EyeIcon, GlobeIcon, LockIcon, PencilIcon, PersonLockIcon, ScaleIcon, ShieldIcon } from '@/app/components/ui/Drawings';

const CONTENTS = [
  { id: "introduction", title: "Introduction" },
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "our-legal-basis-for-processing", title: "Our Legal Basis for Processing" },
  { id: "how-we-use-data", title: "How We Use Data" },
  { id: "cookies-analytics", title: "Cookies & Analytics" },
  { id: "who-we-share-data-with", title: "Who We Share Data With" },
  { id: "how-long-we-keep-data", title: "How Long We Keep Data" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "your-rights", title: "Your Rights" },
  { id: "data-security", title: "Data Security" },
  { id: "policy-changes", title: "Policy Changes" },
  { id: "contact-us-complaints", title: "Contact Us & Complaints" },
];

export default function PrivacyPolicyPage() {
  const locale = useLocale();
  const tr = useT();
  if (locale === 'nb') return <PrivacyPageContentNb />;
  return (
    <PageShell
      current="/privacy"
      label="Privacy Policy"
      icon={LockIcon}
      title={<>Privacy <Highlight>Policy</Highlight></>}
      intro={<>Your trust is our foundation. Learn how we safeguard your family&apos;s digital adventures with world-class security.</>}
      heroExtra={<><p className="inline-block rounded-full bg-white px-4 py-2 text-sm font-extrabold text-slate-600">Last Updated: November 2, 2026</p>{locale !== 'en' && <p className="mt-3 font-bold text-slate-600">{tr('This page is only available in English.')}</p>}</>}
    >
      <LegalLayout contents={CONTENTS}>
        <LegalSection id="introduction" index={0} title="1. Introduction" icon={ShieldIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Welcome to WonderPupil (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). We are committed to protecting the privacy of all our users, especially children. This Privacy Policy outlines how we collect, use, and protect your personal information and the rights you have concerning it. This policy is designed to comply with the <strong className="text-slate-900">Children&apos;s Online Privacy Protection Act (COPPA)</strong>, the <strong className="text-slate-900">General Data Protection Regulation (GDPR)</strong> for users in the EU/EEA and UK, and equivalent data protection laws in the other regions we serve.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            WonderPupil is the data controller responsible for your personal information. You can reach us at any time at{" "}
            <a href="mailto:privacy@wonderpupil.com" className="text-wp-blue font-bold underline underline-offset-4">privacy@wonderpupil.com</a>.
          </p>
        </LegalSection>

        <LegalSection id="information-we-collect" index={1} title="2. Information We Collect" icon={DatabaseIcon}>
          <div className="grid md:grid-cols-2 gap-8 ">
            <div className="rounded-3xl bg-[#f1f5ff] p-6 sm:p-7">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-wp-blue"></span> For Parents/Guardians
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Account Information:</strong>
                  <span>Name, email address, and encrypted credentials.</span>
                </li>
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Payment:</strong>
                  <span>Processed via secure gateways; we never store card numbers.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-[#f1f5ff] p-6 sm:p-7">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-wp-red"></span> For Children
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Profile ID:</strong>
                  <span>Anonymous usernames and avatars only. No real names required.</span>
                </li>
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Gender:</strong>
                  <span>Optional, set by a parent, and used only to choose the starting buddy and colour.</span>
                </li>
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Progress:</strong>
                  <span>Lessons, rewards, and learning metrics for parent reporting.</span>
                </li>
              </ul>
            </div>
          </div>
        </LegalSection>

        <LegalSection id="our-legal-basis-for-processing" index={2} title="3. Our Legal Basis for Processing" icon={ScaleIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-6">
            Where GDPR applies, we only process personal data when we have a valid legal basis to do so:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Consent</strong>
              <span className="text-slate-600 text-sm">For a child&apos;s account, given by the parent or guardian who creates it, and for optional analytics cookies.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Contract</strong>
              <span className="text-slate-600 text-sm">To create your account, run the learning platform, and process a Premium subscription you&apos;ve signed up for.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Legal Obligation</strong>
              <span className="text-slate-600 text-sm">To keep records required for tax, billing, and fraud-prevention purposes.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Legitimate Interest</strong>
              <span className="text-slate-600 text-sm">To keep the platform secure and reliable, in ways that don&apos;t override your rights.</span>
            </div>
          </div>
        </LegalSection>

        <LegalSection id="how-we-use-data" index={3} title="4. How We Use Data" icon={EyeIcon}>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Personalizing the learning adventure",
              "Generating progress reports for parents",
              "Improving educational game mechanics",
              "Ensuring account & platform security",
              "Managing active subscriptions"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-wp-green/10 text-wp-ink text-sm font-bold">
                <WpEdit className="text-wp-green" />
                {item}
              </div>
            ))}
          </div>
        </LegalSection>

        <LegalSection id="cookies-analytics" index={4} title="5. Cookies & Analytics" icon={CookieIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Some browser storage is essential: it signs you in and saves learning progress, and the site can&apos;t work without it. Google/Firebase Analytics is optional and stays off <strong className="text-slate-900">until you allow it</strong>. We guess your country, to show prices in your currency, from your device&apos;s time zone; nothing is sent to anyone for this. Analytics never runs in the children&apos;s learning area. See the full list and change your choice any time in <Link href="/cookies" className="text-wp-blue font-bold underline underline-offset-4">Cookie settings</Link>.
          </p>
        </LegalSection>

        <LegalSection id="who-we-share-data-with" index={5} title="6. Who We Share Data With" icon={GlobeIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-6">
            We never sell personal data. We share only what&apos;s necessary with the service providers who help us run WonderPupil, each acting under their own data-processing terms:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Google Firebase</strong>
              <span className="text-slate-500 text-sm">Authentication, database, storage, and (with consent) analytics.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Stripe</strong>
              <span className="text-slate-500 text-sm">Payment processing for Premium subscriptions.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Netlify</strong>
              <span className="text-slate-500 text-sm">Website hosting and delivery.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Cloudflare</strong>
              <span className="text-slate-500 text-sm">Checks that visitors are people, not robots. It receives your IP address and browser details.</span>
            </div>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Some of these providers may process data outside the EU/EEA or UK, including in the United States. Where that happens, we rely on their Standard Contractual Clauses or an equivalent, legally-recognised safeguard to protect your data to the same standard GDPR requires.
          </p>
        </LegalSection>

        <LegalSection id="how-long-we-keep-data" index={6} title="7. How Long We Keep Data" icon={DatabaseIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            We keep account and progress data for as long as your account is active, so your child&apos;s learning history isn&apos;t lost between sessions. If you delete your account (see your rights below), we delete your personal data within 30 days, except where we&apos;re legally required to keep certain records for longer (for example, billing records for tax purposes).
          </p>
        </LegalSection>

        <LegalSection id="childrens-privacy" index={7} title="8. Children's Privacy" icon={ChildSafeIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            WonderPupil is built around one rule: a child never creates their own account. A parent or guardian signs up first, and every child profile is created, managed, and consented to by that parent &mdash; this is how we satisfy both COPPA&apos;s verifiable-parental-consent requirement and GDPR Article 8, which requires a parent or guardian&apos;s consent for a child&apos;s data (the exact age this applies under varies by EU country, from 13 to 16; our parent-first model covers every one of those thresholds the same way).
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            Child profiles use an anonymous username and avatar rather than the child&apos;s real name, and we don&apos;t knowingly collect more personal data from a child than is needed to run the learning platform.
          </p>
        </LegalSection>

        <LegalSection id="your-rights" index={8} title="9. Your Rights" icon={PersonLockIcon}>
          <p className="text-slate-600 leading-relaxed mb-6">
            As a parent or guardian, you maintain complete sovereignty over your family&apos;s data. Subject to local law, you have the right to:
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              "Access your data", "Correct your data", "Delete your data",
              "Restrict processing", "Object to processing", "Data portability",
              "Withdraw consent",
            ].map((right) => (
              <span key={right} className="px-5 py-2.5 bg-wp-sun/20 text-wp-amber rounded-full text-xs font-black uppercase tracking-widest">{right}</span>
            ))}
          </div>
          <p className="text-slate-600 leading-relaxed mb-6">
            You can delete your account and all associated data yourself at any time from{" "}
            <Link href="/profile" className="text-wp-blue font-bold underline underline-offset-4">Profile &rarr; Account Settings</Link>, or exercise any of the rights above by contacting us. We respond to all requests within 30 days.
          </p>
          <div className="rounded-3xl bg-wp-ink p-8 text-center">
            <p className="text-blue-100 mb-4 font-bold text-sm">Need help with your data?</p>
            <a href="mailto:privacy@wonderpupil.com" className="inline-block px-10 py-4 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-[2px] text-xs hover:bg-wp-sun transition-all">
              Contact Privacy Team
            </a>
          </div>
        </LegalSection>

        <LegalSection id="data-security" index={9} title="10. Data Security" icon={LockIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            We use strong encryption (AES-256) to protect your information at rest and SSL/TLS during transit. Our systems are monitored to help keep our young learners&apos; data safe, though no system can be guaranteed 100% secure.
          </p>
        </LegalSection>

        <LegalSection id="policy-changes" index={10} title="11. Policy Changes" icon={PencilIcon}>
          <p className="text-slate-600 leading-relaxed">
            We may update this Privacy Policy as we introduce new features. We will notify you of any significant changes via your registered parent email. Your continued use of the platform constitutes acceptance of the new terms.
          </p>
        </LegalSection>

        <LegalSection id="contact-us-complaints" index={11} title="12. Contact Us & Complaints" icon={ShieldIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Questions about this policy or your data? Email us at{" "}
            <a href="mailto:privacy@wonderpupil.com" className="text-wp-blue font-bold underline underline-offset-4">privacy@wonderpupil.com</a>. If you&apos;re in the EU/EEA or UK and believe we haven&apos;t handled your data properly, you also have the right to lodge a complaint with your local data protection supervisory authority.
          </p>
        </LegalSection>
      </LegalLayout>
    </PageShell>
  );
}
