"use client";
import React from 'react';
import SubjectsSection from '../../components/learning/SubjectsSection';
import HowWeMakeLearningFunSection from '../../components/learning/HowWeMakeLearningFunSection';
import LearningBandsSection from '../../components/learning/LearningBandsSection';
import MasterySystemSection from '../../components/learning/MasterySystemSection';
import CurriculumShowcase from '../../components/ui/CurriculumShowcase';
import Link from "next/link";
import { FaBook, FaFilePdf, FaDownload } from "react-icons/fa";
import { PageShell, Section, IconNode, ClosingPanel, Highlight, BUTTONS, CARD } from "../../components/pages/PageKit";
import db from '../../data/db.json';

// Same theme-color cycle used on the homepage's curriculum browser, so a
// grade looks the same wherever a parent finds it.
const gradeColors = [
  "#FF5722", "#4CAF50", "#2196F3", "#E91E63",
  "#9C27B0", "#FFC107", "#00BCD4", "#8BC34A",
];

export default function LearningPage() {
  const grades = db.grades;
  const gradeRange = grades.length
    ? `${Math.min(...grades.map((g) => parseInt(g.gradeId.replace("grade-", ""), 10)))}-${Math.max(...grades.map((g) => parseInt(g.gradeId.replace("grade-", ""), 10)))}`
    : "1-10";
  const totalLevels = grades.reduce((sum, g) => {
    const seenNames = new Set();
    return sum + (g.subjects || []).reduce((s, subject) => {
      if (seenNames.has(subject.subjectName)) return s;
      seenNames.add(subject.subjectName);
      return s + (subject.levels?.length || 0);
    }, 0);
  }, 0);
  const levelsDisplay = `${Math.floor(totalLevels / 50) * 50}+`;
  const subjectCount = new Set(
    grades.flatMap((g) => (g.subjects || []).map((s) => s.subjectName))
  ).size;

  return (
    <PageShell
      current="/learning"
      label="Curriculum"
      icon={FaBook}
      title={<>Explore Our <Highlight>Subjects.</Highlight></>}
      intro="A world of fun and interactive learning is waiting for you! Discover how we make every subject an exciting adventure."
      heroExtra={
        // Real numbers, pulled from the actual curriculum
        <dl className="flex flex-wrap gap-4">
          {[[subjectCount, "Subjects", "text-wp-blue"], [gradeRange, "Grades Covered", "text-wp-red"], [levelsDisplay, "Learning Levels", "text-wp-green"]].map(([value, name, colour]) => (
            <div key={name} className={`${CARD} flex flex-col-reverse px-6 py-3 text-center`}>
              <dt className="text-sm font-extrabold text-slate-600">{name}</dt>
              <dd className={`font-learn text-3xl font-extrabold ${colour}`}>{value}</dd>
            </div>
          ))}
        </dl>
      }
    >
      <Section title="What We Teach">
        <SubjectsSection />
      </Section>

      <Section tint title="Four Worlds, One Journey" intro="Every subject moves through the same four bands, so a lesson always matches what your child is ready for — not just their age.">
        <LearningBandsSection />
      </Section>

      <Section title="How We Track Mastery" intro="Every skill on the site is one trackable outcome. A badge only levels up when your child has actually shown they've got it.">
        <MasterySystemSection />
      </Section>

      {/* Full grade-by-grade, subject-by-subject curriculum browser —
          real levels and task counts, not marketing copy. */}
      <Section tint id="curriculum-browser" title="Browse the Full Curriculum" intro="Pick a grade and a subject to see exactly what your child will learn, level by level.">
        <CurriculumShowcase grades={grades} themeColors={gradeColors} />
      </Section>

      {/* Downloadable syllabus guides — real topic lists per grade, with
          notes on how they align to real-world Tamil-language curricula
          (Tamil Nadu, Sri Lanka, Malaysia), so parents can see exactly
          what's covered without browsing the interactive view above. */}
      {db.syllabusDocuments?.length > 0 && (
        <Section
          title="Download the Syllabus"
          intro="Prefer a document you can save, print or share? Here's a snapshot overview of each subject — the interactive browser above always reflects the live, up-to-date curriculum."
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {db.syllabusDocuments.map((doc) => (
              <a key={doc.id} href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className={`${CARD} group flex flex-col items-start gap-6 p-7 sm:flex-row sm:gap-7 transition hover:-translate-y-0.5 hover:border-wp-blue/40`}>
                <IconNode icon={FaFilePdf} tone="red" />
                <span className="min-w-0 max-w-full flex-1 break-words">
                  <span className="block font-learn text-xl font-extrabold text-wp-ink">{doc.title}</span>
                  <span className="mt-1 block text-sm font-semibold leading-relaxed text-slate-600">{doc.description}</span>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-wp-blue">
                    <FaDownload aria-hidden="true" /> {doc.gradeRange}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Section>
      )}

      <Section tint title="How We Make Learning Fun" intro="Our platform is more than just lessons; it's an immersive experience designed to keep kids engaged and excited.">
        <HowWeMakeLearningFunSection />
      </Section>

      <ClosingPanel title="Want to know more about the curriculum?" text="Level 1 is free to try. See what each plan unlocks, or ask us.">
        <Link href="/pricing" className={BUTTONS.sun}>See Pricing</Link>
        <Link href="/contact" className={BUTTONS.ghost}>Ask a Question</Link>
      </ClosingPanel>
    </PageShell>
  );
}
