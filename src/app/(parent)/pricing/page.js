import PricingPage from "./PricingPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing & Plans",
  description: "WonderPupil pricing for families: a one-month free trial, a Premium plan with every level, and an optional AI Tutor add-on.",
});

export default function Page() {
  return <PricingPage />;
}
