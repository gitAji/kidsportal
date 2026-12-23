import CookiePageContent from "./CookiePageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/cookies",
  title: "Cookie Settings",
  description: "See what WonderPupil stores in your browser and choose what to allow.",
});

export default function CookiesPage() {
  return <CookiePageContent />;
}
