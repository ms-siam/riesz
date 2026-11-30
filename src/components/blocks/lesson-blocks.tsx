// src/components/blocks/lesson-blocks.tsx
// ---------------------------------------------------------------
// Blocks that follow the lesson template:
//
//   <Goal>        "In this part you'll learn…" + what you need first
//   <Recap>       a quick reminder of earlier material
//   <WatchOut>    exam traps and common mistakes
//   <Problem>     a problem; inside it use <Hint>, <Steps>, <Answer>
//                 (each one is hidden until the student clicks)
//   <Formulas>    a box around a formula table
//   <GoFurther>   a link to the Problems section for deeper practice
//
// Example of a problem in a .mdx file:
//
//   <Problem n="1" tag="Lecture 11">
//
//   Find an antiderivative of $f(x) = 2x$.
//
//   <Hint>Whose derivative is $2x$?</Hint>
//
//   <Steps>
//   ... worked steps ...
//   </Steps>
//
//   <Answer>$x^2$</Answer>
//
//   </Problem>
//
// Remember: leave an empty line after an opening tag and before a
// closing tag whenever the content has paragraphs or $$ math $$.
// ---------------------------------------------------------------

import Link from "next/link";
import type { ReactNode } from "react";
import { Block } from "./block";

// ---------- Goal: what this part teaches (top of every part) ----------
export function Goal({ children }: { children: ReactNode }) {
  return (
    <Block label="In this part" tone="neutral">
      {children}
    </Block>
  );
}

// ---------- Recap: a quick reminder before the new idea ----------
export function Recap({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Block label="Recap" title={title} tone="example">
      {children}
    </Block>
  );
}

// ---------- WatchOut: traps and common mistakes ----------
export function WatchOut({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Block label="Watch out" title={title} tone="warn">
      {children}
    </Block>
  );
}

// ---------- Problem: the question is visible, the help is hidden ----------
type ProblemProps = {
  n?: string; // problem number shown in the label, e.g. "3"
  title?: string; // optional short title
  tag?: string; // optional source tag, e.g. "Lecture 11" or "Extra"
  children: ReactNode; // the question, then <Hint>, <Steps>, <Answer>
};

export function Problem({ n, title, tag, children }: ProblemProps) {
  return (
    <Block label={n ? `Problem ${n}` : "Problem"} title={title} tone="neutral" tag={tag}>
      {children}
    </Block>
  );
}

// ---------- The three hidden parts of a problem ----------
// All three use the built-in <details> element: works without JavaScript,
// keyboard accessible, and each one opens on its own.

// Shared look of a "click to show" box
function Reveal({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group mt-2 rounded-md border border-border bg-background px-3 py-2">
      {/* The clickable line; the small arrow turns when open */}
      <summary className="cursor-pointer list-none font-sans text-sm font-medium text-accent">
        <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">
          ▸
        </span>{" "}
        {label}
      </summary>
      {/* Hidden content; the last element gets no extra space below */}
      <div className="mt-2 [&>:last-child]:mb-0">{children}</div>
    </details>
  );
}

// Hint: which formula / which idea to use (the "how do I recognise it" part)
export function Hint({ children }: { children: ReactNode }) {
  return <Reveal label="Hint">{children}</Reveal>;
}

// Steps: the full worked solution
export function Steps({ children }: { children: ReactNode }) {
  return <Reveal label="Show steps">{children}</Reveal>;
}

// Answer: only the final result, to check your own work
export function Answer({ children }: { children: ReactNode }) {
  return <Reveal label="Answer">{children}</Reveal>;
}

// ---------- Formulas: a box around a formula table ----------
export function Formulas({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Block label="Formulas" title={title} tone="accent">
      {children}
    </Block>
  );
}

// ---------- GoFurther: link to the Problems section ----------
type GoFurtherProps = {
  href: string; // where to go, e.g. "/problems/indefinite-integrals"
  title: string; // link text, e.g. "All indefinite integral problem types"
  children?: ReactNode; // optional one-line description
};

export function GoFurther({ href, title, children }: GoFurtherProps) {
  return (
    <aside className="lesson-block my-8 rounded-md border border-border bg-surface px-3 py-3 font-sans xs:px-5 xs:py-4">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Go further</p>
      {/* The link itself, with an arrow */}
      <Link href={href} className="text-base font-semibold text-accent no-underline hover:underline">
        {title} →
      </Link>
      {/* Optional description */}
      {children && <div className="mt-1 text-sm text-muted [&>p]:mb-0">{children}</div>}
    </aside>
  );
}
