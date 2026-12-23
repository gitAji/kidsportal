import AboutUsPage from "./AboutPageContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Us",
  description: "Learn about WonderPupil's mission to make learning pure magic for kids in Preschool to Grade 10, with an AI tutor, gamified lessons, and a safe, ad-free experience.",
});

export default function Page() {
  return <AboutUsPage />;
}
