import { pageMetadata } from "@/lib/seo";
import GiftPageContent from "./GiftPageContent";

export const metadata = pageMetadata({
  path: "/gift",
  title: "Gift Cards",
  description: "Give a child 1 month, 6 months or a year of WonderPupil Premium. Six months include one month free, and a year costs the same as the yearly plan.",
});

export default function GiftPage() {
  return <GiftPageContent />;
}
