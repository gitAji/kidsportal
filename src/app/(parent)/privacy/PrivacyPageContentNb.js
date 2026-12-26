"use client";
// Norwegian (Bokmål) version of PrivacyPageContent.js: change both together.
import Link from 'next/link';
import { WpEdit } from '@/app/components/ui/glyphs';
import { setLocale } from '@/app/i18n';
import LegalLayout from '../../components/pages/LegalLayout';
import { PageShell, LegalSection, Highlight } from '../../components/pages/PageKit';
import { ChildSafeIcon, CookieIcon, DatabaseIcon, EyeIcon, GlobeIcon, LockIcon, PencilIcon, PersonLockIcon, ScaleIcon, ShieldIcon } from '@/app/components/ui/Drawings';

const CONTENTS = [
  { id: "introduction", title: "Innledning" },
  { id: "information-we-collect", title: "Opplysninger vi samler inn" },
  { id: "our-legal-basis-for-processing", title: "Behandlingsgrunnlag" },
  { id: "how-we-use-data", title: "Slik bruker vi opplysninger" },
  { id: "cookies-analytics", title: "Informasjonskapsler og analyse" },
  { id: "who-we-share-data-with", title: "Hvem vi deler opplysninger med" },
  { id: "how-long-we-keep-data", title: "Hvor lenge vi lagrer opplysninger" },
  { id: "childrens-privacy", title: "Barns personvern" },
  { id: "your-rights", title: "Dine rettigheter" },
  { id: "data-security", title: "Datasikkerhet" },
  { id: "policy-changes", title: "Endringer i erklæringen" },
  { id: "contact-us-complaints", title: "Kontakt oss og klage" },
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      current="/privacy"
      label="Personvernerklæring"
      icon={LockIcon}
      title={<>Personvern <Highlight>erklæring</Highlight></>}
      intro={<>Tilliten din er grunnlaget vårt. Les hvordan vi beskytter familiens digitale eventyr med sterk sikkerhet.</>}
      heroExtra={<p className="inline-block rounded-full bg-white px-4 py-2 text-sm font-extrabold text-slate-600">Sist oppdatert: 2. november 2026</p>}
    >
      <LegalLayout contents={CONTENTS}>
        <p className="rounded-2xl border-2 border-wp-sun/40 bg-wp-sun/10 p-4 text-sm font-bold text-wp-ink">
          Dette er en oversettelse. Hvis den skiller seg fra den engelske teksten, er det den engelske som gjelder.{' '}
          <button type="button" onClick={() => setLocale('en')} className="text-wp-blue underline">Read it in English</button>
        </p>
        <LegalSection id="introduction" index={0} title="1. Innledning" icon={ShieldIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Velkommen til WonderPupil («vi», «oss» eller «vår»). Vi er opptatt av å beskytte personvernet til alle brukerne våre, særlig barn. Denne personvernerklæringen forklarer hvordan vi samler inn, bruker og beskytter personopplysningene dine, og hvilke rettigheter du har. Erklæringen er utformet for å oppfylle <strong className="text-slate-900">Children&apos;s Online Privacy Protection Act (COPPA)</strong>, <strong className="text-slate-900">personvernforordningen (GDPR)</strong> for brukere i EU/EØS og Storbritannia, og tilsvarende personvernlover i de andre regionene vi betjener.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            WonderPupil er behandlingsansvarlig for personopplysningene dine. Du kan når som helst kontakte oss på{" "}
            <a href="mailto:privacy@wonderpupil.com" className="text-wp-blue font-bold underline underline-offset-4">privacy@wonderpupil.com</a>.
          </p>
        </LegalSection>

        <LegalSection id="information-we-collect" index={1} title="2. Opplysninger vi samler inn" icon={DatabaseIcon}>
          <div className="grid md:grid-cols-2 gap-8 ">
            <div className="rounded-3xl bg-[#f1f5ff] p-6 sm:p-7">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-wp-blue"></span> For foreldre/foresatte
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Kontoopplysninger:</strong>
                  <span>Navn, e-postadresse og kryptert innloggingsinformasjon.</span>
                </li>
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Betaling:</strong>
                  <span>Behandles gjennom sikre betalingsløsninger; vi lagrer aldri kortnummer.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-[#f1f5ff] p-6 sm:p-7">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-wp-red"></span> For barn
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Profil-ID:</strong>
                  <span>Kun anonyme brukernavn og avatarer. Ekte navn er ikke nødvendig.</span>
                </li>
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Kjønn:</strong>
                  <span>Valgfritt, angis av en forelder og brukes bare til å velge startfiguren og fargen.</span>
                </li>
                <li className="flex gap-3 text-slate-600 text-sm">
                  <strong className="text-slate-800 shrink-0">Fremgang:</strong>
                  <span>Leksjoner, belønninger og læringsdata til rapporter for foreldre.</span>
                </li>
              </ul>
            </div>
          </div>
        </LegalSection>

        <LegalSection id="our-legal-basis-for-processing" index={2} title="3. Behandlingsgrunnlag" icon={ScaleIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-6">
            Der GDPR gjelder, behandler vi bare personopplysninger når vi har et gyldig rettslig grunnlag:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Samtykke</strong>
              <span className="text-slate-600 text-sm">For et barns konto, gitt av forelderen eller den foresatte som oppretter den, og for valgfrie informasjonskapsler til analyse.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Avtale</strong>
              <span className="text-slate-600 text-sm">For å opprette kontoen din, drive læringsplattformen og behandle et Premium-abonnement du har tegnet.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Rettslig forpliktelse</strong>
              <span className="text-slate-600 text-sm">For å oppbevare opplysninger som kreves for skatt, fakturering og forebygging av svindel.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Berettiget interesse</strong>
              <span className="text-slate-600 text-sm">For å holde plattformen sikker og stabil, på måter som ikke går foran rettighetene dine.</span>
            </div>
          </div>
        </LegalSection>

        <LegalSection id="how-we-use-data" index={3} title="4. Slik bruker vi opplysninger" icon={EyeIcon}>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Tilpasse læringen til hvert barn",
              "Lage fremgangsrapporter til foreldre",
              "Forbedre de pedagogiske spillene",
              "Ivareta sikkerheten til kontoer og plattformen",
              "Administrere aktive abonnementer"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-wp-green/10 text-wp-ink text-sm font-bold">
                <WpEdit className="text-wp-green" />
                {item}
              </div>
            ))}
          </div>
        </LegalSection>

        <LegalSection id="cookies-analytics" index={4} title="5. Informasjonskapsler og analyse" icon={CookieIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Noe lagring i nettleseren er nødvendig: den logger deg inn og lagrer læringsfremgangen, og nettstedet virker ikke uten. Én ting er valgfri og er avslått <strong className="text-slate-900">til du tillater den</strong>: Google/Firebase Analytics. Analyse kjører aldri i barnas læringsområde. Se hele listen og endre valget ditt når som helst under <Link href="/cookies" className="text-wp-blue font-bold underline underline-offset-4">Informasjonskapsler</Link>.
          </p>
        </LegalSection>

        <LegalSection id="who-we-share-data-with" index={5} title="6. Hvem vi deler opplysninger med" icon={GlobeIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-6">
            Vi selger aldri personopplysninger. Vi deler bare det som er nødvendig med tjenesteleverandørene som hjelper oss å drive WonderPupil, og de opptrer hver under sine egne databehandlervilkår:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Google Firebase</strong>
              <span className="text-slate-500 text-sm">Innlogging, database, lagring og (med samtykke) analyse.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Stripe</strong>
              <span className="text-slate-500 text-sm">Betalingsbehandling for Premium-abonnementer.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Netlify</strong>
              <span className="text-slate-500 text-sm">Drift og levering av nettstedet.</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#f1f5ff]">
              <strong className="block text-slate-800 text-sm mb-1">Cloudflare</strong>
              <span className="text-slate-500 text-sm">Sjekker at de besøkende er mennesker, ikke roboter. Tjenesten mottar IP-adressen din og opplysninger om nettleseren.</span>
            </div>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Noen av disse leverandørene kan behandle opplysninger utenfor EU/EØS eller Storbritannia, blant annet i USA. Når det skjer, bygger vi på deres EU-standardkontrakter (Standard Contractual Clauses) eller et tilsvarende lovlig vern, slik at opplysningene dine beskyttes på samme nivå som GDPR krever.
          </p>
        </LegalSection>

        <LegalSection id="how-long-we-keep-data" index={6} title="7. Hvor lenge vi lagrer opplysninger" icon={DatabaseIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Vi lagrer konto- og fremgangsdata så lenge kontoen din er aktiv, slik at barnets læringshistorikk ikke går tapt mellom øktene. Sletter du kontoen (se rettighetene dine nedenfor), sletter vi personopplysningene dine innen 30 dager, unntatt der loven pålegger oss å oppbevare visse opplysninger lenger (for eksempel regnskapsopplysninger av skattehensyn).
          </p>
        </LegalSection>

        <LegalSection id="childrens-privacy" index={7} title="8. Barns personvern" icon={ChildSafeIcon}>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            WonderPupil bygger på én regel: et barn oppretter aldri sin egen konto. En forelder eller foresatt registrerer seg først, og hver barneprofil opprettes, administreres og samtykkes til av den forelderen — slik oppfyller vi både COPPAs krav om etterprøvbart foreldresamtykke og GDPR artikkel 8, som krever samtykke fra en forelder eller foresatt for et barns opplysninger (aldersgrensen varierer mellom EU-land, fra 13 til 16 år; modellen vår med forelderen først dekker alle disse grensene på samme måte).
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            Barneprofiler bruker et anonymt brukernavn og en avatar i stedet for barnets ekte navn, og vi samler ikke bevisst inn flere personopplysninger fra et barn enn det som trengs for å drive læringsplattformen.
          </p>
        </LegalSection>

        <LegalSection id="your-rights" index={8} title="9. Dine rettigheter" icon={PersonLockIcon}>
          <p className="text-slate-600 leading-relaxed mb-6">
            Som forelder eller foresatt har du full råderett over familiens opplysninger. Med forbehold for lokal lovgivning har du rett til:
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              "Innsyn i opplysningene", "Retting av opplysningene", "Sletting av opplysningene",
              "Begrensning av behandlingen", "Å protestere mot behandlingen", "Dataportabilitet",
              "Å trekke tilbake samtykke",
            ].map((right) => (
              <span key={right} className="px-5 py-2.5 bg-wp-sun/20 text-wp-amber rounded-full text-xs font-black uppercase tracking-widest">{right}</span>
            ))}
          </div>
          <p className="text-slate-600 leading-relaxed mb-6">
            Du kan selv slette kontoen og alle tilhørende opplysninger når som helst fra{" "}
            <Link href="/profile" className="text-wp-blue font-bold underline underline-offset-4">Profil → Kontoinnstillinger</Link>, eller bruke rettighetene ovenfor ved å kontakte oss. Vi svarer på alle henvendelser innen 30 dager.
          </p>
          <div className="rounded-3xl bg-wp-ink p-8 text-center">
            <p className="text-blue-100 mb-4 font-bold text-sm">Trenger du hjelp med opplysningene dine?</p>
            <a href="mailto:privacy@wonderpupil.com" className="inline-block px-10 py-4 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-[2px] text-xs hover:bg-wp-sun transition-all">
              Kontakt personvernteamet
            </a>
          </div>
        </LegalSection>

        <LegalSection id="data-security" index={9} title="10. Datasikkerhet" icon={LockIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Vi bruker sterk kryptering (AES-256) for å beskytte opplysningene dine når de er lagret, og SSL/TLS under overføring. Systemene våre overvåkes for å holde opplysningene til de unge elevene trygge, men ingen systemer kan garanteres 100 % sikre.
          </p>
        </LegalSection>

        <LegalSection id="policy-changes" index={10} title="11. Endringer i erklæringen" icon={PencilIcon}>
          <p className="text-slate-600 leading-relaxed">
            Vi kan oppdatere denne personvernerklæringen når vi innfører nye funksjoner. Vesentlige endringer varsler vi til foreldrenes registrerte e-postadresse. Fortsatt bruk av plattformen innebærer at de nye vilkårene godtas.
          </p>
        </LegalSection>

        <LegalSection id="contact-us-complaints" index={11} title="12. Kontakt oss og klage" icon={ShieldIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Spørsmål om erklæringen eller opplysningene dine? Send e-post til{" "}
            <a href="mailto:privacy@wonderpupil.com" className="text-wp-blue font-bold underline underline-offset-4">privacy@wonderpupil.com</a>. Er du i EU/EØS eller Storbritannia og mener at vi ikke har behandlet opplysningene dine riktig, har du også rett til å klage til tilsynsmyndigheten for personvern (i Norge: Datatilsynet).
          </p>
        </LegalSection>
      </LegalLayout>
    </PageShell>
  );
}
