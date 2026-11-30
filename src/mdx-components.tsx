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

// Blocks available in every lesson
const components: MDXComponents = {
  // Core blocks
  KeyIdea,
  Example,
  Solution,
  Summary,
  // Optional blocks will be added here later, one by one
};

// Next.js calls this function to get the components
export function useMDXComponents(): MDXComponents {
  return components;
}
