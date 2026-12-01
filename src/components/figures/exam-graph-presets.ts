// src/components/figures/exam-graph-presets.ts
// ---------------------------------------------------------------
// The graphs used in lesson 6.1 Sample exam, one entry per graph.
// Each one is drawn by <ExamGraph id="..." /> in the .mdx file.
// To add a graph: copy an entry, give it a new id, change the numbers.
// ---------------------------------------------------------------

import type { ExamGraphSpec } from "./exam-graph";

// Real cube root (Math.cbrt also works for negative numbers)
const cbrt = (v: number) => Math.cbrt(v);

export const EXAM_GRAPHS: Record<string, ExamGraphSpec> = {
  // Set 1, Part 4, question 1 (solution)
  "s1-p4-q1-solution": {
    xMin: -2.5, xMax: 2.5, yMin: -6, yMax: 8,
    curves: [{ fn: (x) => 2 * x ** 3 - 6 * x + 1, label: "y = 2x³ − 6x + 1", tone: "a" }],
    shades: [],
    points: [{ x: -1, y: 5, label: "local max (−1, 5)" }, { x: 1, y: -3, label: "local min (1, −3)" }],
    caption: "The curve rises, turns at the local maximum, falls, then turns at the local minimum.",
  },
  // Set 1, Part 4, question 2
  "s1-p4-q2": {
    xMin: -1, xMax: 3, yMin: -1, yMax: 5,
    curves: [{ fn: (x) => x * x, label: "y = x²", tone: "a" }, { fn: (x) => 2 * x, label: "y = 2x", tone: "b" }],
    shades: [{ upper: (x) => 2 * x, lower: (x) => x * x, from: 0, to: 2 }],
    points: [],
    caption: "The shaded region lies between the line (top) and the parabola (bottom).",
  },
  // Set 2, Part 4, question 1 (solution)
  "s2-p4-q1-solution": {
    xMin: -1.5, xMax: 3.5, yMin: -6, yMax: 4,
    curves: [{ fn: (x) => x ** 3 - 3 * x * x, label: "y = x³ − 3x²", tone: "a" }],
    shades: [],
    points: [{ x: 0, y: 0, label: "local max (0, 0)" }, { x: 2, y: -4, label: "local min (2, −4)" }],
    caption: "Local maximum at the origin, local minimum at (2, −4).",
  },
  // Set 2, Part 4, question 2
  "s2-p4-q2": {
    xMin: -2, xMax: 3, yMin: -1, yMax: 5,
    curves: [{ fn: (x) => x * x, label: "y = x²", tone: "a" }, { fn: (x) => x + 2, label: "y = x + 2", tone: "b" }],
    shades: [{ upper: (x) => x + 2, lower: (x) => x * x, from: -1, to: 2 }],
    points: [],
    caption: "The region between the line and the parabola, from x = −1 to x = 2.",
  },
  // Set 3, Part 4, question 1 (solution)
  "s3-p4-q1-solution": {
    xMin: -2, xMax: 2, yMin: -2, yMax: 3,
    curves: [{ fn: (x) => x ** 4 - 2 * x * x, label: "y = x⁴ − 2x²", tone: "a" }],
    shades: [],
    points: [{ x: -1, y: -1, label: "local min (−1, −1)" }, { x: 0, y: 0, label: "local max (0, 0)" }, { x: 1, y: -1, label: "local min (1, −1)" }],
    caption: "A W-shaped curve: two local minima and one local maximum.",
  },
  // Set 3, Part 4, question 2
  "s3-p4-q2": {
    xMin: -1.6, xMax: 1.6, yMin: -1.6, yMax: 1.6,
    curves: [{ fn: (x) => x ** 3, label: "y = x³", tone: "a" }, { fn: (x) => x, label: "y = x", tone: "b" }],
    shades: [{ upper: (x) => x ** 3, lower: (x) => x, from: -1, to: 0 }, { upper: (x) => x, lower: (x) => x ** 3, from: 0, to: 1 }],
    points: [],
    caption: "Two regions: the cubic is on top on the left, the line is on top on the right.",
  },
  // Set 4, Part 4, question 1 (solution)
  "s4-p4-q1-solution": {
    xMin: -1, xMax: 5, yMin: -1, yMax: 0.6,
    curves: [{ fn: (x) => x * Math.exp(-x), label: "y = xe⁻ˣ", tone: "a" }],
    shades: [],
    points: [{ x: 1, y: 0.3679, label: "local max (1, 1/e)" }, { x: 2, y: 0.2707, label: "inflection (2, 2/e²)" }],
    caption: "The curve peaks at x = 1, then bends from concave down to concave up at x = 2.",
  },
  // Set 4, Part 4, question 2
  "s4-p4-q2": {
    xMin: -0.3, xMax: 1.5, yMin: -0.3, yMax: 1.5,
    curves: [{ fn: (x) => (x >= 0 ? Math.sqrt(x) : NaN), label: "y = √x", tone: "a" }, { fn: (x) => x * x, label: "y = x²", tone: "b" }],
    shades: [{ upper: (x) => Math.sqrt(x), lower: (x) => x * x, from: 0, to: 1 }],
    points: [],
    caption: "R lies between the two curves from x = 0 to x = 1.",
  },
  // Set 5, Part 4, question 1 (solution)
  "s5-p4-q1-solution": {
    xMin: -1.5, xMax: 6, yMin: -3, yMax: 7,
    curves: [{ fn: (x) => Math.pow(cbrt(x), 2) * (5 - x), label: "y = ∛(x²) · (5 − x)", tone: "a" }],
    shades: [],
    points: [{ x: -1, y: 6, label: "absolute max (−1, 6)" }, { x: 0, y: 0, label: "local min (0, 0), sharp corner" }, { x: 2, y: 4.7622, label: "local max (2, 3∛4)" }, { x: 5, y: 0, label: "(5, 0)" }],
    caption: "The graph has a sharp corner (cusp) at x = 0, where f′ does not exist.",
  },
  // Set 5, Part 4, question 2
  "s5-p4-q2": {
    xMin: -2, xMax: 3, yMin: -2, yMax: 5,
    curves: [{ fn: (x) => x * x - 2 * x, label: "y = x² − 2x", tone: "a" }, { fn: (x) => 4 - x * x, label: "y = 4 − x²", tone: "b" }],
    shades: [{ upper: (x) => 4 - x * x, lower: (x) => x * x - 2 * x, from: -1, to: 2 }],
    points: [],
    caption: "Part (1): the region between the two parabolas, from x = −1 to x = 2.",
  },
};
