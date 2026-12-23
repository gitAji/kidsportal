import PrivacyPolicyPage from "./PrivacyPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: "Read WonderPupil's Privacy Policy to learn how we collect, use, and protect your family's data, with privacy and safety built for kids.",
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
