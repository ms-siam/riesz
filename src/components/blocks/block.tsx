// src/components/blocks/block.tsx
// ---------------------------------------------------------------
// The shared "box" that every lesson block is built on.
// Each block type (KeyIdea, Example, Summary, ...) is just this box
// with its own label and colour. To create a NEW block type later,
// copy one of the files in this folder and change the label/colour.
// ---------------------------------------------------------------

import type { ReactNode } from "react";

type BlockProps = {
  label: string; // small heading at the top, e.g. "Key idea"
  title?: string; // optional title written after the label
  tone: "accent" | "example" | "summary" | "neutral" | "warn"; // which colour to use
  tag?: string; // optional small tag on the right of the label line, e.g. "Lecture 11"
  children: ReactNode; // the content written inside the block in the .mdx file
};

// Background + left border colour for each tone
const TONES: Record<BlockProps["tone"], string> = {
  accent: "bg-accent-soft border-accent",
  example: "bg-example-soft border-muted",
  summary: "bg-summary-soft border-summary-line",
  neutral: "bg-surface border-border",
  warn: "bg-warn-soft border-warn-line",
};

export function Block({ label, title, tone, tag, children }: BlockProps) {
  return (
    // <aside> = related content box; "lesson-block" class lets globals.css tidy the spacing.
    // Small padding on watches, more on bigger screens.
    <aside className={`lesson-block my-6 rounded-r-md border-l-4 px-3 py-3 xs:px-5 xs:py-4 ${TONES[tone]}`}>
      {/* The label line, e.g. "KEY IDEA · Antiderivative" */}
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
          {/* Only show the title part if one was given */}
          {title && <span className="normal-case tracking-normal text-foreground"> · {title}</span>}
        </p>
        {/* Optional tag, e.g. where the problem comes from */}
        {tag && (
          <span className="rounded border border-border px-1.5 font-sans text-[0.7rem] text-muted">{tag}</span>
        )}
      </div>
      {/* Whatever the lesson wrote inside the block */}
      {children}
    </aside>
  );
}
