// src/components/blocks/core-blocks.tsx
// ---------------------------------------------------------------
// The 4 CORE blocks. A lesson is complete with just these:
//   1. Text     → plain Markdown, no component needed
//   2. KeyIdea  → the boxed definition / main statement
//   3. Example  → a worked example (with an optional hidden Solution)
//   4. Summary  → the conclusion / takeaway
//
// How to use them in a .mdx lesson:
//   <KeyIdea title="Antiderivative">
//   A function $F$ is an antiderivative of $f$ if $F'(x) = f(x)$.
//   </KeyIdea>
//
// IMPORTANT: leave an empty line after the opening tag and before the
// closing tag if the content has several paragraphs or $$ math $$.
// ---------------------------------------------------------------

import type { ReactNode } from "react";
import { Block } from "./block";

// ---------- KeyIdea: definitions and main statements ----------
export function KeyIdea({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Block label="Key idea" title={title} tone="accent">
      {children}
    </Block>
  );
}

// ---------- Example: a worked example ----------
export function Example({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Block label="Example" title={title} tone="example">
      {children}
    </Block>
  );
}

// ---------- Solution: goes INSIDE an Example; hidden until the student clicks ----------
// Uses the built-in <details> element, so it works without any JavaScript.
export function Solution({ children }: { children: ReactNode }) {
  return (
    <details className="group mt-3 rounded-md border border-border bg-surface px-3 py-2">
      {/* The clickable line; the arrow rotates when open */}
      <summary className="cursor-pointer list-none font-sans text-sm font-medium text-accent">
        <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">
          ▸
        </span>{" "}
        Show solution
      </summary>
      {/* The hidden solution text */}
      <div className="mt-3">{children}</div>
    </details>
  );
}

// ---------- Summary: the takeaway at the end of a section or lesson ----------
export function Summary({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Block label="Summary" title={title} tone="summary">
      {children}
    </Block>
  );
}
