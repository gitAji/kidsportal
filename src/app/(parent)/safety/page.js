import SafetyHubPage from "./SafetyPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/safety",
  title: "Child Safety",
  description: "See how WonderPupil keeps kids safe online with an ad-free, distraction-free learning environment, parental controls, and no third-party links.",
});

export default function Page() {
  return <SafetyHubPage />;
}
