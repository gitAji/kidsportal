"use client";
import { useState } from "react";
import Link from "next/link";
import { WpCheckCircle } from '@/app/components/ui/glyphs';
import CookiePreferences from "../../components/cookies/CookiePreferences";
import { useConsent } from "../../utils/consent";
import { PageShell, Section, Card, ClosingPanel, Highlight, BUTTONS } from "../../components/pages/PageKit";
import { msg } from '@/app/i18n/msg';
import { useT } from '@/app/i18n';
import { CookieIcon, LinkOutIcon, RefreshIcon } from '@/app/components/ui/Drawings';

export default function CookiePageContent() {
  const tr = useT();
  const consent = useConsent();
  const [saved, setSaved] = useState(false);

  return (
    <PageShell
      current="/cookies"
      label={msg("Cookie Settings")}
      icon={CookieIcon}
      title={<>{tr("Cookie")}{' '}<Highlight>{tr("settings")}</Highlight></>}
      intro={msg("Cookies and browser storage are small pieces of information kept on your device. Here is everything we keep and what you can switch off.")}
    >
      <Section narrow>
        <div className="mx-auto max-w-2xl">
          {consent !== undefined && (
            <CookiePreferences key={consent?.date || "new"} consent={consent} onSaved={() => setSaved(true)} />
          )}

          <p role="status" className="mt-3 flex min-h-6 items-center gap-2 text-sm font-extrabold text-wp-green">
            {saved && <><WpCheckCircle />{' '}{tr("Saved. You can change this whenever you like.")}</>}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card icon={LinkOutIcon} tone="red" title={msg("Other sites you may visit")}>
            <p>{tr("If you choose \"Continue with Google\", or go to Stripe to pay, those services set their own cookies on their own pages.")}</p>
          </Card>
          <Card icon={RefreshIcon} tone="green" title={msg("Changing your mind")}>
            <p>{tr("Use this page or the cookie tab at the side of the screen. Switching analytics off also removes its cookies from this browser. We ask again after 12 months.")}</p>
          </Card>
        </div>
      </Section>

      <ClosingPanel title={msg("More about your data")}>
        <Link href="/privacy" className={BUTTONS.sun}>{tr("Privacy Policy")}</Link>
        <Link href="/contact" className={BUTTONS.ghost}>{tr("Contact Us")}</Link>
      </ClosingPanel>
    </PageShell>
  );
}
