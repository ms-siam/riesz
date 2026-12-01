// src/content/problems/topics.ts
// ---------------------------------------------------------------
// The PROBLEMS section: every type of problem in a topic, not tied
// to any course. This file is the map of all topics, families and
// types. The method finder is built from it automatically.
//
// Structure:
//   Topic   (e.g. Indefinite integrals)
//   └ Family  (e.g. Rewrite first)     → one page:
//       src/content/problems/<topic-slug>/<family-slug>.mdx
//     └ Type  (e.g. Split a fraction)   → one section of that page,
//                                         written with <ProblemType slug="...">
//
// To add a new type:
//   1. Add it to its family's `types` list below (ready: false = "soon").
//   2. Write its <ProblemType slug="..."> section in the family's .mdx file.
//   3. Set `ready: true` on the type (and on the family, once its page exists).
//
// `finder` (optional) = the yes/no question for the method finder.
// Types are asked in the order of FINDER_ORDER below.
// ---------------------------------------------------------------

// A link to a course lesson where the type appears ("Seen in")
export type SeenIn = { label: string; href: string };

// One problem type
export type ProblemTypeInfo = {
  slug: string; // id of its section, e.g. "split-fraction"
  title: string; // e.g. "Split a fraction"
  ready: boolean; // true = its section is written
  finder?: {
    question: string; // yes/no question, e.g. "Is it a fraction whose top splits?"
    examples: string[]; // a few example integrals, each written in LaTeX (shown as real math)
    why: string; // one line: why the method works
    example: string; // one short worked line, in LaTeX
  };
  seenIn?: SeenIn[]; // course lessons where this type appears
};

// One family of types = one page
export type Family = {
  slug: string; // URL part, e.g. "rewrite-first"
  title: string; // e.g. "Rewrite first"
  summary: string; // one line on the topic page
  ready: boolean; // true = its .mdx page exists
  types: ProblemTypeInfo[];
};

// One topic
export type Topic = {
  slug: string; // URL part, e.g. "indefinite-integrals"
  title: string;
  description: string;
  finderTips: string[]; // short tips shown above the method finder
  finderOrder: string[]; // type slugs, in the order the finder asks about them
  families: Family[];
};

// Link to a part of lesson 3.4 (keeps the "Seen in" lists short)
const L34 = "/courses/advanced-mathematics/indefinite-integrals";

// ---------------------------------------------------------------
// All topics
// ---------------------------------------------------------------
export const topics: Topic[] = [
  {
    slug: "indefinite-integrals",
    title: "Indefinite integrals",
    description:
      "Every type of indefinite integral: how to recognise it from the question, why the method works, and practice from easy to hard.",
    finderTips: [
      "A point or value is given, like F(0) = 3? Integrate first with +C, then put the point in to find C.",
      "Always check your answer by taking its derivative.",
    ],
    finderOrder: [
      "direct-formula",
      "split-sum",
      "roots-to-powers",
      "expand-brackets",
      "split-fraction",
      "add-subtract",
      "trig-identity",
      "linear-inside",
      "inner-derivative",
      "parts-product",
      "trig-powers",
      "partial-fractions",
      "trig-substitution",
    ],
    families: [
      // ---------- 1. Direct ----------
      {
        slug: "direct",
        title: "Direct",
        summary: "Straight from the formula table.",
        ready: true,
        types: [
          {
            slug: "direct-formula",
            title: "From the table",
            ready: true,
            finder: {
              question: "Is it exactly a formula from the table (maybe times a number)?",
              examples: [String.raw`\int \cos x\,dx`, String.raw`\int e^x\,dx`, String.raw`\int \frac{1}{1+x^2}\,dx`, String.raw`\int x^5\,dx`],
              why: "Every formula is a derivative read backwards.",
              example: String.raw`\int \cos x\,dx = \sin x + C \quad \text{because} \quad (\sin x)' = \cos x`,
            },
            seenIn: [{ label: "3.4 Part 4 · Basic formulas", href: `${L34}/basic-formulas` }],
          },
        ],
      },
      // ---------- 2. Rewrite first ----------
      {
        slug: "rewrite-first",
        title: "Rewrite first",
        summary: "Not in the table? Change its shape until it is.",
        ready: true,
        types: [
          {
            slug: "split-sum",
            title: "Split sums, pull out constants",
            ready: true,
            finder: {
              question: "Is it a sum or difference of terms, or a number times a function?",
              examples: [String.raw`\int (x^2 - 2x + 5)\,dx`, String.raw`\int (e^x - 4x)\,dx`, String.raw`\int 3\sec^2 x\,dx`],
              why: "Derivatives of sums are sums, so integrals split the same way.",
              example: String.raw`\int (e^x - 4x)\,dx = e^x - 2x^2 + C`,
            },
            seenIn: [{ label: "3.4 Part 4 · Exercises 3, 4, 8", href: `${L34}/basic-formulas` }],
          },
          {
            slug: "roots-to-powers",
            title: "Roots and fractions of x → powers",
            ready: true,
            finder: {
              question: "Do you see a root, or a power of x on the bottom?",
              examples: [String.raw`\int \sqrt{x}\,dx`, String.raw`\int x\sqrt{x}\,dx`, String.raw`\int \frac{1}{x^3}\,dx`],
              why: "The power rule only works on xⁿ, so write everything as xⁿ.",
              example: String.raw`\int \sqrt{x}\,dx = \int x^{1/2}\,dx = \frac{2}{3}x^{3/2} + C`,
            },
            seenIn: [{ label: "3.4 Part 4 · Exercises 1, 2", href: `${L34}/basic-formulas` }],
          },
          {
            slug: "expand-brackets",
            title: "Expand brackets",
            ready: true,
            finder: {
              question: "Are brackets multiplied together, or is a bracket squared?",
              examples: [String.raw`\int (x+1)^2\,dx`, String.raw`\int \sqrt{x}\,(x-1)\,dx`, String.raw`\int (2x-3)(x+4)\,dx`],
              why: "There is no product rule for integrals, but a sum of powers is easy.",
              example: String.raw`(x+1)^2 = x^2 + 2x + 1 \;\Rightarrow\; \frac{x^3}{3} + x^2 + x + C`,
            },
          },
          {
            slug: "split-fraction",
            title: "Split a fraction",
            ready: true,
            finder: {
              question: "Is it a fraction whose top can be split over the bottom?",
              examples: [String.raw`\int \frac{x^2 + 3x - 1}{x}\,dx`, String.raw`\int \frac{1 + x + x^2}{x(1 + x^2)}\,dx`],
              why: "Each smaller fraction cancels into something from the table.",
              example: String.raw`\frac{x^2 + 3x - 1}{x} = x + 3 - \frac{1}{x} \;\Rightarrow\; \frac{x^2}{2} + 3x - \ln|x| + C`,
            },
            seenIn: [{ label: "3.4 Part 4 · Exercise 5", href: `${L34}/basic-formulas` }],
          },
          {
            slug: "add-subtract",
            title: "Add and subtract to match",
            ready: true,
            finder: {
              question: "Do the top and bottom of the fraction look almost the same?",
              examples: [String.raw`\int \frac{x^2}{1 + x^2}\,dx`, String.raw`\int \frac{x^4}{1 + x^2}\,dx`, String.raw`\int \frac{x}{x + 1}\,dx`],
              why: "Make the top contain the bottom; that part cancels to 1.",
              example: String.raw`\frac{x^2}{1 + x^2} = 1 - \frac{1}{1 + x^2} \;\Rightarrow\; x - \arctan x + C`,
            },
            seenIn: [{ label: "3.4 Part 4 · Exercise 7", href: `${L34}/basic-formulas` }],
          },
          {
            slug: "trig-identity",
            title: "Use a trig identity",
            ready: true,
            finder: {
              question: "Is there tan², cot², sin² or cos², or a trig mix not in the table?",
              examples: [String.raw`\int \tan^2 x\,dx`, String.raw`\int \sin^2 \frac{x}{2}\,dx`, String.raw`\int \frac{\cos 2x}{\cos x - \sin x}\,dx`],
              why: "An identity turns it into functions that are in the table.",
              example: String.raw`\tan^2 x = \sec^2 x - 1 \;\Rightarrow\; \tan x - x + C`,
            },
            seenIn: [{ label: "3.4 Part 4 · Exercise 6", href: `${L34}/basic-formulas` }],
          },
        ],
      },
      // ---------- 3. Substitution (to be written) ----------
      {
        slug: "substitution",
        title: "Substitution",
        summary: "A function inside a function, with its derivative nearby.",
        ready: false,
        types: [
          {
            slug: "linear-inside",
            title: "Table formula with ax + b inside",
            ready: false,
            finder: {
              question: "Is it a table formula, but with ax + b in place of x?",
              examples: [String.raw`\int e^{3x}\,dx`, String.raw`\int \cos(2x + 1)\,dx`, String.raw`\int (5x - 2)^4\,dx`],
              why: "Same formula, then divide by a (the inside's derivative).",
              example: String.raw`\int e^{3x}\,dx = \frac{1}{3}e^{3x} + C`,
            },
          },
          {
            slug: "inner-derivative",
            title: "Inside function and its derivative",
            ready: false,
            finder: {
              question: "Is there a function inside another, and the inside's derivative is also there?",
              examples: [String.raw`\int 2x\cos(x^2)\,dx`, String.raw`\int \frac{e^x}{1 + e^x}\,dx`, String.raw`\int \sin x\cos x\,dx`],
              why: "Let u = the inside; du is already in the integral.",
              example: String.raw`u = x^2,\; du = 2x\,dx \;\Rightarrow\; \int \cos u\,du = \sin(x^2) + C`,
            },
          },
        ],
      },
      // ---------- 4. By parts (to be written) ----------
      {
        slug: "by-parts",
        title: "By parts",
        summary: "A product of two different kinds of function.",
        ready: false,
        types: [
          {
            slug: "parts-product",
            title: "Polynomial × exp / trig / log",
            ready: false,
            finder: {
              question: "Is it a product of two different kinds of function?",
              examples: [String.raw`\int x e^x\,dx`, String.raw`\int x\sin x\,dx`, String.raw`\int \ln x\,dx`, String.raw`\int e^x \sin x\,dx`],
              why: "Trade the product for an easier one: ∫ u dv = uv − ∫ v du.",
              example: String.raw`\int x e^x\,dx = x e^x - e^x + C`,
            },
          },
          { slug: "parts-cyclic", title: "Repeating cases (eˣ sin x)", ready: false },
        ],
      },
      // ---------- 5. Trig integrals (to be written) ----------
      {
        slug: "trig-integrals",
        title: "Trig integrals",
        summary: "Powers and products of sin, cos, tan and sec.",
        ready: false,
        types: [
          {
            slug: "trig-powers",
            title: "Powers of sin and cos",
            ready: false,
            finder: {
              question: "Are there powers or products of sin and cos (higher than in the table)?",
              examples: [String.raw`\int \sin^3 x\,dx`, String.raw`\int \sin^2 x\cos^3 x\,dx`, String.raw`\int \cos^4 x\,dx`],
              why: "Split off one factor and use sin² + cos² = 1 or double angles.",
              example: String.raw`\sin^3 x = (1 - \cos^2 x)\sin x, \text{ then put } u = \cos x`,
            },
          },
        ],
      },
      // ---------- 6. Rational functions (to be written) ----------
      {
        slug: "rational-functions",
        title: "Rational functions",
        summary: "A polynomial divided by a polynomial.",
        ready: false,
        types: [
          {
            slug: "partial-fractions",
            title: "Partial fractions",
            ready: false,
            finder: {
              question: "Is it a polynomial over a polynomial that none of the above simplified?",
              examples: [String.raw`\int \frac{1}{(x - 1)(x + 2)}\,dx`, String.raw`\int \frac{3x + 1}{x^2 - x}\,dx`],
              why: "Break it into simple fractions, each one is a ln or arctan.",
              example: String.raw`\frac{1}{(x - 1)(x + 2)} = \frac{1/3}{x - 1} - \frac{1/3}{x + 2}`,
            },
          },
          { slug: "complete-square", title: "Completing the square", ready: false },
        ],
      },
      // ---------- 7. Trig substitution (to be written) ----------
      {
        slug: "trig-substitution",
        title: "Trig substitution",
        summary: "Square roots of a² ± x².",
        ready: false,
        types: [
          {
            slug: "trig-substitution",
            title: "√(a² − x²), √(a² + x²), √(x² − a²)",
            ready: false,
            finder: {
              question: "Is there √(a² − x²), √(a² + x²) or √(x² − a²)?",
              examples: [String.raw`\int \sqrt{4 - x^2}\,dx`, String.raw`\int \frac{1}{\sqrt{x^2 + 9}}\,dx`],
              why: "A trig substitution turns the root into a single trig function.",
              example: String.raw`\sqrt{a^2 - x^2}: \text{ put } x = a\sin t`,
            },
          },
        ],
      },
      // ---------- 8. Finding C (to be written) ----------
      {
        slug: "finding-c",
        title: "Finding C",
        summary: "Initial conditions and curves through a point.",
        ready: false,
        types: [
          {
            slug: "initial-condition",
            title: "A value or point is given",
            ready: false,
            seenIn: [{ label: "3.4 Part 2 · The constant C", href: `${L34}/the-constant-c` }],
          },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------
// Helpers (you don't need to edit these)
// ---------------------------------------------------------------

// Find a topic by its slug
export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

// Find a family inside a topic
export function getFamily(topic: Topic, slug: string): Family | undefined {
  return topic.families.find((f) => f.slug === slug);
}

// Find a type (and its family) inside a topic
export function getType(topic: Topic, typeSlug: string) {
  for (const family of topic.families) {
    const type = family.types.find((t) => t.slug === typeSlug);
    if (type) return { family, type };
  }
  return undefined;
}

// URL of a family page, or of one type on it
export function problemsHref(topic: Topic, family: Family, type?: ProblemTypeInfo): string {
  const base = `/problems/${topic.slug}/${family.slug}`;
  return type ? `${base}#${type.slug}` : base;
}

// The ready families of a topic, in order (for Previous / Next)
export function readyFamilies(topic: Topic): Family[] {
  return topic.families.filter((f) => f.ready);
}

// Count written vs all types in a topic
export function countTypes(topic: Topic) {
  const all = topic.families.flatMap((f) => f.types);
  return { ready: all.filter((t) => t.ready).length, total: all.length };
}
