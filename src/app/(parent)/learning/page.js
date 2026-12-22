import LearningPage from "./LearningPageContent";
import db from "../../data/db.json";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

export const metadata = {
  title: "Explore Our Subjects & Curriculum",
  description: "Browse WonderPupil's full curriculum across Math, English, Science, Coding, Tamil, and more — fun, gamified lessons for grades 1-10.",
  openGraph: {
    title: "Explore Our Subjects & Curriculum | WonderPupil",
    description: "Browse WonderPupil's full curriculum across Math, English, Science, Coding, Tamil, and more — fun, gamified lessons for grades 1-10.",
  },
};

// Derived from the real curriculum data rather than a hand-maintained
// list, so it can't silently go stale as subjects are added or renamed.
function getUniqueSubjectNames() {
  const seen = new Set();
  const names = [];
  for (const grade of db.grades) {
    for (const subject of grade.subjects || []) {
      if (!seen.has(subject.subjectName)) {
        seen.add(subject.subjectName);
        names.push(subject.subjectName);
      }
    }
  }
  return names;
}

function buildCourseListJsonLd() {
  const subjectNames = getUniqueSubjectNames();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "WonderPupil Curriculum",
    itemListElement: subjectNames.map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name,
        description: `${name} lessons, quizzes, and exams for grades 1-10 on ${SITE_NAME}.`,
        provider: {
          "@type": "EducationalOrganization",
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
    })),
  };
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCourseListJsonLd()) }}
      />
      <LearningPage />
    </>
  );
}
