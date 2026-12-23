import ContactPage from "./ContactPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us",
  description: "Get in touch with the WonderPupil team by email or phone — we're here to help with billing, account, and learning questions.",
});

export default function Page() {
  return <ContactPage />;
}
