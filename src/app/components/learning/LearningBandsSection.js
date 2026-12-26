"use client";
import React from 'react';
import { Path } from "../pages/PageKit";
import { msg } from '@/app/i18n/msg';
import { CapIcon, CompassIcon, RocketIcon, SproutIcon } from '@/app/components/ui/Drawings';

// The four learning bands from WonderPupil's curriculum framework — each a
// "world" the child progresses through, mapped to real-world benchmarks
// (Cambridge Primary/Lower Secondary stages, CSTA levels, UK KS1-3).
const bands = [
  {
    tag: msg("B1 · Grades 1-2"),
    title: msg("Seedlings"),
    meta: msg("Ages 6-8 · 5-10 min lessons"),
    icon: SproutIcon,
    text: msg("Foundations: sounds, letters, numbers and curiosity"),
    quote: msg("“I can sound out new words.”"),
  },
  {
    tag: msg("B2 · Grades 3-5"),
    title: msg("Explorers"),
    meta: msg("Ages 8-11 · 10-15 min lessons"),
    icon: CompassIcon,
    text: msg("Fluency, independent reading and first projects"),
    quote: msg("“I can write a story with a beginning, middle and end.”"),
  },
  {
    tag: msg("B3 · Grades 6-8"),
    title: msg("Navigators"),
    meta: msg("Ages 11-14 · 15-25 min lessons"),
    icon: RocketIcon,
    text: msg("Abstract thinking, evidence and real programming"),
    quote: msg("“I can write a Python program that asks questions.”"),
  },
  {
    tag: msg("B4 · Grades 9-11"),
    title: msg("Pathfinders"),
    meta: msg("Ages 14-17 · 20-30 min lessons"),
    icon: CapIcon,
    text: msg("Analysis and exam readiness (senior exam standard)"),
    quote: msg("“I can write a well-argued essay under time limits.”"),
  },
];

export default function LearningBandsSection() {
  return <Path items={bands} />;
}
