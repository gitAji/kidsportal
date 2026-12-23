"use client";
import React from 'react';
import { FaSeedling, FaCompass, FaRocket, FaGraduationCap } from "react-icons/fa";
import { Path } from "../pages/PageKit";

// The four learning bands from WonderPupil's curriculum framework — each a
// "world" the child progresses through, mapped to real-world benchmarks
// (Cambridge Primary/Lower Secondary stages, CSTA levels, UK KS1-3).
const bands = [
  {
    tag: "B1 · Grades 1-2",
    title: "Seedlings",
    meta: "Ages 6-8 · 5-10 min lessons",
    icon: FaSeedling,
    text: "Foundations: sounds, letters, numbers and curiosity",
    quote: "“I can sound out new words.”",
  },
  {
    tag: "B2 · Grades 3-5",
    title: "Explorers",
    meta: "Ages 8-11 · 10-15 min lessons",
    icon: FaCompass,
    text: "Fluency, independent reading and first projects",
    quote: "“I can write a story with a beginning, middle and end.”",
  },
  {
    tag: "B3 · Grades 6-8",
    title: "Navigators",
    meta: "Ages 11-14 · 15-25 min lessons",
    icon: FaRocket,
    text: "Abstract thinking, evidence and real programming",
    quote: "“I can write a Python program that asks questions.”",
  },
  {
    tag: "B4 · Grades 9-11",
    title: "Pathfinders",
    meta: "Ages 14-17 · 20-30 min lessons",
    icon: FaGraduationCap,
    text: "Analysis and exam readiness (IGCSE / O-Level standard)",
    quote: "“I can write a well-argued essay under time limits.”",
  },
];

export default function LearningBandsSection() {
  return <Path items={bands} />;
}
