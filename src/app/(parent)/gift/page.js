import { pageMetadata } from "@/lib/seo";
import { giftSettingsForPage } from "@/lib/giftSettings";
import GiftPageContent from "./GiftPageContent";

// Prices and terms come from the admin panel. Saving there refreshes this page
// at once; the timer is a backstop.
export const revalidate = 300;

export const metadata = pageMetadata({
  path: "/gift",
  title: "Gift Cards",
  description: "Give a child 1 month, 6 months or a year of WonderPupil Premium.",
});

export default async function GiftPage() {
  return <GiftPageContent settings={await giftSettingsForPage()} />;
}
