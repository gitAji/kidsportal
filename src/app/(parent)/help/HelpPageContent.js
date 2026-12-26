"use client";
import { useState } from "react";
import Link from "next/link";
import { WpSearch, WpEnvelope, WpChevronDown } from '@/app/components/ui/glyphs';
import BackToTop from "@/app/components/ui/BackToTop";
import { PageShell, Section, Path, ClosingPanel, Highlight, BUTTONS, CARD, TONES, toneAt } from "@/app/components/pages/PageKit";
import { faqs } from "./faqData";
import { msg } from '@/app/i18n/msg';
import { useT } from '@/app/i18n';
import { CardIcon, FamilySettingsIcon, QuestionIcon, RocketIcon, ShieldIcon } from '@/app/components/ui/Drawings';

const categories = [
  { id: "getting-started", name: msg("Journey Start"), icon: RocketIcon },
  { id: "account", name: msg("Family Settings"), icon: FamilySettingsIcon },
  { id: "billing", name: msg("Plans & Rewards"), icon: CardIcon },
  { id: "safety", name: msg("Safety Harbor"), icon: ShieldIcon },
];

const steps = [
  { title: msg("Create Account"), text: msg("Parents sign up and set up the secure learning environment.") },
  { title: msg("Add Learners"), text: msg("Create unique profiles for each child with fun avatars and custom paths.") },
  { title: msg("Dive into Lessons"), text: msg("Children explore interactive curriculum tailored to their level.") },
  { title: msg("Earn Rewards"), text: msg("Watch them grow as they collect stickers, XP, and real mastery!") },
];

function FAQItem({ faq, index, isOpen, onClick }) {
  const tr = useT();
  const tone = TONES[toneAt(index)];
  return (
    <div className={`${CARD} overflow-hidden ${isOpen ? "border-wp-blue/40" : ""}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={isOpen} className="flex min-h-[72px] w-full items-center gap-4 px-5 py-4 text-left">
          <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ${tone.solid}`} />
          <span className="flex-1 font-learn text-lg font-extrabold leading-snug text-wp-ink sm:text-xl">{tr(faq.question)}</span>
          <WpChevronDown aria-hidden="true" className={`shrink-0 text-wp-blue transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
      </h3>
      {isOpen && <p className="px-5 pb-6 pl-12 text-lg font-semibold leading-relaxed text-slate-600">{tr(faq.answer)}</p>}
    </div>
  );
}

export default function HelpPage() {
  const tr = useT();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = tr(faq.question).toLowerCase().includes(searchQuery.toLowerCase()) ||
      tr(faq.answer).toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <PageShell
      current="/help"
      label={msg("Help Centre")}
      icon={QuestionIcon}
      title={<>{tr("How can we")}{' '}<Highlight>{tr("help you today?")}</Highlight></>}
      heroExtra={
        <label className="relative block max-w-2xl">
          <span className="sr-only">{tr("Search the questions")}</span>
          <WpSearch aria-hidden="true" className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-wp-blue" />
          <input
            type="search"
            placeholder={tr("Search for articles, guides, or subjects...")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`${CARD} w-full py-4 pl-14 pr-3 text-base sm:pr-5 sm:text-lg font-bold text-wp-ink outline-none placeholder:text-slate-500 focus:border-wp-blue`}
          />
        </label>
      }
    >
      <Section title={msg("Common Questions")}>
        <div className="mb-8 flex flex-wrap gap-3" role="group" aria-label={tr("Question topics")}>
          {[{ id: "all", name: msg("All Questions"), icon: QuestionIcon }, ...categories].map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id === selectedCategory ? "all" : cat.id)}
              className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 px-5 font-extrabold transition ${selectedCategory === cat.id
                ? "border-wp-ink bg-wp-ink text-white"
                : "border-wp-ink/15 bg-white text-wp-ink hover:border-wp-blue"
                }`}
            >
              <cat.icon className="h-6 w-6 shrink-0" strokeWidth="4.5" /> {tr(cat.name)}
            </button>
          ))}
        </div>

        <div className="max-w-4xl space-y-4" aria-live="polite">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                index={index}
                faq={faq}
                isOpen={activeFaq === faq.question}
                onClick={() => setActiveFaq(activeFaq === faq.question ? null : faq.question)}
              />
            ))
          ) : (
            <div className={`${CARD} border-dashed p-12 text-center`}>
              <WpSearch aria-hidden="true" className="mx-auto mb-4 text-4xl text-wp-blue" />
              <h3 className="font-learn text-2xl font-extrabold text-wp-ink">{tr("Subject mission not found")}</h3>
              <p className="mt-1 font-semibold text-slate-600">{tr("Try different keywords or check out another category.")}</p>
            </div>
          )}
        </div>
      </Section>

      <Section tint title={msg("How WonderPupil Works")} intro={msg("Discover how we make learning an adventure for your children in 4 simple steps.")}>
        <Path items={steps} />
      </Section>

      <ClosingPanel
        title={msg("Need a helping hand?")}
        text={msg("Connect with our education success team. Whether it's a technical hurdle or a learning path question, we're here for your family.")}
      >
        <a href="mailto:help@wonderpupil.com" className={BUTTONS.sun}><WpEnvelope />{' '}{tr("Ask a Teacher")}</a>
        <Link href="/support" className={BUTTONS.ghost}>{tr("Open Support Portal")}</Link>
      </ClosingPanel>

      <BackToTop />
    </PageShell>
  );
}
