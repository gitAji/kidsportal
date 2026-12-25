import { pageMetadata } from "@/lib/seo";
import MathsPractice from "./MathsPractice";

export const metadata = pageMetadata({
  path: "/maths-practice",
  title: "Free Maths Practice",
  description: "Free addition, subtraction, multiplication and division practice for pre-school to Grade 10. No account needed.",
});

export default function MathsPracticePage() {
  return <MathsPractice />;
}
