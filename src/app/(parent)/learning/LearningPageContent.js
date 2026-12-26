"use client";
import React from 'react';
import SubjectsSection from '../../components/learning/SubjectsSection';
import HowWeMakeLearningFunSection from '../../components/learning/HowWeMakeLearningFunSection';
import LearningBandsSection from '../../components/learning/LearningBandsSection';
import MasterySystemSection from '../../components/learning/MasterySystemSection';
import CurriculumShowcase from '../../components/ui/CurriculumShowcase';
import Link from "next/link";
import { WpDownload } from '@/app/components/ui/glyphs';
import { PageShell, Section, IconNode, ClosingPanel, Highlight, BUTTONS, CARD } from "../../components/pages/PageKit";
import { gradeRangeLabel } from "../../utils/gradeHelpers";
import { msg } from '@/app/i18n/msg';
import { useT } from '@/app/i18n';
import { BookIcon, PdfIcon } from '@/app/components/ui/Drawings';

// Same theme-color cycle used on the homepage's curriculum browser, so a
// grade looks the same wherever a parent finds it.
const gradeColors = [
  "#FF5722", "#4CAF50", "#2196F3", "#E91E63",
  "#9C27B0", "#FFC107", "#00BCD4", "#8BC34A",
];

export default function LearningPage({ grades, syllabusDocuments }) {
  const tr = useT();
  const gradeRange = gradeRangeLabel(grades);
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
      label={msg("Curriculum")}
      icon={BookIcon}
      title={<>{tr("Explore Our")}{' '}<Highlight>{tr("Subjects.")}</Highlight></>}
      intro={msg("A world of fun and interactive learning is waiting for you! Discover how we make every subject an exciting adventure.")}
      heroExtra={
        // Real numbers, pulled from the actual curriculum
        <dl className="flex flex-wrap gap-4">
          {[[subjectCount, "Subjects", "text-wp-blue"], [gradeRange, msg("Grades Covered"), "text-wp-red"], [levelsDisplay, msg("Learning Levels"), "text-wp-green"]].map(([value, name, colour]) => (
            <div key={name} className={`${CARD} flex flex-col-reverse px-6 py-3 text-center`}>
              <dt className="text-sm font-extrabold text-slate-600">{tr(name)}</dt>
              <dd className={`font-learn text-3xl font-extrabold ${colour}`}>{tr(value)}</dd>
            </div>
          ))}
        </dl>
      }
    >
      <Section title={msg("What We Teach")}>
        <SubjectsSection />
      </Section>

      <Section tint title={msg("Four Worlds, One Journey")} intro={msg("Every subject moves through the same four bands, so a lesson always matches what your child is ready for — not just their age.")}>
        <LearningBandsSection />
      </Section>

      <Section title={msg("How We Track Mastery")} intro={msg("Every skill on the site is one trackable outcome. A badge only levels up when your child has actually shown they've got it.")}>
        <MasterySystemSection />
      </Section>

      {/* Full grade-by-grade, subject-by-subject curriculum browser —
          real levels and task counts, not marketing copy. */}
      <Section tint id="curriculum-browser" title={msg("Browse the Full Curriculum")} intro={msg("Pick a grade and a subject to see exactly what your child will learn, level by level.")}>
        <CurriculumShowcase grades={grades} themeColors={gradeColors} />
      </Section>

      {/* Downloadable syllabus guides: a snapshot of the topics in each grade. */}
      {syllabusDocuments?.length > 0 && (
        <Section
          title={msg("Download the Syllabus")}
          intro={msg("Prefer a document you can save, print or share? Here's a snapshot overview of each subject — the interactive browser above always reflects the live, up-to-date curriculum.")}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {syllabusDocuments.map((doc) => (
              <a key={doc.id} href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className={`${CARD} group flex flex-col items-start gap-6 p-7 sm:flex-row sm:gap-7 transition hover:-translate-y-0.5 hover:border-wp-blue/40`}>
                <IconNode icon={PdfIcon} tone="red" />
                <span className="min-w-0 max-w-full flex-1 break-words">
                  <span className="block font-learn text-xl font-extrabold text-wp-ink">{tr(doc.title)}</span>
                  <span className="mt-1 block text-sm font-semibold leading-relaxed text-slate-600">{tr(doc.description)}</span>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-wp-blue">
                    <WpDownload aria-hidden="true" /> {tr(doc.gradeRange)}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Section>
      )}

      <Section tint title={msg("How We Make Learning Fun")} intro={msg("Our platform is more than just lessons; it's an immersive experience designed to keep kids engaged and excited.")}>
        <HowWeMakeLearningFunSection />
      </Section>

      <ClosingPanel title={msg("Want to know more about the curriculum?")} text={msg("Level 1 is free to try. See what each plan unlocks, or ask us.")}>
        <Link href="/pricing" className={BUTTONS.sun}>{tr("See Pricing")}</Link>
        <Link href="/contact" className={BUTTONS.ghost}>{tr("Ask a Question")}</Link>
      </ClosingPanel>
    </PageShell>
  );
}
