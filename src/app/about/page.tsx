// src/app/about/page.tsx
// ---------------------------------------------------------------
// The ABOUT page ( /about ). Edit the text freely.
// ---------------------------------------------------------------

import type { Metadata } from "next";

// Browser-tab title → "About | Riesz"
export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    // Uses the same "lesson" text style as lessons, for comfortable reading
    <article className="lesson mx-auto max-w-2xl px-2 py-8 xs:px-4 sm:py-12">
      <h1>About Riesz</h1>
      <p>
        Riesz is a collection of written mathematics lessons, made by a student for fellow
        students. Each lesson explains what an idea means, why it works, and how to recognise it
        in a problem, before moving on to technique.
      </p>
      <p>
        The site is named after Frigyes and Marcel Riesz, two Hungarian mathematicians whose work
        shaped modern analysis, the branch of mathematics that calculus grows into.
      </p>
      <p>
        These are study notes, not official course material. When in doubt, follow your
        lecturer and textbook.
      </p>
    </article>
  );
}
