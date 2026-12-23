"use client";
import React from 'react';
import { FaBook, FaCalculator, FaLanguage, FaFlask, FaLaptopCode, FaCode, FaArrowRight } from "react-icons/fa";
import { Card, toneAt } from "../pages/PageKit";

// The real 6 subjects taught on the platform, each spanning all 10 grades —
// kept in sync with what's actually in the curriculum (src/app/data/db.json),
// not a generic marketing placeholder list.
const subjects = [
  {
    name: 'English',
    icon: FaBook,
    description: 'Phonics, spelling, grammar, and reading comprehension — building from early word patterns to fluent, confident writing.',
  },
  {
    name: 'Math',
    icon: FaCalculator,
    description: 'Number sense, place value, arithmetic, and problem solving — practiced through interactive lessons, quizzes, and games.',
  },
  {
    name: 'Tamil',
    icon: FaLanguage,
    description: 'From the uyir ezhuthukkal (vowels) and consonants up through reading and writing fluency in Tamil.',
  },
  {
    name: 'Science',
    icon: FaFlask,
    description: 'Living things, habitats, matter, and the natural world — explored through real lessons and hands-on quizzes.',
  },
  {
    name: 'Computer Science',
    icon: FaLaptopCode,
    description: 'What a computer actually is, its parts, and how we use it — the foundation before kids start writing code.',
  },
  {
    name: 'Coding',
    icon: FaCode,
    description: 'Real block-based coding in our Build Lab — solve mazes and match patterns by snapping code blocks together.',
  },
];

export default function SubjectsSection() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {subjects.map((subject, index) => (
        <Card key={subject.name} icon={subject.icon} tone={toneAt(index)} title={subject.name}>
          <p>{subject.description}</p>
          <a href="#curriculum-browser" className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-extrabold text-wp-blue hover:underline">
            See the Curriculum <FaArrowRight aria-hidden="true" />
          </a>
        </Card>
      ))}
    </div>
  );
}
