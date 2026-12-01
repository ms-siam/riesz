// src/mdx-components.tsx
// ---------------------------------------------------------------
// Required by Next.js for MDX. It lists the components that every
// .mdx lesson can use WITHOUT importing them.
//
// When you create a new block (e.g. ExamTrap), import it here and add
// it to the `components` object — then all lessons can use <ExamTrap>.
// ---------------------------------------------------------------

import type { MDXComponents } from "mdx/types";
import { KeyIdea, Example, Solution, Summary } from "@/components/blocks/core-blocks";
import { Goal, Recap, WatchOut, Problem, Hint, Steps, Answer, Formulas, GoFurther } from "@/components/blocks/lesson-blocks";
import { RectanglesGraph } from "@/components/figures/rectangles-graph";
import { CurveFamily } from "@/components/figures/curve-family";
import { AreaStripFigure } from "@/components/figures/area-strip-figure";
import { ProblemType, Recognise, WhyItWorks, Method } from "@/components/problems/problem-type";
import { AreaGrowthFigure } from "@/components/figures/area-growth-figure";
import { ExamGraph } from "@/components/figures/exam-graph";

// Blocks available in every lesson
const components: MDXComponents = {
  // Core blocks
  KeyIdea,
  Example,
  Solution,
  Summary,
  // Lesson template blocks
  Goal,
  Recap,
  WatchOut,
  Problem,
  Hint,
  Steps,
  Answer,
  Formulas,
  GoFurther,
  // Figures and interactive graphs
  RectanglesGraph,
  CurveFamily,
  AreaStripFigure,
  AreaGrowthFigure,
  ExamGraph, // static graphs for the sample exam (picked by id)
  // Problems section (one problem type and its parts)
  ProblemType,
  Recognise,
  WhyItWorks,
  Method,
};

// Next.js calls this function to get the components
export function useMDXComponents(): MDXComponents {
  return components;
}
