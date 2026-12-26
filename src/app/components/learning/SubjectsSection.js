"use client";
import React from 'react';
import { WpArrowRight } from '@/app/components/ui/glyphs';
import { EnglishIcon, MathIcon, TamilIcon, ScienceIcon, CodingIcon, ComputerScienceIcon } from '../ui/SubjectIcon';
import { Card, toneAt } from "../pages/PageKit";
import { msg } from '@/app/i18n/msg';
import { useT } from '@/app/i18n';

// The real 6 subjects taught on the platform, each spanning all 10 grades —
// kept in sync with what's actually in the curriculum (src/app/data/db.json),
// not a generic marketing placeholder list.
const subjects = [
  {
    name: msg('English'),
    icon: EnglishIcon,
    description: msg('Phonics, spelling, grammar, and reading comprehension — building from early word patterns to fluent, confident writing.'),
  },
  {
    name: msg('Math'),
    icon: MathIcon,
    description: msg('Number sense, place value, arithmetic, and problem solving — practiced through interactive lessons, quizzes, and games.'),
  },
  {
    name: msg('Tamil'),
    icon: TamilIcon,
    description: msg('From the uyir ezhuthukkal (vowels) and consonants up through reading and writing fluency in Tamil.'),
  },
  {
    name: msg('Science'),
    icon: ScienceIcon,
    description: msg('Living things, habitats, matter, and the natural world — explored through real lessons and hands-on quizzes.'),
  },
  {
    name: msg('Computer Science'),
    icon: ComputerScienceIcon,
    description: msg('What a computer actually is, its parts, and how we use it — the foundation before kids start writing code.'),
  },
  {
    name: msg('Coding'),
    icon: CodingIcon,
    description: msg('Real block-based coding in our Build Lab — solve mazes and match patterns by snapping code blocks together.'),
  },
];

export default function SubjectsSection() {
  const tr = useT();
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {subjects.map((subject, index) => (
        <Card key={subject.name} art={subject.icon} tone={toneAt(index)} title={subject.name}>
          <p>{tr(subject.description)}</p>
          <a href="#curriculum-browser" className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-extrabold text-wp-blue hover:underline">
            {tr("See the Curriculum")}{' '}<WpArrowRight aria-hidden="true" />
          </a>
        </Card>
      ))}
    </div>
  );
}
