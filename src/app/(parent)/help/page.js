import HelpPage from "./HelpPageContent";
import { faqs } from "./faqData";

export const metadata = {
  title: "Help Center",
  description: "Find answers to common questions about WonderPupil accounts, billing, child profiles, and getting started — or contact our support team.",
  openGraph: {
    title: "Help Center | WonderPupil",
    description: "Find answers to common questions about WonderPupil accounts, billing, child profiles, and getting started — or contact our support team.",
  },
};

// Marks up the same FAQ content already shown on this page, so it's
// eligible for FAQ rich results and can be cited directly by AI answer
// engines — real product Q&A, not third-party review/rating content, so
// this doesn't carry the same "don't self-certify" risk schema.org asks
// callers to avoid with Review/AggregateRating markup.
const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <HelpPage />
    </>
  );
}
