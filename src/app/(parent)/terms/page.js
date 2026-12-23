import TermsOfServicePage from "./TermsPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Service",
  description: "Read the Terms of Service governing use of WonderPupil's online learning platform for families and children in Preschool to Grade 10.",
});

export default function Page() {
  return <TermsOfServicePage />;
}
