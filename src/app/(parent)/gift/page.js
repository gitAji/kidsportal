import { pageMetadata } from "@/lib/seo";
import GiftPageContent from "./GiftPageContent";

export const metadata = pageMetadata({
  path: "/gift",
  title: "Gift Cards",
  description: "Give a child 1 month, 6 months or a year of WonderPupil Premium. Six months and a year include one month free.",
});

export default function GiftPage() {
  return <GiftPageContent />;
}
