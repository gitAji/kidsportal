"use client";
// Norwegian (Bokmål) version of TermsPageContent.js: change both together.
import Link from 'next/link';
import { setLocale } from '@/app/i18n';
import LegalLayout from '../../components/pages/LegalLayout';
import { PageShell, LegalSection, Highlight, BUTTONS } from '../../components/pages/PageKit';
import { BanIcon, CardIcon, CopyrightIcon, DocumentIcon, EnvelopeIcon, GavelIcon, LinkOutIcon, PersonCheckIcon, ShieldIcon } from '@/app/components/ui/Drawings';

const CONTENTS = [
  { id: "your-agreement", title: "Avtalen din" },
  { id: "account-security", title: "Kontosikkerhet" },
  { id: "one-family-one-account", title: "Én familie, én konto" },
  { id: "subscriptions-payments", title: "Abonnement og betaling" },
  { id: "digital-ownership", title: "Digitalt eierskap" },
  { id: "respectful-conduct", title: "Respektfull oppførsel" },
  { id: "third-party-links", title: "Lenker til andre nettsteder" },
  { id: "get-in-touch", title: "Ta kontakt" },
];

export default function TermsOfServicePage() {
  return (
    <PageShell
      current="/terms"
      label="Vilkår for bruk"
      icon={GavelIcon}
      title={<>Vilkår for <Highlight>bruk</Highlight></>}
      intro={<>Klare regler for et trygt og inspirerende fellesskap. Ved å bli med i WonderPupil godtar du å følge disse retningslinjene.</>}
      heroExtra={<p className="inline-block rounded-full bg-white px-4 py-2 text-sm font-extrabold text-slate-600">Gjelder fra: 1. mars 2026 · Sist oppdatert: 31. oktober 2026</p>}
    >
      <LegalLayout contents={CONTENTS}>
        <p className="rounded-2xl border-2 border-wp-sun/40 bg-wp-sun/10 p-4 text-sm font-bold text-wp-ink">
          Dette er en oversettelse. Hvis den skiller seg fra den engelske teksten, er det den engelske som gjelder.{' '}
          <button type="button" onClick={() => setLocale('en')} className="text-wp-blue underline">Read it in English</button>
        </p>
        <LegalSection id="your-agreement" index={0} title="1. Avtalen din" icon={DocumentIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Ved å bruke tjenestene våre godtar du disse vilkårene og <Link href="/privacy" className="text-wp-blue font-bold underline underline-offset-4">personvernerklæringen vår</Link>. Du må være minst 18 år eller ha uttrykkelig tillatelse fra en forelder eller foresatt for å administrere en konto på WonderPupil.
          </p>
        </LegalSection>

        <LegalSection id="account-security" index={1} title="2. Kontosikkerhet" icon={PersonCheckIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Du er portvakten til familiens eventyr. Du har ansvaret for å holde innloggingsopplysningene og PIN-kodene hemmelige. Du er ansvarlig for all aktivitet på kontoen din. Mistenker du uautorisert tilgang, må du kontakte oss umiddelbart.
          </p>
        </LegalSection>

        <LegalSection id="one-family-one-account" index={2} title="3. Én familie, én konto" icon={ShieldIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Kontoen din — og hver barneinnlogging i den, inkludert læringssonen — er kun lisensiert til bruk i din egen husstand. Du kan ikke dele foreldreinnloggingen, PIN-koden eller et barns innlogging til læringssonen med noen utenfor familien, og ingen andre enn dine egne barn kan bruke en barneprofil til å komme inn i læringssonen.
          </p>
          <div className="mt-6 rounded-3xl bg-[#f1f5ff] p-6 sm:p-7">
            <ul className="space-y-3 text-slate-700 text-sm font-bold">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>Vi overvåker IP-adressene som brukes til å logge inn på foreldre- og barnekontoer, og vi kan blokkere innlogginger fra andre IP-adresser eller steder som vi vurderer som mistenkelige.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>Et barns profil i læringssonen skal bare brukes fra din registrerte husstand — det skal ikke logges inn på den fra et annet sted av en annen person, eller fra flere ulike steder.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>Er dere på reise eller midlertidig et annet sted? Kontakt oss før dere drar, så kan vi godkjenne det nye stedet for kontoen. Innlogging fra et ikke godkjent sted uten å si fra kan føre til at innloggingen blokkeres.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue mt-2 flex-shrink-0"></span>
                <span>Kontoer som viser seg å være delt med, eller brukt av, noen utenfor den registrerte familien, vil bli stengt midlertidig eller permanent.</span>
              </li>
            </ul>
          </div>
        </LegalSection>

        <LegalSection id="subscriptions-payments" index={3} title="4. Abonnement og betaling" icon={CardIcon}>
          <div className="rounded-3xl bg-[#f1f5ff] p-6 sm:p-7 mb-6">
            <p className="text-slate-600 leading-relaxed font-medium">
              Vi tilbyr fleksible månedlige og årlige planer til barnets nysgjerrighet. Ved å velge en premiumplan godtar du de tilhørende prisene.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-4">
            {[
              "Sikre betalinger via Stripe",
              "Si opp når som helst fra oversikten din",
              "Automatisk fornyelse, så læringen ikke avbrytes",
              "Ingen skjulte gebyrer eller overraskelser"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 text-sm font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-wp-blue"></span>
                {item}
              </li>
            ))}
          </ul>
        </LegalSection>

        <LegalSection id="digital-ownership" index={4} title="5. Digitalt eierskap" icon={CopyrightIcon}>
          <p className="text-slate-600 leading-relaxed text-lg italic">
            «Hver leksjon er en skatt, hvert spill et mesterverk.»
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Alt innhold, alle figurer og alt læremateriell er beskyttet av internasjonal opphavsrett og tilhører WonderPupil alene. Du kan ikke kopiere, selge eller distribuere innholdet vårt uten skriftlig samtykke.
          </p>
        </LegalSection>

        <LegalSection id="respectful-conduct" index={5} title="6. Respektfull oppførsel" icon={BanIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Vi holder stedet trygt for barn. Vi forbeholder oss retten til å stenge kontoer som opptrer skadelig, svindler eller oppfører seg upassende på en måte som går ut over sikkerheten i fellesskapet.
          </p>
        </LegalSection>

        <LegalSection id="third-party-links" index={6} title="7. Lenker til andre nettsteder" icon={LinkOutIcon}>
          <p className="text-slate-600 leading-relaxed text-lg">
            Nettstedet vårt kan lenke til nettsteder eller tjenester som ikke eies eller kontrolleres av WonderPupil. Hvert av dem har egne vilkår og egen personvernerklæring, som er atskilt fra våre, og som vi verken skriver eller styrer.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Velger du å besøke eller bruke et lenket nettsted, gjør du det på eget ansvar og må følge det nettstedets vilkår. Vi har ikke ansvar for innholdet, reglene eller praksisen til andre nettsteder, og en lenke betyr ikke at vi går god for dem.
          </p>
        </LegalSection>

        <LegalSection id="get-in-touch" index={7} title="8. Ta kontakt" icon={EnvelopeIcon}>
          <p className="mb-6 text-lg leading-relaxed text-slate-600">
            Har du spørsmål om reglene våre eller rettighetene dine? Kundestøtten vår hjelper deg gjerne.
          </p>
          <a href="mailto:support@wonderpupil.com" className={BUTTONS.primary}>
            Send til kundestøtte
          </a>
        </LegalSection>
      </LegalLayout>
    </PageShell>
  );
}
