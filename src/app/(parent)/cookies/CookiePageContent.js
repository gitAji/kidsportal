"use client";
import { useState } from "react";
import Link from "next/link";
import { FaCheckCircle, FaCookieBite, FaExternalLinkAlt, FaSyncAlt } from "react-icons/fa";
import CookiePreferences from "../../components/cookies/CookiePreferences";
import { useConsent } from "../../utils/consent";
import { PageShell, Section, Card, ClosingPanel, Highlight, BUTTONS } from "../../components/pages/PageKit";

export default function CookiePageContent() {
  const consent = useConsent();
  const [saved, setSaved] = useState(false);

  return (
    <PageShell
      current="/cookies"
      label="Cookie Settings"
      icon={FaCookieBite}
      title={<>Cookie <Highlight>settings</Highlight></>}
      intro="Cookies and browser storage are small pieces of information kept on your device. Here is everything we keep and what you can switch off."
    >
      <Section narrow>
        <div className="mx-auto max-w-2xl">
          {consent !== undefined && (
            <CookiePreferences key={consent?.date || "new"} consent={consent} onSaved={() => setSaved(true)} />
          )}

          <p role="status" className="mt-3 flex min-h-6 items-center gap-2 text-sm font-extrabold text-wp-green">
            {saved && <><FaCheckCircle /> Saved. You can change this whenever you like.</>}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card icon={FaExternalLinkAlt} tone="red" title="Other sites you may visit">
            <p>If you choose &quot;Continue with Google&quot;, or go to Stripe to pay, those services set their own cookies on their own pages.</p>
          </Card>
          <Card icon={FaSyncAlt} tone="green" title="Changing your mind">
            <p>Use this page or the cookie tab at the side of the screen. Switching analytics off also removes its cookies from this browser. We ask again after 12 months.</p>
          </Card>
        </div>
      </Section>

      <ClosingPanel title="More about your data">
        <Link href="/privacy" className={BUTTONS.sun}>Privacy Policy</Link>
        <Link href="/contact" className={BUTTONS.ghost}>Contact Us</Link>
      </ClosingPanel>
    </PageShell>
  );
}
