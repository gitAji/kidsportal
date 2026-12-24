import AboutUsPage from "./AboutPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Us",
  description: "Learn about WonderPupil's mission to make learning pure magic for kids in Preschool to Grade 10, with gamified lessons, an optional AI Tutor add-on and a safe, ad-free experience.",
});

export default function Page() {
  return <AboutUsPage />;
}
