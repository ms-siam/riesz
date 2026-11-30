// src/components/problems/problem-type.tsx
// ---------------------------------------------------------------
// Blocks for the PROBLEMS pages. One problem type is written like this:
//
//   <ProblemType topic="indefinite-integrals" slug="split-fraction">
//
//   <Recognise> what in the question tells you it's this type </Recognise>
//   <WhyItWorks> the idea behind the method </WhyItWorks>
//   <Method> the steps </Method>
//   <Example title="..."> ... <Solution> ... </Solution> </Example>
//   <Problem n="1"> ... <Hint/> <Steps/> <Answer/> </Problem>
//
//   </ProblemType>
//
// The title and the "Seen in" links come from
// src/content/problems/topics.ts, so they are written in one place only.
// ---------------------------------------------------------------

import Link from "next/link";
import type { ReactNode } from "react";
import { getTopic, getType } from "@/content/problems/topics";
import { Block } from "@/components/blocks/block";

type Props = {
  topic: string; // topic slug, e.g. "indefinite-integrals"
  slug: string; // type slug, e.g. "split-fraction" (must exist in topics.ts)
  children: ReactNode;
};

export function ProblemType({ topic, slug, children }: Props) {
  // Look the type up in topics.ts (a typo here stops the build with a clear message)
  const found = getTopic(topic) && getType(getTopic(topic)!, slug);
  if (!found) throw new Error(`ProblemType: "${slug}" is not listed in topic "${topic}" (src/content/problems/topics.ts)`);
  const { type } = found;

  return (
    <section className="mt-12 first:mt-0">
      {/* The heading gets the type's slug as its id, so links like #split-fraction jump here */}
      <h2 id={type.slug}>{type.title}</h2>
      {children}
      {/* "Seen in": course lessons that use this type */}
      {type.seenIn && type.seenIn.length > 0 && (
        <p className="mt-4 font-sans text-sm text-muted">
          Seen in:{" "}
          {type.seenIn.map((s, i) => (
            <span key={s.href + s.label}>
              {i > 0 && " · "}
              <Link href={s.href}>{s.label}</Link>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

// ---------- Recognise: what in the question tells you the type ----------
export function Recognise({ children }: { children: ReactNode }) {
  return (
    <Block label="Recognise it" tone="accent">
      {children}
    </Block>
  );
}

// ---------- WhyItWorks: the idea behind the method ----------
export function WhyItWorks({ children }: { children: ReactNode }) {
  return (
    <Block label="Why it works" tone="example">
      {children}
    </Block>
  );
}

// ---------- Method: the steps to follow ----------
export function Method({ children }: { children: ReactNode }) {
  return (
    <Block label="Method" tone="neutral">
      {children}
    </Block>
  );
}
