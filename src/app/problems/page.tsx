// src/app/problems/page.tsx
// ---------------------------------------------------------------
// The PROBLEMS page ( /problems ): a list of topics.
// Unlike courses, topics are not tied to any university course: each
// one tries to cover every type of problem in that topic.
// ---------------------------------------------------------------

import type { Metadata } from "next";
import Link from "next/link";
import { countTypes, topics } from "@/content/problems/topics";

// Browser-tab title → "Problems | Riesz"
export const metadata: Metadata = { title: "Problems" };

export default function ProblemsPage() {
  return (
    <div className="mx-auto max-w-6xl px-2 py-8 xs:px-4 sm:py-12">
      {/* Heading and one-line explanation */}
      <h1 className="font-serif text-2xl font-semibold xs:text-3xl">Problems</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Every type of problem in a topic: how to recognise it from the question, why the method works, and practice.
        Not tied to any course.
      </p>

      {/* One card per topic */}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => {
          const { ready, total } = countTypes(topic);
          return (
            <li key={topic.slug}>
              <Link
                href={`/problems/${topic.slug}`}
                className="block h-full rounded-lg border border-border bg-surface p-3 hover:border-accent xs:p-5"
              >
                <h2 className="font-serif text-lg font-semibold xs:text-xl">{topic.title}</h2>
                <p className="mt-2 text-sm text-muted">{topic.description}</p>
                <p className="mt-3 text-xs text-muted">
                  {ready} of {total} problem types written
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
